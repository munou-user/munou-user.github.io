# Portafolio

Landing page personal · React + TypeScript + Vite · CSS Modules · GitHub Pages.

## Comandos

    npm install      # instalar dependencias
    npm run dev      # servidor de desarrollo
    npm run build    # build de produccion (carpeta dist)
    npm run preview  # previsualizar el build
    npm run lint     # oxlint

## Donde editar el contenido

Todo el texto vive en `src/data/`: `content.es.ts` y `content.en.ts` (perfil, proyectos,
habilidades y textos de la interfaz, uno por idioma), `social.ts` (enlaces) y `site.ts`
(ajustes, p. ej. `contactEndpoint` del formulario). Cambia tambien el nombre/titulo en
`index.html` (title y Open Graph).

## Estructura

- `src/components/` piezas reutilizables (WindmillGame = minijuego del pie de pagina, Button, Tag, ProjectCard, ThemeToggle, AnimatedName,
  ImperialCrest = escudo SVG dorado, Heraldic.module.css = capsulas de vidrio, Section...)
- `src/sections/` Hero, About, Experience, Education, Projects, Skills, Contact
- `src/layout/` Navbar, Footer
- `src/data/` contenido
- `src/types/` tipos TypeScript
- `src/hooks/` useTheme, useActiveSection
- `src/styles/` variables y estilos globales (tema claro/oscuro)
- `src/assets/` retrato sin fondo (portrait.webp)
- `docs/` planificacion y referencia de diseno

## Animaciones

- **Aparicion al hacer scroll:** `Section.tsx` observa (IntersectionObserver) los elementos con
  `data-reveal` (`up` por defecto, `left`, `right`, `group`) y el titulo. Al entrar en pantalla
  les pone `data-in` y se disparan las animaciones de `Section.module.css` (solo opacidad y
  desplazamiento, para que no haya tirones en la primera carga), escalonadas. Sustituye al antiguo hook `useReveal`, que se elimino.
- **Header:** el escudo (33 px de ancho, dorado, con brillo) tiene un destello periodico y el menu
  usa Cormorant Garamond en versalitas, con una linea que crece al pasar el cursor.
- Todo respeta `prefers-reduced-motion`.

## Estilo visual (Aero)

Fondo oscuro/claro con "vidrio" translucido (estilo Frutiger Aero sobrio): tokens `--glass`,
`--glass-edge`, `--glass-shadow` y `--sky` en `src/styles/global.css`. Botones EN y tema son capsulas
de vidrio con reflejo (`Heraldic.module.css`); el boton principal es tipo gel. Sin burbujas ni lema.
Fuentes: Cinzel, Cormorant Garamond, Oswald y Poppins.

## Formulario de contacto

Activo mediante Formspree: la URL esta en `src/data/site.ts` (`contactEndpoint`; es publica por
diseno, no es un secreto). Incluye campo trampa `website` contra spam. El correo personal no se publica.

## Ramas y versiones

- `main`: version publicada (diseno Aero). Cada push actualiza el sitio.
- `rediseno-aero`: rama donde se desarrollo el diseno Aero.
- `rediseno-medieval`: el mismo contenido y funciones con estilo medieval (no se publica).
- Etiqueta `medieval-v1`: copia del diseno medieval anterior.

## Proyectos ocultos y CV por idioma

Un proyecto con `hidden: true` en `content.*.ts` no se muestra (hoy: Hub interno y Flujos operacionales).
El CV descargable depende del idioma: `ui.cvUrl` apunta a `public/cv.pdf` (ES) o `public/cv-en.pdf` (EN).

## Fondos por apartado

Cada `Section` tiene fondo propio (brillos + textura + tinte en las pares) que se desvanece arriba y abajo para fundirse con el vecino, definido en
`src/components/Section.module.css` con `:nth-of-type`; el orden en `App.tsx` decide cual lleva cual.

## Minijuego del pie de pagina

Es discreto: de borde a borde pero bajo (~230 px). El lienzo se ensancha con la pantalla (el motor
recalcula su ancho logico) y el molino y el almacen quedan centrados; los cuatro bordes se
desvanecen con una mascara CSS (`WindmillGame.module.css`) para fundirse con el fondo de la pagina; los
creditos van debajo sobre ese mismo fondo.

Pixel art en un canvas de 320x112 (`src/components/windmillEngine.ts`): molino a la izquierda,
almacen a la derecha y un molinero que va y viene por clic o con las flechas. Lleva un saco a la vez
al hombro (sin carro) y al entregar el decimo hay una animacion de celebracion. Paleta de dia (tema claro) y de crepusculo
verde-azulado (tema oscuro), a juego con los colores de la pagina. Constantes utiles al inicio del archivo (capacidad, velocidad, limites del recorrido).

## Habilidades

Cinco grupos en `src/data/content.*.ts` (`skills` y `skillCategoryLabels`): Dominio, Uso habitual,
Nociones (desarrollo con apoyo de IA), Competencias blandas e Idiomas. Posicionamiento: analista de
operaciones y workflows (4 anios) y desarrollador junior con IA. Para agregar un grupo, ampliar
`SkillCategory` en `src/types/index.ts`.

## Calidad (Lighthouse, 21 dic 2026, tras la ultima tanda de cambios)

Movil: rendimiento 68, accesibilidad 100, buenas practicas 100, SEO 100. Escritorio: 88/100/100/100.
Contraste del texto (medido sobre el fondo real, ambos temas): 0 fallos. Mejoras posibles: foto mas liviana, fuentes sin bloqueo, coste del vidrio, `robots.txt`.

## Vista previa al compartir

`public/og-image.jpg` (1200x630) y las etiquetas og:/twitter: en `index.html`. Hay un `robots.txt` en
`public/`. Si cambias la foto o el rol, regenera la imagen.

## Pendiente

Cifras y resultados en Experiencia, prueba en celular real, rendimiento movil y verificaciones en la
web publicada. Detalle en `Planificacion_Portafolio.txt`.

## Publicacion en GitHub Pages

1. Crea el repositorio en GitHub y sube el codigo a la rama `main`.
2. En GitHub: Settings > Pages > Source: **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica `dist`.

`vite.config.ts` usa `base: './'`, asi que funciona tanto en `usuario.github.io`
como en `usuario.github.io/nombre-repo/`.
