import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PortfolioBlock from "./PortfolioBlock";
import { info } from "../../info/Info";
import { Helmet } from "react-helmet-async";
import Style from "./Portfolio.module.scss";
import ServiceLinks from "../services/ServiceLinks";

// Numa SPA o navegador não rola até #id quando a rota monta: faz isso aqui.
// Sem hash, não faz nada. Com hash de cartão que não existe, também não.
export function rolarParaHash(hash, doc = document) {
  const id = decodeURIComponent((hash || "").replace(/^#/, ""));
  if (!id) return false;
  const alvo = doc.getElementById(id);
  if (!alvo) return false;
  alvo.scrollIntoView({ block: "start" });
  return true;
}

// Trabalhos de mídia e de site primeiro; os projetos pessoais (campo "pessoal" no JSON) vêm abaixo.
const trabalhos = info.portfolio.filter((p) => !p.pessoal);
const pessoais = info.portfolio.filter((p) => p.pessoal);

export default function Portfolio() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    // um tick depois do primeiro desenho, para o grid já existir
    const t = setTimeout(() => rolarParaHash(hash), 0);
    return () => clearTimeout(t);
  }, [hash]);
  return (
    <>
      <Helmet>
        <title>{info.paginas.portfolio.titulo}</title>
        <meta name="description" content={info.paginas.portfolio.descricao} />
        <link rel="canonical" href="https://marck0101.com.br/portfolio" />
      </Helmet>
      <main className="pagina">
        <header className="cabecalho">
          <p className="rotulo">portfólio · {info.portfolio.length} projetos</p>
          <h1>Projetos de {info.fullName}</h1>
          <p className="apoio">
            Sites, sistemas e dashboards que fiz para clientes e para mim. Onde o projeto está no ar, o link leva até ele.
          </p>
        </header>

        <div className={Style.grid}>
          {trabalhos.map((project, index) => (
            <PortfolioBlock key={project.title} index={index + 1} {...project} />
          ))}
        </div>

        {pessoais.length > 0 && (
          <section aria-labelledby="projetos-pessoais">
            <header className="cabecalho">
              <h2 id="projetos-pessoais">Projetos pessoais</h2>
              <p className="apoio">Feitos por conta própria, fora dos trabalhos de mídia e de site para clientes.</p>
            </header>
            <div className={Style.grid}>
              {pessoais.map((project, index) => (
                <PortfolioBlock key={project.title} index={trabalhos.length + index + 1} {...project} />
              ))}
            </div>
          </section>
        )}
        <p className={`rotulo ${Style.wip}`}>Mais projetos em andamento.</p>

        <div className={Style.servicos}>
          <ServiceLinks title={"Minhas áreas de atuação"} />
        </div>
      </main>
    </>
  );
}
