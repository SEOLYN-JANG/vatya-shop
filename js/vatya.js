/* VATYA shop - shared behaviour: header, hero slider, product cards, list / detail rendering */
(function () {
  var P = window.VATYA_PRODUCTS || [], C = window.VATYA_CATS || [];
  var qs = new URLSearchParams(location.search);
  /* language layer: ja/*.html loads js/ja.js first (VATYA_LANG, VATYA_BASE = '../', VATYA_T = UI strings keyed by the Korean original) */
  var LANG = window.VATYA_LANG || 'ko', B = window.VATYA_BASE || '', T = window.VATYA_T || {};
  function t(s) { return T[s] || s; }
  if (B) P.forEach(function (p) {
    function pre(x) { return B + x; }
    p.img = pre(p.img); p.gallery = (p.gallery || []).map(pre); p.detail = (p.detail || []).map(pre);
  });
  function won(n) { return LANG === 'ja' ? '¥' + n.toLocaleString('ja-JP') : n.toLocaleString('ko-KR') + '원'; }   /* ja prices are JPY (js/ja.js, 12/15) */
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function catName(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i].name; return t('전체'); }
  function priceHtml(p) {
    if (p.sale) return '<i>' + p.sale + '%</i>' + won(Math.round(p.price * (100 - p.sale) / 100)) + '<del>' + won(p.price) + '</del>';
    return won(p.price) + (p.from ? '~' : '');
  }
  /* cut-out image class: transparent PNG = nk, white-background JPG cut-out = nk nkj (blended onto the grey tile) */
  function nkCls(p) { return 'nk' + (p.cutoutJpg ? ' nkj' : ''); }
  var heart = '<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>';
  function card(p) {
    var tag = p.tag ? '<span class="tag' + (p.tag === 'NEW' ? ' new' : '') + '">' + p.tag + '</span>' : '';
    return '<li class="prd"><a href="detail.html?p=' + p.id + '"><div class="img">' + tag +
      '<button type="button" class="wish" aria-label="' + t('찜') + '">' + heart + '</button>' +
      '<img class="' + nkCls(p) + '" src="' + p.img + '" alt="' + p.name + '" loading="lazy"></div>' +
      '<strong>' + p.name + '</strong><div class="sum">' + p.sum + '</div>' +
      '<div class="price">' + priceHtml(p) + '</div></a></li>';
  }
  function render(sel, list) {
    var el = document.querySelector(sel); if (!el) return;
    el.innerHTML = list.map(card).join('');
  }
  window.VATYA = { won: won, byId: byId, catName: catName, card: card, render: render, priceHtml: priceHtml, qs: qs };

  document.addEventListener('DOMContentLoaded', function () {
    /* header: drawer / search */
    var drawer = document.querySelector('.drawer');
    document.querySelectorAll('[data-open-drawer]').forEach(function (b) { b.addEventListener('click', function () { drawer && drawer.classList.add('on'); }); });
    document.querySelectorAll('[data-close-drawer]').forEach(function (b) { b.addEventListener('click', function () { drawer && drawer.classList.remove('on'); }); });
    var sl = document.querySelector('.search-layer');
    document.querySelectorAll('[data-toggle-search]').forEach(function (b) { b.addEventListener('click', function () { sl && sl.classList.toggle('on'); }); });
    /* mega menu products (best 3) */
    var mp = document.querySelector('.mega-prds');
    if (mp) mp.innerHTML = P.filter(function (p) { return p.tag === 'BEST'; }).slice(0, 3).map(function (p) {
      return '<li><a href="detail.html?p=' + p.id + '"><div class="img"><img src="' + p.img + '" alt=""></div><strong>' + p.name + '</strong><span>' + won(p.sale ? Math.round(p.price * (100 - p.sale) / 100) : p.price) + '</span></a></li>';
    }).join('');
    /* wish toggle (visual only) */
    document.addEventListener('click', function (e) {
      var w = e.target.closest('.wish'); if (!w) return;
      e.preventDefault(); w.classList.toggle('on');
    });
    /* hero slider */
    var hero = document.querySelector('.hero');
    if (hero) {
      var slides = hero.querySelectorAll('.slide'), dots = hero.querySelectorAll('.dots i'), i = 0, timer;
      function go(n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
        dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
      }
      function auto() { clearInterval(timer); if (!/[?&]shot=1/.test(location.search)) timer = setInterval(function () { go(i + 1); }, 5000); }
      hero.querySelector('.prev') && hero.querySelector('.prev').addEventListener('click', function () { go(i - 1); auto(); });
      hero.querySelector('.next') && hero.querySelector('.next').addEventListener('click', function () { go(i + 1); auto(); });
      dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
      var sx = 0;
      hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(dx < 0 ? i + 1 : i - 1); auto(); } });
      go(0); auto();
    }
    /* video section: autoplay muted when a source exists, play button fallback, sound toggle */
    var vs = document.querySelector('.video');
    if (vs) {
      var v = vs.querySelector('video'), pb = vs.querySelector('.play'), sb = vs.querySelector('.sound');
      function tryPlay() { var pr = v.play(); if (pr && pr.then) pr.then(function () { vs.classList.add('playing'); }).catch(function () { vs.classList.remove('playing'); }); }
      v.addEventListener('playing', function () { vs.classList.add('playing'); });
      v.addEventListener('pause', function () { vs.classList.remove('playing'); });
      v.addEventListener('error', function () { vs.classList.remove('playing'); }, true);
      pb.addEventListener('click', function () { tryPlay(); });
      v.addEventListener('click', function () { if (!v.paused) v.pause(); else tryPlay(); });
      sb.addEventListener('click', function () { v.muted = !v.muted; sb.textContent = v.muted ? 'SOUND ON' : 'SOUND OFF'; });
      if (!/[?&]shot=1/.test(location.search) && v.querySelector('source') && v.querySelector('source').getAttribute('src')) tryPlay();
    }
    /* category chips: mark current */
    var cur = qs.get('cate') || (location.pathname.indexOf('list.html') > -1 ? 'all' : null);
    document.querySelectorAll('.cats a, .gnb a[data-cate]').forEach(function (a) {
      var id = a.getAttribute('data-cate');
      if (cur !== null && id === cur) a.classList.add('on');
    });
    /* back-to-top button (all pages): appears after 400px of scroll, smooth-scrolls to the top */
    var tt = document.createElement('button');
    tt.type = 'button'; tt.className = 'to-top'; tt.setAttribute('aria-label', t('맨 위로'));
    tt.innerHTML = '<svg class="ico" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(tt);
    tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    function ttsc() { tt.classList.toggle('on', window.scrollY > 400 || /[?&]top=1/.test(location.search)); }
    window.addEventListener('scroll', ttsc, { passive: true }); ttsc();
    /* full menu: search icon → stripe wipe → blue menu + search */
    var fm = document.getElementById('fullmenu');
    if (fm) {
      function openMenu() { document.body.classList.add('menu-open'); setTimeout(function () { var inp = fm.querySelector('input'); if (inp && window.innerWidth >= 900) inp.focus(); }, 1100); }
      function closeMenu() { document.body.classList.remove('menu-open'); }
      document.querySelectorAll('[data-open-menu]').forEach(function (b) { b.addEventListener('click', openMenu); });
      document.querySelectorAll('[data-close-menu]').forEach(function (b) { b.addEventListener('click', closeMenu); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
      if (/[?&]menu=1/.test(location.search)) { if (/[?&]shot=1/.test(location.search)) document.body.classList.add('noanim'); document.body.classList.add('menu-open'); }
    }
    /* brand panel: [data-open-about] → vertical stripe wipe on the right half → blue brand panel */
    var ab = document.getElementById('about');
    if (ab) {
      function openAbout(e) { if (e) e.preventDefault(); document.body.classList.remove('menu-open'); document.body.classList.add('about-open'); }
      function closeAbout() { document.body.classList.remove('about-open'); }
      document.querySelectorAll('[data-open-about]').forEach(function (b) { b.addEventListener('click', openAbout); });
      document.querySelectorAll('[data-close-about]').forEach(function (b) { b.addEventListener('click', closeAbout); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAbout(); });
      if (/[?&]about=1/.test(location.search)) { if (/[?&]shot=1/.test(location.search)) document.body.classList.add('noanim'); document.body.classList.add('about-open'); }
    }
    /* journal (data: js/journal.js) */
    var J = window.VATYA_JOURNAL || [], JC = window.VATYA_JOURNAL_CATS || [];
    function jimg(p, name) { return B + 'img/journal/' + p.id + '/' + name + '.jpg'; }
    function jcard(p) {
      return '<li><a class="jr-card" href="journal_view.html?id=' + p.id + '"><div class="img"><img src="' + jimg(p, 'cover') + '" alt="' + p.title + '" loading="lazy"></div>' +
        '<div class="txt"><em>' + p.label + '</em><strong>' + p.title + '</strong><p>' + p.summary + '</p></div></a></li>';
    }
    /* hide journal category links with no posts, in every menu (11/30: only the leaflet is left) */
    document.querySelectorAll('a[href*="journal.html?cate="]').forEach(function (a) {
      var c = (a.getAttribute('href').match(/cate=(\w+)/) || [])[1];
      if (c && c !== 'all' && !J.some(function (p) { return p.cats.indexOf(c) > -1; })) (a.parentNode.tagName === 'LI' ? a.parentNode : a).style.display = 'none';
    });
    var jm = document.querySelector('[data-journal="main"]');
    if (jm && J.length) {
      jm.innerHTML = J.map(jcard).join('');
      var jsec = jm.closest('.jr-main'), ji = 0, jtm;
      function jper() { return window.innerWidth < 900 ? 1 : 2; }
      function jmax() { return Math.max(0, jm.children.length - jper()); }
      function jgo(n) { ji = Math.max(0, Math.min(jmax(), n)); var li = jm.children[0]; if (!li) return; jm.style.transform = 'translateX(' + (-ji * (li.getBoundingClientRect().width + 2)) + 'px)'; }
      function jauto() { clearInterval(jtm); if (!/[?&]shot=1/.test(location.search)) jtm = setInterval(function () { jgo(ji >= jmax() ? 0 : ji + 1); }, 5000); }
      jsec.querySelector('.jprev') && jsec.querySelector('.jprev').addEventListener('click', function () { jgo(ji - 1); jauto(); });
      jsec.querySelector('.jnext') && jsec.querySelector('.jnext').addEventListener('click', function () { jgo(ji + 1); jauto(); });
      var jx = 0;
      jm.addEventListener('touchstart', function (e) { jx = e.touches[0].clientX; }, { passive: true });
      jm.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - jx; if (Math.abs(dx) > 40) { jgo(dx < 0 ? ji + 1 : ji - 1); jauto(); } });
      window.addEventListener('resize', function () { jgo(ji); });
      jgo(0); jauto();
    }
    /* main journal A안: feature photo + numbered list, hover/focus switches, auto-advance 5s (paused while hovering) */
    var jf = document.querySelector('[data-journal="feat"]'), jx = document.querySelector('[data-journal="index"]');
    if (jf && jx && J.length) {
      jf.innerHTML = J.map(function (p, i) {
        var f = p.feat || { img: 'cover' };
        var st = 'object-fit:' + (f.fit || 'cover') + ';' + (f.pos ? 'object-position:' + f.pos + ';' : '');
        return '<a href="journal_view.html?id=' + p.id + '" class="' + (i ? '' : 'on') + '"' + (f.bg ? ' style="background:' + f.bg + '"' : '') + '><img src="' + jimg(p, f.img) + '" alt="' + p.title + '" style="' + st + '"' + (i ? ' loading="lazy"' : '') + '><span class="tag">' + p.label + '</span></a>';
      }).join('');
      jx.innerHTML = J.map(function (p, i) {
        return '<li class="' + (i ? '' : 'on') + '"><a href="journal_view.html?id=' + p.id + '"><span class="n">' + ('0' + (i + 1)).slice(-2) + '</span><div><em>' + p.label + '</em><strong>' + p.title + '</strong><p>' + p.summary + '</p></div></a></li>';
      }).join('');
      var fa = jf.children, lr = jx.children, fi = 0, ftm, hov = false;
      function fgo(n) { fi = (n + lr.length) % lr.length; for (var q = 0; q < lr.length; q++) { lr[q].classList.toggle('on', q === fi); fa[q].classList.toggle('on', q === fi); } }
      function fauto() { clearInterval(ftm); if (/[?&]shot=1/.test(location.search)) return; ftm = setInterval(function () { if (!hov) fgo(fi + 1); }, 5000); }
      Array.prototype.forEach.call(lr, function (li, q) {
        li.addEventListener('mouseenter', function () { fgo(q); });
        li.querySelector('a').addEventListener('focus', function () { fgo(q); });
      });
      var sec = jf.closest('.jr-a');
      sec.addEventListener('mouseenter', function () { hov = true; });
      sec.addEventListener('mouseleave', function () { hov = false; });
      var m = (location.search.match(/[?&]jr=(\d)/) || [])[1]; fgo(m ? +m - 1 : 0); fauto();
    }
    if (/journal/.test(location.pathname)) document.querySelectorAll('.gnb a[data-nav="journal"]').forEach(function (a) { a.classList.add('on'); });
    var jl = document.querySelector('[data-journal="list"]');
    if (jl) {
      var jc = qs.get('cate') || 'all';
      var jlist = jc === 'all' ? J : J.filter(function (p) { return p.cats.indexOf(jc) > -1; });
      document.querySelectorAll('.cats a[data-jcate]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-jcate') === jc); });
      var jn = JC.filter(function (c) { return c.id === jc; })[0];
      document.querySelectorAll('[data-jcate-name]').forEach(function (el) { el.textContent = jn && jc !== 'all' ? jn.name : t('저널'); });
      var jcnt = document.querySelector('[data-jcount]'); if (jcnt) jcnt.textContent = jlist.length;
      jl.innerHTML = jlist.length ? jlist.map(jcard).join('') : '';
      var je = document.querySelector('.jr-empty'); if (je) je.style.display = jlist.length ? 'none' : 'block';
    }
    var jv = document.querySelector('.jr-view');
    if (jv && J.length) {
      var pid = qs.get('id'), k = 0;
      J.forEach(function (p, idx) { if (p.id === pid) k = idx; });
      var post = J[k];
      document.title = post.title + ' | ' + t('VATYA 저널');
      jv.querySelector('.vhead em').textContent = post.label;
      jv.querySelector('.vhead h1').textContent = post.title;
      jv.querySelector('.vhead p').innerHTML = post.body.join('<br>');
      jv.querySelector('.pics').innerHTML = post.images.map(function (n) { return '<img src="' + jimg(post, n) + '" alt="' + post.title + '" loading="lazy">'; }).join('');
      var pv = J[k - 1], nx = J[k + 1];
      var pa = jv.querySelector('.jr-nav .prev'), na = jv.querySelector('.jr-nav .next');
      if (pv) { pa.href = 'journal_view.html?id=' + pv.id; pa.innerHTML = '<small>NEWER</small>' + pv.title; } else pa.style.visibility = 'hidden';
      if (nx) { na.href = 'journal_view.html?id=' + nx.id; na.innerHTML = '<small>OLDER</small>' + nx.title; } else na.style.visibility = 'hidden';
    }
    /* header: transparent on home (kept transparent after scroll since 2026-11-09; .scrolled still toggled for future use) */
    var hd = document.querySelector('.header');
    if (hd && document.body.classList.contains('home')) {
      function sc() { hd.classList.toggle('scrolled', window.scrollY > 40); }
      window.addEventListener('scroll', sc, { passive: true }); sc();
      if (/[?&]scrolled=1/.test(location.search)) hd.classList.add('scrolled');
    }
    /* index: best sellers full-bleed (ids from data-ids) */
    var bf = document.querySelector('[data-list="best-full"]');
    if (bf) {
      var ids = (bf.getAttribute('data-ids') || '').split(',');
      bf.innerHTML = ids.map(function (id) {
        /* "id@n" = use the n-th product photo (1-based) as the portrait shot */
        var pk = id.trim().split('@'), p = byId(pk[0]); if (!p) return '';
        var gi = pk[1] ? Math.max(0, +pk[1] - 1) : 0;
        if (p.gallery && p.gallery[gi]) p = Object.assign({}, p, { gallery: [p.gallery[gi]] });
        var price = won(p.sale ? Math.round(p.price * (100 - p.sale) / 100) : p.price) + (p.from ? '~' : '');
        var tag = p.tag ? '<span class="tag' + (p.tag === 'NEW' ? ' new' : '') + '">' + p.tag + '</span>' : '';
        /* best = lifestyle photo (first product photo); falls back to the cut-out */
        var ph = p.gallery && p.gallery.length ? '<img src="' + p.gallery[0] + '" alt="' + p.name + '">' : '<img class="' + nkCls(p) + '" src="' + p.img + '" alt="' + p.name + '">';
        return '<li class="prd"><a href="detail.html?p=' + p.id + '"><div class="img">' + tag + ph + '</div><div class="cap"><strong>' + p.name + '</strong><span class="price">' + price + '</span></div></a></li>';
      }).join('');
      /* slider: step one item, 4 visible on pc / 2 on mobile (ILKW style 2026-11-11), swipe + arrows + 4s auto */
      var bsec = bf.closest('.best-full'), bi = 0, btm;
      function bper() { return window.innerWidth < 900 ? 2 : 4; }
      function bmax() { return Math.max(0, bf.children.length - bper()); }
      function bgo(n) { bi = Math.max(0, Math.min(bmax(), n)); var li = bf.children[0]; if (!li) return; var gap = parseFloat(getComputedStyle(bf).columnGap) || 0; var step = li.getBoundingClientRect().width + gap; bf.style.transform = 'translateX(' + (-bi * step) + 'px)'; }
      function bauto() { clearInterval(btm); if (!/[?&]shot=1/.test(location.search)) btm = setInterval(function () { bgo(bi >= bmax() ? 0 : bi + 1); }, 4000); }
      bsec.querySelector('.bprev') && bsec.querySelector('.bprev').addEventListener('click', function () { bgo(bi - 1); bauto(); });
      bsec.querySelector('.bnext') && bsec.querySelector('.bnext').addEventListener('click', function () { bgo(bi + 1); bauto(); });
      var bx = 0;
      bf.addEventListener('touchstart', function (e) { bx = e.touches[0].clientX; }, { passive: true });
      bf.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - bx; if (Math.abs(dx) > 40) { bgo(dx < 0 ? bi + 1 : bi - 1); bauto(); } });
      window.addEventListener('resize', function () { bgo(bi); });
      bgo(0); bauto();
    }
    /* index: designer slides from js/designers.js (left = blue panel: name, intro, collab product card + button / right = photo) */
    var DZ = window.VATYA_DESIGNERS || [];
    var dtr = document.querySelector('[data-designers="main"]');
    if (dtr && DZ.length) {
      var dids = (dtr.getAttribute('data-ids') || '').split(',');
      dtr.innerHTML = dids.map(function (id, k) {
        var z = DZ.filter(function (x) { return x.id === id.trim(); })[0]; if (!z) return '';
        var pr = z.products.length ? byId(z.products[0]) : null;
        var photo = z.photos.length ? B + 'img/designers/' + z.photos[0] : (pr && pr.gallery.length ? pr.gallery[0] : '');
        var text = z.lead || z.body.split(/\n{2,}/)[0].replace(/\n/g, ' ');
        /* no collab product yet (e.g. 계량컵 before launch) → button to the designer page */
        var prod = pr ? '<div class="prod"><img class="' + nkCls(pr) + '" src="' + pr.img + '" alt="' + pr.name + '"><div><strong>' + pr.name + '</strong><span>' + priceHtml(pr) + '</span><a class="btn" href="detail.html?p=' + pr.id + '">' + t('제품 보러가기') + '</a></div></div>'
          : '<a class="btn go" href="designer_view.html?id=' + z.id + '">' + t(z.brand ? '브랜드 보러가기' : '디자이너 보러가기') + '</a>';
        return '<div class="slide' + (k ? '' : ' on') + '"><div class="names"><div><div class="eyebrow">' + (z.brand ? 'Brand' : 'Designer') + ' ' + ('0' + (k + 1)).slice(-2) + '</div><div class="nm"><a href="designer_view.html?id=' + z.id + '">' + z.name + '</a></div><div class="en">' + z.place + (z.site ? ' · ' + z.site : '') + '</div><p>' + text + '</p></div>' + prod + '</div>' +
          '<div class="band"></div><div class="pic"><img src="' + photo + '" alt="' + z.name + '"></div></div>';
      }).join('');
    }
    /* index: designers, one per slide, auto roll 6s */
    var dsec = document.querySelector('.designers');
    if (dsec) {
      var ds = dsec.querySelectorAll('.slide'), di = 0, dtm, cnt = dsec.querySelector('.cnt');
      function dgo(n) { di = (n + ds.length) % ds.length; ds.forEach(function (s, k) { s.classList.toggle('on', k === di); }); if (cnt) cnt.textContent = ('0' + (di + 1)).slice(-2) + ' / ' + ('0' + ds.length).slice(-2); }
      function dauto() { clearInterval(dtm); if (!/[?&]shot=1/.test(location.search)) dtm = setInterval(function () { dgo(di + 1); }, 6000); }
      dsec.querySelector('.dprev') && dsec.querySelector('.dprev').addEventListener('click', function () { dgo(di - 1); dauto(); });
      dsec.querySelector('.dnext') && dsec.querySelector('.dnext').addEventListener('click', function () { dgo(di + 1); dauto(); });
      dgo(0); dauto();
    }
    /* list */
    var lg = document.querySelector('[data-list="cate"]');
    if (lg) {
      var cid = qs.get('cate') || 'all', q = (qs.get('q') || '').trim();
      var list = cid === 'all' ? P : P.filter(function (p) { return p.cats.indexOf(cid) > -1; });
      if (q) { list = list.filter(function (p) { return (p.name + ' ' + p.sum).toLowerCase().indexOf(q.toLowerCase()) > -1; }); var ph = document.querySelector('.page-head p'); if (ph) ph.textContent = t('"{q}" 검색 결과').replace('{q}', q); }
      var sort = qs.get('sort') || 'new';
      if (sort === 'low') list = list.slice().sort(function (a, b) { return a.price - b.price; });
      if (sort === 'high') list = list.slice().sort(function (a, b) { return b.price - a.price; });
      if (sort === 'review') list = list.slice().sort(function (a, b) { return b.rv - a.rv; });
      document.querySelectorAll('[data-cate-name]').forEach(function (el) { el.textContent = catName(cid); });
      var cnt = document.querySelector('[data-count]'); if (cnt) cnt.textContent = list.length;
      document.querySelectorAll('.list-bar .sort a').forEach(function (a) {
        a.href = 'list.html?cate=' + cid + '&sort=' + a.getAttribute('data-sort');
        a.classList.toggle('on', a.getAttribute('data-sort') === sort);
      });
      document.title = catName(cid) + ' | VATYA';
      render('[data-list="cate"]', list);
    }
    /* designers list + designer page (js/designers.js) */
    if (/designer/.test(location.pathname)) document.querySelectorAll('.gnb a[data-nav="designers"]').forEach(function (a) { a.classList.add('on'); });
    var dzl = document.querySelector('[data-designers="list"]');
    if (dzl && DZ.length) {
      dzl.innerHTML = DZ.map(function (z) {
        var face = z.logo ? '<img class="logo" src="' + B + 'img/designers/' + z.logo + '" alt="' + z.name + '"><img class="hover" src="' + B + 'img/designers/' + z.hover + '" alt="">' : '<span class="word">' + z.name + '</span>';
        return '<li class="' + (z.logo ? '' : 'noimg') + '"><a href="designer_view.html?id=' + z.id + '" aria-label="' + z.name + '">' + face + '</a></li>';
      }).join('');
    }
    var dzv = document.querySelector('.dz-view');
    if (dzv && DZ.length) {
      var z = DZ.filter(function (x) { return x.id === qs.get('id'); })[0] || DZ[0];
      document.title = z.name + ' | VATYA';
      var zp = z.products.map(byId).filter(Boolean);
      var pics = z.photos.map(function (f) { return B + 'img/designers/' + f; });
      zp.forEach(function (pp) { pics = pics.concat(pp.gallery.slice(0, pics.length ? 2 : 5)); });
      var trk = dzv.querySelector('.dz-track'), dots = dzv.querySelector('.dz-dots');
      trk.innerHTML = pics.map(function (s, k) { return '<img class="' + (k ? '' : 'on') + '" src="' + s + '" alt="' + z.name + '">'; }).join('');
      dots.innerHTML = pics.map(function (s, k) { return '<i class="' + (k ? '' : 'on') + '"></i>'; }).join('');
      var zi = 0, zt; function zgo(n) { zi = (n + pics.length) % pics.length; trk.querySelectorAll('img').forEach(function (im, k) { im.classList.toggle('on', k === zi); }); dots.querySelectorAll('i').forEach(function (d, k) { d.classList.toggle('on', k === zi); }); }
      dzv.querySelector('.dz-prev').addEventListener('click', function () { zgo(zi - 1); });
      dzv.querySelector('.dz-next').addEventListener('click', function () { zgo(zi + 1); });
      if (pics.length < 2) dzv.querySelector('.dz-photos').classList.add('single');
      if (!/[?&]shot=1/.test(location.search) && pics.length > 1) zt = setInterval(function () { zgo(zi + 1); }, 5000);
      dzv.querySelector('.dz-text h1').textContent = z.name;
      dzv.querySelector('.dz-meta').textContent = z.place + (z.site ? ' · ' + z.site : '');
      var ld = dzv.querySelector('.dz-lead'); if (z.lead && z.body) ld.textContent = z.lead; else ld.style.display = 'none';
      dzv.querySelector('.dz-body').innerHTML = (z.body || z.lead).split(/\n{2,}/).map(function (para) { return '<p>' + para.replace(/\n/g, '<br>') + '</p>'; }).join('');
      if (zp.length) render('[data-list="dz-prods"]', zp); else dzv.querySelector('.dz-prods').style.display = 'none';
    }
    /* detail */
    var dt = document.querySelector('.detail-top');
    if (dt) {
      var p = byId(qs.get('p')) || P[0];
      document.title = p.name + ' | VATYA';
      /* gallery = 누끼컷 first, then the product photos (대표님 지시 2026-11-27) */
      var imgs = [p.img].concat(p.gallery || []);
      var main = dt.querySelector('.gallery .main img'); main.src = imgs[0]; main.alt = p.name; main.className = nkCls(p);
      dt.querySelector('.gallery .thumbs').innerHTML = imgs.map(function (s, k) { return '<button type="button" class="' + (k ? '' : 'on') + '" data-src="' + s + '" data-k="' + k + '"><img class="' + (k ? '' : nkCls(p)) + '" src="' + s + '" alt=""' + (k > 5 ? ' loading="lazy"' : '') + '></button>'; }).join('');
      dt.querySelectorAll('.thumbs button').forEach(function (b) { b.addEventListener('click', function () { main.src = b.getAttribute('data-src'); main.className = b.getAttribute('data-k') === '0' ? nkCls(p) : ''; dt.querySelectorAll('.thumbs button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); }); });
      dt.querySelector('.info .tags').innerHTML = p.tag ? '<span class="' + (p.tag === 'NEW' ? 'new' : '') + '">' + p.tag + '</span>' : '';
      dt.querySelector('.info h1').textContent = p.name;
      dt.querySelector('.info .sum').textContent = p.sum;
      dt.querySelector('.info .price').innerHTML = priceHtml(p);
      dt.querySelector('.spec').innerHTML = Object.keys(p.spec || {}).map(function (k) { return '<div><dt>' + t(k) + '</dt><dd>' + p.spec[k] + '</dd></div>'; }).join('') + '<div><dt>' + t('배송비') + '</dt><dd>' + t('3,000원 (5만원 이상 무료)') + '</dd></div>';
      var unit = p.sale ? Math.round(p.price * (100 - p.sale) / 100) : p.price, q = 1;
      var qn = dt.querySelector('.qty .ctl span'), qt = dt.querySelector('.qty b'), tt = dt.querySelector('.total b'), qnm = dt.querySelector('.qty .name');
      function upd() { qn.textContent = q; qt.textContent = won(unit * q); tt.textContent = won(unit * q); }
      dt.querySelector('.qty .minus').addEventListener('click', function () { if (q > 1) { q--; upd(); } });
      dt.querySelector('.qty .plus').addEventListener('click', function () { q++; upd(); });
      qnm.textContent = p.name;
      /* options with their own price (js/ja.js p.opts, same list and +/- notation as the partner shop). The option that costs
         the shown price is preselected, so the total is right from the start */
      var osel = dt.querySelector('.opt select');
      if (osel && p.opts && p.opts.length) {
        var base = p.from ? p.price : (p.base || p.price);
        osel.innerHTML = '<option value="">' + t('옵션을 선택하세요') + '</option>' + p.opts.map(function (o, k) {
          var d = o.price - base, diff = d ? ' (' + (d > 0 ? '+' : '-') + won(Math.abs(d)) + ')' : '';
          return '<option value="' + k + '">' + o.label + (p.from ? ' ' + won(o.price) : diff) + '</option>';
        }).join('');
        var pre = 0; p.opts.forEach(function (o, k) { if (o.price === p.price && !pre) pre = k + 1; });
        osel.selectedIndex = pre || 1;
        var pick = function () { var o = p.opts[+osel.value]; if (!o) return; unit = o.price; qnm.textContent = p.name + ' / ' + o.label; upd(); };
        osel.addEventListener('change', pick); pick();
      } else if (osel && LANG === 'ja') osel.closest('.opt').style.display = 'none';
      upd();
      document.querySelectorAll('[data-prd-name]').forEach(function (el) { el.textContent = p.name; });
      /* detail body = 상세페이지 images in order; when they exist the generic intro/point blocks are hidden */
      var dc = document.querySelector('.detail-content .photos');
      if (dc) {
        var det = p.detail && p.detail.length ? p.detail : (p.gallery || []);
        dc.innerHTML = det.map(function (s) { return '<img src="' + s + '" alt="' + p.name + ' ' + t('상세') + '" loading="lazy">'; }).join('');
        if (p.detail && p.detail.length) document.querySelector('.detail-content').classList.add('has-detail');
      }
      if (p.designer && window.VATYA_DESIGNERS) {
        var dz = window.VATYA_DESIGNERS.filter(function (z) { return z.id === p.designer; })[0];
        var sm = dt.querySelector('.info .sum'); if (dz && sm) sm.innerHTML = p.sum + ' <a class="by" href="designer_view.html?id=' + dz.id + '">Designed by ' + dz.name + '</a>';
      }
      var ct = document.querySelector('.detail-content .crumb-cate'); if (ct) { ct.textContent = catName(p.cats[0]); ct.href = 'list.html?cate=' + p.cats[0]; }
      render('[data-list="related"]', P.filter(function (x) { return x.id !== p.id && x.cats.indexOf(p.cats[0]) > -1; }).slice(0, 4));
    }
    /* language switch: same page and query in the other language (ko = site root, ja = /ja/) */
    var pg = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-lang]').forEach(function (a) { a.href = (LANG === 'ja' ? '../' : 'ja/') + pg + location.search; });
    if (LANG !== 'ja') glueLast(document);
  });

  /* 마지막 줄에 한 어절만 떨어지지 않게: 3어절 이상 문구의 마지막 두 어절을 줄바꿈 없는 공백으로 묶는다 */
  var glued = new WeakSet();
  function glueLast(root) {
    root.querySelectorAll('p,li,dd,td,h1,h2,h3,h4,h5,h6,strong,blockquote,figcaption,.sum,.lead,.benefit div').forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      if (words.length < 3) return;
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, last = null;
      while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) last = n;
      if (!last || glued.has(last)) return;
      var t = last.nodeValue.replace(/\s+$/, ''), i = t.lastIndexOf(' ');
      if (i < 1) return;
      var tail = t.slice(t.lastIndexOf(' ', i - 1) + 1);
      if (tail.length > 18) return;
      last.nodeValue = t.slice(0, i) + ' ' + t.slice(i + 1) + last.nodeValue.slice(t.length);
      glued.add(last);
    });
  }
  window.VATYA.glueLast = glueLast;
})();
