import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaWhatsapp, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { info } from "../../info/Info";
import { linkEmail, linkWhatsApp } from "../../info/contato";
import { registrarContato } from "../../utils/medicao";
import Style from "./ServicePage.module.scss";

const SITE = "https://marck0101.com.br";

function pageSchema(service) {
  const url = `${SITE}${service.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: service.seoTitle,
        description: service.seoDescription,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: service.eyebrow, item: url },
        ],
      },
    ],
  };
}

const linkedin = info.socials.find((s) => s.label === "LinkedIn")?.link;

export default function ServicePage({ service }) {
  // Chaves de conteudo.json "contato.itens": dão a mensagem, o ref, page_type e link_location
  const { topo, fim } = service.contato;
  return (
    <>
      <Helmet>
        <title>{service.seoTitle}</title>
        <meta name="description" content={service.seoDescription} />
        <link rel="canonical" href={`${SITE}${service.path}`} />
        <script type="application/ld+json">{JSON.stringify(pageSchema(service))}</script>
      </Helmet>

      <main className={`pagina ${Style.page}`}>
        <header className="cabecalho">
          <p className="rotulo">
            <Link to="/" className={Style.crumb}>início</Link> / {service.eyebrow.toLowerCase()}
          </p>
          {/* O h1 traz nome + profissão: é exatamente o que se busca no Google */}
          <h1 className={Style.title}>
            {info.fullName}
            <span className={Style.titleRole}> — {service.eyebrow}</span>
          </h1>
          <p className={Style.tagline}>{service.title}</p>
          <p className="apoio">{service.lead}</p>
          {/* Pedido de contato já no cabeçalho: antes os botões só apareciam no fim da página.
              Único .btn-primario do bloco (o do fim fica no bloco "Quer conversar"). */}
          <div className={Style.heroCta}>
            <a
              href={linkWhatsApp(topo)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primario"
              data-contato={topo}
              onClick={() => registrarContato("whatsapp", topo)}
            >
              <FaWhatsapp aria-hidden="true" /> {info.contato.botaoTopo}
            </a>
            <p className={Style.heroApoio}>{info.contato.apoioTopo}</p>
          </div>
        </header>

        <section className={Style.grid}>
          {service.sections.map((section) => (
            <div key={section.title} className={Style.card}>
              <h2 className={Style.cardTitle}>{section.title}</h2>
              <ul className={Style.list}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {service.results && (
          <section className={Style.block}>
            <h2 className={Style.blockTitle}>{service.results.title}</h2>
            <div className={Style.results}>
              {service.results.items.map((r) => (
                <div key={r.segment} className={Style.result}>
                  <span className="rotulo">{r.segment}</span>
                  <strong className={`dado ${Style.resultValue}`}>{r.value}</strong>
                  <span className={Style.resultDetail}>{r.detail}</span>
                </div>
              ))}
            </div>
            {service.results.note && <p className={Style.note}>{service.results.note}</p>}
          </section>
        )}

        {service.certifications && (
          <section className={Style.block}>
            <h2 className={Style.blockTitle}>Certificações</h2>
            <ul className={Style.list}>
              {service.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        )}

        {service.projects && (
          <section className={Style.block}>
            <h2 className={Style.blockTitle}>{service.projects.title}</h2>
            <ul className={Style.projects}>
              {service.projects.items.map((p) => (
                <li key={p.name}>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className={Style.projectName}>
                      {p.name} ↗
                    </a>
                  ) : (
                    <span className={Style.projectName}>{p.name}</span>
                  )}
                  <span className={Style.resultDetail}>{p.detail}</span>
                </li>
              ))}
            </ul>
            <Link to={service.projects.more.to} className={Style.textLink}>
              {service.projects.more.text} →
            </Link>
          </section>
        )}

        {service.catalogo && (
          <section className={Style.block} aria-labelledby={`catalogo-${service.path.slice(1)}`}>
            <h2 className={Style.blockTitle} id={`catalogo-${service.path.slice(1)}`}>
              {service.catalogo.title}
            </h2>
            <ul className={Style.projects}>
              {service.catalogo.items.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className={Style.projectName}>
                    {c.text} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`${Style.block} ${Style.cta}`}>
          <h2 className={Style.blockTitle}>Quer conversar sobre o seu caso?</h2>
          <p className={Style.ctaText}>Respondo por WhatsApp, e-mail ou LinkedIn.</p>
          <div className={Style.ctaButtons}>
            <a
              href={linkWhatsApp(fim)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primario"
              data-contato={fim}
              onClick={() => registrarContato("whatsapp", fim)}
            >
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
            <a href={linkEmail()} className="btn-secundario" onClick={() => registrarContato("email", fim)}>
              <FaEnvelope aria-hidden="true" /> E-mail
            </a>
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secundario"
                onClick={() => registrarContato("linkedin", fim)}
              >
                <FaLinkedin aria-hidden="true" /> LinkedIn
              </a>
            )}
          </div>
          <div className={Style.related}>
            <Link to={service.related.to} className={Style.textLink}>
              {service.related.text} →
            </Link>
            <a href={service.article.href} target="_blank" rel="noopener noreferrer" className={Style.textLink}>
              {service.article.text} ↗
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
