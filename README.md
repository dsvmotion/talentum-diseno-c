# Talentum, propuesta de diseño C

Prototipo navegable (Vite + React + TypeScript + GSAP ScrollTrigger). Idea: un equipo se entiende mirándolo desde fuera; la página es la sala donde se colocan sus personas y el scroll las lleva a otra posición.

- Paleta: campo naranja Talentum (#FF6600), papel gris mineral, grafito de marca (#313338) como una sola superficie.
- Tipografía: Clash Grotesk (titulares) y Albert Sans (texto).
- Firma: constelación 3D proyectada en canvas, que sigue al puntero en escritorio, se arrastra en móvil y recorre cuatro posiciones con el scroll.

```
npm install
npm run dev
npm run build   # escribe docs/ (GitHub Pages) y 404.html para las rutas internas
```

No indexable: meta `noindex` y `robots.txt` con `Disallow: /`. Licencias en `THIRD_PARTY.md`.
