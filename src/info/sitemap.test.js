// O sitemap não leva priority nem changefreq (o Google ignora os dois).
const fs = require("fs");
const path = require("path");

const posBuild = fs.readFileSync(path.join(__dirname, "..", "..", "scripts", "pos-build.js"), "utf8");
const gerado = path.join(__dirname, "..", "..", "build", "sitemap.xml");

test("o pós-build não escreve priority nem changefreq no sitemap", () => {
  expect(posBuild).not.toMatch(/<priority>|<changefreq>/);
});

// Só vale depois de `npm run build`; sem build, não conta como falha.
(fs.existsSync(gerado) ? test : test.skip)("sitemap.xml gerado tem loc e lastmod, sem priority", () => {
  const xml = fs.readFileSync(gerado, "utf8");
  expect(xml).not.toMatch(/<priority>|<changefreq>/);
  expect(xml).toMatch(/<loc>/);
  expect(xml).toMatch(/<lastmod>/);
});
