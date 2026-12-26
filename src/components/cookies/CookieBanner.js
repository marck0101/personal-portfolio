import React, { useState, useEffect } from "react";
import Style from "./CookieBanner.module.scss";
import { aceiteUnicoLigado, readConsent, revokeConsent, writeConsent } from "../../utils/consentimentoUnico";

// "Preferências de cookies" no rodapé (só com o aceite único) reabre o banner
export const EVENTO_PREFERENCIAS = "cookie-preferences";
export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(EVENTO_PREFERENCIAS));
}

function abrirPolitica() {
  document.getElementById("privacy-policy-modal").showModal();
}

// Aceite único dos quatro sites (REACT_APP_CONSENT_SHARED=1): cookie m0101_consent em .marck0101.com.br,
// texto igual no blog, no catálogo e na LP, Recusar e Aceitar com o mesmo peso e só análise (sem anúncios).
function BannerAceiteUnico() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!readConsent()) setVisible(true);
    const abrir = () => setVisible(true);
    window.addEventListener(EVENTO_PREFERENCIAS, abrir);
    return () => window.removeEventListener(EVENTO_PREFERENCIAS, abrir);
  }, []);

  function aceitar() {
    writeConsent({ analytics: true });
    setVisible(false);
    if (typeof window.enableAnalytics === "function") window.enableAnalytics();
  }

  function recusar() {
    revokeConsent();
    setVisible(false);
    if (typeof window.disableAnalytics === "function") window.disableAnalytics();
  }

  if (!visible) return null;

  return (
    <div className={Style.banner} role="dialog" aria-label="Aviso de cookies">
      <div className={Style.content}>
        <p className={Style.text}>
          <strong>Posso medir as visitas?</strong> Uso Google Analytics e Microsoft Clarity só para análise, sem
          anúncios. A escolha vale para os quatro endereços: marck0101.com.br, blog.marck0101.com.br,
          servicos.marck0101.com.br e lp.marck0101.com.br. Para mudar depois, use &quot;Preferências de cookies&quot; no
          rodapé de qualquer um deles. Detalhes na{" "}
          <button className={Style.policyLink} onClick={abrirPolitica}>
            Política de Privacidade
          </button>
          .
        </p>
        <div className={Style.actions}>
          <button className="btn-secundario" onClick={recusar}>
            Recusar
          </button>
          <button className="btn-secundario" onClick={aceitar}>
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CookieBanner() {
  if (aceiteUnicoLigado()) return <BannerAceiteUnico />;
  return <CookieBannerLocal />;
}

function CookieBannerLocal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookieConsent")) {
      setVisible(true);
    }
  }, []);

  function acceptAll() {
    localStorage.setItem("cookieConsent", "all");
    setVisible(false);
    if (typeof window.enableAnalytics === "function") {
      window.enableAnalytics();
    }
  }

  function acceptEssential() {
    localStorage.setItem("cookieConsent", "essential");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className={Style.banner} role="dialog" aria-label="Aviso de cookies">
      <div className={Style.content}>
        <p className={Style.text}>
          Uso cookies para medir as visitas deste site (Google Analytics,
          Microsoft Clarity e Meta Pixel). Você escolhe: aceitar todos ou só os
          essenciais para o site funcionar.{" "}
          <button className={Style.policyLink} onClick={() => document.getElementById("privacy-policy-modal").showModal()}>
            Política de Privacidade
          </button>
          .
        </p>
        <div className={Style.actions}>
          <button className="btn-secundario" onClick={acceptEssential}>
            Só essenciais
          </button>
          <button className="btn-primario" onClick={acceptAll}>
            Aceitar todos
          </button>
        </div>
      </div>
    </div>
  );
}
