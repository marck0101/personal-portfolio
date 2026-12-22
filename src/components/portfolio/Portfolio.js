import React, { useEffect, useState } from "react";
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
const naMesa = [...trabalhos, ...pessoais];
// "no ar" tem campo próprio: o cartão de arquitetura está no ar, mas sem link (cliente não autorizou o nome)
const noAr = naMesa.filter((p) => p.noAr).length;

// Índice "Na mesa agora": nome curto (campo "curto"; sem ele, o título antes do travessão) e situação
const nomeCurto = (p) => p.curto || p.title.split(" — ")[0];
const situacao = (p) => (p.noAr ? "no ar" : p.encerrado ? "fora do ar" : "uso interno");

export default function Portfolio() {
  const { hash } = useLocation();
  const [reto, setReto] = useState(false);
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
        <header className={Style.abertura}>
          <div className={Style.titulo}>
            <h1>Projetos de {info.fullName}</h1>
            <p className={Style.apoio}>
              Sites, sistemas e dashboards que fiz para clientes e para mim. Onde o projeto está no ar, o link leva até ele.
            </p>
            <p className={Style.dado}>
              <span className={Style.numeroGrande}>
                {noAr} de {naMesa.length}
              </span>
              <span className={Style.legenda}>
                projetos no ar
                <br />
                conferi os links em {info.paginas.portfolio.conferido}
              </span>
            </p>
            <button
              type="button"
              className={`btn-secundario ${Style.botao}`}
              aria-pressed={reto}
              onClick={() => setReto((r) => !r)}
            >
              {reto ? "Bagunçar a mesa" : "Arrumar a mesa"}
            </button>
          </div>

          <nav className={Style.indice} aria-labelledby="na-mesa">
            <p id="na-mesa" className={Style.indiceTitulo}>
              Na mesa agora
            </p>
            <ol>
              {naMesa.map((p, i) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>
                    <span className={Style.indiceMeta}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={Style.indiceNome}>{nomeCurto(p)}</span>
                    <span className={Style.indiceMeta}>{situacao(p)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <div className={reto ? Style.reto : undefined}>
          <div className={Style.lista}>
            {trabalhos.map((project, index) => (
              <PortfolioBlock key={project.title} index={index + 1} invertido={index % 2 === 1} {...project} />
            ))}
          </div>

          {pessoais.length > 0 && (
            <section className={Style.pessoais} aria-labelledby="projetos-pessoais">
              <header className={Style.pessoaisCabecalho}>
                <h2 id="projetos-pessoais">Projetos pessoais</h2>
                <p>Feitos por conta própria, fora dos trabalhos de mídia e de site para clientes.</p>
              </header>
              <div className={Style.dupla}>
                {pessoais.map((project, index) => (
                  <PortfolioBlock
                    key={project.title}
                    index={trabalhos.length + index + 1}
                    invertido={index % 2 === 1}
                    compacto
                    {...project}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
        <p className={`rotulo ${Style.wip}`}>Mais projetos em andamento.</p>

        <div className={Style.servicos}>
          <ServiceLinks title={"Minhas áreas de atuação"} />
        </div>
      </main>
    </>
  );
}
