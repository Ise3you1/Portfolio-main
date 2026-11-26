# Portfolio

Portafolio personal construido con React y Create React App.

## Ejecutar en local

Requiere Node.js y npm.

```bash
npm ci
npm start
```

La aplicación estará disponible en `http://localhost:3000`.

## Compilar para producción

```bash
npm ci
npm run build
```

Create React App genera el sitio listo para publicar en `build/`.

## Subir los cambios a GitHub

Este proyecto ya está conectado al repositorio `Ise3you97/Portfolio-main`. Desde la carpeta del proyecto, revisa los cambios y súbelos con:

```bash
git status
git add .
git commit -m "Actualizar portafolio"
git push origin main
```

Si trabajas en otra rama, reemplaza `main` por el nombre de esa rama.

## Publicar en Render

El archivo `render.yaml` configura un sitio estático de Render. En Render, crea un **Blueprint**, conecta el repositorio `Ise3you97/Portfolio-main` y concede acceso si te lo solicita. Render ejecutará `npm ci && npm run build` y publicará la carpeta `build/`.

La regla de rewrite envía las rutas de la aplicación a `index.html`, lo que permite que React Router las resuelva. También puedes crear un Static Site manualmente con:

- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `build`
- **Rewrite:** `/*` → `/index.html`

Render puede desplegar automáticamente los cambios que subas a la rama conectada.
