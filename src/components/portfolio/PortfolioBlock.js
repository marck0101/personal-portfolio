import React from "react";
import { FaRegImage } from "react-icons/fa";
import Style from "./PortfolioBlock.module.scss";

// Cartão no estilo "Caderno de testes" (proposta de 17/12/2026, Figma Brand Identity, pág. 03):
// print colado com fita e levemente girado, um bilhete com seta e o texto ao lado, sempre reto.
// O giro vem do JSON ("giro", em graus, até 1,6) e é zerado pelo botão "Arrumar a mesa" (.reto no grid).
// Números 01, 02… em mono, sem "fig." (BRAND.md §5: numeração de figura só em PDF impresso).

function Seta() {
  return (
    <svg className={Style.seta} width="58" height="46" viewBox="0 0 58 46" aria-hidden="true" focusable="false">
      <path
        d="M54 40C36 43 16 36 10 9M10 9C8 13 5 17 2 19M10 9C13 13 17 16 21 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PortfolioBlock({
  id,
  alt,
  index,
  image,
  live,
  source,
  encerrado,
  semLink = "Projeto interno, sem link público.",
  semImagem = "imagem em breve",
  title,
  description,
  nota,
  giro = 0,
  proporcao = [16, 10],
  fita,
  destaques = [],
  comoFoi = [],
  stack = [],
  invertido = false,
  compacto = false,
}) {
  const numero = String(index).padStart(2, "0");
  // Cada print na proporção dele (campo "proporcao": [largura, altura]); width/height do <img> acompanham, sem salto de layout
  const [pw, ph] = proporcao;
  const altura = Math.round((559 * ph) / pw);
  // Fita: posição por cartão (campo "fita": { "left": "38px" } ou { "right": "44px" })
  const estiloPrint = { "--giro": `${giro}deg`, "--proporcao": `${pw} / ${ph}` };
  if (fita && fita.left) estiloPrint["--fita-esq"] = fita.left;
  if (fita && fita.right) {
    estiloPrint["--fita-esq"] = "auto";
    estiloPrint["--fita-dir"] = fita.right;
  }
  const Titulo = compacto ? "h3" : "h2";
  const classes = [Style.card, invertido && Style.invertido, compacto && Style.compacto].filter(Boolean).join(" ");

  return (
    <article className={classes} id={id}>
      <div className={Style.mesa}>
        <div className={Style.print} style={estiloPrint}>
          {image ? (
            <img
              src={image}
              alt={alt || `Tela do projeto ${title}`}
              className={Style.image}
              // 1º cartão aparece na dobra do celular e é o LCP de /portfolio: sem lazy e com prioridade
              loading={index === 1 ? "eager" : "lazy"}
              fetchpriority={index === 1 ? "high" : undefined}
              decoding="async"
              width="559"
              height={altura}
            />
          ) : (
            <div className={Style.placeholder}>
              <FaRegImage size={32} aria-hidden="true" />
              <span className="rotulo">{semImagem}</span>
            </div>
          )}
        </div>
        {nota && (
          <p className={Style.bilhete}>
            <Seta />
            <span>{nota}</span>
          </p>
        )}
      </div>

      <div className={Style.corpo}>
        <p className="rotulo">
          <span className={Style.numero}>{numero}</span>
          {stack.length > 0 && ` · ${stack.join(" · ")}`}
        </p>
        <Titulo className={Style.titulo}>{title}</Titulo>
        {description && <p className={Style.description}>{description}</p>}
        {destaques.length > 0 && (
          <ul className={Style.destaques}>
            {destaques.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        {comoFoi.length > 0 && (
          <div className={Style.comoFoi}>
            <p className="rotulo">Como foi feito</p>
            <ul>
              {comoFoi.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.text} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={Style.links}>
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer">
              Ver o projeto no ar ↗
            </a>
          )}
          {source && (
            <a href={source} target="_blank" rel="noopener noreferrer">
              Ver o código ↗
            </a>
          )}
          {encerrado && <span className={Style.semLink}>{encerrado}</span>}
          {!live && !source && !encerrado && <span className={Style.semLink}>{semLink}</span>}
        </div>
      </div>
    </article>
  );
}

export default PortfolioBlock;
