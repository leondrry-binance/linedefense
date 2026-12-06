/* Studio Pose versi GitHub Pages (tanpa server). Dipakai oleh pose-editor.html (baca saja) dan pose-edit.html
   (bisa diedit, dibuka dengan sandi) yang dibuat otomatis oleh telegram-bot/github_sync.py dari pose-editor.html.
   Di PC lewat Tailscale/LAN file ini TIDAK dipakai.
   Catatan jujur: GitHub Pages hanya file statis, jadi layar sandi hanyalah pagar di browser (bukan keamanan server)
   dan semua isi repo publik tetap bisa dibaca siapa saja. Suntingan hanya tersimpan di browser perangkat ini. */
(function () {
  'use strict';
  var MODE = window.STUDIO_MODE === 'edit' ? 'edit' : 'baca';
  var KEY = 'digital-tools.pose-editor.v1';
  var $ = function (id) { return document.getElementById(id); };

  /* 1) Tidak ada server: panggilan /api/* langsung gagal rapi (simpanan browser tetap dipertahankan). */
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  if (realFetch) {
    window.fetch = function (url, opt) {
      var u = typeof url === 'string' ? url : (url && url.url) || '';
      if (/^\/api\//.test(u) || /^https?:\/\/[^/]+\/api\//.test(u) && u.indexOf(location.host) > -1) {
        return Promise.resolve(new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } }));
      }
      return realFetch(url, opt);
    };
  }

  /* 2) Mode baca: abaikan dan jangan tulis simpanan suntingan; selalu tampilkan data terbit di data/pose-studio.json. */
  if (MODE === 'baca') {
    var S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem;
    var mine = function (k) { return k === KEY || k === KEY + '.base'; };
    S.getItem = function (k) { return mine(k) ? null : g.call(this, k); };
    S.setItem = function (k, v) { if (mine(k)) return; return s.call(this, k, v); };
    S.removeItem = function (k) { if (mine(k)) return; return r.call(this, k); };
  }

  function css(text) { var st = document.createElement('style'); st.textContent = text; document.head.appendChild(st); }

  function readOnlyUi() {
    css('main{grid-template-columns:minmax(0,1fr)!important}.left,.right,#copyPanel,#handles{display:none!important}' +
        '#undo,#redo,#saveServer,#loadServer,#add,#duplicate,#moveLeft,#moveRight,#remove,#viewMakerTop{display:none!important}' +
        '#viewport{pointer-events:none}a[href="#copyPanel"],.canvasfoot span:last-child{display:none!important}');
    fixStatus('Mode baca saja: pose di sini hanya untuk dilihat dan diputar.');
    var f = $('loadJson'); if (f && f.parentElement) f.parentElement.style.display = 'none';
    var intro = document.querySelector('.intro');
    if (intro) intro.innerHTML = '<strong>Studio Pose (GitHub) - hanya baca.</strong> Kamu bisa melihat dan memutar pose yang sudah dibuat. Mengedit hanya bisa lewat Tailscale di PC atau versi GitHub yang bisa diedit (pakai sandi).';
    document.addEventListener('keydown', function (e) {
      var t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'SELECT' || t === 'TEXTAREA') return;
      if (/^Arrow/.test(e.key) || e.key === 'Delete' || e.key === 'Backspace' || ((e.ctrlKey || e.metaKey) && /^[zy]$/i.test(e.key))) {
        e.stopImmediatePropagation(); e.preventDefault();
      }
    }, true);
  }

  function editUi() {
    var a = $('saveServer'), b = $('loadServer'); if (a) a.style.display = 'none'; if (b) b.style.display = 'none';
    var intro = document.querySelector('.intro');
    if (intro) intro.innerHTML = '<strong>Studio Pose (GitHub) - bisa diedit.</strong> Suntingan tersimpan otomatis di browser perangkat ini saja, tidak mengubah salinan di GitHub maupun di PC. Tekan <b>Unduh JSON</b> untuk cadangan atau untuk dikirim kembali ke PC.';
    fixStatus('Mode GitHub: suntingan disimpan di browser perangkat ini. Pakai Unduh JSON untuk cadangan.');
  }

  function fixStatus(text) {
    var st = $('status'); if (!st || !window.MutationObserver) return;
    var fix = function () {
      var t = st.textContent || '';
      if (t !== text && /D:|folder proyek|server/i.test(t)) st.textContent = text;
    };
    new MutationObserver(fix).observe(st, { childList: true, characterData: true, subtree: true });
    fix();
  }

  function loadEditor() {
    var scripts = ['js/pose-editor-core.js', 'js/pose-editor.js'], i = 0;
    (function next() {
      if (i >= scripts.length) {
        var en = $('engine'); if (en && !en.getAttribute('src')) en.setAttribute('src', en.getAttribute('data-src') || 'index.html#pose-editor');
        return;
      }
      var sc = document.createElement('script'); sc.src = scripts[i++]; sc.onload = next;
      sc.onerror = function () { var s2 = $('status'); if (s2) s2.textContent = 'Gagal memuat ' + sc.src; };
      document.body.appendChild(sc);
    })();
    if (MODE === 'baca') readOnlyUi(); else editUi();
  }

  /* 3) Layar sandi (hanya mode edit). Sandi tidak ada di repo: hanya garam + hash PBKDF2-SHA256. */
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function derive(pw, cfg) {
    var enc = new TextEncoder(), salt = new Uint8Array(cfg.salt.match(/../g).map(function (h) { return parseInt(h, 16); }));
    return crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: cfg.iter }, k, 256);
    }).then(hex);
  }

  function gate() {
    var cfg = window.STUDIO_GATE;
    if (!cfg || !window.crypto || !crypto.subtle) {
      document.body.innerHTML = '<p style="font:16px sans-serif;padding:24px;color:#eee;background:#1b1628;min-height:100vh">Layar sandi tidak bisa dijalankan di browser ini (perlu HTTPS). Editor tidak dibuka.</p>';
      return;
    }
    var ok = null; try { ok = sessionStorage.getItem('chibi.gate'); } catch (e) {}
    if (ok && ok === cfg.hash) { unlock(); return; }
    var box = document.createElement('div'); box.id = 'gate';
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#1b1628;color:#f2edf9;font:16px system-ui,sans-serif;padding:20px';
    box.innerHTML = '<form style="width:100%;max-width:340px;background:#2a2240;border:1px solid #453a63;border-radius:14px;padding:22px"><h1 style="margin:0 0 6px;font-size:1.2rem">Studio Pose (GitHub)</h1><p style="margin:0 0 14px;color:#b9aed3;font-size:.9rem">Masukkan sandi untuk membuka editor.</p><input id="gatePw" type="password" autocomplete="current-password" autofocus placeholder="Sandi" style="width:100%;box-sizing:border-box;padding:12px;border-radius:8px;border:1px solid #5b4d82;background:#1b1628;color:#fff;font-size:1rem"><button id="gateBtn" type="submit" style="width:100%;margin-top:12px;padding:12px;border:0;border-radius:8px;background:#e07b00;color:#fff;font-weight:700;font-size:1rem">Buka</button><p id="gateMsg" role="alert" style="min-height:1.2em;margin:10px 0 0;color:#ff9d9d;font-size:.88rem"></p></form>';
    document.body.appendChild(box);
    var fails = 0, busy = false, form = box.firstChild, msg = box.querySelector('#gateMsg'), btn = box.querySelector('#gateBtn');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault(); if (busy) return; busy = true; btn.disabled = true; msg.textContent = 'Memeriksa...';
      derive(box.querySelector('#gatePw').value, cfg).then(function (h) {
        if (h === cfg.hash) { try { sessionStorage.setItem('chibi.gate', h); } catch (e) {} box.remove(); unlock(); return; }
        fails++; var wait = Math.min(30, fails * 2); msg.textContent = 'Sandi salah. Tunggu ' + wait + ' detik.';
        box.querySelector('#gatePw').value = '';
        setTimeout(function () { busy = false; btn.disabled = false; msg.textContent = fails >= 3 ? 'Sandi diberikan bot Telegram saat memilih opsi GitHub yang bisa diedit.' : ''; }, wait * 1000);
      }).catch(function () { busy = false; btn.disabled = false; msg.textContent = 'Gagal memeriksa sandi.'; });
    });
  }

  function unlock() {
    var h = $('gateHide'); if (h) h.remove();
    loadEditor();
  }

  function start() { if (MODE === 'edit') gate(); else loadEditor(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
