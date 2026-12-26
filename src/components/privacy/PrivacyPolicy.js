import React from "react";
import Style from "./PrivacyPolicy.module.scss";
import { aceiteUnicoLigado } from "../../utils/consentimentoUnico";

// Aceite único dos quatro sites (só com REACT_APP_CONSENT_SHARED=1). Texto igual ao do blog,
// do catálogo e da LP; o último parágrafo é só deste site.
function SecaoAceiteUnico() {
  return (
    <section id="aceite-unico">
      <h3>7. Aceite único nos quatro endereços</h3>
      <p>
        Os quatro endereços de Marcos Henrique Corrêa usam um aceite só: <strong>marck0101.com.br</strong> (e www),{" "}
        <strong>blog.marck0101.com.br</strong>, <strong>servicos.marck0101.com.br</strong> e{" "}
        <strong>lp.marck0101.com.br</strong>. A escolha feita no aviso de cookies de qualquer um deles vale para todos.
      </p>
      <p>
        <strong>O que é medido com o seu aceite:</strong> visitas, páginas vistas, de onde você veio e cliques nos
        botões, pelo Google Analytics 4; cliques, rolagem e gravações da navegação (mapas de calor), pelo Microsoft
        Clarity. É só análise: nenhum cookie de anúncio é liberado, nem com o aceite. Sem resposta ou se você recusar,
        nada disso é carregado.
      </p>
      <p>
        <strong>Como a escolha é guardada:</strong> no cookie <code>m0101_consent</code>, do domínio{" "}
        <code>.marck0101.com.br</code>, por até 6 meses. Ele guarda só a versão, a data da escolha e sim ou não para
        análise, nada que identifique você. Depois de 6 meses o aviso aparece de novo.
      </p>
      <p>
        <strong>Como revogar:</strong> use <em>Preferências de cookies</em> no rodapé de qualquer um dos quatro
        endereços e escolha Recusar. A recusa vale para todos e a medição para na hora. Para apagar cookies já criados
        (como <code>_ga</code>), limpe os dados do site nas configurações do navegador.
      </p>
      <p>
        Neste site, com o aceite único, o Meta Pixel e as tags de anúncio do Google citados acima não são liberados, e
        os botões do aviso são &ldquo;Recusar&rdquo; e &ldquo;Aceitar&rdquo; (no lugar de &ldquo;Só essenciais&rdquo; e
        &ldquo;Aceitar todos&rdquo;).
      </p>
    </section>
  );
}

export default function PrivacyPolicy() {
  function close() {
    document.getElementById("privacy-policy-modal").close();
  }

  return (
    <dialog id="privacy-policy-modal" className={Style.modal}>
      <div className={Style.container}>
        <div className={Style.header}>
          <h2>Política de Privacidade</h2>
          <button className={Style.closeBtn} onClick={close} aria-label="Fechar">
            ✕
          </button>
        </div>

        <div className={Style.body}>
          <p><strong>Vigência:</strong> 3 de junho de 2026</p>
          <p><strong>Responsável:</strong> Marcos Henrique Corrêa — <a href="mailto:marck.mhc@gmail.com">marck.mhc@gmail.com</a></p>

          <h3>1. Quais dados são coletados</h3>
          <p>
            Este site coleta dados de navegação de forma anônima, como páginas visitadas,
            tempo de permanência, cliques e origem do acesso. Nenhum dado pessoal
            identificável (nome, e-mail, CPF) é coletado automaticamente.
          </p>

          <h3>2. Para que são usados</h3>
          <p>
            Os dados são usados exclusivamente para análise de desempenho do site e
            melhoria da experiência do usuário. Não são vendidos, compartilhados ou
            usados para publicidade direcionada sem consentimento.
          </p>

          <h3>3. Ferramentas utilizadas</h3>
          <ul>
            <li>
              <strong>Google Analytics 4 (via Google Tag Manager):</strong> analisa tráfego,
              sessões e comportamento de navegação. Dados retidos por 14 meses.{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                Política do Google
              </a>.
            </li>
            <li>
              <strong>Microsoft Clarity:</strong> gravação de sessões e mapas de calor
              para análise de usabilidade. Dados retidos por 13 meses.{" "}
              <a href="https://privacy.microsoft.com/pt-br/privacystatement" target="_blank" rel="noopener noreferrer">
                Política da Microsoft
              </a>.
            </li>
            <li>
              <strong>Meta Pixel (Facebook):</strong> mede conversões e permite remarketing
              no Facebook/Instagram. Dados retidos conforme política da Meta.{" "}
              <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
                Política da Meta
              </a>.
            </li>
          </ul>

          <h3>4. Cookies</h3>
          <p>
            Utilizamos cookies de sessão e de persistência para manter preferências
            (como modo escuro) e para as ferramentas de análise acima. Você pode
            recusar os cookies analíticos clicando em <em>"Só essenciais"</em> no banner
            de consentimento.
          </p>

          <h3>5. Seus direitos (LGPD — Lei 13.709/2018)</h3>
          <ul>
            <li>Confirmar a existência de tratamento de dados</li>
            <li>Solicitar acesso aos dados coletados</li>
            <li>Solicitar correção de dados incompletos ou desatualizados</li>
            <li>Solicitar exclusão dos dados</li>
            <li>Revogar consentimento a qualquer momento</li>
          </ul>
          <p>
            Para exercer qualquer direito, entre em contato:{" "}
            <a href="mailto:marck.mhc@gmail.com">marck.mhc@gmail.com</a>
          </p>

          <h3>6. Revogação de consentimento</h3>
          <p>
            Para revogar o consentimento dado anteriormente, limpe os dados do site
            nas configurações do seu navegador ou entre em contato pelo e-mail acima.
          </p>

          {aceiteUnicoLigado() && <SecaoAceiteUnico />}
        </div>

        <div className={Style.footer}>
          <button className="btn-primario" onClick={close}>
            Fechar
          </button>
        </div>
      </div>
    </dialog>
  );
}
