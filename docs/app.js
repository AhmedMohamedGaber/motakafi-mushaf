/* ==========================================================================
   مصحف مُتكفّي — page behaviour
   Riwayat switching, live CDN preview, copy buttons, AR/EN switch.
   No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var CDN = 'https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main';
  var RAW = 'https://raw.githubusercontent.com/AhmedMohamedGaber/motakafi-mushaf/main';

  var RIWAYAT = [
    {
      slug: 'hafs',
      ar: 'حفص عن عاصم',
      en: "Hafs 'an Asim",
      manifest: CDN + '/pages.json',
      base: CDN + '/images',
      total: 604,
      descAr: 'الرواية الأشهر في العالم الإسلامي، وهي رواية مصحف المدينة المنورة كما طُبع في المجمع. ٦٠٤ صفحة.',
      descEn: 'The most widely read riwayah, and the one printed in the Madinah mushaf. 604 pages.'
    },
    {
      slug: 'warsh',
      ar: 'ورش عن نافع',
      en: "Warsh 'an Nafi'",
      manifest: CDN + '/pages.warsh.json',
      base: CDN + '/images/warsh',
      total: 604,
      descAr: 'رواية أهل المغرب، من نسخة المجمع نفسها، في مجلدها الخاص وملف روابط مستقل.',
      descEn: "The riwayah read across North and West Africa, from the Complex's own edition, in its own folder and manifest."
    },
    {
      slug: 'qalun',
      ar: 'قالون عن نافع',
      en: "Qalun 'an Nafi'",
      manifest: CDN + '/pages.qalun.json',
      base: CDN + '/images/qalun',
      total: 604,
      descAr: 'رواية أهل ليبيا وتونس، من نسخة المجمع، مقصوصة بالمقاس نفسه.',
      descEn: "The riwayah read in Libya and Tunisia, from the Complex's edition, cropped to the same size."
    },
    {
      slug: 'shubah',
      ar: 'شعبة عن عاصم',
      en: "Shu'bah 'an Asim",
      manifest: CDN + '/pages.shubah.json',
      base: CDN + '/images/shubah',
      total: 604,
      descAr: 'رواية شعبة عن عاصم، من نسخة المجمع، بمقاس 654×960 نفسه.',
      descEn: "Shu'bah's transmission from Asim, from the Complex's edition, at the same 654x960."
    }
  ];

  var I18N = {
    'brand.name': 'Motakafi Mushaf',
    'brand.tag': 'Quran pages on a free CDN',
    'nav.idea': 'The idea',
    'nav.riwayat': 'The riwayat',
    'nav.start': 'Quick start',
    'nav.manifest': 'Manifest',
    'nav.caching': 'Caching',
    'nav.credit': 'Source',
    'lang.aria': 'Language',

    'hero.eyebrow': 'The Madinah mushaf · page images ready to publish',
    'hero.title': 'The whole mushaf, page by page, on a free CDN.',
    'hero.sub': 'All 604 pages of the Madinah mushaf, one WebP file per page at 654×960, served from jsDelivr. No server to run, no API key to request, no account to create. One manifest lists every page, and one URL pattern builds any page.',
    'hero.cta1': 'Start with code',
    'hero.cta2': 'Browse the riwayat',
    'hero.f1': 'Pages',
    'hero.f2': 'Riwayat',
    'hero.f3': 'Page size',
    'hero.f4': 'Key required',
    'hero.f4v': 'None',
    'hero.imgAlt': 'Page 1 of the mushaf, Surat Al-Fatihah',
    'hero.chip': 'Page 1 · Al-Fatihah',

    'idea.eyebrow': 'The idea',
    'idea.title': 'Images, a manifest, and nothing else.',
    'idea.lede': 'Nothing to install and no service to run. The repository holds the images, GitHub Pages holds this site, and jsDelivr serves the files from a node near your reader.',
    'idea.c1t': 'No server',
    'idea.c1d': 'Every page is a static file. No database, no backend, no response time that degrades as usage grows.',
    'idea.c2t': 'No key',
    'idea.c2d': 'Plain HTTPS GET requests. No sign-up, and no rate limit imposed by this repository.',
    'idea.c3t': 'Works anywhere',
    'idea.c3d': 'Web, React Native, Flutter, Swift, Kotlin: the same URL in every environment, unchanged.',
    'idea.uses': 'Used in Quran apps, mushaf readers, hifz trackers, print previews and teaching tools.',

    'riwayat.eyebrow': 'The riwayat',
    'riwayat.title': 'Four riwayat, each with its own pages and manifest.',
    'riwayat.lede': 'Every set is 604 pages at 654×960, one file per page from 001.webp to the end of the set, with its own manifest. The preview below loads the real page from the CDN.',
    'riwayat.tabsAria': 'Riwayat',
    'rw.prev': 'Previous page',
    'rw.next': 'Next page',
    'rw.pageLabel': 'Page number',
    'rw.manifest': 'Manifest',
    'rw.copy': 'Copy',
    'rw.base': 'Image base',
    'rw.pageUrl': 'URL of the page shown',
    'rw.warnT': 'A page number does not carry across riwayat.',
    'rw.warn': "Page 100 in Warsh is not page 100 in Hafs: the riwayat divide the text into pages differently because their ayah counts differ. Carry the surah and ayah, then look the page up in that riwayah's own manifest.",

    'start.eyebrow': 'Quick start',
    'start.title': 'Two URLs are enough.',
    'start.lede': 'Copy the manifest if you want the page list ready-made, or follow the URL pattern if you know the page number. The links below follow the riwayah selected above.',
    'start.manifestLabel': 'Manifest (the API)',
    'start.patternLabel': 'Image URL pattern',
    'start.patternHint': '<code>{page}</code> is the page number, zero-padded to three digits, from <code>001</code> to <code>604</code>.',
    'start.codeAria': 'Code examples',
    'start.copyCode': 'Copy the code',
    'start.copy': 'Copy',

    'manifest.eyebrow': 'The manifest',
    'manifest.title': 'Every page in one request.',
    'manifest.lede': 'A single GET returns each page number with its ready-made URL, so a client never builds a string and never needs to know the file names.',
    'manifest.thField': 'Field',
    'manifest.thType': 'Type',
    'manifest.thMean': 'Meaning',
    'manifest.f.status': 'The value <code>"success"</code> when the manifest was generated correctly',
    'manifest.f.total': 'Number of pages in the set, 604',
    'manifest.f.pages': 'One entry per page, in mushaf page order',
    'manifest.f.num': 'Page number from 1 to 604',
    'manifest.f.url': 'Absolute jsDelivr URL for that page',
    'manifest.sample': 'Excerpt from the file',

    'cache.eyebrow': 'Caching and performance',
    'cache.title': 'What the network actually returns.',
    'cache.lede': 'These are the headers measured on this repository, and what they mean when you build a mushaf reader.',
    'cache.s1': 'Seven days in the browser cache. A page a reader has already opened comes back from their device with no request.',
    'cache.s2': 'Twelve hours on the nearest jsDelivr node, so the request does not reach GitHub every time.',
    'cache.s3': 'fetch, XMLHttpRequest and canvas work from any origin, with no proxy and no extra header.',
    'cache.s4': 'The URL follows the branch, so it changes with it. Pin a commit when you need a frozen copy: replace <code>@main</code> with the commit hash.',
    'cache.s5': 'Set <code>width</code> and <code>height</code> on the tag so the layout holds before the image arrives and the text does not jump when a reader turns the page.',
    'cache.s6': 'The full mushaf is about this size. Use <code>loading="lazy"</code>, preload only the next page or two, and never fetch all 604 at once.',
    'cache.fallback': 'Direct fallback when you need it: <code class="mono" dir="ltr">raw.githubusercontent.com/AhmedMohamedGaber/motakafi-mushaf/main/images/001.webp</code> serves the same file straight from GitHub, with no CDN in front.',
    'cache.terms': "jsDelivr is free for open source projects. For heavy commercial traffic, check jsDelivr's current terms or mirror the images somewhere you control.",

    'credit.eyebrow': 'Source and rights',
    'credit.title': "The images are not this repository's work.",
    'credit.lede': 'This repository re-publishes the pages as WebP with a URL manifest, and keeps the credit to their owners visible everywhere.',
    'credit.hafsT': 'The Hafs pages',
    'credit.hafsD': 'Their source is quran.yousefheiba.com, and this repository re-publishes them as WebP files with a URL manifest. The images belong to their source, and the credit should stay with them.',
    'credit.kfgqpcT': "Warsh, Qalun and Shu'bah",
    'credit.kfgqpcD': 'Taken from the King Fahd Glorious Qur\'an Printing Complex editions in Madinah, each riwayah from its own file, cropped and sized at 654×960. Every edition and checksum is recorded in the provenance file.',
    'credit.licence': "The Complex publishes its digital mushaf for free use in personal, official, digital publishing, website and app work, and reserves one right: printing mushafs inside Saudi Arabia outside the Complex, and importing them for commercial sale. This repository uses the pages digitally only.",
    'credit.noClaim': 'This repository claims no ownership of the images and grants no licence over them. Anyone using them is bound by the Complex\'s terms, documented in full in <a href="https://github.com/AhmedMohamedGaber/motakafi-mushaf/blob/main/PROVENANCE.md" target="_blank" rel="noopener">PROVENANCE.md</a>.',

    'foot.tag': 'Quran page images, on a free CDN.',
    'foot.repo': 'Repository',
    'foot.manifest': 'Manifest',
    'foot.readme': 'README',
    'foot.issues': 'Issues',
    'foot.note': 'No ownership of the images, and no licence granted over them.'
  };

  var TABLE_LABELS = {
    ar: ['الحقل', 'النوع', 'المعنى'],
    en: ['Field', 'Type', 'Meaning']
  };

  var TITLES = {
    ar: 'مصحف مُتكفّي — صور صفحات المصحف كاملة على شبكة مجانية',
    en: 'Motakafi Mushaf — every Quran page, on a free CDN'
  };

  var TOAST = { ar: 'تم النسخ', en: 'Copied' };

  var doc = document.documentElement;
  var lang = 'ar';
  var state = { slug: 'hafs', page: 1 };
  var originals = new Map();
  var attrOriginals = [];
  var manifestCache = new Map();

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function current() {
    for (var i = 0; i < RIWAYAT.length; i++) {
      if (RIWAYAT[i].slug === state.slug) return RIWAYAT[i];
    }
    return RIWAYAT[0];
  }

  function pad(n) { return String(n).padStart(3, '0'); }

  function arDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function pageUrlFor(rw, n) { return rw.base + '/' + pad(n) + '.webp'; }

  /* ---------------------------------------------------------------- i18n */

  function snapshot() {
    $$('[data-i18n]').forEach(function (el) {
      originals.set(el, el.innerHTML);
    });
    $$('[data-i18n-alt], [data-i18n-aria]').forEach(function (el) {
      attrOriginals.push({
        el: el,
        altKey: el.getAttribute('data-i18n-alt'),
        ariaKey: el.getAttribute('data-i18n-aria'),
        alt: el.getAttribute('alt'),
        aria: el.getAttribute('aria-label')
      });
    });
  }

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ar';
    doc.lang = lang;
    doc.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = TITLES[lang];

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = I18N[key];
      if (lang === 'en' && value) el.innerHTML = value;
      else if (originals.has(el)) el.innerHTML = originals.get(el);
    });

    attrOriginals.forEach(function (item) {
      if (item.altKey) {
        var a = I18N[item.altKey];
        item.el.setAttribute('alt', lang === 'en' && a ? a : (item.alt || ''));
      }
      if (item.ariaKey) {
        var b = I18N[item.ariaKey];
        item.el.setAttribute('aria-label', lang === 'en' && b ? b : (item.aria || ''));
      }
    });

    var labels = TABLE_LABELS[lang];
    $$('table.fields td[data-label]').forEach(function (td) {
      var index = Array.prototype.indexOf.call(td.parentNode.children, td);
      if (labels[index]) td.setAttribute('data-label', labels[index]);
    });

    $$('.lang-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    renderRiwayah();
    renderCode();
    try { localStorage.setItem('mk-lang', lang); } catch (e) {}
  }

  /* ------------------------------------------------------------- riwayat */

  function renderRiwayah() {
    var rw = current();
    var name = rw[lang];
    var desc = lang === 'en' ? rw.descEn : rw.descAr;

    var nameEl = $('#rw-name');
    if (nameEl) nameEl.textContent = name;

    var descEl = $('#rw-desc');
    if (descEl) descEl.textContent = desc;

    setText('#manifest-url', rw.manifest);
    setText('#base-url', rw.base);
    setText('#start-manifest', rw.manifest);
    setText('#start-pattern', rw.base + '/{page}.webp');

    $$('.tab').forEach(function (tab) {
      var on = tab.getAttribute('data-riwayah') === rw.slug;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    var img = $('#live-img');
    if (img) img.setAttribute('alt', lang === 'en' ? 'Mushaf page ' + state.page + ', ' + name : 'صفحة ' + arDigits(state.page) + ' من المصحف، ' + name);

    renderPage();
    renderCode();
    checkManifest(rw);
  }

  function setText(sel, value) {
    var el = $(sel);
    if (el) el.textContent = value;
  }

  function renderPage() {
    var rw = current();
    var total = rw.total;
    if (state.page > total) state.page = total;
    if (state.page < 1) state.page = 1;

    var url = pageUrlFor(rw, state.page);
    var img = $('#live-img');
    var frame = $('#live-frame');

    if (img) {
      if (img.getAttribute('src') !== url) {
        frame && frame.classList.add('is-loading');
        img.setAttribute('src', url);
      }
    }

    setText('#page-url', url);
    var input = $('#page-input');
    if (input && document.activeElement !== input) input.value = String(state.page);
    if (input) input.max = String(total);
    setText('#total-pages', String(total));

    var prev = $('#prev-page');
    var next = $('#next-page');
    if (prev) prev.disabled = state.page <= 1;
    if (next) next.disabled = state.page >= total;

    $$('.jump').forEach(function (btn) {
      btn.classList.toggle('is-on', Number(btn.getAttribute('data-page')) === state.page);
    });

    var meta = $('#page-meta');
    if (meta) {
      meta.textContent = lang === 'en'
        ? 'Page ' + state.page + ' of ' + total + ' · ' + rw.en
        : 'صفحة ' + arDigits(state.page) + ' من ' + arDigits(total) + ' · ' + rw.ar;
    }

    if (img) {
      img.setAttribute('alt', lang === 'en'
        ? 'Mushaf page ' + state.page + ', ' + rw.en
        : 'صفحة ' + arDigits(state.page) + ' من المصحف، ' + rw.ar);
    }

    // preload the next page
    var nextPage = state.page + 1;
    if (nextPage <= total) {
      var pre = new Image();
      pre.src = pageUrlFor(rw, nextPage);
    }
  }

  function checkManifest(rw) {
    var badge = $('#manifest-badge');
    var text = $('#manifest-badge-text');
    if (!badge || !text) return;

    function set(stateName, label) {
      badge.classList.remove('is-ok', 'is-err');
      if (stateName === 'ok') badge.classList.add('is-ok');
      if (stateName === 'err') badge.classList.add('is-err');
      text.textContent = label;
    }

    set('', lang === 'en' ? 'Checking' : 'يتحقق');

    if (manifestCache.has(rw.slug)) {
      var cached = manifestCache.get(rw.slug);
      set(cached.ok ? 'ok' : 'err', cached.label[lang]);
      return;
    }

    fetch(rw.manifest, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (json) {
        var total = json.total_pages || rw.total;
        var entry = {
          ok: true,
          label: {
            ar: 'جاهز · ' + arDigits(total) + ' صفحة',
            en: 'Live · ' + total + ' pages'
          }
        };
        manifestCache.set(rw.slug, entry);
        if (current().slug === rw.slug) set('ok', entry.label[lang]);
      })
      .catch(function () {
        var entry = {
          ok: false,
          label: { ar: 'تعذر التحقق الآن', en: 'Could not verify now' }
        };
        manifestCache.set(rw.slug, entry);
        if (current().slug === rw.slug) set('err', entry.label[lang]);
      });
  }

  /* ---------------------------------------------------------------- code */

  function snippets() {
    var rw = current();
    var base = rw.base;
    var manifest = rw.manifest;
    var alt = lang === 'en' ? 'Page 1 of the mushaf' : 'صفحة ١ من المصحف';
    var c1 = lang === 'en' ? '// The manifest: every page with its ready URL' : '// ملف الروابط: كل صفحة مع رابطها الجاهز';
    var c2 = lang === 'en' ? '// Or build the URL from a page number' : '// أو ابنِ الرابط من رقم الصفحة';
    var c3 = lang === 'en' ? '// Preload the first two pages' : '// سبّق الصفحتين الأولى والثانية';
    var c4 = lang === 'en' ? '# The manifest, then a URL built from a page number' : '# ملف الروابط، ثم رابط مبني من رقم الصفحة';

    return {
      html: '<img\n  src="' + base + '/001.webp"\n  width="654" height="960" loading="lazy"\n  alt="' + alt + '">',
      js: 'const MANIFEST = \'' + manifest + '\';\nconst BASE = \'' + base + '\';\n\n' + c1 + '\nconst { pages } = await fetch(MANIFEST).then((r) => r.json());\n\n' + c2 + '\nconst pageUrl = (n) => `${BASE}/${String(n).padStart(3, \'0\')}.webp`;\n\n' + c3 + '\npages.slice(0, 2).forEach((p) => { new Image().src = p.page_url; });',
      python: 'import json, urllib.request\n\nMANIFEST = "' + manifest + '"\nBASE = "' + base + '"\n\n' + c4 + '\nwith urllib.request.urlopen(MANIFEST) as response:\n    pages = json.load(response)["pages"]\n\nprint(pages[0]["page_url"])\n\npage_url = lambda n: f"{BASE}/{n:03d}.webp"\nprint(page_url(604))',
      rn: 'import { Image } from \'react-native\';\n\nconst BASE = \'' + base + '\';\n\nexport function MushafPage({ page }) {\n  const uri = `${BASE}/${String(page).padStart(3, \'0\')}.webp`;\n  return <Image source={{ uri }} style={{ width: 654, height: 960 }} />;\n}'
    };
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlight(code) {
    return escapeHtml(code).split('\n').map(function (line) {
      var trimmed = line.trim();
      if (trimmed.indexOf('//') === 0 || trimmed.indexOf('#') === 0) {
        return '<span class="tok-c">' + line + '</span>';
      }
      return line.replace(/('[^']*'|"[^"]*"|`[^`]*`)/g, '<span class="tok-s">$1</span>');
    }).join('\n');
  }

  var activeSnippet = 'html';

  function renderCode() {
    var out = $('#code-out');
    if (!out) return;
    var all = snippets();
    out.innerHTML = highlight(all[activeSnippet] || all.html);
    $$('.code-tab').forEach(function (tab) {
      var on = tab.getAttribute('data-snippet') === activeSnippet;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  /* ----------------------------------------------------------------- copy */

  var toastTimer = null;

  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 1600);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (!legacyCopy(text)) throw new Error('copy failed');
      });
    }
    return new Promise(function (resolve, reject) {
      legacyCopy(text) ? resolve() : reject(new Error('copy failed'));
    });
  }

  function flash(btn) {
    if (!btn) return;
    btn.classList.add('is-copied');
    setTimeout(function () { btn.classList.remove('is-copied'); }, 1400);
  }

  /* ----------------------------------------------------------------- init */

  function wire() {
    $$('.tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.slug = tab.getAttribute('data-riwayah');
        renderRiwayah();
      });
    });

    $$('.code-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeSnippet = tab.getAttribute('data-snippet');
        renderCode();
      });
    });

    var prev = $('#prev-page');
    var next = $('#next-page');
    if (prev) prev.addEventListener('click', function () { state.page -= 1; renderPage(); });
    if (next) next.addEventListener('click', function () { state.page += 1; renderPage(); });

    $$('.jump').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.page = Number(btn.getAttribute('data-page'));
        renderPage();
      });
    });

    var input = $('#page-input');
    if (input) {
      function commit() {
        var value = parseInt(input.value, 10);
        if (isNaN(value)) value = state.page;
        state.page = value;
        renderPage();
      }
      input.addEventListener('change', commit);
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); commit(); input.blur(); }
      });
    }

    var img = $('#live-img');
    var frame = $('#live-frame');
    if (img && frame) {
      img.addEventListener('load', function () {
        frame.classList.remove('is-loading', 'is-error');
      });
      img.addEventListener('error', function () {
        var currentSrc = img.getAttribute('src') || '';
        if (currentSrc.indexOf(CDN) === 0) {
          img.setAttribute('src', RAW + currentSrc.slice(CDN.length));
          return;
        }
        frame.classList.remove('is-loading');
        frame.classList.add('is-error');
      });
    }

    $$('.copy-btn[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!target) return;
        copyText(target.textContent.trim()).then(function () {
          flash(btn);
          toast(TOAST[lang]);
        }).catch(function () { toast(lang === 'en' ? 'Copy failed' : 'تعذر النسخ'); });
      });
    });

    var copyCode = $('#copy-code');
    if (copyCode) {
      copyCode.addEventListener('click', function () {
        var all = snippets();
        copyText(all[activeSnippet] || all.html).then(function () {
          flash(copyCode);
          toast(TOAST[lang]);
        }).catch(function () { toast(lang === 'en' ? 'Copy failed' : 'تعذر النسخ'); });
      });
    }

    $$('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });
  }

  function init() {
    snapshot();
    wire();

    var saved = null;
    try { saved = localStorage.getItem('mk-lang'); } catch (e) {}
    var fromQuery = null;
    try { fromQuery = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    applyLang(fromQuery === 'en' || fromQuery === 'ar' ? fromQuery : (saved === 'en' ? 'en' : 'ar'));

    // first paint of the live frame is already the correct URL
    var frame = $('#live-frame');
    if (frame) frame.classList.remove('is-loading');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
