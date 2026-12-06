/* situlou portfolio: ES/EN copy, live projects from GitHub, editor tabs.
   A repo joins the portfolio when it carries a GitHub topic `situlou-cat-<category>`. */
(function () {
  'use strict';

  var USER = 'situlou';
  var PREFIX = 'situlou-cat-';
  var CACHE_KEY = 'situlou-repos-v1';
  var CACHE_TTL = 60 * 60 * 1000; // 1 hour: keeps visitors far below GitHub's 60 requests/hour
  var COLORS = ['#f5a524', '#34d399', '#60a5fa', '#c084fc', '#f472b6', '#facc15', '#2dd4bf'];

  var T = {
    es: {
      skip: 'Saltar al contenido', navLabel: 'Secciones', langLabel: 'Idioma', explorer: 'Explorador', links: 'Enlaces',
      filterLabel: 'Filtrar por categoría',
      whoami: 'quién soy',
      chipOpen: 'Disponible para nuevos retos', chipPlace: 'República Dominicana', chipYears: '12+ años de experiencia',
      bio1: 'Mi carrera en tecnología comenzó desde el desarrollo de software y, con los años, me ha llevado a explorar y trabajar en diferentes áreas: ingeniería de datos, Business Intelligence, arquitectura, automatización y desarrollo de soluciones.',
      bio2: 'Durante más de 12 años en la industria he tenido la oportunidad de asumir distintos retos, pasar de construir soluciones a diseñar arquitecturas y, posteriormente, liderar equipos responsables de convertir esas ideas en proyectos reales.',
      bio3: 'Hoy mi mayor interés está en combinar la experiencia técnica con la gestión de personas. Me gusta trabajar con equipos que comparten conocimientos, cuestionan cómo se hacen las cosas y buscan constantemente mejorar.',
      bio4: 'Creo que un buen líder no es quien tiene todas las respuestas, sino quien consigue que su equipo tenga las herramientas, la confianza y las oportunidades para llegar más lejos.',
      factData: 'datos y bi', factSoft: 'software', factAi: 'ia y ml',
      projNote: 'Proyectos públicos leídos en vivo desde GitHub. Elige una categoría para filtrar la lista.',
      logNote: 'Mis productos y proyectos propios, algunos con código privado. Los nombres se muestran cuando el proyecto se publica.',
      statusLabel: 'Filtrar por estado',
      st: { live: 'en vivo', dev: 'en desarrollo', private: 'privado' },
      liveCount: function (n) { return '● ' + n + ' en vivo'; },
      nextLabel: 'siguiente',
      logEmpty: 'Pronto habrá proyectos aquí.',
      closeH: '¿Tienes un reto de datos?', closeSub: 'Hablemos.',
      ctaMain: 'Escríbeme en LinkedIn', ctaGithub: 'Ver mi GitHub',
      statusOpen: '● disponible',
      all: 'todos', updated: 'actualizado',
      count: function (n) { return '✓ ' + n + (n === 1 ? ' proyecto' : ' proyectos'); },
      emptyMsg: 'Estoy preparando esta lista. Mientras tanto, todo mi código está en ',
      errorMsg: 'Ahora mismo no pude cargar los proyectos desde GitHub. Puedes verlos en ',
      noDesc: 'Sin descripción todavía.',
      title: 'Vigor Situ Lou: datos, BI, automatización y software',
      desc: 'Portafolio de Vigor Situ Lou: más de 12 años convirtiendo datos de negocio en reportes, automatizaciones y software. Proyectos en vivo desde GitHub.'
    },
    en: {
      skip: 'Skip to content', navLabel: 'Sections', langLabel: 'Language', explorer: 'Explorer', links: 'Links',
      filterLabel: 'Filter by category',
      whoami: 'about me',
      chipOpen: 'Open to new roles', chipPlace: 'Dominican Republic', chipYears: '12+ years of experience',
      bio1: 'My career in technology began in software development and, over the years, it has led me to explore and work across different areas: data engineering, Business Intelligence, architecture, automation and solution development.',
      bio2: 'In more than 12 years in the industry I’ve had the chance to take on different challenges, move from building solutions to designing architectures and, later, lead the teams responsible for turning those ideas into real projects.',
      bio3: 'Today my main interest is combining technical experience with people management. I like working with teams that share knowledge, question how things are done and are always looking to improve.',
      bio4: 'I believe a good leader isn’t the one who has every answer, but the one who makes sure their team has the tools, the confidence and the opportunities to go further.',
      factData: 'data and bi', factSoft: 'software', factAi: 'ai and ml',
      projNote: 'Public projects read live from GitHub. Pick a category to filter the list.',
      logNote: 'My own products and projects, some with private code. Names show once a project goes public.',
      statusLabel: 'Filter by status',
      st: { live: 'live', dev: 'in progress', private: 'private' },
      liveCount: function (n) { return '● ' + n + ' live'; },
      nextLabel: 'next',
      logEmpty: 'Projects coming soon.',
      closeH: 'Got a data problem?', closeSub: 'Let’s talk.',
      ctaMain: 'Message me on LinkedIn', ctaGithub: 'See my GitHub',
      statusOpen: '● open to work',
      all: 'all', updated: 'updated',
      count: function (n) { return '✓ ' + n + (n === 1 ? ' project' : ' projects'); },
      emptyMsg: 'I’m setting up this list. Meanwhile, all my code is on ',
      errorMsg: 'I couldn’t load the projects from GitHub right now. You can see them on ',
      noDesc: 'No description yet.',
      title: 'Vigor Situ Lou: data, BI, automation and software',
      desc: 'Portfolio of Vigor Situ Lou: 12+ years turning business data into reports, automations and software. Projects live from GitHub.'
    }
  };

  // Readable names for the category slugs; an unknown slug falls back to its own words.
  var CATEGORIES = {
    machinelearning: { es: 'machine learning', en: 'machine learning' },
    ml: { es: 'machine learning', en: 'machine learning' },
    ai: { es: 'inteligencia artificial', en: 'artificial intelligence' },
    ia: { es: 'inteligencia artificial', en: 'artificial intelligence' },
    data: { es: 'datos', en: 'data' },
    bi: { es: 'business intelligence', en: 'business intelligence' },
    automation: { es: 'automatización', en: 'automation' },
    web: { es: 'web', en: 'web' },
    mobile: { es: 'móvil', en: 'mobile' },
    games: { es: 'videojuegos', en: 'games' },
    gamedev: { es: 'videojuegos', en: 'games' },
    video: { es: 'video', en: 'video' },
    audio: { es: 'audio y voz', en: 'audio and voice' },
    tools: { es: 'herramientas', en: 'tools' },
    claudeskill: { es: 'skills para claude', en: 'claude skills' },
    claudeskills: { es: 'skills para claude', en: 'claude skills' }
  };

  var root = document.documentElement;
  var lang = root.dataset.lang === 'en' ? 'en' : 'es';
  var repos = null;      // null while loading
  var failed = false;
  var filter = 'all';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- copy ---------- */
  function applyCopy() {
    var t = T[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var v = t[n.getAttribute('data-i18n')];
      if (typeof v === 'string') n.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) {
      var v = t[n.getAttribute('data-i18n-aria')];
      if (typeof v === 'string') n.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    root.lang = lang;
    root.dataset.lang = lang;
    document.title = t.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', t.desc);
    render(false);
    renderOwn(false);
  }

  function setLang(next) {
    if (next === lang) return;
    try { localStorage.setItem('situlou-lang', next); } catch (e) {}
    var url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(null, '', url);
    if (reduce.matches) { lang = next; applyCopy(); return; }
    root.classList.add('is-swapping');
    setTimeout(function () {
      lang = next;
      applyCopy();
      requestAnimationFrame(function () { root.classList.remove('is-swapping'); });
    }, 140);
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });

  /* ---------- data ---------- */
  function catLabel(slug) {
    var c = CATEGORIES[slug];
    return c ? c[lang] : slug.replace(/[-_]+/g, ' ');
  }

  function readCache(allowStale) {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (c && (allowStale || Date.now() - c.t < CACHE_TTL)) return c.data;
    } catch (e) {}
    return null;
  }

  function slim(list) {
    return list.map(function (r) {
      return {
        name: r.name, description: r.description, language: r.language,
        html_url: r.html_url, homepage: r.homepage, topics: r.topics || [],
        pushed_at: r.pushed_at, fork: r.fork, archived: r.archived
      };
    });
  }

  function load() {
    var cached = readCache(false);
    if (cached) { repos = cached; render(true); return; }
    fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=pushed', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(function (list) {
        repos = slim(list);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data: repos })); } catch (e) {}
        render(true);
      })
      .catch(function () {
        var stale = readCache(true);
        if (stale) { repos = stale; } else { failed = true; repos = []; }
        render(true);
      });
  }

  // projects with their category slugs, newest first; and the categories, biggest first
  function model() {
    var items = [], counts = {};
    repos.forEach(function (r) {
      var cats = r.topics
        .filter(function (tp) { return tp.indexOf(PREFIX) === 0 && tp.length > PREFIX.length; })
        .map(function (tp) { return tp.slice(PREFIX.length); });
      if (!cats.length) return;
      cats.forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
      items.push({ repo: r, cats: cats });
    });
    items.sort(function (a, b) { return (b.repo.pushed_at || '').localeCompare(a.repo.pushed_at || ''); });
    var cats = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || catLabel(a).localeCompare(catLabel(b));
    });
    var color = {};
    cats.forEach(function (c, i) { color[c] = COLORS[i % COLORS.length]; });
    return { items: items, cats: cats, counts: counts, color: color };
  }

  /* ---------- render ---------- */
  var listEl = document.querySelector('[data-list]');
  var filtersEl = document.querySelector('[data-filters]');
  var treeEl = document.querySelector('[data-tree-cats]');
  var statusEl = document.querySelector('[data-status-count]');

  function dot(colorValue) {
    var d = el('span', 'dot');
    d.setAttribute('aria-hidden', 'true');
    if (colorValue) d.style.background = colorValue;
    return d;
  }

  function setFilter(next) {
    filter = next;
    render(true);
  }

  function render(animate) {
    if (!listEl || repos === null) return;
    var t = T[lang];
    var m = model();
    if (filter !== 'all' && !m.counts[filter]) filter = 'all';

    if (statusEl) statusEl.textContent = t.count(m.items.length);

    // filter chips and explorer entries share one state
    filtersEl.textContent = '';
    treeEl.textContent = '';
    var options = [{ slug: 'all', label: t.all, n: m.items.length }].concat(m.cats.map(function (c) {
      return { slug: c, label: catLabel(c), n: m.counts[c] };
    }));
    if (m.items.length) {
      options.forEach(function (o) {
        var b = el('button', 'filter');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(filter === o.slug));
        if (o.slug !== 'all') b.appendChild(dot(m.color[o.slug]));
        b.appendChild(document.createTextNode(o.label + ' '));
        b.appendChild(el('span', 'n', String(o.n)));
        b.addEventListener('click', function () { setFilter(o.slug); });
        filtersEl.appendChild(b);
      });
      m.cats.forEach(function (c) {
        var li = document.createElement('li');
        var b = el('button', 'tree__cat');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(filter === c));
        b.appendChild(dot(m.color[c]));
        b.appendChild(el('span', null, catLabel(c)));
        b.appendChild(el('span', 'n', String(m.counts[c])));
        b.addEventListener('click', function () {
          setFilter(filter === c ? 'all' : c);
          document.getElementById('projects').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
        });
        li.appendChild(b);
        treeEl.appendChild(li);
      });
    }

    listEl.textContent = '';
    listEl.setAttribute('aria-busy', 'false');

    if (!m.items.length) {
      var p = el('p', 'list__empty', failed ? t.errorMsg : t.emptyMsg);
      var a = el('a', null, 'GitHub');
      a.href = 'https://github.com/' + USER; a.target = '_blank'; a.rel = 'noopener';
      p.appendChild(a); p.appendChild(document.createTextNode('.'));
      listEl.appendChild(p);
      return;
    }

    var shown = m.items.filter(function (it) { return filter === 'all' || it.cats.indexOf(filter) !== -1; });
    shown.forEach(function (it, i) {
      var r = it.repo;
      var cat = filter === 'all' ? it.cats[0] : filter;
      var row = el('a', 'item' + (animate && !reduce.matches ? ' is-in' : ''));
      row.href = r.homepage || r.html_url; row.target = '_blank'; row.rel = 'noopener';
      row.style.setProperty('--i', Math.min(i, 10));

      var badge = el('span', 'badge');
      badge.appendChild(dot(m.color[cat]));
      badge.appendChild(document.createTextNode(catLabel(cat)));
      row.appendChild(badge);

      var main = el('div', 'item__main');
      main.appendChild(el('h3', 'item__title', r.name));
      main.appendChild(el('p', 'item__desc', r.description || t.noDesc));
      row.appendChild(main);

      var meta = el('span', 'item__meta');
      if (r.language) meta.appendChild(el('span', null, r.language));
      if (r.pushed_at) meta.appendChild(el('span', null, t.updated + ' ' + r.pushed_at.slice(0, 10)));
      row.appendChild(meta);

      listEl.appendChild(row);
    });
  }

  /* ---------- own projects: projects.json, edited by hand ---------- */
  var logEl = document.querySelector('[data-log]');
  var logFiltersEl = document.querySelector('[data-log-filters]');
  var liveEl = document.querySelector('[data-status-live]');
  var own = null;
  var ownFilter = 'all';
  var ORDER = ['live', 'dev', 'private'];
  var ST_COLOR = { live: 'var(--live)', dev: 'var(--accent)', private: 'var(--muted)' };

  function txt(v) { return v && typeof v === 'object' ? (v[lang] || v.es || v.en || '') : (v || ''); }

  function loadOwn() {
    fetch('projects.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (list) { own = Array.isArray(list) ? list : []; renderOwn(true); })
      .catch(function () { own = []; renderOwn(true); });
  }

  function renderOwn(animate) {
    if (!logEl || own === null) return;
    var t = T[lang];
    var counts = { all: own.length };
    own.forEach(function (p) { counts[p.status] = (counts[p.status] || 0) + 1; });
    if (liveEl) liveEl.textContent = counts.live ? t.liveCount(counts.live) : '';
    if (ownFilter !== 'all' && !counts[ownFilter]) ownFilter = 'all';

    logFiltersEl.textContent = '';
    if (own.length) {
      [{ k: 'all', label: t.all }].concat(ORDER.filter(function (k) { return counts[k]; }).map(function (k) {
        return { k: k, label: t.st[k] };
      })).forEach(function (o) {
        var b = el('button', 'filter');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(ownFilter === o.k));
        if (o.k !== 'all') b.appendChild(dot(ST_COLOR[o.k]));
        b.appendChild(document.createTextNode(o.label + ' '));
        b.appendChild(el('span', 'n', String(counts[o.k])));
        b.addEventListener('click', function () { ownFilter = o.k; renderOwn(true); });
        logFiltersEl.appendChild(b);
      });
    }

    logEl.textContent = '';
    logEl.setAttribute('aria-busy', 'false');
    if (!own.length) { logEl.appendChild(el('p', 'list__empty', t.logEmpty)); return; }

    own
      .filter(function (p) { return ownFilter === 'all' || p.status === ownFilter; })
      .slice()
      .sort(function (a, b) { return ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || String(b.year || '').localeCompare(String(a.year || '')); })
      .forEach(function (p, i) {
        var linked = p.url && !p.hidden;
        var row = el(linked ? 'a' : 'div', 'item' + (animate && !reduce.matches ? ' is-in' : '') + (p.status === 'private' ? ' item--dim' : ''));
        if (linked) { row.href = p.url; row.target = '_blank'; row.rel = 'noopener'; }
        row.style.setProperty('--i', Math.min(i, 10));

        var badge = el('span', 'badge' + (p.status === 'live' ? ' badge--live' : ''));
        badge.appendChild(dot(ST_COLOR[p.status] || ST_COLOR.private));
        badge.appendChild(document.createTextNode((t.st[p.status] || p.status) + (p.status === 'live' && p.year ? ' · ' + p.year : '')));
        row.appendChild(badge);

        var main = el('div', 'item__main');
        var title = el('h3', 'item__title');
        if (p.hidden || !p.name) {
          title.appendChild(el('span', 'redacted', '▇▇▇▇▇▇▇▇'));
          title.setAttribute('aria-label', '•••');
        } else {
          title.textContent = p.name;
          if (linked) title.appendChild(el('span', 'item__go', ' ↗'));
        }
        main.appendChild(title);
        main.appendChild(el('p', 'item__desc', txt(p.desc)));
        var next = txt(p.next);
        if (next) main.appendChild(el('p', 'item__next', t.nextLabel + ': ' + next));
        row.appendChild(main);

        var meta = el('span', 'item__meta');
        if (p.stack && p.stack.length) meta.appendChild(el('span', null, p.stack.join(' · ')));
        if (linked) meta.appendChild(el('span', null, p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')));
        else if (p.year) meta.appendChild(el('span', null, p.year));
        row.appendChild(meta);

        logEl.appendChild(row);
      });
  }

  /* ---------- active tab follows the section in view ---------- */
  var links = document.querySelectorAll('[data-tab]');
  function markActive(id) {
    links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-tab') === id); });
  }
  markActive('readme');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) markActive(e.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    document.querySelectorAll('.pane').forEach(function (s) { io.observe(s); });
  }

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());

  applyCopy();
  load();
  loadOwn();
})();
