# Portafolio

Landing page personal · React + TypeScript + Vite · CSS Modules · GitHub Pages.

## Comandos

    npm install      # instalar dependencias
    npm run dev      # servidor de desarrollo
    npm run build    # build de produccion (carpeta dist)
    npm run preview  # previsualizar el build
    npm run lint     # oxlint

## Donde editar el contenido

Todo el texto vive en `src/data/` (`profile.ts`, `projects.ts`, `skills.ts`, `social.ts`).
Cambia tambien el nombre/titulo en `index.html` (title y Open Graph).

## Estructura

- `src/components/` piezas reutilizables (Button, Tag, ProjectCard, ThemeToggle...)
- `src/sections/` Hero, About, Projects, Skills, Contact
- `src/layout/` Navbar, Footer
- `src/data/` contenido
- `src/types/` tipos TypeScript
- `src/hooks/` useTheme, useActiveSection
- `src/styles/` variables y estilos globales (tema claro/oscuro)
- `src/assets/` retrato sin fondo (portrait.webp)
- `docs/` planificacion y referencia de diseno

## Publicacion en GitHub Pages

1. Crea el repositorio en GitHub y sube el codigo a la rama `main`.
2. En GitHub: Settings > Pages > Source: **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica `dist`.

`vite.config.ts` usa `base: './'`, asi que funciona tanto en `usuario.github.io`
como en `usuario.github.io/nombre-repo/`.
