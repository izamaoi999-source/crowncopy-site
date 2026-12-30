/* ============================================================
   app.js — 크라운출판사 리디자인 공통 스크립트 (자체 작성)
   헤더/푸터/슬라이더/상품카드/게시판/상세/회사소개 렌더링
   데이터: js/data.js (window.MODATA — 미러에서 추출)
   ============================================================ */
(function () {
  'use strict';

  var D = window.MODATA || {};

  /* 관리자 설정 (js/site-config.js의 window.CROWN_CONFIG + 이 브라우저 미리보기(localStorage)) */
  var CFG = (function () {
    var out = {};
    try { out = JSON.parse(window.CROWN_CONFIG ? JSON.stringify(window.CROWN_CONFIG) : '{}') || {}; } catch (e) {}
    try { Object.assign(out, JSON.parse(localStorage.getItem('crownCfg') || '{}')); } catch (e) {}
    return out;
  })();
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function won(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  function disc(b) { return (b.price && b.sale) ? Math.round((1 - b.sale / b.price) * 100) : 0; }
  function param(name) { return new URLSearchParams(location.search).get(name) || ''; }
  /* 온라인 서점 구매 링크 (기본값 + 관리자 설정). 패턴의 {q} 자리에 도서 제목 검색어가 들어감 */
  var DEFAULT_STORES = [
    { name: '교보문고', icon: 'img/store-kyobo.png?v=2', pattern: 'https://search.kyobobook.co.kr/search?keyword={q}' },
    { name: '예스24', icon: 'img/store-yes24.ico?v=2', pattern: 'https://www.yes24.com/product/search?keyword={q}' },
    { name: '알라딘', icon: 'img/store-aladin.ico?v=2', pattern: 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchWord={q}' },
  ];
  function storeLinks(b) {
    var q = encodeURIComponent(b.title || '');
    var bs = ((CFG.bookStores || {})[b.id]) || {};
    var off = bs.off || [];               /* 이 책에서 숨길 서점 이름 */
    var urls = bs.urls || {};             /* 서점 이름별 직접 구매 링크 */
    var stores = (CFG.stores && CFG.stores.length ? CFG.stores : DEFAULT_STORES);
    return stores
      .filter(function (s) { return off.indexOf(s.name) < 0; })
      .map(function (s) {
        return { name: s.name || '서점', icon: s.icon || '', url: urls[s.name] || String(s.pattern || '').replace('{q}', q) };
      })
      .filter(function (s) { return s.url; });
  }
  /* 표지: 관리자 교체본 → 원본 썸네일 */
  function cover(b) { return (CFG.covers && CFG.covers[b.id]) || b.thumb || ''; }
  function catName(id) {
    var c = (D.categories || []).find(function (x) { return x.id === id; });
    return c ? c.name : '';
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function demo(msg) {
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-demo]');
      if (el) { e.preventDefault(); toast(el.getAttribute('data-demo')); }
    });
  }

  /* ============================================================
     헤더 / 드로어
     ============================================================ */
  function buildHeader() {
    var host = $('#site-header');
    if (!host) return;
    var activeNav = document.body.getAttribute('data-nav') || '';

    var navItems = (D.nav || []).map(function (m) {
      var cls = m.label === activeNav ? ' class="active"' : '';
      var subs = (m.sub || []).map(function (s) {
        return '<a href="' + esc(s.href) + '">' + esc(s.name) + '</a>';
      }).join('');
      return '<li' + cls + '><a href="' + esc(m.home) + '">' + esc(m.label) + '</a>' +
        '<div class="dropdown">' + subs + '</div></li>';
    }).join('');

    var drawerNav = (D.nav || []).map(function (m) {
      var subs = (m.sub || []).map(function (s) {
        return '<a href="' + esc(s.href) + '">' + esc(s.name) + '</a>';
      }).join('');
      return '<details' + (m.label === activeNav ? ' open' : '') + '><summary>' + esc(m.label) + '</summary><div class="dsub">' + subs + '</div></details>';
    }).join('');

    host.innerHTML =
      '<div class="un-header"><div class="container un-header-in">' +
        '<a class="logo" href="index.html">' +
          (D.brand && D.brand.logo ? '<img src="' + esc(D.brand.logo) + '" alt="' + esc((D.brand.nameKo || '') + ' 로고') + '">' : '') +
        '</a>' +
        '<nav class="un-nav" aria-label="주요 메뉴"><ul class="nav-list">' + navItems + '</ul></nav>' +
        '<div class="un-right">' +
          '<a class="un-login" href="login.html">로그인</a>' +
          '<button class="hamburger" aria-label="메뉴 열기" data-drawer-open><span></span></button>' +
        '</div>' +
      '</div></div>' +
      '<div class="drawer-backdrop" data-drawer-close></div>' +
      '<aside class="drawer" aria-label="모바일 메뉴"><div class="drawer-head">' +
        (D.brand && D.brand.logo ? '<a class="logo" href="index.html"><img src="' + esc(D.brand.logo) + '" alt="로고"></a>' : '<span class="logo-text"></span>') +
        '<button class="drawer-close" aria-label="닫기" data-drawer-close>✕</button>' +
      '</div><div class="drawer-body">' +
        '<form class="searchbox" data-searchform><input type="text" name="q" placeholder="도서명 검색" aria-label="도서 검색"><button type="submit" aria-label="검색">🔍</button></form>' +
        '<div class="drawer-memu">' + drawerNav + '</div>' +
        '<div class="drawer-links"><a href="login.html">로그인</a></div>' +
      '</div></aside>';

    /* 드로어 동작 */
    $$('[data-drawer-open]').forEach(function (b) {
      b.addEventListener('click', function () { document.body.classList.add('drawer-open'); });
    });
    $$('[data-drawer-close]').forEach(function (b) {
      b.addEventListener('click', function () { document.body.classList.remove('drawer-open'); });
    });

  }

  /* 검색 제출 (이벤트 위임: 헤더/드로어/히어로 검색폼 전부 처리) */
  function bindSearch() {
    document.addEventListener('submit', function (e) {
      var f = e.target && e.target.closest ? e.target.closest('[data-searchform]') : null;
      if (!f) return;
      e.preventDefault();
      var inp = f.querySelector('input[name=q]');
      var v = ((inp && inp.value) || '').trim();
      if (v.length < 2) { toast('검색어는 두 글자 이상 입력해 주세요.'); return; }
      location.href = 'shop-list.html?q=' + encodeURIComponent(v);
    });
  }

  /* ============================================================
     푸터
     ============================================================ */
  function buildFooter() {
    var host = $('#site-footer');
    if (!host) return;
    var info = (D.brand && D.brand.footerInfo) || [];
    var copyLine = info.find(function (l) { return /^COPYRIGHT/i.test(l); }) || '';
    var telM = info.join(' ').match(/TEL\s*:?\s*([0-9][0-9,\-\s]*[0-9])/);
    var brandLine = info.find(function (l) { return l.indexOf('|') > 0; }) || info[0] || '';

    host.innerHTML =
      '<footer class="un-footer"><div class="container">' +
        '<div class="ft-top">' +
          '<a class="logo" href="index.html">' + (D.brand && D.brand.logo ? '<img src="' + esc(D.brand.logo) + '" alt="로고">' : '') + '</a>' +
          '<div class="ft-sns">' + (D.sns || []).map(function (s) {
            return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener" aria-label="SNS"><img src="' + esc(s.icon) + '" alt=""></a>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="ft-links">' +
          '<a class="strong" href="index.html">홈</a>' +
          '<a href="https://www.crownbook.co.kr/bbs/content.php?co_id=provision">사이트이용약관</a>' +
          '<a href="https://www.crownbook.co.kr/bbs/content.php?co_id=privacy">개인정보취급방침</a>' +
          '<a href="board-list.html?board=s61">질문과답변</a>' +
          '<a href="faq.html">자주하는질문</a>' +
          '<a href="company.html#sec-s16">찾아오시는길</a>' +
          '<a href="https://www.crownbook.co.kr/content.php?type=popup&co_id=site_map">사이트맵</a>' +
          '<a href="admin.html" style="color:#bbb">관리자</a>' +
        '</div>' +
        '<div class="ft-info">' +
          '<div>' + info.filter(function (l) { return l !== copyLine; }).map(function (l) { return esc(l); }).join('<br>') + '</div>' +
          (telM ? '<div>고객센터 <b style="color:#111">' + esc(telM[1].trim()) + '</b></div>' : '') +
          (D.brand && D.brand.escrow ? '<img src="' + esc(D.brand.escrow) + '" alt="안전결제마크" loading="lazy">' : '') +
        '</div>' +
        (copyLine ? '<div class="ft-copy">' + esc(copyLine) + '</div>' : '') +
      '</div></footer>';
  }

  /* ============================================================
     히어로 슬라이더
     ============================================================ */
  function initHero() {
    var host = $('#hero');
    if (!host) return;
    var bs = D.banners || [];
    var bg = CFG.hero || (bs.length ? bs[0].img : '');
    var chips = (D.categories || []).slice(0, 5).map(function (c) {
      return '<a href="shop-list.html?cat=' + c.id + '">' + esc(c.name) + '</a>';
    }).join('');
    host.innerHTML =
      '<div class="hero-un"' + (bg ? ' style="background-image:url(\'' + esc(bg) + '\')"' : '') + '>' +
        '<div class="ov"></div>' +
        '<div class="hero-un-in">' +
          '<h1>' + esc((D.brand && D.brand.nameKo) || '') + '</h1>' +
          '<p class="hero-sub">운전 · 국가기술자격 · 취업 · 수험서 전문 출판사</p>' +
          '<form class="un-search" data-searchform>' +
            '<input type="text" name="q" placeholder="도서·저자 검색" aria-label="도서 검색" maxlength="40">' +
            '<button type="submit" aria-label="검색">→</button>' +
          '</form>' +
          '<div class="hero-chips">' + chips + '</div>' +
        '</div>' +
      '</div>';
  }

  /* ============================================================
     캐러셀
     ============================================================ */
  function initCarousels(root) {
    $$('.carousel', root || document).forEach(function (car) {
      if (car.getAttribute('data-car-bound')) return;
      car.setAttribute('data-car-bound', '1');
      var track = $('.car-track', car);
      var prev = $('.car-btn.prev', car);
      var next = $('.car-btn.next', car);
      if (!track) return;
      function step() { return Math.max(200, track.clientWidth * 0.85); }
      function upd() {
        if (prev) prev.disabled = track.scrollLeft <= 4;
        if (next) next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      }
      if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
      if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
      track.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    });
  }

  /* ============================================================
     상품 카드
     ============================================================ */
  function bookCard(b, prefer) {
    var badges = b.badge || [];
    var ribbon = '';
    if (prefer === 'best' && badges.indexOf('best') >= 0) ribbon = '<span class="ribbon best">베스트</span>';
    else if (badges.indexOf('new') >= 0) ribbon = '<span class="ribbon new">신간</span>';
    else if (badges.indexOf('best') >= 0) ribbon = '<span class="ribbon best">베스트</span>';
    var d = disc(b);
    var img = cover(b);
    return '<article class="tile">' +
      '<a class="tile-img" href="shop-item.html?id=' + encodeURIComponent(b.id) + '">' + ribbon +
        (img ? '<img loading="lazy" src="' + esc(img) + '" alt="' + esc(b.title) + '">' : '<div class="noimg">표지 준비중</div>') +
        '<span class="tile-over"><span class="t-title">' + esc(b.title) + '</span>' +
        (b.author ? '<span class="t-author">' + esc(b.author) + '</span>' : '') + '</span>' +
      '</a>' +
      '<div class="tile-meta">' +
        (d ? '<span class="disc">' + d + '%</span>' : '') +
        '<span class="sale">' + won(b.sale) + '원</span>' +
        (b.price ? '<span class="orig">' + won(b.price) + '원</span>' : '') +
      '</div>' +
    '</article>';
  }
  function cardsHtml(list, prefer) { return list.map(function (b) { return bookCard(b, prefer); }).join(''); }

  /* ============================================================
     메인 페이지
     ============================================================ */
  function renderIndex() {
    var books = D.books || [];

    /* 카테고리 칩 */
    var catsHost = $('#cats');
    if (catsHost) {
      catsHost.innerHTML = (D.categories || []).map(function (c) {
        var n = books.filter(function (b) { return (b.cats || []).indexOf(c.id) >= 0; }).length;
        return '<a class="cat-chip" href="shop-list.html?cat=' + c.id + '">' +
          '<span class="cat-name">' + esc(c.name) + '</span>' +
          '<span class="cat-count">' + n + '권</span></a>';
      }).join('');
    }

    /* 신간 / 베스트 */
    var news = books.filter(function (b) { return b.badge && b.badge.indexOf('new') >= 0; }).slice(0, 20);
    var best = books.filter(function (b) { return b.badge && b.badge.indexOf('best') >= 0; }).slice(0, 20);
    if (!news.length) news = books.slice().sort(function (a, b) { return (b.pubdate || '').localeCompare(a.pubdate || ''); }).slice(0, 15);
    if (!best.length) best = books.slice().sort(function (a, b) { return (b.sales || 0) - (a.sales || 0); }).slice(0, 15);
    var nt = $('#news-grid'); if (nt) nt.innerHTML = cardsHtml(news);
    var bt = $('#best-grid'); if (bt) bt.innerHTML = cardsHtml(best, 'best');

    /* 공지사항 */
    var nHost = $('#notice-list');
    if (nHost) {
      nHost.innerHTML = (D.notices || []).map(function (n) {
        return '<li><a href="' + esc(n.link) + '" target="_blank" rel="noopener">' +
          '<span class="n-title">' + esc(n.title) + '</span><span class="n-date">' + esc(n.date) + '</span></a></li>';
      }).join('') || '<li><a><span class="n-title">공지가 없습니다.</span></a></li>';
    }

    /* 중간 배너 (관리자 슬롯 교체 지원) */
    var mHost = $('#middles');
    if (mHost) {
      var mdefs = D.middles || [];
      var cm = CFG.middles || [];
      var ms = [];
      for (var mi = 0; mi < Math.max(mdefs.length, cm.length); mi++) {
        var mimg = cm[mi] || (mdefs[mi] && mdefs[mi].img);
        if (mimg) ms.push({ img: mimg, link: mdefs[mi] ? mdefs[mi].link : '#' });
      }
      mHost.innerHTML = ms.map(function (m) {
        return '<a href="' + esc(m.link) + '"><img loading="lazy" src="' + esc(m.img) + '" alt="안내 배너"></a>';
      }).join('');
    }

    /* 추천도서 */
    var rHost = $('#recom-track');
    if (rHost) {
      rHost.innerHTML = (D.recoms || []).map(function (r) {
        return '<a class="recom-card" href="' + esc(r.link) + '">' +
          '<img loading="lazy" src="' + esc(r.img) + '" alt="">' +
          '<div class="rc-body"><div class="title clamp2">' + esc(r.title) + '</div>' +
          '<div class="author">' + esc(r.author) + '</div></div></a>';
      }).join('');
    }

    /* 고객 배너 행 (관리자 슬롯 교체 지원) */
    var cHost = $('#cust-row');
    if (cHost) {
      var cdefs = [
        { img: 'assets/images/customer_images2.png', link: 'board-list.html?board=notice', alt: '고객센터 안내' },
        { img: 'assets/images/qna_banner.png', link: 'faq.html', alt: 'Q와 A' },
        { img: 'assets/images/b_one_banner.png', link: 'board-list.html?board=s61', alt: '1:1 고객상담' },
      ];
      cHost.innerHTML = cdefs.map(function (c, i) {
        var img = (CFG.cust && CFG.cust[i]) || c.img;
        return '<a href="' + esc(c.link) + '"><img loading="lazy" src="' + esc(img) + '" alt="' + esc(c.alt) + '"></a>';
      }).join('');
    }

    /* SNS */
    var sHost = $('#sns-row');
    if (sHost) {
      sHost.innerHTML = (D.sns || []).map(function (s) {
        return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener" aria-label="SNS"><img loading="lazy" src="' + esc(s.icon) + '" alt=""></a>';
      }).join('');
    }

    initCarousels();
  }

  /* ============================================================
     상품 목록
     ============================================================ */
  function renderShopList() {
    var root = $('#shopRoot');
    if (!root) return;
    var books = (D.books || []).slice();
    var cat = param('cat');
    var q = (param('q') || '').trim().toLowerCase();
    var sort = param('sort') || 'latest';

    /* 사이드바 */
    var snb = $('#shopSnb');
    if (snb) {
      var rows = [{ id: '', name: '전체도서' }].concat(D.categories || []);
      snb.innerHTML = '<div class="snb-title">카테고리</div><div class="snb-list">' + rows.map(function (c) {
        var n = c.id ? books.filter(function (b) { return (b.cats || []).indexOf(c.id) >= 0; }).length : books.length;
        var href = c.id ? 'shop-list.html?cat=' + c.id : 'shop-list.html';
        return '<a class="' + (cat === c.id ? 'on' : '') + '" href="' + href + '">' +
          esc(c.name) + '<span class="cnt">' + n + '</span></a>';
      }).join('') + '</div><div class="snb-sep"></div>' +
        '<div class="snb-list">' +
        '<a href="#" data-demo="정적 데모 사이트입니다.">장바구니</a>' +
        '<a href="#" data-demo="정적 데모 사이트입니다.">주문/배송 조회</a>' +
        '<a href="#" data-demo="정적 데모 사이트입니다.">최근 본 상품</a>' +
        '</div>';
    }

    /* 필터/정렬 */
    var list = books.filter(function (b) {
      if (cat && (b.cats || []).indexOf(cat) < 0) return false;
      if (q) {
        var hay = (b.title + ' ' + (b.author || '') + ' ' + (b.desc || '')).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    if (sort === 'priceAsc') list.sort(function (a, b) { return a.sale - b.sale; });
    else if (sort === 'priceDesc') list.sort(function (a, b) { return b.sale - a.sale; });
    else if (sort === 'latest') list.sort(function (a, b) { return (b.pubdate || '').localeCompare(a.pubdate || ''); });
    else if (sort === 'title') list.sort(function (a, b) { return a.title.localeCompare(b.title, 'ko'); });

    /* 헤더 텍스트 */
    var t = $('#pageTitle');
    if (t) t.innerHTML = esc(cat ? catName(cat) : '전체도서') + '<small>' + list.length + '권</small>';
    var crumb = $('#crumb');
    if (crumb) {
      crumb.innerHTML = '<a href="index.html">홈</a><span class="sep">›</span><span>BOOK</span>' +
        (cat ? '<span class="sep">›</span><span>' + esc(catName(cat)) + '</span>' : '') +
        (q ? '<span class="sep">›</span><span>검색: ' + esc(param('q')) + '</span>' : '');
    }

    var shown = 0;
    var STEP = 24;
    function draw() {
      var slice = list.slice(0, shown + STEP);
      shown = slice.length;
      var grid = $('#bookGrid');
      if (grid) {
        grid.innerHTML = slice.length ? cardsHtml(slice)
          : '<div class="board-empty" style="grid-column:1/-1">조건에 맞는 도서가 없습니다.</div>';
      }
      var more = $('#moreBtn');
      if (more) {
        more.classList.toggle('u-hidden', shown >= list.length);
        more.textContent = '더 보기 (' + shown + ' / ' + list.length + ')';
      }
      var rc = $('#resultCount');
      if (rc) rc.innerHTML = '총 <b>' + list.length + '</b>권';
    }

    root.innerHTML =
      '<div class="toolbar">' +
        '<div class="result-count" id="resultCount"></div>' +
        '<div class="toolbar-right">' +
          '<select class="sel" id="sortSel" aria-label="정렬">' +
            '<option value="latest"' + (sort === 'latest' ? ' selected' : '') + '>신상품순</option>' +
            '<option value="priceAsc"' + (sort === 'priceAsc' ? ' selected' : '') + '>낮은가격순</option>' +
            '<option value="priceDesc"' + (sort === 'priceDesc' ? ' selected' : '') + '>높은가격순</option>' +
            '<option value="title"' + (sort === 'title' ? ' selected' : '') + '>제목순</option>' +
          '</select>' +
          '<form class="board-search" id="listSearchForm">' +
            '<input class="inp" type="text" name="q" value="' + esc(param('q')) + '" placeholder="도서명/저자 검색">' +
            '<button class="btn outline" type="submit">검색</button>' +
          '</form>' +
        '</div>' +
      '</div>' +
      '<div class="mgrid" id="bookGrid"></div>' +
      '<div class="more-wrap"><button class="btn outline" id="moreBtn">더 보기</button></div>';

    $('#sortSel').addEventListener('change', function () {
      var u = new URL(location.href);
      u.searchParams.set('sort', this.value);
      if (q) u.searchParams.set('q', param('q'));
      location.href = u.toString();
    });
    $('#listSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (this.querySelector('input[name=q]').value || '').trim();
      var u = new URL(location.href);
      if (v) u.searchParams.set('q', v); else u.searchParams.delete('q');
      location.href = u.toString();
    });
    $('#moreBtn').addEventListener('click', draw);
    draw();
  }

  /* ============================================================
     상품 상세
     ============================================================ */
  function renderItem() {
    var root = $('#itemRoot');
    if (!root) return;
    var id = param('id');
    var b = (D.books || []).find(function (x) { return x.id === id; });

    if (!b) {
      root.innerHTML = '<div class="content-card"><div class="board-empty">상품을 찾을 수 없습니다.' +
        '<br><br><a class="btn brand" href="shop-list.html">전체 도서 보기</a></div></div>';
      return;
    }

    var d = disc(b);
    var cat0 = (b.cats && b.cats.length ? b.cats[0] : b.cat) || '';
    var coverImg = cover(b);
    var orig = 'https://crownbook.co.kr/shop/item.php?it_id=' + encodeURIComponent(b.id);
    var related = (D.books || []).filter(function (x) { return x.id !== b.id && cat0 && (x.cats || []).indexOf(cat0) >= 0; }).slice(0, 12);

    root.innerHTML =
      '<div class="item-wrap">' +
        '<div class="item-cover"><div class="frame">' +
          (coverImg ? '<img src="' + esc(coverImg) + '" alt="' + esc(b.title) + '">' : '<div class="noimg" style="aspect-ratio:130/170;display:grid;place-items:center;color:#868e96">표지 준비중</div>') +
        '</div></div>' +
        '<div class="item-info">' +
          (cat0 ? '<span class="cat-chip-sm">' + esc(catName(cat0)) + '</span>' : '') +
          '<h1>' + esc(b.title) + '</h1>' +
          '<div class="item-meta">' +
            (b.author ? '<div><b>저자</b> ' + esc(b.author) + '</div>' : '') +
            (b.publisher ? '<div><b>출판사</b> ' + esc(b.publisher) + '</div>' : '') +
            (b.pubdate ? '<div><b>발행일</b> ' + esc(b.pubdate) + '</div>' : '') +
          '</div>' +
          '<div class="price-panel">' +
            '<div class="pp-row"><span class="orig">' + won(b.price) + '원</span>' +
              (d ? '<span class="disc">' + d + '%</span>' : '') + '</div>' +
            '<div class="pp-row"><span class="sale">' + won(b.sale) + '원</span>' +
              (b.mileage ? '<span class="mileage">마일리지 ' + won(b.mileage) + '점 적립</span>' : '') + '</div>' +
          '</div>' +
          '<div class="buy-links">' +
            '<div class="bl-label">온라인 서점에서 구매</div>' +
            (function () {
              var links = storeLinks(b);
              if (!links.length) {
                return '<div style="font-size:13.5px;color:#868e96;line-height:1.6">판매처 준비 중입니다.<br>관리자(책별 서점 설정)에서 판매처를 추가해 주세요.</div>';
              }
              return '<div class="bl-row">' +
                links.map(function (s) {
                  return '<a class="store-tile" href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + esc(s.name) + '에서 검색">' +
                    '<span class="st-ico">' + (s.icon ? '<img src="' + esc(s.icon) + '" alt="' + esc(s.name) + ' 로고" loading="lazy">' : '') + '</span>' +
                    '<span class="st-name">' + esc(s.name) + '</span></a>';
                }).join('') +
              '</div>';
            })() +
          '</div>' +
          '<div style="margin-top:14px;font-size:13px"><a href="' + orig + '" target="_blank" rel="noopener" style="color:#868e96;text-decoration:underline">원본 사이트 상품 페이지 열기 ↗</a></div>' +
        '</div>' +
      '</div>' +

      '<div class="tabs">' +
        '<div class="tab-bar" role="tablist">' +
          '<button class="on" data-tab="desc">상품설명</button>' +
          '<button data-tab="spec">상품정보</button>' +
          '<button data-tab="review">구매후기 <span style="font-weight:400;color:#868e96">0</span></button>' +
          '<button data-tab="qna">1:1상담</button>' +
        '</div>' +
        '<div class="tab-pane on" data-pane="desc"><div class="desc-box">' +
          esc(b.desc || '상품 설명이 준비되지 않았습니다.').split('\n').filter(Boolean).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
          '<p style="color:#868e96;font-size:13px">※ 상세 이미지·부록 안내는 원본 상품 페이지에서 확인하실 수 있습니다.</p>' +
        '</div></div>' +
        '<div class="tab-pane" data-pane="spec"><table class="spec-table"><tbody>' +
          (cat0 ? '<tr><th>카테고리</th><td>' + esc(catName(cat0)) + '</td></tr>' : '') +
          (b.author ? '<tr><th>저자</th><td>' + esc(b.author) + '</td></tr>' : '') +
          (b.publisher ? '<tr><th>출판사</th><td>' + esc(b.publisher) + '</td></tr>' : '') +
          (b.pubdate ? '<tr><th>발행일</th><td>' + esc(b.pubdate) + '</td></tr>' : '') +
          '<tr><th>판매가</th><td>' + won(b.sale) + '원' + (d ? ' (' + d + '% 할인)' : '') + '</td></tr>' +
          (b.price ? '<tr><th>정가</th><td>' + won(b.price) + '원</td></tr>' : '') +
          (b.mileage ? '<tr><th>마일리지</th><td>' + won(b.mileage) + '점</td></tr>' : '') +
        '</tbody></table></div>' +
        '<div class="tab-pane" data-pane="review"><div class="empty-note">등록된 구매후기가 없습니다.<br>' +
          '<a href="' + orig + '" target="_blank" rel="noopener">원본 사이트에서 후기 보기 ↗</a></div></div>' +
        '<div class="tab-pane" data-pane="qna"><div class="empty-note">1:1 상담은 원본 사이트에서 가능합니다.<br>' +
          '<a href="board-list.html?board=s61">1:1고객상담 게시판으로</a></div></div>' +
      '</div>' +

      (related.length ? '<section class="section"><div class="sec-head"><h2 class="sec-title">함께 보면 좋은 도서</h2>' +
        '<a class="sec-more" href="shop-list.html?cat=' + esc(b.cat) + '">전체 보기 +</a></div>' +
        '<div class="carousel"><button class="car-btn prev" aria-label="이전">‹</button>' +
        '<div class="car-track">' + cardsHtml(related) + '</div>' +
        '<button class="car-btn next" aria-label="다음">›</button></div></section>' : '');

    /* 탭 */
    $$('.tab-bar button', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('.tab-bar button', root).forEach(function (x) { x.classList.remove('on'); });
        btn.classList.add('on');
        var key = btn.getAttribute('data-tab');
        $$('.tab-pane', root).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === key); });
      });
    });

    /* 제목/크럼브 */
    document.title = b.title + ' — ' + ((D.brand && D.brand.nameKo) || '');
    var t = $('#pageTitle');
    if (t) t.textContent = '상품 상세';
    var crumb = $('#crumb');
    if (crumb) {
      crumb.innerHTML = '<a href="index.html">홈</a><span class="sep">›</span><a href="shop-list.html">BOOK</a>' +
        (cat0 ? '<span class="sep">›</span><a href="shop-list.html?cat=' + esc(cat0) + '">' + esc(catName(cat0)) + '</a>' : '') +
        '<span class="sep">›</span><span>상품</span>';
    }

    initCarousels(root);
  }

  /* ============================================================
     게시판
     ============================================================ */
  var BOARD_LABELS = {
    notice: '공지사항', event: '진행중 이벤트', event_end: '종료 이벤트', event_result: '당첨자발표',
    bodo: '보도자료', s31: '최신시험공고', s32: '주요기업공채정보', s33: '연간수험일정', s34: '시사상식',
    s41: '공개문제', s42: '부록및CD자료', s43: '최신개정법령', s44: '도서정오표', s61: '1:1고객상담', s63: '독자출간제안'
  };

  function renderBoard() {
    var root = $('#boardRoot');
    if (!root) return;
    var key = param('board') || 'notice';
    var bd = (D.boards || {})[key];

    var t = $('#pageTitle');
    if (t) t.textContent = (bd && bd.label) || BOARD_LABELS[key] || '게시판';
    var crumb = $('#crumb');
    if (crumb) crumb.innerHTML = '<a href="index.html">홈</a><span class="sep">›</span><span>' + esc((bd && bd.label) || BOARD_LABELS[key] || '게시판') + '</span>';

    if (!bd || !bd.rows || !bd.rows.length) {
      root.innerHTML = '<div class="board-empty">이 게시판에는 표시할 글이 없거나, 로그인 후 이용 가능합니다.' +
        '<br><br><a class="btn outline" href="https://crownbook.co.kr/bbs/board.php?bo_table=' + encodeURIComponent(key) + '" target="_blank" rel="noopener">원본 게시판 열기 ↗</a></div>';
      return;
    }

    var rows = bd.rows;
    root.innerHTML =
      '<div class="board-toolbar">' +
        '<form class="board-search" id="bSearchForm">' +
          '<select class="sel" name="f" aria-label="검색 대상"><option value="title">제목</option><option value="all">전체</option></select>' +
          '<input class="inp" type="text" name="q" placeholder="검색어">' +
          '<button class="btn outline" type="submit">검색</button>' +
        '</form>' +
        '<button class="btn brand" data-demo="글쓰기는 정적 데모에서 동작하지 않습니다. (로그인 필요)">✏️ 글쓰기</button>' +
      '</div>' +
      '<table class="btable"><thead><tr>' +
        '<th style="width:56px">번호</th><th class="t-subject">제목</th>' +
        '<th style="width:110px">글쓴이</th><th style="width:96px">날짜</th><th style="width:70px">조회</th>' +
      '</tr></thead><tbody id="bBody"></tbody></table>' +
      '<div class="board-note">※ 글 제목을 누르면 원본 사이트의 해당 글로 이동합니다. 총 ' + rows.length + '건이 표시되어 있습니다.</div>';

    function draw(list) {
      $('#bBody').innerHTML = list.length ? list.map(function (r, i) {
        var url = 'https://crownbook.co.kr/bbs/board.php?bo_table=' + encodeURIComponent(key) + '&wr_id=' + encodeURIComponent(r.wr_id);
        return '<tr>' +
          '<td class="t-num" style="color:#868e96;font-size:13px">' + (list.length - i) + '</td>' +
          '<td class="t-subject">' + (r.hot ? '<span class="hot-badge"> HOT</span>' : '') +
            '<a href="' + url + '" target="_blank" rel="noopener">' + esc(r.title) + '</a></td>' +
          '<td class="t-author">' + esc(r.author || '') + '</td>' +
          '<td class="t-date">' + esc(r.date || '') + '</td>' +
          '<td class="t-views">' + (r.views ? won(r.views) : '') + '</td>' +
        '</tr>';
      }).join('') : '<tr><td colspan="5" class="board-empty">검색 결과가 없습니다.</td></tr>';
    }
    draw(rows);

    $('#bSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = this.querySelector('select[name=f]').value;
      var q = (this.querySelector('input[name=q]').value || '').trim().toLowerCase();
      if (!q) { draw(rows); return; }
      draw(rows.filter(function (r) {
        var hay = f === 'all' ? (r.title + ' ' + (r.author || '')) : r.title;
        return hay.toLowerCase().indexOf(q) >= 0;
      }));
    });
  }

  /* ============================================================
     회사소개
     ============================================================ */
  function renderCompany() {
    var root = $('#companyBody');
    var snb = $('#companySnb');
    if (!root) return;
    var secs = D.company || [];

    if (snb) {
      snb.innerHTML = '<div class="snb-title">회사소개</div><div class="snb-list">' +
        secs.map(function (s) {
          return '<a href="#sec-' + s.id + '" data-csec="' + s.id + '">' + esc(s.name) + '</a>';
        }).join('') +
        '<a href="board-list.html?board=bodo">보도자료</a>' +
        '</div>';
    }

    root.innerHTML = secs.map(function (s) {
      return '<section id="sec-' + s.id + '">' +
        '<h2>' + esc(s.name) + '</h2>' +
        '<div class="doc"><img loading="lazy" src="' + esc(s.img) + '" alt="' + esc(s.name) + ' 문서"></div>' +
      '</section>';
    }).join('');

    /* 스크롤 스파이 */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var id = en.target.id.replace('sec-', '');
            $$('#companySnb a').forEach(function (a) {
              a.classList.toggle('on', a.getAttribute('data-csec') === id);
            });
          }
        });
      }, { rootMargin: '-30% 0px -60% 0px' });
      $$('section', root).forEach(function (s) { io.observe(s); });
    }
  }

  /* ============================================================
     FAQ
     ============================================================ */
  function renderFaq() {
    var root = $('#faqRoot');
    if (!root) return;
    var cats = D.faqCats || [];
    root.innerHTML =
      '<div class="faq-cats">' + cats.map(function (c, i) {
        return '<button class="faq-cat' + (i === 0 ? ' on' : '') + '" type="button">' + esc(c) + '</button>';
      }).join('') + '</div>' +
      '<div class="faq-card">' +
        '<h2 style="font-size:18px;margin-bottom:10px">자주 하시는 질문</h2>' +
        '<p>분류별 상세 문답은 원본 FAQ 페이지에서 확인하실 수 있습니다.</p>' +
        '<div class="faq-actions">' +
          '<a class="btn brand" href="https://www.crownbook.co.kr/bbs/faq.php" target="_blank" rel="noopener">원본 FAQ 열기 ↗</a>' +
          '<a class="btn outline" href="board-list.html?board=s61">1:1 고객상담</a>' +
          '<a class="btn outline" href="#" data-demo="전화 상담: Footer의 고객센터 번호를 확인해 주세요.">전화 상담</a>' +
        '</div>' +
      '</div>';
    $$('.faq-cat', root).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.faq-cat', root).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        toast('「' + b.textContent + '」 분류의 상세 문답은 원본 FAQ 페이지에서 제공됩니다.');
      });
    });
  }

  /* ============================================================
     로그인 / 회원가입
     ============================================================ */
  function bindAuthForms() {
    $$('form[data-auth]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        toast('정적 데모 사이트입니다. 로그인은 원본 사이트(crownbook.co.kr)에서 처리됩니다.');
      });
    });
  }

  /* ============================================================
     boot
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    buildHeader();
    buildFooter();
    demo();
    bindSearch();

    var page = document.body.getAttribute('data-page') || '';
    initHero();
    if (page === 'home') renderIndex();
    else if (page === 'shop') renderShopList();
    else if (page === 'item') renderItem();
    else if (page === 'board') renderBoard();
    else if (page === 'company') renderCompany();
    else if (page === 'faq') renderFaq();
    else if (page === 'login') bindAuthForms();

    initCarousels();
  });
})();
