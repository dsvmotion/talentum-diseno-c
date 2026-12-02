# Talentum, propuesta de diseño C

Prototipo navegable (Vite + React + TypeScript + GSAP ScrollTrigger). Idea: la sala de un coach. Pared blanca, un rotulador grafito y una línea naranja; la portada muestra a personas trabajando en la pared del estudio y el método redibuja al equipo con líneas finas.

- Paleta: blanco de talentum.es, grafito de marca (#313338) como superficie y el naranja #FF6600 solo como acento.
- Tipografía: Montserrat (la de talentum.es, titulares en peso ligero) y Hanken Grotesk (texto, versión refinada de la Open Sans del sitio).
- Firma: red de líneas finas proyectada en canvas dentro del capítulo fijado del método; se arrastra en móvil y recorre cuatro posiciones con el scroll.

```
npm install
npm run dev
npm run build   # escribe docs/ (GitHub Pages) y 404.html para las rutas internas
```

No indexable: meta `noindex` y `robots.txt` con `Disallow: /`. Licencias en `THIRD_PARTY.md`.
