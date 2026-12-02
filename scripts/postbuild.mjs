// SPA fallback for GitHub Pages and the prototype's own noindex files.
import { copyFileSync, writeFileSync } from "node:fs";
copyFileSync("docs/index.html", "docs/404.html");
writeFileSync("docs/.nojekyll", "");
writeFileSync("docs/robots.txt", "User-agent: *\nDisallow: /\n");
console.log("postbuild: 404.html, .nojekyll, robots.txt");
