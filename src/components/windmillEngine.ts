// Minijuego del pie de página: un molinero lleva sacos de trigo, de uno en uno y al hombro, desde
// el molino (izquierda) hasta el almacén (derecha). Todo se dibuja en pixel art sobre un canvas de 320x112 px que la
// página escala con `image-rendering: pixelated`. Este archivo no usa React: el componente
// WindmillGame solo lo conecta con la página.

/** Ancho lógico de la zona de juego (molino y almacén). El lienzo puede ser más ancho. */
export const W = 320
export const H = 112

/** Sacos que puede llevar a la vez (al hombro). */
export const CAPACITY = 1
/** Sacos entregados que disparan la animación de celebración. */
export const BATCH = 10

const MILL_X = 50
const MIN_X = 70 // el molinero se detiene aquí, junto al molino
const MAX_X = 240 // y aquí, junto al almacén
const FOOT_Y = 100
const DOOR = { x: 247, y: 78, w: 15, h: 19 } // puerta del almacén
const CLOUD_W = 640
/** Píxeles de pantalla por píxel lógico en escritorio (el lienzo se ensancha, el dibujo no crece). */
const SCALE = 2.4375
const MAX_VW = 1100
/** Filas lógicas visibles (se recorta el cielo vacío de arriba). */
const VISIBLE_H = 96
const WALK_SPEED = 62 // px lógicos por segundo

type Ctx = CanvasRenderingContext2D

interface Palette {
  sky: string[]
  cloudLight: string
  cloudMid: string
  cloudShade: string
  cloudDeep: string
  far: string
  hills: string
  grassTop: string
  grass: string
  path: string
  pathEdge: string
  soil: string
  wheat: string
  wheatDark: string
  plaster: string
  plasterShade: string
  brick: string
  roof: string
  roofDark: string
  timber: string
  cap: string
  capDark: string
  sail: string
  sailFrame: string
  doorWood: string
  glass: string
  lit: boolean
  /** Hay estrellas (solo de noche/crepúsculo). */
  stars: boolean
}

const DAY: Palette = {
  sky: ['#a9d6e2', '#bfe4ee', '#d3ece9', '#e1f1e1', '#eef3d9', '#f6efd3'],
  cloudLight: '#ffffff',
  cloudMid: '#e3f0ec',
  cloudShade: '#a9c9cf',
  cloudDeep: '#7da3ae',
  far: '#6f9aa3',
  hills: '#5a8a8a',
  grassTop: '#6f9a52',
  grass: '#4f7a3e',
  path: '#b59b6a',
  pathEdge: '#8f7850',
  soil: '#2f4a33',
  wheat: '#e0b958',
  wheatDark: '#a98832',
  plaster: '#eadfc6',
  plasterShade: '#cbbd9d',
  brick: '#9c4a3a',
  roof: '#a1402f',
  roofDark: '#7a2f24',
  timber: '#4a3322',
  cap: '#5b3b2b',
  capDark: '#3f281d',
  sail: '#efe4cb',
  sailFrame: '#6b4a33',
  doorWood: '#3b2616',
  glass: '#6f8aa6',
  lit: false,
  stars: false,
}

const DUSK: Palette = {
  sky: ['#0b181d', '#102c32', '#17474a', '#2a6d61', '#5aa383', '#b8d9a0'],
  cloudLight: '#e6f1d6',
  cloudMid: '#a8d1b2',
  cloudShade: '#4a8a85',
  cloudDeep: '#235459',
  far: '#0f2f35',
  hills: '#0e2a30',
  grassTop: '#2f5a40',
  grass: '#1d3c2f',
  path: '#8a7a56',
  pathEdge: '#615436',
  soil: '#0d171a',
  wheat: '#d9b45a',
  wheatDark: '#8a6c2a',
  plaster: '#c9c3a8',
  plasterShade: '#9a9680',
  brick: '#8a4a3a',
  roof: '#8a4036',
  roofDark: '#5f2c26',
  timber: '#2b2218',
  cap: '#3d2c26',
  capDark: '#271b17',
  sail: '#d8d2b8',
  sailFrame: '#4f382a',
  doorWood: '#241810',
  glass: '#ffd36b',
  lit: true,
  stars: true,
}

// ---------- Utilidades de dibujo (todo en píxeles enteros) ----------

function makeCanvas(w: number, h: number): { c: HTMLCanvasElement; g: Ctx } {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')
  if (!g) throw new Error('Canvas 2D no disponible')
  g.imageSmoothingEnabled = false
  return { c, g }
}

function rect(g: Ctx, x: number, y: number, w: number, h: number, color: string) {
  g.fillStyle = color
  g.fillRect(Math.round(x), Math.round(y), w, h)
}

function px(g: Ctx, x: number, y: number, color: string) {
  rect(g, x, y, 1, 1, color)
}

function disc(g: Ctx, cx: number, cy: number, r: number, color: string) {
  if (r < 1) return
  g.fillStyle = color
  for (let dy = -r; dy <= r; dy++) {
    const hw = Math.floor(Math.sqrt(r * r - dy * dy + 0.5))
    g.fillRect(Math.round(cx - hw), Math.round(cy + dy), hw * 2 + 1, 1)
  }
}

function line(g: Ctx, x0: number, y0: number, x1: number, y1: number, color: string) {
  let x = Math.round(x0)
  let y = Math.round(y0)
  const xe = Math.round(x1)
  const ye = Math.round(y1)
  const dx = Math.abs(xe - x)
  const dy = -Math.abs(ye - y)
  const sx = x < xe ? 1 : -1
  const sy = y < ye ? 1 : -1
  let err = dx + dy
  for (let i = 0; i < 400; i++) {
    px(g, x, y, color)
    if (x === xe && y === ye) break
    const e2 = 2 * err
    if (e2 >= dy) {
      err += dy
      x += sx
    }
    if (e2 <= dx) {
      err += dx
      y += sy
    }
  }
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Fuente de 3x5 px para los textos flotantes (+10, MAX)
const GLYPHS: Record<string, string> = {
  '0': '111101101101111',
  '1': '010110010010111',
  '2': '111001111100111',
  '3': '111001111001111',
  '4': '101101111001001',
  '5': '111100111001111',
  '6': '111100111101111',
  '7': '111001001001001',
  '8': '111101111101111',
  '9': '111101111001111',
  '+': '000010111010000',
}

function drawText(g: Ctx, text: string, x: number, y: number, color: string, outline: string) {
  const draw = (ox: number, oy: number, c: string) => {
    let cx = Math.round(x) + ox
    for (const ch of text) {
      const glyph = GLYPHS[ch]
      if (glyph) {
        for (let i = 0; i < 15; i++) {
          if (glyph[i] === '1') px(g, cx + (i % 3), Math.round(y) + oy + Math.floor(i / 3), c)
        }
      }
      cx += 4
    }
  }
  for (const [ox, oy] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]) {
    draw(ox, oy, outline)
  }
  draw(0, 0, color)
}

// ---------- Capas estáticas (se vuelven a dibujar al cambiar de tema) ----------

function buildSky(p: Palette, vw: number): HTMLCanvasElement {
  const { c, g } = makeCanvas(vw, H)
  const bandH = 92 / p.sky.length
  p.sky.forEach((color, i) => rect(g, 0, Math.floor(i * bandH), vw, Math.ceil(bandH) + 1, color))
  // Transición con tramado entre franjas
  for (let i = 1; i < p.sky.length; i++) {
    const yb = Math.floor(i * bandH)
    for (let x = 0; x < vw; x++) {
      if (x % 2 === 0) px(g, x, yb - 1, p.sky[i])
      if (x % 4 === 1) px(g, x, yb - 2, p.sky[i])
      if (x % 2 === 1) px(g, x, yb + 1, p.sky[i - 1])
    }
  }
  return c
}

function buildClouds(p: Palette): HTMLCanvasElement {
  const { c, g } = makeCanvas(CLOUD_W, H)
  const rnd = mulberry32(11)
  const clusters = [
    { x: 70, y: 50, w: 80, h: 26 },
    { x: 190, y: 30, w: 60, h: 18 },
    { x: 300, y: 54, w: 90, h: 28 },
    { x: 420, y: 26, w: 52, h: 14 },
    { x: 510, y: 48, w: 80, h: 26 },
    { x: 600, y: 28, w: 56, h: 16 },
  ]
  const circles: { x: number; y: number; r: number }[] = []
  for (const cl of clusters) {
    const n = Math.round(cl.w / 4.5)
    for (let i = 0; i < n; i++) {
      const ang = rnd() * Math.PI * 2
      const rr = Math.sqrt(rnd())
      circles.push({
        x: cl.x + Math.cos(ang) * rr * (cl.w / 2),
        y: cl.y + Math.sin(ang) * rr * (cl.h / 2),
        r: 6 + rnd() * 9,
      })
    }
  }
  // Cada capa va más arriba y a la izquierda que la anterior: sombra abajo, luz arriba
  const passes = [
    { color: p.cloudDeep, dx: 0, dy: 0, shrink: 0 },
    { color: p.cloudShade, dx: -1, dy: -2, shrink: 2 },
    { color: p.cloudMid, dx: -2, dy: -5, shrink: 4 },
    { color: p.cloudLight, dx: -3, dy: -8, shrink: 6 },
  ]
  for (const pass of passes) {
    for (const ci of circles) {
      const r = Math.round(ci.r - pass.shrink)
      for (const off of [-CLOUD_W, 0, CLOUD_W]) {
        disc(g, ci.x + pass.dx + off, ci.y + pass.dy, r, pass.color)
      }
    }
  }
  return c
}

function buildLand(p: Palette, vw: number, ox: number): HTMLCanvasElement {
  const { c, g } = makeCanvas(vw, H)
  const rnd = mulberry32(5)

  // Colinas lejanas
  for (let x = 0; x < vw; x++) {
    const h = 84 + Math.round(2.5 * Math.sin(x / 21) + 1.5 * Math.sin(x / 8 + 1))
    rect(g, x, h, 1, 97 - h, p.hills)
  }
  // Hierba, camino y tierra
  rect(g, 0, 93, vw, 4, p.grass)
  rect(g, 0, 93, vw, 1, p.grassTop)
  for (let i = 0; i < Math.round(vw * 0.28); i++) px(g, Math.floor(rnd() * vw), 93 + Math.floor(rnd() * 4), p.grassTop)
  rect(g, 0, 97, vw, 1, p.pathEdge)
  rect(g, 0, 98, vw, 2, p.path)
  for (let i = 0; i < Math.round(vw * 0.125); i++) px(g, Math.floor(rnd() * vw), 98 + Math.floor(rnd() * 2), p.pathEdge)
  rect(g, 0, 100, vw, H - 100, p.soil)
  for (let i = 0; i < Math.round(vw * 0.19); i++) px(g, Math.floor(rnd() * vw), 101 + Math.floor(rnd() * 11), p.wheatDark)

  g.save()
  g.translate(ox, 0)
  drawMillTower(g, p)
  drawWarehouse(g, p)
  g.restore()
  return c
}

function drawMillTower(g: Ctx, p: Palette) {
  const cx = MILL_X
  const top = 56
  const base = 96
  for (let y = top; y <= base; y++) {
    const hw = Math.round(6 + ((y - top) / (base - top)) * 6)
    rect(g, cx - hw, y, hw * 2 + 1, 1, p.plaster)
    rect(g, cx + Math.round(hw * 0.35), y, hw - Math.round(hw * 0.35) + 1, 1, p.plasterShade)
  }
  // Zócalo de ladrillo
  for (let y = 88; y <= base; y++) {
    const hw = Math.round(6 + ((y - top) / (base - top)) * 6)
    for (let x = cx - hw; x <= cx + hw; x++) {
      const mortar = y % 3 === 0 || (x + (y % 2 === 0 ? 0 : 2)) % 4 === 0
      px(g, x, y, mortar ? p.plasterShade : p.brick)
    }
  }
  // Ventanas
  for (const wy of [66, 77]) {
    rect(g, cx - 2, wy, 4, 5, p.timber)
    rect(g, cx - 1, wy + 1, 2, 3, p.glass)
    px(g, cx, wy + 2, p.timber)
  }
  // Puerta con arco
  rect(g, cx - 4, 89, 8, 8, p.doorWood)
  rect(g, cx - 3, 88, 6, 1, p.doorWood)
  rect(g, cx - 2, 87, 4, 1, p.doorWood)
  line(g, cx, 88, cx, 96, p.timber)
  px(g, cx + 2, 93, p.wheat)
  // Galería y tejado
  rect(g, cx - 9, top - 2, 19, 2, p.timber)
  for (let y = 46; y < top - 2; y++) {
    const dy = top - 2 - y
    const hw = Math.round(8 * Math.sqrt(Math.max(0, 1 - (dy / 11) ** 2)))
    rect(g, cx - hw, y, hw * 2 + 1, 1, p.cap)
    rect(g, cx + Math.round(hw * 0.3), y, hw - Math.round(hw * 0.3) + 1, 1, p.capDark)
  }
  px(g, cx - 4, 51, p.plasterShade) // brillo
  px(g, cx - 3, 50, p.plasterShade)
}

function drawWarehouse(g: Ctx, p: Palette) {
  const x0 = 236
  const x1 = 295
  const wallTop = 66
  const base = 96
  rect(g, x0, wallTop, x1 - x0 + 1, base - wallTop + 1, p.plaster)
  rect(g, x0, base - 2, x1 - x0 + 1, 3, p.plasterShade) // zócalo
  // Tejado a dos aguas
  for (let k = 0; k <= 16; k++) {
    const hw = 2 + k * 2
    const y = 50 + k
    rect(g, 265 - hw, y, hw * 2 + 1, 1, k % 3 === 2 ? p.roofDark : p.roof)
  }
  rect(g, 231, 66, 70, 1, p.roofDark) // alero
  // Entramado de madera (Fachwerk)
  for (const bx of [x0, 246, 262, 276, x1]) rect(g, bx, wallTop, 1, base - wallTop + 1, p.timber)
  rect(g, x0, wallTop, x1 - x0 + 1, 1, p.timber)
  rect(g, x0, 80, 10, 1, p.timber)
  rect(g, 263, 80, 33, 1, p.timber)
  line(g, 237, 79, 245, 67, p.timber)
  line(g, 277, 79, 294, 67, p.timber)
  line(g, 277, 67, 294, 79, p.timber)
  // Ventanas y buhardilla
  for (const wx of [239, 283]) {
    rect(g, wx, 84, 5, 5, p.timber)
    rect(g, wx + 1, 85, 3, 3, p.glass)
  }
  rect(g, 263, 56, 5, 5, p.timber)
  rect(g, 264, 57, 3, 3, p.glass)
  // Puerta abierta: hojas a los lados y oscuridad dentro
  rect(g, DOOR.x - 1, DOOR.y - 1, DOOR.w + 2, DOOR.h + 1, p.timber)
  rect(g, DOOR.x, DOOR.y, DOOR.w, DOOR.h, '#1d130c')
  rect(g, DOOR.x, DOOR.y, 2, DOOR.h, p.doorWood)
  rect(g, DOOR.x + DOOR.w - 2, DOOR.y, 2, DOOR.h, p.doorWood)
  line(g, DOOR.x, DOOR.y, DOOR.x + 1, DOOR.y + DOOR.h - 1, p.timber)
  line(g, DOOR.x + DOOR.w - 1, DOOR.y, DOOR.x + DOOR.w - 2, DOOR.y + DOOR.h - 1, p.timber)
}

// ---------- Juego ----------

export interface GameState {
  carrying: number
  delivered: number
}

export type GameEvent = 'celebrate'

interface Flight {
  kind: 'load' | 'unload'
  x0: number
  y0: number
  x1: number
  y1: number
  t: number
  dur: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}

interface FloatText {
  text: string
  x: number
  y: number
  t: number
  dur: number
}

export interface Game {
  /** Mueve al molinero a la posición horizontal indicada (0 = borde izquierdo, 1 = derecho). */
  moveTo: (fraction: number) => void
  goToMill: () => void
  goToWarehouse: () => void
  destroy: () => void
}

export function createGame(
  canvas: HTMLCanvasElement,
  onState: (s: GameState) => void,
  onEvent: (e: GameEvent) => void,
): Game {
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D no disponible')
  let vw = W
  let ox = 0
  canvas.width = vw
  canvas.height = H
  canvas.style.aspectRatio = `${vw} / ${VISIBLE_H}`
  ctx.imageSmoothingEnabled = false

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let reduced = motion.matches
  const onMotion = () => {
    reduced = motion.matches
  }
  motion.addEventListener('change', onMotion)

  let palette = document.documentElement.dataset.theme === 'light' ? DAY : DUSK
  const makeLayers = () => ({
    sky: buildSky(palette, vw),
    clouds: buildClouds(palette),
    land: buildLand(palette, vw, ox),
  })
  let layers = makeLayers()
  const rebuild = () => {
    palette = document.documentElement.dataset.theme === 'light' ? DAY : DUSK
    layers = makeLayers()
  }
  const themeObserver = new MutationObserver(rebuild)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  // Estado
  let x = MAX_X
  let target = MAX_X
  let facing = 1
  let walk = 0
  let onCart = 0
  let stock = 0
  let loadTimer = 0
  let unloadTimer = 0
  let wasIdleAt: 'mill' | 'warehouse' | null = null
  let cloudOffset = 0
  let sailAngle = 0.35
  let boost = 0
  let celebrate = 0
  let time = 0
  const flights: Flight[] = []
  const particles: Particle[] = []
  const texts: FloatText[] = []
  const rnd = mulberry32(99)

  const emit = () => onState({ carrying: onCart, delivered: stock })

  /** Posición del saco cuando está sobre el hombro (detrás de la cabeza, según hacia dónde mira). */
  const shoulder = () => ({ x: Math.round(x) + (facing === 1 ? -4 : 2), y: FOOT_Y - 11 })
  const loadsInFlight = () => flights.filter((f) => f.kind === 'load').length

  function launchLoad() {
    flights.push({ kind: 'load', x0: MILL_X + 4, y0: 92, x1: 0, y1: 0, t: 0, dur: 0.38 })
  }

  function launchUnload() {
    const sh = shoulder()
    onCart = 0
    flights.push({ kind: 'unload', x0: sh.x, y0: sh.y, x1: DOOR.x + 7, y1: 90, t: 0, dur: 0.4 })
    emit()
  }

  function startCelebration() {
    celebrate = 2.4
    onEvent('celebrate')
    texts.push({ text: '+' + BATCH, x: DOOR.x + 1, y: 62, t: 0, dur: 2 })
    if (reduced) return
    boost = 5
    for (let i = 0; i < 46; i++) {
      particles.push({
        x: DOOR.x + 2 + rnd() * 11,
        y: 66 + rnd() * 6,
        vx: (rnd() - 0.5) * 70,
        vy: -50 - rnd() * 60,
        life: 1.1 + rnd() * 0.8,
        color: rnd() > 0.5 ? palette.wheat : palette.wheatDark,
      })
    }
  }

  function update(dt: number) {
    time += dt
    if (!reduced) {
      cloudOffset = (cloudOffset + dt * 2.5) % CLOUD_W
      sailAngle += dt * 0.55 * (1 + boost)
    }
    boost = Math.max(0, boost - dt * 2)
    celebrate = Math.max(0, celebrate - dt)

    // Movimiento en línea recta
    const moving = Math.abs(target - x) > 0.01
    if (moving) {
      facing = target > x ? 1 : -1
      const step = WALK_SPEED * dt
      x = Math.abs(target - x) <= step ? target : x + facing * step
      walk += dt * 9
      wasIdleAt = null
    } else {
      const at = x <= MIN_X + 0.5 ? 'mill' : x >= MAX_X - 0.5 ? 'warehouse' : null
      if (at !== wasIdleAt) {
        wasIdleAt = at
        loadTimer = 0.15
        unloadTimer = 0.15
      }
      if (at === 'mill') {
        facing = -1
        loadTimer -= dt
        if (loadTimer <= 0 && onCart + loadsInFlight() < CAPACITY) {
          launchLoad()
          loadTimer = 0.3
        }
      } else if (at === 'warehouse') {
        facing = 1
        unloadTimer -= dt
        if (unloadTimer <= 0 && onCart > 0) {
          launchUnload()
          unloadTimer = 0.3
        }
      }
    }

    // Sacos en vuelo
    for (let i = flights.length - 1; i >= 0; i--) {
      const f = flights[i]
      f.t += dt / f.dur
      if (f.t < 1) continue
      flights.splice(i, 1)
      if (f.kind === 'load') {
        onCart++
        emit()
      } else {
        stock++
        emit()
        if (stock % BATCH === 0) startCelebration()
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const q = particles[i]
      q.life -= dt
      q.vy += 150 * dt
      q.x += q.vx * dt
      q.y += q.vy * dt
      if (q.life <= 0 || q.y > 99) particles.splice(i, 1)
    }
    for (let i = texts.length - 1; i >= 0; i--) {
      texts[i].t += dt
      if (texts[i].t >= texts[i].dur) texts.splice(i, 1)
    }
  }

  // ---------- Dibujo dinámico ----------

  function drawSails(g: Ctx) {
    const hx = MILL_X
    const hy = 49
    for (let k = 0; k < 4; k++) {
      const a = sailAngle + (k * Math.PI) / 2
      const dx = Math.cos(a)
      const dy = Math.sin(a)
      const nx = -dy
      const ny = dx
      // Paño (de r=8 a r=30), 5 px de ancho a un lado del eje
      for (let r = 8; r <= 30; r += 0.5) {
        for (let w = 1; w <= 5; w++) {
          px(g, hx + dx * r + nx * w, hy + dy * r + ny * w, palette.sail)
        }
      }
      // Marco y travesaños
      line(g, hx + dx * 3, hy + dy * 3, hx + dx * 30, hy + dy * 30, palette.sailFrame)
      line(g, hx + dx * 8 + nx * 5, hy + dy * 8 + ny * 5, hx + dx * 30 + nx * 5, hy + dy * 30 + ny * 5, palette.sailFrame)
      for (let r = 10; r <= 30; r += 4) {
        line(g, hx + dx * r, hy + dy * r, hx + dx * r + nx * 5, hy + dy * r + ny * 5, palette.sailFrame)
      }
    }
    disc(g, hx, hy, 2, palette.timber)
    px(g, hx, hy, palette.wheat)
  }

  /** Pocas turbinas, altas y de distintos tamaños (profundidad), como en el paisaje de referencia. */
  function drawFarTurbines(g: Ctx) {
    const turbines = [
      { dx: -150, h: 24, spin: 0.32 },
      { dx: 104, h: 46, spin: 0.26 },
      { dx: 150, h: 31, spin: 0.38 },
      { dx: 205, h: 19, spin: 0.3 },
      { dx: 360, h: 26, spin: 0.35 },
    ]
    turbines.forEach((tb, i) => {
      const tx = ox + tb.dx
      if (tx < 10 || tx > vw - 10) return
      const baseY = 88
      const hubY = baseY - tb.h
      // Torre cónica: 2 px de ancho abajo, 1 px arriba
      for (let y = hubY; y <= baseY; y++) {
        px(g, tx, y, palette.far)
        if (y > hubY + tb.h * 0.45) px(g, tx + 1, y, palette.far)
      }
      // Góndola
      rect(g, tx - 1, hubY - 1, 4, 2, palette.far)
      const hx = tx + 1
      const blade = Math.round(tb.h * 0.52)
      const spin = reduced ? 0.6 : time * tb.spin
      for (let k = 0; k < 3; k++) {
        const ang = spin + (k * Math.PI * 2) / 3 + i * 1.3
        const dx = Math.cos(ang)
        const dy = Math.sin(ang)
        line(g, hx, hubY, hx + dx * blade, hubY + dy * blade, palette.far)
        // pala más gruesa cerca del buje
        line(g, hx + dx * 2 + dy, hubY + dy * 2 - dx, hx + dx * blade * 0.45 + dy, hubY + dy * blade * 0.45 - dx, palette.far)
      }
      px(g, hx, hubY, palette.far)
    })
  }

  /** Unas pocas estrellas que titilan (solo en la paleta de crepúsculo). */
  function drawStars(g: Ctx) {
    if (!palette.stars) return
    const stars = [
      { f: 0.1, y: 30, big: false },
      { f: 0.34, y: 26, big: true },
      { f: 0.56, y: 34, big: false },
      { f: 0.74, y: 27, big: true },
      { f: 0.92, y: 36, big: false },
    ]
    stars.forEach((st, i) => {
      const sx = Math.round(st.f * vw)
      const on = reduced || Math.sin(time * 1.4 + i * 2.1) > -0.35
      const core = on ? '#fbfdf0' : '#a7c9b0'
      const arm = on ? '#cfe5cf' : '#6f9a88'
      px(g, sx, st.y, core)
      // Cruz de 3 px (y de 5 px en las grandes) para que se lea a esta escala
      const reach = st.big ? 2 : 1
      for (let r = 1; r <= reach; r++) {
        px(g, sx - r, st.y, arm)
        px(g, sx + r, st.y, arm)
        px(g, sx, st.y - r, arm)
        px(g, sx, st.y + r, arm)
      }
    })
  }

  function drawSack(g: Ctx, sx: number, sy: number) {
    rect(g, sx, sy, 3, 3, '#d8c28f')
    rect(g, sx, sy + 2, 3, 1, '#a88f5c')
    px(g, sx + 1, sy, '#7a5c2e')
  }

  function drawPile(g: Ctx) {
    if (stock === 0) return
    const n = ((stock - 1) % CAPACITY) + 1
    for (let i = 0; i < n; i++) {
      drawSack(g, 249 + (i % 4) * 3, 93 - Math.floor(i / 4) * 3)
    }
  }

  function drawWorker(g: Ctx) {
    const f = Math.floor(walk) % 4
    const moving = Math.abs(target - x) > 0.01
    const stride = moving && (f === 0 || f === 2)
    const d = facing
    const ox = Math.round(x)
    const fy = FOOT_Y
    const at = (dx: number, dy: number, w: number, h: number, color: string) => {
      const px0 = d === 1 ? ox + dx : ox - dx - w + 1
      rect(g, px0, fy + dy, w, h, color)
    }
    // piernas y botas
    if (stride) {
      at(-2, -4, 2, 3, '#4a3b2c')
      at(1, -4, 2, 3, '#4a3b2c')
      at(-2, -1, 2, 1, '#2b1d14')
      at(1, -1, 2, 1, '#2b1d14')
    } else {
      at(-1, -4, 2, 3, '#4a3b2c')
      at(-1, -1, 3, 1, '#2b1d14')
    }
    // tronco: chaleco azul sobre camisa clara
    at(-2, -8, 4, 4, '#efe6d2')
    at(-2, -8, 1, 4, '#3f5f8f')
    at(1, -8, 1, 4, '#3f5f8f')
    at(-2, -5, 4, 1, '#6b4a33') // cinturón
    // brazo: con saco, levantado sujetándolo sobre el hombro; sin saco, colgando
    if (onCart > 0) {
      at(-3, -9, 1, 3, '#e0b08a')
    } else {
      at(-3, -7, 1, 3, '#e0b08a')
    }
    // cabeza y sombrero
    at(-2, -10, 4, 2, '#e0b08a')
    at(1, -9, 1, 1, '#222222')
    at(-3, -11, 7, 1, '#7a5230')
    at(-2, -13, 4, 2, '#8a5d38')
    if (onCart > 0) {
      const sh = shoulder()
      drawSack(g, sh.x, sh.y + (moving && f % 2 === 0 ? 1 : 0))
    }
  }

  function render() {
    const g = ctx as Ctx
    g.drawImage(layers.sky, 0, 0)
    drawStars(g)
    const off = Math.round(cloudOffset)
    for (let cx = -off; cx < vw; cx += CLOUD_W) g.drawImage(layers.clouds, cx, 0)
    drawFarTurbines(g)
    g.drawImage(layers.land, 0, 0)
    g.save()
    g.translate(ox, 0)
    drawSails(g)

    // Ventanas encendidas al celebrar (en el tema oscuro ya lo están)
    const flash = celebrate > 0 && Math.floor(celebrate * 6) % 2 === 0
    if (flash) {
      for (const [wx, wy] of [
        [240, 85],
        [284, 85],
        [264, 57],
      ]) {
        rect(g, wx, wy, 3, 3, '#ffd36b')
      }
      // Marco brillante en la puerta
      rect(g, DOOR.x - 2, DOOR.y - 2, DOOR.w + 4, 1, '#ffd36b')
      rect(g, DOOR.x - 2, DOOR.y - 2, 1, DOOR.h + 2, '#ffd36b')
      rect(g, DOOR.x + DOOR.w + 1, DOOR.y - 2, 1, DOOR.h + 2, '#ffd36b')
    }
    drawPile(g)

    drawWorker(g)
    g.restore()

    // Primer plano: espigas de trigo que se mecen
    for (let tx = 0; tx < vw; tx += 3) {
      const k = (tx * 37) % 11
      const h = 3 + (k % 5)
      const base = 106 + (k % 3)
      const sway = reduced ? 0 : Math.round(Math.sin(time * 1.6 + tx * 0.35))
      const bx = tx + (k % 2)
      rect(g, bx, base - h, 1, h, k % 2 ? palette.wheatDark : palette.wheat)
      rect(g, bx + sway, base - h - 2, 1, 2, palette.wheat)
      if (k > 6) px(g, bx + sway + 1, base - h - 1, palette.wheat)
    }

    g.save()
    g.translate(ox, 0)
    for (const f of flights) {
      const t = Math.min(1, f.t)
      let tx = f.x1
      let ty = f.y1
      if (f.kind === 'load') {
        const dest = shoulder()
        tx = dest.x
        ty = dest.y
      }
      drawSack(g, f.x0 + (tx - f.x0) * t, f.y0 + (ty - f.y0) * t - Math.sin(t * Math.PI) * 14)
    }
    for (const q of particles) px(g, q.x, q.y, q.color)
    for (const tx of texts) {
      const k = tx.t / tx.dur
      drawText(g, tx.text, tx.x, tx.y - k * 10, '#ffe28a', '#3a2a12')
    }
    g.restore()
  }

  // ---------- Bucle (solo corre si el juego está en pantalla) ----------

  let raf = 0
  let last = 0
  let visible = false
  let pageVisible = !document.hidden

  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    update(dt)
    render()
    schedule()
  }
  const schedule = () => {
    if (raf === 0 && visible && pageVisible) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting)
    schedule()
  })
  io.observe(canvas)
  const onVisibility = () => {
    pageVisible = !document.hidden
    schedule()
  }
  document.addEventListener('visibilitychange', onVisibility)

  // El lienzo se ensancha con la pantalla; el molino y el almacén se quedan centrados
  const layout = () => {
    const cssW = canvas.clientWidth
    if (cssW <= 0) return
    const next = Math.min(MAX_VW, Math.max(W, Math.round(cssW / SCALE)))
    if (next === vw) return
    vw = next
    ox = Math.round((vw - W) / 2)
    canvas.width = vw
    canvas.style.aspectRatio = `${vw} / ${VISIBLE_H}`
    ctx.imageSmoothingEnabled = false
    layers = makeLayers()
    render()
  }
  const ro = new ResizeObserver(layout)
  ro.observe(canvas)
  layout()

  render()
  emit()

  return {
    moveTo: (frac) => {
      target = Math.min(MAX_X, Math.max(MIN_X, frac * vw - ox))
    },
    goToMill: () => {
      target = MIN_X
    },
    goToWarehouse: () => {
      target = MAX_X
    },
    destroy: () => {
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      themeObserver.disconnect()
      motion.removeEventListener('change', onMotion)
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}
