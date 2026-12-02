/*
 * Entidade única de marck0101 (P-20261201-09, item 2): o mesmo negócio, a mesma pessoa e o mesmo
 * telefone nos 4 sites (blog, portfólio, catálogo e LP). Mexeu aqui? Replique nos outros 3 repos
 * (cada um tem o seu módulo de entidade) e rode o teste de entidade de cada um.
 * Decisão do Marcos (01/12/2026): Perfil da Empresa só com área de atendimento, SEM endereço
 * público. Por isso o negócio não tem address; a localização vai em areaServed.
 *
 * Usado pelo pós-build (scripts/pos-build.js) e pelo teste src/info/entidade.test.js.
 * O negócio também está escrito à mão no JSON-LD estático de public/index.html: o teste compara
 * os dois e quebra se um mudar sem o outro.
 */
const fs = require("fs");
const path = require("path");

const C = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "src", "info", "conteudo.json"), "utf8"));

const PORTFOLIO_URL = `${C.site}/`;
const SERVICES_SITE_URL = "https://servicos.marck0101.com.br/";
const BLOG_URL = "https://blog.marck0101.com.br/";

const PERSON_ID = `${C.site}/#person`;
const NEGOCIO_ID = `${C.site}/#negocio`;

const NEGOCIO_NOME = "marck0101";
// Mesmo número do WhatsApp do site (conteudo.json), em formato E.164
const NEGOCIO_TELEFONE = `+${C.whatsapp}`;
// Texto exato do Perfil da Empresa para a área de atuação (rodapé): fica em conteudo.json (areaAtuacao)
const AREA_ATUACAO_TEXTO = C.areaAtuacao;

const AREA_SERVIDA = [
  { "@type": "City", name: "Santa Rosa", containedInPlace: { "@type": "State", name: "Rio Grande do Sul" } },
  { "@type": "AdministrativeArea", name: "Região noroeste do Rio Grande do Sul" },
  { "@type": "Country", name: "Brasil" },
];

// Link público do Perfil da Empresa (Google). AINDA NÃO CHEGOU: vazio, não entra no sameAs.
// Quando o Marcos mandar, é só preencher esta linha (ex.: "https://g.page/...") nos 4 repos.
const PERFIL_EMPRESA_URL = "";
const perfil = PERFIL_EMPRESA_URL ? [PERFIL_EMPRESA_URL] : [];

// Mesma lista nos 4 sites, na mesma ordem
const PESSOA_SAME_AS = [
  "https://www.linkedin.com/in/marcos-henrique-corr%C3%AAa-618392209/",
  "https://github.com/marck0101",
  PORTFOLIO_URL,
  BLOG_URL,
  SERVICES_SITE_URL,
  ...perfil,
];

const NEGOCIO = {
  "@type": "ProfessionalService",
  "@id": NEGOCIO_ID,
  name: NEGOCIO_NOME,
  url: SERVICES_SITE_URL,
  telephone: NEGOCIO_TELEFONE,
  areaServed: AREA_SERVIDA,
  founder: { "@id": PERSON_ID },
  ...(perfil.length ? { sameAs: perfil } : {}),
};

// Service do portfólio: o prestador é o negócio (recomendação aceita como padrão; ver PR)
function servicoSchema(s, tipo) {
  return {
    "@type": "Service",
    "@id": `${C.site}${s.path}#servico`,
    name: s.eyebrow,
    serviceType: tipo,
    description: s.seoDescription,
    provider: { "@id": NEGOCIO_ID },
    areaServed: AREA_SERVIDA,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${C.site}${s.path}`,
      availableLanguage: "Portuguese",
    },
  };
}

module.exports = {
  PERSON_ID,
  NEGOCIO_ID,
  NEGOCIO_NOME,
  NEGOCIO_TELEFONE,
  AREA_ATUACAO_TEXTO,
  AREA_SERVIDA,
  PERFIL_EMPRESA_URL,
  PESSOA_SAME_AS,
  NEGOCIO,
  servicoSchema,
};
