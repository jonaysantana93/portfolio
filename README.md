# Portfolio · Jonay

Web personal construida con Astro y publicada en GitHub Pages.

## Probar en local

```bash
npm install
npm run dev
```

Abre http://localhost:4321/portfolio/

## Cambiar contenido

- **Proyectos:** `src/data/projects.ts`. Completa los campos marcados con TODO.
- **Capturas:** guarda las imágenes en `public/capturas/` con los nombres usados en `projects.ts`.
- **Experiencia y textos:** `src/pages/index.astro`.
- **Colores:** variables en `src/styles/global.css`.

## Publicar

1. Sube el proyecto a la rama `main` del repositorio `portfolio`.
2. En GitHub: **Settings → Pages → Source → GitHub Actions**.
3. Cada `git push` a `main` despliega la web en https://jonaysantana93.github.io/portfolio/
