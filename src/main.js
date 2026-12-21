/* CSS via <link> in HTML head — evita doppio inject Vite e flash dello skip-link */
import { SITE, formatAddressOneLine } from "./site-info.js";
import { mountSchema } from "./schema.js";
import { mountSampleRadars } from "./sample-radar.js";

const WA =
  SITE.waBase +
  "?text=" +
  encodeURIComponent("Ciao Marco, vorrei prenotare una seduta.");

const NAV = [
  ["/chi-sono/", "Chi sono"],
  ["/osteopatia/", "Osteopatia"],
  ["/valutazione-funzionale/", "Valutazione"],
  ["/return-to-play/", "Return to play"],
  ["/preparazione-atletica/", "Preparazione"],
  ["/problemi/", "Guide"],
  ["/milano-forlanini/", "Sede"],
  ["/contatti/", "Contatti"],
];

function waIcon(size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.15h-.01a9.3 9.3 0 0 1-4.74-1.3l-.34-.2-3.74.98 1-3.64-.22-.37a9.27 9.27 0 0 1-1.42-4.93c0-5.12 4.17-9.29 9.3-9.29a9.24 9.24 0 0 1 9.28 9.29c0 5.12-4.17 9.28-9.28 9.28Zm5.1-6.96c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.19.28-.72.9-.88 1.08-.16.19-.33.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.64-1.54-1.91-.16-.28-.02-.43.12-.57.13-.12.28-.33.42-.49.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.49-.07-.14-.63-1.51-.86-2.07-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1.01 2.71 1.15 2.9c.14.19 1.98 3.02 4.8 4.23 1.79.77 2.3.77 2.72.66.42-.1 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.54-.33Z"/></svg>`;
}

function setMenuOpen(toggle, panel, open) {
  panel.classList.toggle("open", open);
  if (open) panel.removeAttribute("hidden");
  else panel.setAttribute("hidden", "");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
  if (open) {
    // focus after un-hiding so the link is focusable
    requestAnimationFrame(() => panel.querySelector("a")?.focus());
  } else {
    toggle.focus();
  }
}

function mountChrome() {
  const header = document.querySelector("[data-header]");
  const footer = document.querySelector("[data-footer]");
  if (header) {
    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="/" aria-label="${SITE.personName} — home">
          <picture>
            <source type="image/webp" srcset="/images/logo-header.webp" />
            <img class="brand-logo" src="/images/logo-header.png" alt="" width="280" height="66" decoding="async" />
          </picture>
        </a>
        <nav class="nav" aria-label="Principale">
          ${NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
        </nav>
        <div class="header-actions">
          <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp — apre una nuova scheda">${waIcon()}<span class="wa-label" aria-hidden="true">WhatsApp</span></a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Apri menu">Menu</button>
        </div>
      </div>
      <nav class="nav-panel" id="mobile-nav" aria-label="Menu mobile" hidden>
        <div class="container">
          ${NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
        </div>
      </nav>
    `;
    const toggle = header.querySelector(".nav-toggle");
    const panel = header.querySelector(".nav-panel");

    toggle?.addEventListener("click", () => {
      const open = !panel.classList.contains("open");
      setMenuOpen(toggle, panel, open);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        setMenuOpen(toggle, panel, false);
      }
    });
  }

  if (footer) {
    footer.innerHTML = `
      <div class="container footer-grid">
          <div>
            <strong>${SITE.personName}</strong><br />
            ${SITE.jobTitle}<br />
            Studente di Fisioterapia — Alma Mater Europaea<br />
            ${formatAddressOneLine()} · ${SITE.zone}
          </div>
        <div>
          <strong>Contatti</strong><br />
          <a href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp ${SITE.phoneDisplay}</a><br />
          <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a><br />
          <a href="mailto:${SITE.email}">${SITE.email}</a><br />
          ${SITE.transitNote}
        </div>
        <nav aria-label="Pagine nel piè di pagina">
          <strong>Pagine</strong><br />
          <a href="/milano-forlanini/">Sede Forlanini</a> ·
          <a href="/chi-sono/">Chi sono</a> ·
          <a href="/osteopatia/">Osteopatia</a> ·
          <a href="/valutazione-funzionale/">Valutazione</a> ·
          <a href="/return-to-play/">Return to play</a> ·
          <a href="/preparazione-atletica/">Preparazione</a> ·
          <a href="/problemi/">Guide</a> ·
          <a href="/welfare-aziendale/">Welfare Edenred</a> ·
          <a href="/contatti/">Contatti</a> ·
          <a href="/privacy/">Privacy</a> ·
          <a href="#" data-cookie-prefs>Preferenze cookie</a>
        </nav>
      </div>
      <div class="container" style="margin-top:1.25rem">
        P.IVA ${SITE.vat} · Tutti i diritti riservati
      </div>
    `;
  }

  if (!document.querySelector(".wa-float")) {
    const float = document.createElement("a");
    float.className = "wa-float";
    float.href = WA;
    float.target = "_blank";
    float.rel = "noopener noreferrer";
    float.setAttribute("aria-label", "Scrivi su WhatsApp — apre una nuova scheda");
    float.dataset.wa = "float";
    float.innerHTML = waIcon(28);
    document.body.appendChild(float);
  }
}

/** Click ≠ prenotazione: traccia solo l’intento WhatsApp (gtag/dataLayer se presenti). */
function trackWhatsAppClicks() {
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href*="wa.me"]') : null;
      if (!link) return;
      const page = location.pathname || "/";
      const placement = link.dataset.wa || (link.classList.contains("wa-float") ? "float" : link.classList.contains("btn-wa") ? "button" : "text");
      const payload = {
        event: "whatsapp_click",
        page_path: page,
        placement,
      };
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(payload);
      if (typeof window.va === "function") {
        window.va("event", { name: "whatsapp_click", data: { page_path: page, placement } });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          page_path: page,
          placement,
        });
      }
    },
    true,
  );
}

/** Vercel Web Analytics: cookieless, nessun banner necessario. Attivo solo in produzione. */
function mountVercelAnalytics() {
  if (import.meta.env.DEV) return;
  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
  if (document.querySelector('script[src="/_vercel/insights/script.js"]')) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);
}

/* ---------- Google Analytics (tag Google) con consenso cookie ---------- */
const GTAG_ID = "GTM-WHX8WJTH";
const CONSENT_KEY = "mf-cookie-consent"; // "granted" | "denied"

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage non disponibile: la scelta vale solo per questa visita */
  }
}

/** Carica il tag Google solo dopo il consenso esplicito (Garante privacy). */
function loadGoogleTag() {
  if (window.__mfGtagLoaded) return;
  window.__mfGtagLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTAG_ID}`;
  document.head.appendChild(script);
}

function showCookieBanner() {
  if (document.querySelector(".cookie-banner")) return;
  const banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-live", "polite");
  banner.setAttribute("aria-label", "Preferenze cookie");
  banner.innerHTML = `
    <p>
      Uso cookie di statistica (Google Analytics) per capire come viene usato il sito.
      Li attivo solo se accetti. <a href="/privacy/">Privacy</a>
    </p>
    <div class="cookie-banner__actions">
      <button type="button" class="btn btn-outline" data-consent="denied">Rifiuta</button>
      <button type="button" class="btn btn-primary" data-consent="granted">Accetta</button>
    </div>`;
  banner.addEventListener("click", (event) => {
    const btn = event.target instanceof Element ? event.target.closest("[data-consent]") : null;
    if (!btn) return;
    const value = btn.getAttribute("data-consent");
    saveConsent(value);
    banner.remove();
    if (value === "granted") loadGoogleTag();
    else if (window.__mfGtagLoaded) location.reload();
  });
  document.body.appendChild(banner);
}

function mountCookieConsent() {
  const choice = readConsent();
  if (choice === "granted") loadGoogleTag();
  else if (choice !== "denied") showCookieBanner();
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("[data-cookie-prefs]") : null;
    if (!link) return;
    event.preventDefault();
    showCookieBanner();
  });
}

mountVercelAnalytics();
mountChrome();
mountCookieConsent();
trackWhatsAppClicks();
mountSchema();
mountSampleRadars();

export { WA, SITE };
