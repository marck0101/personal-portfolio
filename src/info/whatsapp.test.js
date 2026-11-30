import fs from "fs";
import path from "path";
import conteudo from "./conteudo.json";
import { info } from "./Info";

const NUMERO = "5555996337049";
const RAIZ = path.resolve(__dirname, "..", "..");

function arquivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return arquivos(p);
    return /\.(js|jsx|ts|tsx|json|html|txt|xml|scss|css|md)$/.test(e.name) ? [p] : [];
  });
}

describe("número de WhatsApp (fonte única)", () => {
  test("conteudo.json tem o número correto", () => {
    expect(conteudo.whatsapp).toBe(NUMERO);
    expect(conteudo.telefoneExibicao).toBe("(55) 99633-7049");
  });

  test("link social do WhatsApp é montado a partir do número único", () => {
    const social = info.socials.find((s) => s.label === "whatsapp");
    expect(social.link.startsWith(`https://wa.me/${NUMERO}?`)).toBe(true);
  });

  test("nenhum arquivo de src/ ou public/ tem o número antigo", () => {
    const achados = [...arquivos(path.join(RAIZ, "src")), ...arquivos(path.join(RAIZ, "public"))]
      .filter((f) => !f.endsWith("whatsapp.test.js"))
      .filter((f) => /963370494|96337-0494/.test(fs.readFileSync(f, "utf8")));
    expect(achados).toEqual([]);
  });

  test("telephone do JSON-LD em public/index.html bate com conteudo.json", () => {
    const html = fs.readFileSync(path.join(RAIZ, "public", "index.html"), "utf8");
    const m = html.match(/"telephone":\s*"([^"]+)"/);
    expect(m).not.toBeNull();
    expect(m[1].replace(/\D/g, "")).toBe(conteudo.whatsapp);
    expect(m[1]).toBe("+55 55 99633-7049");
  });
});
