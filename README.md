# Portfolio · Guillermo Mateos

Mi web personal: proyectos, trayectoria, stack y contacto.

**En producción:** https://portfolio-one-lovat-83.vercel.app

## Stack

- Angular 17 con componentes standalone
- CSS propio con tokens de diseño, tema claro y oscuro, y Tailwind
- Fuente Geist alojada en el propio sitio, sin peticiones a terceros
- Despliegue en Vercel al publicar en `main`

## Desarrollo

```bash
npm install
npm start        # http://localhost:4200
npm run build    # genera dist/portfolio/browser
```

## Estructura

```
src/app/components/   secciones de la página (hero, proyectos, trayectoria, stack, servicios, contacto)
src/app/shared/       directiva de aparición al hacer scroll
src/styles.css        tokens, tema y estilos de todas las secciones
public/               fotos, capturas de proyectos, CV, fuentes e imagen para compartir
```
