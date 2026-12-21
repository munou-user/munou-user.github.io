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

- `src/components/` piezas reutilizables (Button, Tag, ProjectCard, ThemeToggle, AnimatedName,
  ImperialCrest = escudo SVG dorado, Heraldic.module.css = capsulas de vidrio, Section...)
- `src/sections/` Hero, About, Experience, Projects, Skills, Contact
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
  les pone `data-in` y se disparan las animaciones de `Section.module.css` (estilo "brasa"),
  escalonadas. Sustituye al antiguo hook `useReveal`, que se elimino.
- **Header:** el escudo (33 px de ancho, dorado, con brillo) tiene un destello periodico y el menu
  usa Cormorant Garamond en versalitas, con una linea que crece al pasar el cursor.
- Todo respeta `prefers-reduced-motion`.

## Estilo visual (rama `rediseno-aero`)

Fondo oscuro/claro con "vidrio" translucido (estilo Frutiger Aero sobrio): tokens `--glass`,
`--glass-edge`, `--glass-shadow` y `--sky` en `src/styles/global.css`. Botones EN y tema son capsulas
de vidrio con reflejo (`Heraldic.module.css`); el boton principal es tipo gel. Sin burbujas ni lema.
Fuentes: Cinzel, Cormorant Garamond, Oswald y Poppins.

## Formulario de contacto

Activo mediante Formspree: la URL esta en `src/data/site.ts` (`contactEndpoint`; es publica por
diseno, no es un secreto). Incluye campo trampa `website` contra spam. El correo personal no se publica.

## Ramas y versiones

- `main`: version medieval publicada + endpoint del formulario. **No** tiene Experiencia ni el estilo Aero.
- `rediseno-aero`: version actual (Aero, seccion Experiencia, proyectos de trabajo, habilidades por
  nivel, alias Mumei, sin lema). **Aun no se ha subido a GitHub.**
- Etiqueta `medieval-v1`: copia del diseno medieval anterior, para poder volver.

Para publicar el rediseno: fusionar `rediseno-aero` en `main` y hacer push (deploy automatico).

## Pendiente

Ver "QUE SIGUE" en `Planificacion_Portafolio.txt`: reescribir la tarjeta "Este portafolio",
alinear habilidades con el CV, imagen Open Graph y `theme-color`, Lighthouse, prueba en movil real.

## Publicacion en GitHub Pages

1. Crea el repositorio en GitHub y sube el codigo a la rama `main`.
2. En GitHub: Settings > Pages > Source: **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica `dist`.

`vite.config.ts` usa `base: './'`, asi que funciona tanto en `usuario.github.io`
como en `usuario.github.io/nombre-repo/`.
