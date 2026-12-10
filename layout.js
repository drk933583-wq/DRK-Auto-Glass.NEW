/* =========================================================
   Shared header + footer for every page.
   Each page has:  <header data-layout="header"></header>
                   <footer data-layout="footer"></footer>
   and <body data-page="home|locations|faq|contact|..."> so the
   current nav link is highlighted.
   Edit the nav here once and it updates on all pages.
   ========================================================= */
window.DK = window.DK || {};

// hidden: true removes a page from the header and footer menus
// (the page itself still works if someone has the link)
DK.nav = [
  { page: "home",      href: "index.html",     key: "navHome" },
  { page: "locations", href: "locations.html", key: "navLocations" },
  { page: "faq",       href: "faq.html",       key: "navFaq" },
  { page: "contact",   href: "contact.html",   key: "navContact", hidden: true }
].filter((n) => !n.hidden);

DK.icons = {
  phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  whatsapp: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5 4.8 16A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.5c0 3.2 3.3 6.5 6.5 6.5l1-1.6-2-1.1-1 .9a5 5 0 0 1-2.3-2.3l.9-1-1.1-2z"/></svg>',
  facebook: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 8H17V4.5h-2.5c-2.5 0-4.5 2-4.5 4.5v2H7.5v3.5H10V21h3.5v-6.5H16l.6-3.5h-3.1V9c0-.6.4-1 1-1z"/></svg>',
  instagram: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></svg>',
  tiktok: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3.5c.5 2.7 2.3 4.4 5 4.7"/></svg>',
  youtube: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/></svg>',
  arrow: '<svg class="icon-flip" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

(function () {
  const page = document.body.dataset.page || "";
  const I = DK.icons;

  const navLinks = DK.nav.map((n) =>
    `<a class="site-nav__link" href="${n.href}" data-i18n="${n.key}"${n.page === page ? ' aria-current="page"' : ""}></a>`
  ).join("");

  const header = document.querySelector('[data-layout="header"]');
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
    <div class="container site-header__inner">
      <a class="brand" href="index.html" aria-label="DR. Khaled Autoglass">
        <img src="assets/img/logo.svg" alt="DR. Khaled Autoglass" width="900" height="450">
      </a>

      <nav class="site-nav" id="site-nav" data-i18n-attr="aria-label:navLabel">
        ${navLinks}
      </nav>

      <div class="header-actions">
        <!-- Language switch: only the OTHER language is shown (i18n.js hides the current one) -->
        <div class="lang-switch">
          <button type="button" data-set-lang="ar" lang="ar" aria-label="التحويل للعربي">
            <svg class="flag" viewBox="0 0 22 22" aria-hidden="true"><rect width="22" height="7.34" fill="#CE1126"/><rect y="7.33" width="22" height="7.34" fill="#fff"/><rect y="14.66" width="22" height="7.34" fill="#111"/><path d="M11 8.6 12.6 9.6 12.2 12.6 11 13.4 9.8 12.6 9.4 9.6Z" fill="#C09300"/></svg>
            <span class="lang-switch__text">عربي</span>
          </button>
          <button type="button" data-set-lang="en" lang="en" aria-label="Switch to English" hidden>
            <svg class="flag" viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#012169"/><path d="M0 0 60 60M60 0 0 60" stroke="#fff" stroke-width="12"/><path d="M0 0 60 60M60 0 0 60" stroke="#C8102E" stroke-width="4"/><path d="M30 0v60M0 30h60" stroke="#fff" stroke-width="18"/><path d="M30 0v60M0 30h60" stroke="#C8102E" stroke-width="10"/></svg>
            <span class="lang-switch__text">English</span>
          </button>
        </div>

        <a class="hotline" href="tel:" data-hotline>
          <span class="hotline__icon">${I.phone}</span>
          <span class="hotline__text">
            <span class="visually-hidden" data-i18n="callCenter"></span>
            <span dir="ltr" data-hotline-text></span>
          </span>
        </a>

        <button type="button" class="menu-toggle" aria-controls="site-nav" aria-expanded="false" data-i18n-attr="aria-label:menu">
          <span class="menu-toggle__open">${I.menu}</span>
          <span class="menu-toggle__close">${I.close}</span>
        </button>
      </div>
    </div>`;
  }

  const footer = document.querySelector('[data-layout="footer"]');
  if (footer) {
    footer.className = "site-footer";
    const socials = ["facebook", "instagram", "tiktok", "youtube", "whatsapp"].map((s) =>
      `<a data-social="${s}" href="#" target="_blank" rel="noopener" aria-label="${s === "youtube" ? "YouTube" : s === "tiktok" ? "TikTok" : s === "whatsapp" ? "WhatsApp" : s.charAt(0).toUpperCase() + s.slice(1)}">${I[s]}</a>`
    ).join("");
    footer.innerHTML = `
    <div class="container site-footer__inner">
      <div class="site-footer__meta">
        <nav class="legal-nav" data-i18n-attr="aria-label:legalNav">
          ${DK.nav.map((n) => `<a href="${n.href}" data-i18n="${n.key}"></a>`).join("")}
          <a href="terms.html" data-i18n="terms"></a>
          <a href="privacy.html" data-i18n="privacy"></a>
        </nav>
      </div>
      <div class="socials">${socials}</div>
    </div>`;
  }
})();
