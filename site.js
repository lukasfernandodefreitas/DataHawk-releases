// Language, copy buttons and the highlighted installer. The page reads well in English without this file.
{
  const LANGS = Object.keys(TEXTS);
  const match = (code) => LANGS.find((l) => l.toLowerCase() === String(code).toLowerCase())
    ?? LANGS.find((l) => l.slice(0, 2) === String(code).slice(0, 2).toLowerCase());
  const saved = () => { try { return localStorage.getItem('datahawk-lang'); } catch { return null; } };

  function show(lang) {
    const t = TEXTS[lang];
    document.documentElement.lang = lang;
    // The texts come from i18n.js, never from the visitor, so simple markup is allowed.
    for (const el of document.querySelectorAll('[data-t]')) el.innerHTML = t[el.dataset.t];
    for (const el of document.querySelectorAll('[data-href]')) el.setAttribute('href', t[el.dataset.href]);
    for (const el of document.querySelectorAll('[data-alt]')) el.alt = t[el.dataset.alt];
    for (const el of document.querySelectorAll('[data-aria]')) el.setAttribute('aria-label', t[el.dataset.aria]);
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    document.querySelector('meta[name=description]').content = t.metaDesc;
  }

  // ?lang=es opens the page in that language; then the last choice, the browser's languages and English.
  const asked = new URLSearchParams(location.search).get('lang');
  const first = [asked, saved(), ...(navigator.languages ?? [navigator.language])].filter(Boolean).map(match).find(Boolean) ?? 'en';
  show(first);

  for (const b of document.querySelectorAll('[data-lang]')) {
    b.addEventListener('click', () => {
      show(b.dataset.lang);
      try { localStorage.setItem('datahawk-lang', b.dataset.lang); } catch { /* private mode */ }
      if (asked) try { history.replaceState(null, '', `?lang=${b.dataset.lang}${location.hash}`); } catch { /* framed */ }
    });
  }

  for (const b of document.querySelectorAll('[data-copy]')) {
    b.addEventListener('click', async () => {
      const pre = document.getElementById(b.dataset.copy);
      const t = TEXTS[document.documentElement.lang];
      try {
        await navigator.clipboard.writeText(pre.textContent);
        b.textContent = t.copied;
      } catch {
        getSelection().selectAllChildren(pre);
        b.textContent = t.copyFail;
      }
      setTimeout(() => { b.textContent = TEXTS[document.documentElement.lang][b.dataset.t]; }, 2000);
    });
  }

  const ua = navigator.userAgent;
  const os = /Windows/.test(ua) ? 'windows' : /Linux/.test(ua) && !/Android/.test(ua) ? 'linux' : null;
  if (os) document.querySelector(`[data-os=${os}]`).classList.add('yours');
}
