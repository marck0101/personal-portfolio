import React from "react";
import { NavLink } from "react-router-dom";
import Style from "./Navbar.module.scss";
import Logo from "./Logo";
import Toggler from "./home/Toggler";
import SkinToggle from "./SkinToggle";
import { info } from "../info/Info";

// Menu aprovado em 14/12/2026: Gestor de tráfego, Serviços, Blog, Sobre.
// Programador e Portfólio ficam como páginas secundárias (rodapé e áreas de atuação).
const links = [{ name: "Gestor de tráfego", to: "/gestor-de-trafego" }];
const linksFinais = [{ name: "Sobre", to: "/about" }];

function itemDoMenu(link) {
  return (
    <li key={link.to}>
      <NavLink
        to={link.to}
        end
        className={({ isActive }) => `skin-link ${Style.link}${isActive ? ` ${Style.active}` : ""}`}
      >
        {link.name}
      </NavLink>
    </li>
  );
}

// skin-header, skin-nav e skin-link: ganchos dos estilos de época (styles/temas-epoca.scss)
export default function Navbar({ darkMode, handleClick, estilo, onEstilo }) {
  return (
    <header className={`skin-header ${Style.header}`}>
      <nav className={Style.nav} aria-label="Principal">
        <Logo />
        <ul className={`skin-nav ${Style.links}`}>
          {links.map(itemDoMenu)}
          <li>
            <a href={info.servicosUrl} className={`skin-link ${Style.link}`}>
              Serviços
            </a>
          </li>
          <li>
            <a href={info.blogUrl} className={`skin-link ${Style.link}`}>
              Blog
            </a>
          </li>
          {linksFinais.map(itemDoMenu)}
        </ul>
        {/* Fora da lista: no celular os botões ficam ao lado do logo, e os links na linha de baixo */}
        <div className={Style.botoes}>
          <SkinToggle estilo={estilo} onChange={onEstilo} />
          {/* Jornal e Terminal têm a cor da época: o claro/escuro só aparece no visual atual */}
          {estilo === "atual" && <Toggler darkMode={darkMode} handleClick={handleClick} />}
        </div>
      </nav>
    </header>
  );
}
