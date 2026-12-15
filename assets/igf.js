/* =========================================================
   IGF Argentina — script compartido
   - Encabezado y pie comunes a todas las páginas (se editan acá, una sola vez)
   - Modo oscuro (recuerda la elección; por defecto respeta el sistema)
   - Idiomas ES / EN / PT (textos en assets/i18n.js)
   ========================================================= */
(function () {
  'use strict';

  var EMAIL = 'argentinaigf@gmail.com';

  // Logos de la nueva marca: se cargan desde la raíz del repositorio de GitHub por su nombre.
  var LOGOS = {
    imagoBlanco: 'imagotipo%20blanco%201.png',
    descBlanco: 'imagotipo%20%2B%20descripotr%20blanco%201.png'
  };

  var I18N = window.IGF_I18N || { es: {}, en: {}, pt: {} };
  var LANGS = ['es', 'en', 'pt'];
  var page = document.body.getAttribute('data-page') || 'home';
  var home = page === 'home' ? '' : 'index.html';

  /* ---------- Idioma ---------- */
  function getLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem('igf-lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    return 'es';
  }
  var lang = getLang();

  function t(key) {
    var d = I18N[lang] || {};
    if (d[key] != null) return d[key];
    return (I18N.es && I18N.es[key] != null) ? I18N.es[key] : null;
  }

  function applyLang(newLang) {
    lang = newLang;
    try { localStorage.setItem('igf-lang', lang); } catch (e) {}
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.dataset.i18nEs == null) el.dataset.i18nEs = el.innerHTML;
      var key = el.getAttribute('data-i18n');
      var val = lang === 'es' ? (I18N.es[key] != null ? I18N.es[key] : el.dataset.i18nEs) : t(key);
      el.innerHTML = val != null ? val : el.dataset.i18nEs;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); var attr = p[0].trim(); var key = (p[1] || '').trim();
        if (!attr || !key) return;
        var store = 'i18nEs_' + attr.replace(/[^a-z]/gi, '');
        if (el.dataset[store] == null) el.dataset[store] = el.getAttribute(attr) || '';
        var val = lang === 'es' ? (I18N.es[key] != null ? I18N.es[key] : el.dataset[store]) : t(key);
        el.setAttribute(attr, val != null ? val : el.dataset[store]);
      });
    });
    var titleKey = document.body.getAttribute('data-title-key');
    if (titleKey) {
      if (!document.body.dataset.titleEs) document.body.dataset.titleEs = document.title;
      document.title = lang === 'es' ? document.body.dataset.titleEs : (t(titleKey) || document.body.dataset.titleEs);
    }
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    updateThemeButton();
    document.dispatchEvent(new CustomEvent('igf:lang', { detail: { lang: lang } }));
  }

  /* ---------- Tema ---------- */
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(th) {
    document.documentElement.setAttribute('data-theme', th);
    try { localStorage.setItem('igf-theme', th); } catch (e) {}
    updateThemeButton();
  }
  function updateThemeButton() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var dark = currentTheme() === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    var label = t(dark ? 'ui.themeLight' : 'ui.themeDark') || (dark ? 'Activar modo claro' : 'Activar modo oscuro');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.innerHTML = '<i class="fa-solid ' + (dark ? 'fa-sun' : 'fa-moon') + '" aria-hidden="true"></i>';
  }

  /* ---------- Encabezado ---------- */
  var NAV = [
    { href: home + '#inicio', key: 'nav.home', id: 'home-top' },
    { href: 'informe-2026.html', key: 'nav.report', id: 'report', highlight: true },
    { href: home + '#proxima', key: 'nav.next' },
    { href: home + '#comite', key: 'nav.committee' },
    { href: home + '#ejes', key: 'nav.axes' },
    { href: 'jovenes.html', key: 'nav.youth', id: 'youth' },
    { href: home + '#recursos', key: 'nav.resources' },
    { href: '#contacto', key: 'nav.contact' }
  ];

  function navLinks(mobile) {
    return NAV.map(function (item) {
      var current = (item.id === 'report' && page === 'report') || (item.id === 'youth' && page === 'youth');
      var cls = (!mobile && item.highlight && !current) ? ' class="nav__highlight"' : '';
      var dot = item.highlight ? '<i class="fa-solid fa-file-lines" aria-hidden="true"></i>' : '';
      return '<li><a href="' + item.href + '"' + cls + (current ? ' aria-current="page"' : '') + '>' +
        dot + '<span data-i18n="' + item.key + '">' + (I18N.es[item.key] || '') + '</span></a></li>';
    }).join('');
  }

  function renderHeader() {
    var mount = document.getElementById('site-header');
    if (!mount) return;
    mount.className = 'site-header';
    mount.innerHTML =
      '<div class="container nav">' +
        '<a class="nav__brand" href="' + (home || '#inicio') + '">' +
          '<span class="logo-crop logo-crop--imago"><img src="' + LOGOS.imagoBlanco + '" alt="IGF Argentina" width="1081" height="1081" ' +
          'onerror="this.parentNode.outerHTML=\'<span class=nav__brand-fallback>IGF Argentina</span>\'"></span>' +
          '<span class="sr-only" data-i18n="nav.homeLink">' + I18N.es['nav.homeLink'] + '</span>' +
        '</a>' +
        '<nav aria-label="' + I18N.es['nav.label'] + '" data-i18n-attr="aria-label:nav.label"><ul class="nav__links">' + navLinks(false) + '</ul></nav>' +
        '<div class="nav__tools">' +
          '<div class="lang-switch" role="group" aria-label="' + I18N.es['ui.langGroup'] + '" data-i18n-attr="aria-label:ui.langGroup">' +
            '<button type="button" data-lang="es" lang="es" aria-pressed="false"><span aria-hidden="true">ES</span><span class="sr-only">Español</span></button>' +
            '<button type="button" data-lang="en" lang="en" aria-pressed="false"><span aria-hidden="true">EN</span><span class="sr-only">English</span></button>' +
            '<button type="button" data-lang="pt" lang="pt" aria-pressed="false"><span aria-hidden="true">PT</span><span class="sr-only">Português</span></button>' +
          '</div>' +
          '<button type="button" class="icon-btn" id="theme-toggle" aria-pressed="false"></button>' +
          '<button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-nav">' +
            '<i class="fa-solid fa-bars" aria-hidden="true"></i><span class="sr-only" data-i18n="ui.menu">' + I18N.es['ui.menu'] + '</span></button>' +
        '</div>' +
      '</div>' +
      '<nav class="mobile-nav" id="mobile-nav" aria-label="' + I18N.es['nav.label'] + '" data-i18n-attr="aria-label:nav.label"><ul>' + navLinks(true) + '</ul></nav>';

    mount.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.dataset.lang); });
    });
    document.getElementById('theme-toggle').addEventListener('click', function () {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
    var menuBtn = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.querySelector('i').className = 'fa-solid ' + (open ? 'fa-xmark' : 'fa-bars');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.querySelector('i').className = 'fa-solid fa-bars';
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) { menuBtn.click(); menuBtn.focus(); }
    });
  }

  /* ---------- Pie ---------- */
  function renderFooter() {
    var mount = document.getElementById('contacto');
    if (!mount) return;
    var es = I18N.es;
    mount.className = 'site-footer';
    mount.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<span class="logo-crop logo-crop--desc"><img src="' + LOGOS.descBlanco + '" alt="IGF Argentina — Foro de Gobernanza de Internet" data-i18n-attr="alt:ft.logoAlt" width="1081" height="1081" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></span>' +
            '<p data-i18n="ft.about">' + es['ft.about'] + '</p>' +
            '<div class="socials">' +
              '<a href="https://www.linkedin.com/in/igfargentina/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin" aria-hidden="true"></i><span class="sr-only">LinkedIn</span></a>' +
              '<a href="https://www.instagram.com/igfargentina" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-instagram" aria-hidden="true"></i><span class="sr-only">Instagram</span></a>' +
              '<a href="https://www.youtube.com/@IGFArgentina" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube" aria-hidden="true"></i><span class="sr-only">YouTube</span></a>' +
              '<a href="https://linktr.ee/igfargentina" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-link" aria-hidden="true"></i><span class="sr-only">Linktree</span></a>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h2 data-i18n="ft.contact">' + es['ft.contact'] + '</h2>' +
            '<ul>' +
              '<li><i class="fa-regular fa-envelope" aria-hidden="true"></i> <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h2 data-i18n="ft.explore">' + es['ft.explore'] + '</h2>' +
            '<ul>' +
              '<li><a href="informe-2026.html" data-i18n="nav.report">' + es['nav.report'] + '</a></li>' +
              '<li><a href="jovenes.html" data-i18n="nav.youth">' + es['nav.youth'] + '</a></li>' +
              '<li><a href="' + home + '#comite" data-i18n="nav.committee">' + es['nav.committee'] + '</a></li>' +
              '<li><a href="' + home + '#recursos" data-i18n="nav.resources">' + es['nav.resources'] + '</a></li>' +
              '<li><a href="https://intgovforum.org/" target="_blank" rel="noopener noreferrer">IGF Global</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© <span id="year"></span> IGF Argentina · <span data-i18n="ft.rights">' + es['ft.rights'] + '</span></span>' +
          '<a href="#top" data-i18n="ft.top">' + es['ft.top'] + '</a>' +
        '</div>' +
      '</div>';
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Copiar email + aviso ---------- */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>' + msg + '</span>';
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 3200);
  }
  function copyEmail() {
    var done = function () { toast(t('ui.copied') || 'Email copiado'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = EMAIL; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); done();
    }
  }
  // Al hacer clic en cualquier email del sitio, se copia y se avisa (en lugar de abrir el programa de correo)
  document.addEventListener('click', function (e) {
    var b = e.target.closest('a[href^="mailto:' + EMAIL + '"], [data-copy-email]');
    if (b) { e.preventDefault(); copyEmail(); }
  });
  function labelEmailLinks() {
    var hint = t('ui.clickCopy') || 'Hacé clic para copiar el email';
    document.querySelectorAll('a[href^="mailto:' + EMAIL + '"]').forEach(function (a) {
      a.setAttribute('title', hint);
      a.setAttribute('aria-label', EMAIL + ' — ' + hint);
    });
  }
  document.addEventListener('igf:lang', labelEmailLinks);

  /* ---------- API pública mínima ---------- */
  window.IGF = { t: function (k) { return t(k); }, lang: function () { return lang; }, toast: toast };

  /* ---------- Inicio ---------- */
  renderHeader();
  renderFooter();
  applyLang(lang);

  // Si el usuario no eligió tema, seguir los cambios del sistema
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var follow = function (e) {
      var stored = null; try { stored = localStorage.getItem('igf-theme'); } catch (err) {}
      if (!stored) { document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light'); updateThemeButton(); }
    };
    if (mq.addEventListener) mq.addEventListener('change', follow);
  }
})();
