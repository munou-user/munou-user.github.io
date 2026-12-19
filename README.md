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
  ImperialCrest = escudo SVG, CrestMotto = lema "Arbeit adelt" junto al escudo, Section...)
- `src/sections/` Hero, About, Projects, Skills, Contact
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
- **Header:** el escudo respira (halo) y el lema "Arbeit adelt" se escribe letra a letra,
  se muestra 10 s y reaparece cada 20 s (`CrestMotto.tsx`). El menu usa Cormorant Garamond
  en versalitas, con una linea que crece al pasar el cursor.
- Todo respeta `prefers-reduced-motion`.

## Publicacion en GitHub Pages

1. Crea el repositorio en GitHub y sube el codigo a la rama `main`.
2. En GitHub: Settings > Pages > Source: **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica `dist`.

`vite.config.ts` usa `base: './'`, asi que funciona tanto en `usuario.github.io`
como en `usuario.github.io/nombre-repo/`.
