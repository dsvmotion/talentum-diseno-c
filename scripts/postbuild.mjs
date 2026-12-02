// SPA fallback for GitHub Pages and the prototype's own noindex files.
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
copyFileSync("docs/index.html", "docs/404.html");
for (const r of ["programas", "metodo", "equipo", "contacto"]) {
  mkdirSync(`docs/${r}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${r}/index.html`);
}
writeFileSync("docs/.nojekyll", "");
writeFileSync("docs/robots.txt", "User-agent: *\nDisallow: /\n");
console.log("postbuild: 404.html, route folders, .nojekyll, robots.txt");
