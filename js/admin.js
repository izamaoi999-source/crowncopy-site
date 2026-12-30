/* ============================================================
   admin.js — 사이트 관리 (서점 링크 / 표지 갤러리 / 슬롯 이미지)
   정적 사이트용: 수정 내용은
     1) "미리보기 저장" → 이 브라우저 localStorage(crownCfg)에만 저장
     2) "site-config.js 내보내기" → 받은 파일 내용을
        modern/js/site-config.js 에 교체 후 저장소에 커밋·푸시하면 공개 반영
   ============================================================ */
(function () {
  'use strict';

  var D = window.MODATA || {};
  var LS_KEY = 'crownCfg';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- 기본값 (사이트 기본 소스) ---------- */
  var DEF_HERO = (D.banners || [])[0] ? D.banners[0].img : '';
  var DEF_MIDS = (D.middles || []).map(function (m) { return m.img; });
  var DEF_CUST = ['assets/images/customer_images2.png', 'assets/images/qna_banner.png', 'assets/images/b_one_banner.png'];
  var DEF_STORES = [
    { name: '교보문고', icon: 'img/store-kyobo.png?v=2', pattern: 'https://search.kyobobook.co.kr/search?keyword={q}' },
    { name: '예스24', icon: 'img/store-yes24.ico?v=2', pattern: 'https://www.yes24.com/product/search?keyword={q}' },
    { name: '알라딘', icon: 'img/store-aladin.ico?v=2', pattern: 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchWord={q}' },
  ];

  /* ---------- 상태 ---------- */
  var state = loadState();
  function loadState() {
    var base = window.CROWN_CONFIG || {};
    try {
      var ls = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (ls && typeof ls === 'object') base = Object.assign({}, base, ls);
    } catch (e) {}
    return {
      hero: base.hero || '',
      covers: Object.assign({}, base.covers || {}),
      middles: (base.middles || []).slice(),
      cust: (base.cust || []).slice(),
      bookStores: JSON.parse(JSON.stringify(base.bookStores || {})),
      stores: base.stores ? JSON.parse(JSON.stringify(base.stores)) : JSON.parse(JSON.stringify(DEF_STORES)),
    };
  }
  function hasPreview() {
    try { return !!localStorage.getItem(LS_KEY); } catch (e) { return false; }
  }

  /* ---------- 설정 객체 구성 (내보내기/미리보기용) ---------- */
  function buildCfg() {
    var cfg = {};
    if (state.hero) cfg.hero = state.hero;
    var covKeys = Object.keys(state.covers).filter(function (k) { return state.covers[k]; });
    if (covKeys.length) {
      cfg.covers = {};
      covKeys.forEach(function (k) { cfg.covers[k] = state.covers[k]; });
    }
    var mArr = state.middles.map(function (v) { return v || ''; });
    if (mArr.some(Boolean)) cfg.middles = mArr;
    var cArr = state.cust.map(function (v) { return v || ''; });
    if (cArr.some(Boolean)) cfg.cust = cArr;
    var bKeys = Object.keys(state.bookStores).filter(function (k) {
      var e = state.bookStores[k];
      return (e.off && e.off.length) || (e.urls && Object.keys(e.urls).length);
    });
    if (bKeys.length) {
      cfg.bookStores = {};
      bKeys.forEach(function (k) { cfg.bookStores[k] = state.bookStores[k]; });
    }
    cfg.stores = state.stores.filter(function (s) { return s.pattern; });
    return cfg;
  }

  /* ---------- 이미지 파일 → dataURL (너무 크면 축소) ---------- */
  function fileToDataURL(file, maxW, cb) {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { toast('파일이 너무 큽니다(4MB 초과).'); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        if (!maxW || img.width <= maxW) { cb(reader.result); return; }
        var scale = maxW / img.width;
        var cv = document.createElement('canvas');
        cv.width = Math.round(img.width * scale);
        cv.height = Math.round(img.height * scale);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        cb(cv.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.88));
      };
      img.onerror = function () { toast('이미지를 읽을 수 없습니다.'); };
      img.src = reader.result;
    };
    reader.onerror = function () { toast('파일을 읽을 수 없습니다.'); };
    reader.readAsDataURL(file);
  }

  /* ---------- 토스트/노트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function renderNote() {
    var host = $('#admNote');
    if (hasPreview()) {
      host.innerHTML = '<div class="note">이 브라우저에 <b>미리보기</b>가 저장되어 있습니다 (다른 브라우저·방문자에게는 아직 적용되지 않음). ' +
        '공개 반영: <b>site-config.js 내보내기</b> → 받은 파일 내용을 <code>modern/js/site-config.js</code>에 교체 → 저장소에 커밋·푸시.</div>';
    } else {
      host.innerHTML = '<div class="note">변경 후 <b>미리보기 저장</b>으로 이 브라우저에서 확인하고, ' +
        '<b>site-config.js 내보내기</b>로 받은 파일을 <code>modern/js/site-config.js</code>에 교체 후 커밋·푸시하면 공개 사이트에 반영됩니다. ' +
        '이미지는 업로드 시 최대 900px로 자동 축소되어 파일에 내장됩니다.</div>';
    }
  }

  /* ============================================================
     서점 링크 탭
     ============================================================ */
  function renderStores() {
    var host = $('#storeRows');
    host.innerHTML = state.stores.map(function (s, i) {
      return '<div class="srow" data-i="' + i + '">' +
        '<span class="sicon-prev">' + (s.icon ? '<img src="' + esc(s.icon) + '" alt="">' : '－') + '</span>' +
        '<span class="slot-ctrl">' +
          '<input class="ainp" data-f="name" value="' + esc(s.name) + '" placeholder="서점 이름">' +
          '<span class="sfile">아이콘: <input type="file" accept="image/*" data-f="iconfile"> 또는 URL <input class="ainp" data-f="iconurl" value="' + esc(/^data:/.test(s.icon || '') ? '' : (s.icon || '')) + '" placeholder="https://…/icon.png" style="height:30px"></span>' +
        '</span>' +
        '<input class="ainp srow-pattern" data-f="pattern" value="' + esc(s.pattern) + '" placeholder="링크 패턴  예: https://…/search?keyword={q}">' +
        '<button class="abtn ghost mini danger" data-f="del" type="button">삭제</button>' +
      '</div>';
    }).join('') || '<p class="apsec-desc">서점이 없습니다. 아래 버튼으로 추가하세요.</p>';

    $$('.srow', host).forEach(function (row) {
      var i = +row.getAttribute('data-i');
      var s = state.stores[i];
      row.addEventListener('input', function (e) {
        var f = e.target.getAttribute('data-f');
        if (f === 'name') s.name = e.target.value;
        if (f === 'pattern') s.pattern = e.target.value;
        if (f === 'iconurl' && e.target.value) { s.icon = e.target.value; setStoreIconPrev(row, s.icon); }
      });
      var fi = row.querySelector('[data-f=iconfile]');
      if (fi) fi.addEventListener('change', function () {
        fileToDataURL(fi.files[0], 256, function (url) { s.icon = url; setStoreIconPrev(row, url); });
      });
      row.querySelector('[data-f=del]').addEventListener('click', function () {
        state.stores.splice(i, 1);
        renderStores();
      });
    });
  }
  function setStoreIconPrev(row, icon) {
    var prev = row.querySelector('.sicon-prev');
    if (prev) prev.innerHTML = icon ? '<img src="' + esc(icon) + '" alt="">' : '－';
  }

  /* ============================================================
     표지 갤러리 탭
     ============================================================ */
  var coverQ = '';
  var coverShown = 30;
  function filterBy(q) {
    var books = D.books || [];
    if (!q) return books;
    var lq = q.toLowerCase();
    return books.filter(function (b) {
      return (b.title || '').toLowerCase().indexOf(lq) >= 0 || (b.author || '').toLowerCase().indexOf(lq) >= 0;
    });
  }
  function filteredBooks() { return filterBy(coverQ); }
  function renderCovers() {
    var books = filteredBooks();
    var slice = books.slice(0, coverShown);
    $('#coverCount').textContent = '총 ' + books.length + '권' + (books.length > slice.length ? ' — ' + slice.length + '권 표시' : '');
    $('#btnMoreCovers').style.display = books.length > coverShown ? '' : 'none';
    var host = $('#coverRows');
    host.innerHTML = slice.map(function (b) {
      var cur = state.covers[b.id] || b.thumb || '';
      var replaced = !!state.covers[b.id];
      return '<div class="crow" data-id="' + esc(b.id) + '">' +
        '<span class="cprev">' + (cur ? '<img src="' + esc(cur) + '" alt="" loading="lazy">' : '없음') + '</span>' +
        '<div class="cbody">' +
          '<div class="ctitle">' + esc(b.title) + '</div>' +
          (replaced ? '<div class="reset-mark">교체됨</div>' : '') +
          '<div class="cacts">' +
            '<input type="file" accept="image/*">' +
            '<input class="ainp" type="text" placeholder="이미지 URL (선택)"> ' +
            (replaced ? '<button class="abtn ghost mini" data-act="reset" type="button">원본으로</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') || '<p class="apsec-desc">검색 결과가 없습니다.</p>';

    $$('.crow', host).forEach(function (row) {
      var id = row.getAttribute('data-id');
      var fi = row.querySelector('input[type=file]');
      var urlInp = row.querySelector('input[type=text]');
      fi.addEventListener('change', function () {
        fileToDataURL(fi.files[0], 900, function (url) {
          state.covers[id] = url;
          renderCovers();
        });
      });
      urlInp.addEventListener('change', function () {
        if (urlInp.value) { state.covers[id] = urlInp.value.trim(); renderCovers(); }
      });
      var rb = row.querySelector('[data-act=reset]');
      if (rb) rb.addEventListener('click', function () {
        delete state.covers[id];
        renderCovers();
      });
    });
  }

  /* ============================================================
     책별 서점 탭 — 서점 유무 체크 + 서점별 직접 구매 링크 (검색 지원)
     ============================================================ */
  var bookQ = '';
  var bookShown = 30;
  function bookEntry(id) {
    if (!state.bookStores[id]) state.bookStores[id] = { off: [], urls: {} };
    return state.bookStores[id];
  }
  function renderBooks() {
    var host = $('#bookRows');
    /* 다시 그리기 전에 열려 있던 "직접 링크" 패널 기억 */
    var openIds = $$('.burls[open]', host).map(function (d) { return d.getAttribute('data-d'); });

    var books = filterBy(bookQ);
    var slice = books.slice(0, bookShown);
    $('#bookCount').textContent = '총 ' + books.length + '권' + (books.length > slice.length ? ' — ' + slice.length + '권 표시' : '');
    $('#btnMoreBooks').style.display = books.length > bookShown ? '' : 'none';

    host.innerHTML = slice.map(function (b) {
      var e = state.bookStores[b.id] || {};
      var off = e.off || [];
      var urls = e.urls || {};
      var custom = off.length || Object.keys(urls).length;
      var img = state.covers[b.id] || b.thumb || '';
      var chips = state.stores.map(function (s) {
        var on = off.indexOf(s.name) < 0;
        return '<label class="chk' + (on ? ' on' : '') + '"><input type="checkbox" data-st="' + esc(s.name) + '"' + (on ? ' checked' : '') + '><span>' + esc(s.name) + '</span></label>';
      }).join('');
      var uls = state.stores.map(function (s) {
        return '<div class="ulrow"><span class="ulname">' + esc(s.name) + '</span>' +
          '<input class="ainp" type="text" data-ul="' + esc(s.name) + '" value="' + esc(urls[s.name] || '') + '" placeholder="직접 구매 링크 (비우면 서점 검색 링크)"> </div>';
      }).join('');
      return '<div class="brow" data-id="' + esc(b.id) + '">' +
        '<div class="brow-head">' +
          '<span class="bprev">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '') + '</span>' +
          '<span class="btitle">' + esc(b.title) + '</span>' +
          (custom ? '<span class="reset-mark">사용자 설정됨</span><button class="abtn ghost mini" data-act="breset" type="button">초기화</button>' : '') +
        '</div>' +
        '<div class="bchips">' + chips + '</div>' +
        '<details class="burls" data-d="' + esc(b.id) + '"><summary>서점별 직접 링크 입력</summary>' + uls + '</details>' +
      '</div>';
    }).join('') || '<p class="apsec-desc">검색 결과가 없습니다.</p>';

    openIds.forEach(function (id) {
      var d = host.querySelector('.burls[data-d="' + id + '"]');
      if (d) d.open = true;
    });

    $$('.brow', host).forEach(function (row) {
      var id = row.getAttribute('data-id');
      $$('input[type=checkbox]', row).forEach(function (cb) {
        cb.addEventListener('change', function () {
          var e = bookEntry(id);
          var name = cb.getAttribute('data-st');
          var i = e.off.indexOf(name);
          if (cb.checked) { if (i >= 0) e.off.splice(i, 1); }
          else if (i < 0) e.off.push(name);
          renderBooks();
        });
      });
      $$('input[data-ul]', row).forEach(function (inp) {
        inp.addEventListener('change', function () {
          var e = bookEntry(id);
          var name = inp.getAttribute('data-ul');
          if (inp.value.trim()) e.urls[name] = inp.value.trim(); else delete e.urls[name];
          renderBooks();
        });
      });
      var rb = row.querySelector('[data-act=breset]');
      if (rb) rb.addEventListener('click', function () {
        delete state.bookStores[id];
        renderBooks();
      });
    });
  }

  /* ============================================================
     슬롯 이미지 탭
     ============================================================ */
  function slotRowHtml(label, cur, def) {
    return '<div class="mrow">' +
      '<span class="sprev">' + (cur || def ? '<img src="' + esc(cur || def) + '" alt="" loading="lazy">' : '없음') + '</span>' +
      '<div class="slot-ctrl">' +
        '<span class="slot-tag">' + esc(label) + (cur ? ' · <b style="color:#ec4831">교체됨</b>' : ' (기본 이미지)') + '</span>' +
        '<input type="file" accept="image/*">' +
        '<input class="ainp" type="text" value="' + esc(cur || '') + '" placeholder="이미지 URL (비우면 기본 이미지)">' +
        (cur ? '<button class="abtn ghost mini" data-act="reset" type="button">기본으로</button>' : '') +
      '</div>' +
    '</div>';
  }
  function bindSlotRow(row, set) {
    var fi = row.querySelector('input[type=file]');
    var urlInp = row.querySelector('input[type=text]');
    if (fi) fi.addEventListener('change', function () {
      fileToDataURL(fi.files[0], 1600, function (url) { set(url); renderSlots(); });
    });
    if (urlInp) urlInp.addEventListener('change', function () { set(urlInp.value.trim()); renderSlots(); });
    var rb = row.querySelector('[data-act=reset]');
    if (rb) rb.addEventListener('click', function () { set(''); renderSlots(); });
  }
  function renderSlots() {
    var heroHost = $('#heroSlot');
    heroHost.innerHTML = slotRowHtml('메인 히어로 배경', state.hero, DEF_HERO);
    var heroRow = $('.mrow', heroHost);
    if (heroRow) bindSlotRow(heroRow, function (v) { state.hero = v; });

    var mHost = $('#midSlots');
    mHost.innerHTML = DEF_MIDS.map(function (def, i) {
      return slotRowHtml('중간 배너 ' + (i + 1), state.middles[i] || '', def);
    }).join('');
    $$('.mrow', mHost).forEach(function (row, i) {
      bindSlotRow(row, function (v) { state.middles[i] = v; });
    });

    var cHost = $('#custSlots');
    cHost.innerHTML = DEF_CUST.map(function (def, i) {
      return slotRowHtml('고객 배너 ' + (i + 1), state.cust[i] || '', def);
    }).join('');
    $$('.mrow', cHost).forEach(function (row, i) {
      bindSlotRow(row, function (v) { state.cust[i] = v; });
    });
  }

  /* ============================================================
     상단 버튼
     ============================================================ */
  $('#btnPreview').addEventListener('click', function () {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(buildCfg()));
      toast('미리보기 저장됨 — 새 탭에서 "사이트 보기"로 확인하세요.');
      renderNote();
    } catch (e) {
      toast('저장 실패: ' + e.message);
    }
  });

  $('#btnExport').addEventListener('click', function () {
    var cfg = buildCfg();
    var body = '/* 관리자(admin.html)에서 내보낸 설정.\n' +
      '   이 파일 내용을 modern/js/site-config.js 에 교체하고 저장소에 커밋·푸시하면 공개 사이트에 반영됩니다. */\n' +
      'window.CROWN_CONFIG = ' + JSON.stringify(cfg, null, 2) + ';\n';
    var blob = new Blob([body], { type: 'text/javascript;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'site-config.js';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('site-config.js 를 받았습니다. 저장소에 교체·커밋하세요.');
  });

  $('#btnReset').addEventListener('click', function () {
    if (!confirm('미리보기 저장본을 지우고 파일(site-config.js) 기준으로 되돌립니다. 계속할까요?')) return;
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    state = loadState();
    renderStores(); renderCovers(); renderBooks(); renderSlots(); renderNote();
    toast('되돌렸습니다.');
  });

  $('#btnAddStore').addEventListener('click', function () {
    state.stores.push({ name: '', icon: '', pattern: '' });
    renderStores();
  });

  /* 탭 전환 */
  $$('.atab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.atab').forEach(function (b) { b.classList.toggle('on', b === btn); });
      var tab = btn.getAttribute('data-tab');
      $$('.apsec').forEach(function (s) { s.classList.toggle('on', s.id === 'tab-' + tab); });
    });
  });

  /* 표지 검색 */
  var searchTimer = null;
  $('#coverSearch').addEventListener('input', function () {
    clearTimeout(searchTimer);
    var v = this.value;
    searchTimer = setTimeout(function () { coverQ = v.trim(); coverShown = 30; renderCovers(); }, 200);
  });
  $('#btnMoreCovers').addEventListener('click', function () { coverShown += 30; renderCovers(); });

  /* 책별 서점 검색 */
  var bookSearchTimer = null;
  $('#bookSearch').addEventListener('input', function () {
    clearTimeout(bookSearchTimer);
    var v = this.value;
    bookSearchTimer = setTimeout(function () { bookQ = v.trim(); bookShown = 30; renderBooks(); }, 200);
  });
  $('#btnMoreBooks').addEventListener('click', function () { bookShown += 30; renderBooks(); });

  /* ---------- 부팅 ---------- */
  renderStores();
  renderCovers();
  renderBooks();
  renderSlots();
  renderNote();
})();