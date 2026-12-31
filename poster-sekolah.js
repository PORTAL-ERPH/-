/* Poster Sekolah — butang awam, tanpa log masuk. Setiap sekolah nampak poster sendiri sahaja. */
(function () {
  var POSTER = {
    DBA8012: 'Poster-Canva-eRPH-DBA8012',
    JBA1029: 'Poster-Canva-eRPH-JBA1029',
    DBA7435: 'Poster-Canva-eRPH-DBA7435',
    KBA1008: 'Poster-Canva-eRPH-KBA1008',
    KBA7010: 'Poster-Canva-eRPH-KBA7010',
    BBA6014: 'Poster-Canva-eRPH-BBA6014',
    BBB7304: 'Poster-Canva-eRPH-BBB7304'
  };
  var kod = '';
  try { kod = (new URLSearchParams(location.search).get('sekolah') || '').toUpperCase(); } catch (e) {}
  if (!kod) { var m = location.pathname.match(/\/([A-Za-z]{3}\d{4})\/?$/); if (m) kod = m[1].toUpperCase(); }
  var asas = POSTER[kod];
  if (!asas) return;
  var png = '/-/' + asas + '.png?v=20261224-3';
  var pdf = '/-/' + asas + '.pdf?v=20261224-3';
  var css = document.createElement('style');
  css.textContent =
    '#btnPosterSekolah{position:static;display:inline-block;margin:4px;background:#facc15;color:#0b1e3a;border:3px solid #0b1e3a;border-radius:999px;padding:12px 20px;font:800 15px system-ui,Arial,sans-serif;letter-spacing:.4px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}' +
    '#btnPosterSekolah:hover,#btnPosterSekolah:focus-visible{background:#fff;color:#0b1e3a;outline:3px solid #facc15}' +
    '#posterSekolahModal{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(4,12,28,.88);padding:14px}' +
    '#posterSekolahModal.buka{display:flex}' +
    '.poster-kotak{background:#fff;border-radius:16px;max-width:560px;width:100%;max-height:94vh;overflow:auto;padding:14px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5)}' +
    '.poster-kotak h2{margin:2px 0 10px;color:#0b1e3a;font:800 20px system-ui,Arial,sans-serif}' +
    '.poster-kotak img{width:100%;height:auto;border-radius:10px;border:1px solid #cbd5e1}' +
    '.poster-tindakan{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}' +
    '.poster-tindakan a,.poster-tindakan button{flex:1 1 150px;text-decoration:none;border-radius:10px;padding:13px 10px;font:800 14px system-ui,Arial,sans-serif;cursor:pointer}' +
    '.poster-png{background:#0b1e3a;color:#fff;border:2px solid #0b1e3a}' +
    '.poster-pdf{background:#b91c1c;color:#fff;border:2px solid #b91c1c}' +
    '.poster-tutup{background:#fff;color:#0b1e3a;border:2px solid #0b1e3a}' +
    '@media(max-width:560px){#btnPosterSekolah{padding:11px 16px;font-size:14px}.poster-kotak{padding:10px}}';
  document.head.appendChild(css);
  var btn = document.createElement('button');
  btn.id = 'btnPosterSekolah';
  btn.type = 'button';
  btn.textContent = '🖼 POSTER SEKOLAH';
  btn.setAttribute('aria-haspopup', 'dialog');
  var modal = document.createElement('div');
  modal.id = 'posterSekolahModal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Poster sekolah ' + kod);
  modal.innerHTML =
    '<div class="poster-kotak">' +
    '<h2>POSTER SEKOLAH ' + kod + '</h2>' +
    '<img src="' + png + '" alt="Poster Portal eRPH ' + kod + '">' +
    '<div class="poster-tindakan">' +
    '<a class="poster-png" href="' + png + '" download="' + png + '">DOWNLOAD POSTER PNG</a>' +
    '<a class="poster-pdf" href="' + pdf + '" download="' + pdf + '">DOWNLOAD POSTER PDF</a>' +
    '<button type="button" class="poster-tutup">TUTUP</button>' +
    '</div></div>';
  function tutup() { modal.classList.remove('buka'); btn.focus(); }
  btn.addEventListener('click', function () { modal.classList.add('buka'); modal.querySelector('.poster-tutup').focus(); });
  modal.querySelector('.poster-tutup').addEventListener('click', tutup);
  modal.addEventListener('click', function (e) { if (e.target === modal) tutup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('buka')) tutup(); });
  setInterval(function(){var nav=document.querySelector('nav[aria-label="Bantuan dan maklumat"]');if(nav&&btn.parentElement!==nav)nav.appendChild(btn);else if(!nav&&!btn.parentElement)document.body.appendChild(btn);},400);
  document.body.appendChild(modal);function alatanP(){try{var k=window.__alK,a=document.getElementById('kadLaporanKetua');if(!a)return;if(!k||!document.contains(k)){var els=[].slice.call(document.querySelectorAll('button,div,span,a'));k=els.filter(function(b){var t=(b.textContent||'').replace(/\s+/g,' ').trim();return b.offsetWidth>0&&t.length<70&&t.toUpperCase().indexOf('KONGSI LINK SEKOLAH')>-1;})[0];if(!k)return;window.__alK=k;}var tog=document.getElementById('erphAlatanBtn');if(!tog){tog=document.createElement('button');tog.type='button';tog.id='erphAlatanBtn';tog.style.cssText='display:block;width:100%;max-width:560px;margin:10px 0;padding:16px 18px;border:0;border-radius:16px;background:linear-gradient(135deg,#1d4ed8,#0f766e);color:#fff;font:800 16px system-ui,Arial,sans-serif;text-align:left;cursor:pointer;box-shadow:0 10px 24px rgba(15,23,42,.25)';tog.onclick=function(){window.__alatanBuka=!window.__alatanBuka;alatanP();};k.parentNode.insertBefore(tog,k);}var buka=!!window.__alatanBuka;tog.textContent=buka?'\uD83D\uDEE0 ALATAN PENTADBIR KUMPULAN \u25B2':'\uD83D\uDEE0 ALATAN PENTADBIR KUMPULAN \u25BC';if(tog.getAttribute('aria-expanded')!==(buka?'true':'false'))tog.setAttribute('aria-expanded',buka?'true':'false');if(k.style.display!==(buka?'':'none'))k.style.display=buka?'':'none';if(a.style.display!==(buka?'':'none'))a.style.display=buka?'':'none';}catch(e){}}/* anti-kelip: alatan dikawal pilihan.js sahaja */
})();
