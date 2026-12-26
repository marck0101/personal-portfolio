import React from "react";
import Style from "./Home.module.scss";
import BioItem from "./BioItem";
import SocialIcon from "./SocialIcon";
import { info } from "../../info/Info";
import { Helmet } from "react-helmet-async";
import ServiceLinks from "../services/ServiceLinks";
import { linkEmail } from "../../info/contato";
import { registrarContato } from "../../utils/medicao";

// Método do evento "contact" por rede (só WhatsApp e LinkedIn contam como contato)
const METODO_SOCIAL = { whatsapp: "whatsapp", LinkedIn: "linkedin" };

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{info.paginas.inicio.titulo}</title>
        <meta name="description" content={info.paginas.inicio.descricao} />
        <link rel="canonical" href="https://marck0101.com.br/" />
      </Helmet>
      <main className={`pagina ${Style.hero}`}>
        <figure className={Style.foto}>
          <img
            src={info.photo}
            alt={info.fullName}
            width="600"
            height="600"
            fetchpriority="high"
          />
          <figcaption className="rotulo">
            {info.fullName}, {info.location}
          </figcaption>
        </figure>

        <div className={Style.texto}>
          <p className="rotulo">marketing medido · {info.location}</p>
          <h1 className={Style.nome}>{info.fullName}</h1>
          <h2 className={Style.cargo}>{info.position}.</h2>
          <p className={Style.lead}>
            {info.lead} <strong>{info.tagline}</strong>
          </p>

          <ol className={Style.lista}>
            {info.miniBio.map((bio, index) => (
              <li key={bio.link}>
                <BioItem
                  index={index + 1}
                  text={bio.text}
                  link={bio.link}
                  onClick={bio.contato ? () => registrarContato("whatsapp", bio.contato) : undefined}
                />
              </li>
            ))}
          </ol>
          <p className={Style.alternativa}>
            {info.contato.alternativaEmail}{" "}
            <a href={linkEmail()} onClick={() => registrarContato("email", "home")}>
              {info.email}
            </a>
          </p>

          <nav className={Style.temas} aria-label={info.temasBlog.titulo}>
            <h3 className="rotulo">{info.temasBlog.titulo}</h3>
            <ul>
              {info.temasBlog.itens.map((t) => (
                <li key={t.slug}>
                  <a href={`https://blog.marck0101.com.br/temas/${t.slug}`} target="_blank" rel="noopener noreferrer">
                    {t.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={Style.acoes}>
            <ServiceLinks align={"start"} />
            <div className={Style.sociais}>
              {info.socials.map((social) => (
                <SocialIcon
                  key={social.label}
                  link={social.link}
                  icon={social.icon}
                  label={social.label}
                  onClick={
                    METODO_SOCIAL[social.label]
                      ? () => registrarContato(METODO_SOCIAL[social.label], "sociais")
                      : undefined
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
