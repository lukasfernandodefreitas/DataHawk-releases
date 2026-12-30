// Language, copy buttons, the highlighted installer and the scroll animation. The page reads well in English without this file.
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

  // Scroll animation: blocks rise once, and the yellow line follows the reader.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const root = document.documentElement;
    const once = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add(e.target.matches('.steps li') ? 'on' : 'in');
        once.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -12% 0px' });

    const rise = (selector, side) => {
      for (const el of document.querySelectorAll(selector)) {
        if (el.getBoundingClientRect().top < innerHeight) continue; // already on screen: never hide it
        el.classList.add('rise');
        if (side) el.classList.add(side);
        // Neighbours of the same grid come one after the other.
        if (el.parentElement.matches('.modes,.os,.after,.ex')) el.style.setProperty('--wait', `${[...el.parentElement.children].indexOf(el) * 0.1}s`);
        once.observe(el);
      }
    };
    rise('section h2, section h2 + p, .looks > *, .train > h3, .train > p, .shots + .small, .train + .small, .modes > div, .os > .card, .after > div, .opts, .ai ol, .ai .get, .ask, .safe');
    rise('.shots > :first-child', 'from-left');
    rise('.shots > :last-child', 'from-right');
    document.querySelectorAll('.steps li').forEach((li, n) => { li.style.setProperty('--n', n); once.observe(li); });

    const layers = document.querySelector('.layers');
    const items = [...layers.children];
    let waiting = false;
    const draw = () => {
      waiting = false;
      const length = root.scrollHeight - innerHeight;
      root.style.setProperty('--page', length > 0 ? Math.min(1, scrollY / length) : 0);
      const box = layers.getBoundingClientRect();
      const reached = innerHeight * 0.72 - box.top;
      layers.style.setProperty('--drawn', Math.max(0, Math.min(1, (reached - 40) / (box.height - 80))));
      for (const li of items) li.classList.toggle('on', reached >= li.offsetTop + li.offsetHeight / 2);
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } };
    root.classList.add('motion');
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    draw();
  }
}
