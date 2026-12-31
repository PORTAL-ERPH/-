/* Portal eRPH - Paparan Telefon Kad 3D (telefon sahaja, <=640px)
   Aliran: Pilih Kumpulan -> dropdown kad 3D Pilih Minggu/folder
          -> dropdown/senarai kad 3D Nama Cikgu -> paparan RPH.
   Komputer (>640px) kekal paparan sedia ada: semua peraturan di dalam
   @media (max-width:640px) dan butang dropdown disembunyikan di komputer. */
(function () {
  'use strict';
  if (window.__telefon3d) return;
  window.__telefon3d=1;var _muatRetry=0;function kemasMuatNaikGuru(){try{var inp=document.getElementById('fileInp');if(inp)inp.style.display='none';var sw=document.getElementById('selectedWeek');var dipilih=!!(sw&&sw.value&&sw.value.trim());document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'');if(t.indexOf('DARI PERANTI')>-1||t.indexOf('DARI GOOGLE DRIVE SAYA')>-1){if(!dipilih){b.disabled=true;b.style.opacity='.45';b.style.pointerEvents='none';b.title='Pilih folder minggu atau folder pelbagai dahulu';}else if(t.indexOf('Mengambil')<0){b.disabled=false;b.style.opacity='';b.style.pointerEvents='';b.title='';}}});var wl=document.getElementById('weekList');var gp=document.getElementById('guruPanel');if(wl&&gp&&gp.classList.contains('active-tab')&&wl.children.length===0){var aw=document.getElementById('adminWeekList');var names=[];if(aw){Array.prototype.forEach.call(aw.children,function(c){var m=(c.textContent||'').match(/MINGGU\s*\d+|RPT|MAKLUMAT UTAMA/i);if(m&&names.indexOf(m[0].toUpperCase().replace(/\s+/,' '))<0)names.push(m[0].toUpperCase().replace(/\s+/,' '));});}if(names.length){names.forEach(function(n){var d=document.createElement('div');d.textContent=n;d.style.cssText='cursor:pointer;padding:16px;border-radius:16px;background:linear-gradient(180deg,#eff6ff,#bfdbfe);font-weight:900;color:#082f6b;text-align:center;box-shadow:0 6px 0 #93c5fd';d.onclick=function(){if(sw)sw.value=n;Array.prototype.forEach.call(wl.children,function(x){x.style.outline='';});d.style.outline='4px solid #2563eb';kemasMuatNaikGuru();};wl.appendChild(d);});}else{var now=Date.now();if(now-_muatRetry>8000&&typeof doAction==='function'){_muatRetry=now;doAction('getWeeksGuru');}}}}catch(e){}}setInterval(kemasMuatNaikGuru,700);document.addEventListener('click',function(){setTimeout(kemasMuatNaikGuru,300);},true);   /* Butang Ubah Kedudukan Folder: sembunyi dahulu; hanya muncul bila senarai folder minggu terbuka/nampak dan paparan fail cikgu tidak dibuka. */   function pasangPilihanMuatNaik(){     var inp=document.getElementById('fileInp');     if(!inp||document.getElementById('pilihanMuatNaik'))return;     var wrap=document.createElement('div');wrap.id='pilihanMuatNaik';wrap.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px';     wrap.innerHTML='<button type="button" id="btnDariPeranti" style="padding:14px 10px;border-radius:16px;border:0;background:linear-gradient(180deg,#2563eb,#1d4ed8);color:#fff;font-weight:900;box-shadow:0 5px 0 #1e3a8a;cursor:pointer">📱 DARI PERANTI</button><button type="button" id="btnDariDrive" style="padding:14px 10px;border-radius:16px;border:0;background:linear-gradient(180deg,#16a34a,#15803d);color:#fff;font-weight:900;box-shadow:0 5px 0 #14532d;cursor:pointer">☁️ DARI GOOGLE DRIVE SAYA</button><div id="statusDriveSaya" style="grid-column:1/-1;font-size:12px;font-weight:700;color:#475569;text-align:center"></div>';     inp.parentNode.insertBefore(wrap,inp);     document.getElementById('btnDariPeranti').onclick=function(){inp.click();};     document.getElementById('btnDariDrive').onclick=function(){tunjukTutorialDrive(bukaDriveSaya);};   }   var tokenDriveSaya='',folderDriveSemasa='root',sejarahFolderDrive=[];   function statusDrive(t){var el=document.getElementById('statusDriveSaya');if(el)el.textContent=t||'';}   function tunjukTutorialDrive(terus){try{if(localStorage.getItem('erphDriveVerifyOk')==='1'){terus();return;}}catch(e){}var lama=document.getElementById('tutorialDrive');if(lama)lama.remove();var p=document.createElement('div');p.id='tutorialDrive';p.setAttribute('role','dialog');p.setAttribute('aria-label','Tutorial Google Drive');p.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,.74);display:flex;align-items:center;justify-content:center;padding:12px;overflow:auto';p.innerHTML='<div style="background:#fff;color:#1f2937;max-width:560px;width:100%;max-height:94vh;overflow:auto;border-radius:20px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.35);font-family:Arial,sans-serif;position:relative"><button id="tutorialDriveTutup" aria-label="Tutup tutorial dan teruskan" style="position:absolute;right:12px;top:10px;width:42px;height:42px;border:0;border-radius:50%;background:#fee2e2;color:#b91c1c;font-size:24px;font-weight:700;cursor:pointer">×</button><h2 style="margin:0 48px 6px 0;font-size:23px">📁 Cara buka Google Drive anda</h2><p style="margin:0 0 14px;line-height:1.45">Jika Google tunjuk skrin <b>belum disahkan</b>, ikut gambar ini. Langkah ini <b>sekali sahaja</b> untuk akaun baharu.</p><div style="border:2px solid #d1d5db;border-radius:16px;padding:18px;background:#fbfdff;text-align:left"><div style="font-size:42px;line-height:1">⚠️</div><div style="font-size:22px;font-weight:700;margin:8px 0">Google hasn’t verified this app</div><p style="line-height:1.45;margin:6px 0">You’ve been given access to an app that is currently being tested. You should only continue if you know the developer that invited you.</p><p style="color:#2563eb;margin:10px 0">pentadbir@contoh.com</p><p style="margin:14px 0 6px;color:#2563eb">Advanced</p><p style="margin:10px 0"><span style="display:inline-block;border:4px solid #dc2626;border-radius:999px;padding:7px 14px;color:#2563eb;font-weight:700;box-shadow:0 0 0 4px #fee2e2">👉 Go to Portal eRPH (unsafe)</span></p><p style="margin:12px 0 0;font-weight:800;color:#b91c1c">⬆ TEKAN pautan “unsafe” yang dilingkari merah itu untuk teruskan.</p></div><ol style="line-height:1.65;padding-left:24px;margin:16px 0"><li>Pilih akaun Google anda.</li><li>Jika keluar skrin amaran, tekan <b>Advanced</b>.</li><li>Tekan <b>Go to Portal eRPH (unsafe)</b>.</li><li>Tekan <b>Continue / Allow</b> untuk benarkan akses Drive, kemudian pilih fail RPH.</li></ol><p style="font-size:13px;color:#6b7280;margin:0 0 14px">Emel dalam gambar ialah contoh sahaja (pentadbir@contoh.com), bukan emel sebenar sesiapa.</p><button id="tutorialDriveTerus" style="width:100%;border:0;border-radius:14px;padding:15px;background:#2563eb;color:#fff;font-size:17px;font-weight:800;cursor:pointer">FAHAM — TERUSKAN KE GOOGLE DRIVE</button><button id="tutorialDriveBatal" style="width:100%;border:0;background:transparent;color:#6b7280;padding:11px;font-size:15px;cursor:pointer">Batal</button></div>';document.body.appendChild(p);var tutupTerus=function(){p.remove();terus();};document.getElementById('tutorialDriveTerus').onclick=tutupTerus;document.getElementById('tutorialDriveTutup').onclick=tutupTerus;document.getElementById('tutorialDriveBatal').onclick=function(){p.remove();};} function bukaDriveSaya(){     var onload=document.querySelector('#g_id_onload,[data-client_id]');     var clientId=onload?onload.getAttribute('data-client_id'):'';     if(!clientId||!(window.google&&google.accounts&&google.accounts.oauth2)){statusDrive('Google Drive belum sedia. Sila muat semula portal dan cuba lagi.');return;}     statusDrive('Membuka akaun Google cikgu…');     var tc=google.accounts.oauth2.initTokenClient({client_id:clientId,scope:'https://www.googleapis.com/auth/drive.file',callback:function(resp){       if(!resp||!resp.access_token){statusDrive('Akses Google Drive tidak diluluskan.');return;}       tokenDriveSaya=resp.access_token;try{localStorage.setItem('erphDriveVerifyOk','1');}catch(e){}bukaPickerDrive(clientId);     },error_callback:function(){statusDrive('Akses Google Drive dibatalkan atau disekat. Semak kebenaran akaun Google cikgu.');}});     tc.requestAccessToken({prompt:'select_account'});   }   function bukaPickerDrive(clientId){     statusDrive('Membuka Google Drive cikgu…');     var mula=function(){       gapi.load('picker',function(){         try{           var view=new google.picker.DocsView(google.picker.ViewId.DOCS).setIncludeFolders(true).setSelectFolderEnabled(false);           var picker=new google.picker.PickerBuilder().setAppId(clientId.split('-')[0]).setOAuthToken(tokenDriveSaya).setDeveloperKey('AIzaSyD5m8TNjYK1y6Xb_YmFRQgTEtT2fXFI8Vk').addView(view).setTitle('Pilih fail dari Google Drive Saya').setCallback(function(data){             if(data.action===google.picker.Action.PICKED&&data.docs&&data.docs[0]){var d=data.docs[0];ambilFailDrive({id:d.id,name:d.name,mimeType:d.mimeType},document.getElementById('btnDariDrive'));}             else if(data.action===google.picker.Action.CANCEL){statusDrive('Pilihan Google Drive dibatalkan.');}           }).build();           picker.setVisible(true);         }catch(e){statusDrive('Google Picker gagal dibuka: '+String(e.message||e));}       });     };     if(window.gapi&&gapi.load)mula();     else{var s=document.createElement('script');s.src='https://apis.google.com/js/api.js';s.onload=mula;s.onerror=function(){statusDrive('Google Picker tidak dapat dimuatkan. Semak internet dan cuba lagi.');};document.head.appendChild(s);}   }   function paparPanelDrive(){     var lama=document.getElementById('panelDriveSaya');if(lama)lama.remove();     var p=document.createElement('div');p.id='panelDriveSaya';p.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,.72);display:flex;align-items:center;justify-content:center;padding:16px';     p.innerHTML='<div style="background:#fff;width:min(680px,100%);max-height:88vh;overflow:auto;border-radius:22px;padding:18px;box-shadow:0 24px 60px rgba(0,0,0,.4)"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3 style="margin:0;font-size:18px;font-weight:900;color:#0b2a6b">☁️ Google Drive Saya</h3><button type="button" id="tutupDriveSaya" style="border:0;background:#e2e8f0;border-radius:999px;width:36px;height:36px;font-weight:900;cursor:pointer">✕</button></div><p style="font-size:12px;color:#64748b;font-weight:700">Pilih fail dari folder Google Drive akaun cikgu sendiri. Fail akan masuk ke aliran HANTAR FAIL yang sama.</p><div style="display:flex;gap:8px;margin:10px 0"><button type="button" id="kembaliDriveSaya" style="padding:9px 12px;border:0;border-radius:12px;background:#e0e7ff;font-weight:900;cursor:pointer">⬅ Kembali</button><input id="cariDriveSaya" placeholder="Cari fail dalam Drive saya…" style="flex:1;padding:10px;border:2px solid #cbd5e1;border-radius:12px;font-weight:700"></div><div id="senaraiDriveSaya" style="display:grid;gap:8px"></div></div>';     document.body.appendChild(p);     document.getElementById('tutupDriveSaya').onclick=function(){p.remove();};     document.getElementById('kembaliDriveSaya').onclick=function(){var prev=sejarahFolderDrive.pop();if(prev){folderDriveSemasa=prev;senaraiDrive(prev);}};     var cari=document.getElementById('cariDriveSaya');var tCari;cari.oninput=function(){clearTimeout(tCari);tCari=setTimeout(function(){senaraiDrive(folderDriveSemasa,cari.value.trim());},450);};   }   function senaraiDrive(folderId,carian){     var box=document.getElementById('senaraiDriveSaya');if(!box)return;box.innerHTML='<p style="font-weight:800;color:#475569">Memuatkan fail Drive…</p>';     var q="'"+folderId+"' in parents and trashed=false";     if(carian)q="name contains '"+carian.replace(/'/g,"\'")+"' and trashed=false";     var url='https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent(q)+'&fields='+encodeURIComponent('files(id,name,mimeType,size,modifiedTime)')+'&orderBy=folder,name&pageSize=100';     fetch(url,{headers:{Authorization:'Bearer '+tokenDriveSaya}}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));return j;});}).then(function(j){       box.innerHTML='';       if(!j.files||!j.files.length){box.innerHTML='<p style="font-weight:800;color:#64748b">Tiada fail dalam folder ini.</p>';return;}       j.files.forEach(function(f){         var b=document.createElement('button');b.type='button';b.style.cssText='display:flex;align-items:center;gap:10px;text-align:left;padding:12px;border:2px solid #e2e8f0;border-radius:14px;background:#f8fafc;font-weight:800;cursor:pointer;width:100%';         var folder=f.mimeType==='application/vnd.google-apps.folder';         b.textContent=(folder?'📁 ':'📄 ')+f.name;         b.onclick=function(){if(folder){sejarahFolderDrive.push(folderDriveSemasa);folderDriveSemasa=f.id;senaraiDrive(f.id);}else{ambilFailDrive(f,b);}};         box.appendChild(b);       });     }).catch(function(e){box.innerHTML='<p style="font-weight:800;color:#b91c1c">Tidak dapat membuka Google Drive: '+String(e.message||e)+'</p><p style="font-size:12px;color:#64748b;font-weight:700">Jika mesej menyebut API belum diaktifkan atau akses disekat, pentadbir portal perlu aktifkan Google Drive API dan luluskan skop drive.readonly pada projek Google sedia ada.</p>';});   }   function ambilFailDrive(f,btn){     btn.disabled=true;btn.textContent='⏳ Mengambil '+f.name+'…';     var exp={'application/vnd.google-apps.document':['application/pdf','.pdf'],'application/vnd.google-apps.spreadsheet':['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.xlsx'],'application/vnd.google-apps.presentation':['application/pdf','.pdf']};     var url,jenis=f.mimeType,nama=f.name;     if(exp[f.mimeType]){url='https://www.googleapis.com/drive/v3/files/'+f.id+'/export?mimeType='+encodeURIComponent(exp[f.mimeType][0]);jenis=exp[f.mimeType][0];if(nama.indexOf(exp[f.mimeType][1])<0)nama+=exp[f.mimeType][1];}     else url='https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media';     fetch(url,{headers:{Authorization:'Bearer '+tokenDriveSaya}}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.blob();}).then(function(blob){       if(blob.size>25*1024*1024)throw new Error('Fail melebihi 25MB.');       var fail=new File([blob],nama,{type:jenis||blob.type});       var inp=document.getElementById('fileInp');var dt=new DataTransfer();       if(inp.files)for(var i=0;i<inp.files.length;i++)dt.items.add(inp.files[i]);       dt.items.add(fail);inp.files=dt.files;       inp.dispatchEvent(new Event('change',{bubbles:true}));       var p=document.getElementById('panelDriveSaya');if(p)p.remove();       statusDrive('✅ '+nama+' dipilih dari Google Drive. Semak fail kemudian tekan HANTAR FAIL.');     }).catch(function(e){btn.disabled=false;btn.textContent='📄 '+f.name;statusDrive('Gagal mengambil fail Drive: '+String(e.message||e));});   }   function kemasButangKedudukanFolder(){     pasangPilihanMuatNaik();     if(!document.getElementById('kad-markah-moden-css')){var stM=document.createElement('style');stM.id='kad-markah-moden-css';stM.textContent='#myStats.kad-markah-moden *{color:#ffffff!important;text-shadow:0 2px 10px rgba(30,27,75,.55)!important}#myStats.kad-markah-moden p{font-size:15px!important;letter-spacing:.22em!important;font-weight:900!important}#myWeeklyStars{font-size:64px!important;line-height:1!important;font-weight:900!important}#leaderboardArea{background:linear-gradient(135deg,#fffbeb,#fef3c7 55%,#fde68a)!important;border:3px solid #f59e0b!important;border-radius:24px!important;box-shadow:0 14px 30px rgba(245,158,11,.35)!important;padding:18px!important}#leaderboardArea h3{color:#92400e!important;font-size:22px!important;font-weight:900!important;letter-spacing:.08em}#leaderboardList>div{background:linear-gradient(180deg,#ffffff,#fff7ed)!important;border:2px solid #fbbf24!important;border-radius:16px!important;padding:12px 14px!important;margin:10px 0!important;box-shadow:0 8px 0 #f59e0b,0 14px 24px rgba(146,64,14,.22)!important;color:#451a03!important;font-weight:900!important;font-size:17px!important}#leaderboardList>div *{color:#451a03!important}#myStats.kad-markah-moden{background:linear-gradient(135deg,#06b6d4,#3b82f6 45%,#a855f7 80%,#ec4899)!important;color:#fff!important;border:none!important;margin:18px auto!important;max-width:560px!important;width:min(100%,560px)!important;text-align:center!important;background:radial-gradient(circle at 22% 18%,rgba(255,255,255,.85),transparent 34%),linear-gradient(135deg,#fde68a,#f59e0b 42%,#d97706 72%,#fbbf24)!important;border:1px solid rgba(255,255,255,.55)!important;border-radius:24px!important;padding:24px 20px!important;box-shadow:0 18px 36px -14px rgba(217,119,6,.75),inset 0 1px 0 rgba(255,255,255,.65),inset 0 -8px 18px rgba(0,0,0,.18)!important;color:#fff!important;position:relative!important;overflow:hidden!important}.kad-markah-moden::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.35) 48%,transparent 62%);pointer-events:none}.kad-markah-moden *{color:#fff!important;position:relative;z-index:1}.kad-markah-moden p{letter-spacing:.14em!important;font-weight:800!important}.nombor-markah-moden{display:inline-block!important;font-size:58px!important;font-weight:900!important;line-height:1.05!important;text-shadow:0 3px 0 rgba(0,0,0,.18),0 10px 22px rgba(0,0,0,.35)!important}.bintang-markah-moden{font-size:62px!important;line-height:1!important;vertical-align:-6px!important;filter:drop-shadow(0 6px 10px rgba(146,64,14,.45));display:inline-block!important;animation:bintangDenyut 1.6s ease-in-out infinite}@keyframes bintangDenyut{0%,100%{transform:scale(1) rotate(-4deg)}50%{transform:scale(1.14) rotate(4deg)}}';document.head.appendChild(stM);}     var labelMarkah=[].slice.call(document.querySelectorAll('p,span,div')).filter(function(el){return (el.textContent||'').trim().toUpperCase()==='MARKAH TERKUMPUL';})[0];     var skor=labelMarkah?labelMarkah.parentElement.querySelector('#myWeeklyStars,span:last-child,strong,b,div:last-child,p:last-child'):null;     if(skor){var kad=document.getElementById('myStats')||skor.parentElement.parentElement;while(kad&&kad.parentElement&&!(kad.className&&/bg-|border|rounded|shadow|kad/.test(String(kad.className))))kad=kad.parentElement;if(kad){kad.classList.add('kad-markah-moden');if(kad.parentElement&&kad.parentElement.parentElement&&!kad.dataset.markahTengah){kad.dataset.markahTengah='1';kad.parentElement.parentElement.insertBefore(kad,kad.parentElement.nextSibling);}}skor.classList.add('nombor-markah-moden');var par=skor.parentElement;if(par&&!par.querySelector('.bintang-markah-moden')){var btg=document.createElement('span');btg.className='bintang-markah-moden';btg.textContent='⭐ ';par.insertBefore(btg,skor);}}     var btns=[].slice.call(document.querySelectorAll('button')).filter(function(b){return /Ubah Kedudukan Folder|Selesai Susun/.test(b.textContent||'');});     [].slice.call(document.querySelectorAll('button,a')).forEach(function(b){if(/Kongsi Link Sekolah/.test(b.textContent||''))b.remove();});    if(!btns.length)return;     var senarai=document.getElementById('adminWeekList');     var nampak=function(el){return !!(el&&el.offsetParent!==null&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden');};     var kadAda=!!(senarai&&senarai.children.length&&nampak(senarai));     var telefon=window.innerWidth<=640;     var dropdownTerbuka=!telefon||!!(senarai&&senarai.classList.contains('t3d-open'));     var gridCikgu=document.getElementById('adminTeacherGrid');     var cikguTerbuka=!!(gridCikgu&&gridCikgu.children.length&&nampak(gridCikgu)&&(!telefon||gridCikgu.classList.contains('t3d-open')));     var failCikgu=[].slice.call(document.querySelectorAll('h1,h2,h3,h4,div,span')).some(function(el){var t=(el.textContent||'').trim();return /^FOLDER GURU\b/.test(t)&&t.length<90&&nampak(el);});     var tunjuk=kadAda&&dropdownTerbuka&&!cikguTerbuka&&!failCikgu;     btns.forEach(function(b){b.style.display=tunjuk?'':'none';});   }   window.kemasButangKedudukanFolder=kemasButangKedudukanFolder;   setInterval(kemasButangKedudukanFolder,400);   document.addEventListener('DOMContentLoaded',kemasButangKedudukanFolder);   document.addEventListener('click',function(){setTimeout(kemasButangKedudukanFolder,60);setTimeout(kemasButangKedudukanFolder,350);},true); 
  var mq = window.matchMedia('(max-width: 640px)');

  var css = [
    '.t3d-toggle,.t3d-own-wrap{display:none}',
    '@media (max-width:640px){',
    'body{padding-bottom:92px!important}',
    /* Butang dropdown besar mesra jari, timbul kuat */
    '.t3d-toggle{display:flex!important;align-items:center;gap:10px;width:100%;min-height:66px;margin:16px 0 14px;padding:14px 18px;position:relative;overflow:hidden;cursor:pointer;text-align:left;color:#fff!important;font-size:17px;font-weight:900;letter-spacing:.4px;line-height:1.25;background:linear-gradient(180deg,#60a5fa 0%,#2563eb 45%,#1d4ed8 100%)!important;border:3px solid #0b3d91!important;border-bottom:9px solid #082f6b!important;border-radius:20px!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.85),inset 0 -12px 20px rgba(8,47,107,.35),0 9px 0 rgba(8,47,107,.45),0 20px 30px rgba(8,47,107,.35)!important}',
    '.t3d-toggle::after{content:"";position:absolute;left:0;right:0;top:0;height:48%;background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,0));pointer-events:none}',
    '.t3d-toggle:active{transform:translateY(5px);box-shadow:inset 0 2px 0 rgba(255,255,255,.85),0 3px 0 rgba(8,47,107,.45),0 10px 18px rgba(8,47,107,.3)!important}',
    '.t3d-chev{margin-left:auto;font-size:24px;line-height:1;transition:transform .25s}',
    '.t3d-toggle[aria-expanded="true"] .t3d-chev{transform:rotate(180deg)}',
    '.t3d-label{position:relative;z-index:1;overflow-wrap:anywhere}',
    /* Dropdown: tertutup secara lalai, terbuka bila .t3d-open */
    '#weekList.t3d-dd:not(.t3d-open),#adminWeekList.t3d-dd:not(.t3d-open),#adminTeacherGrid.t3d-dd:not(.t3d-open),.t3d-own-list.t3d-dd:not(.t3d-open){display:none!important}',
    '#weekList.t3d-dd.t3d-open,#adminWeekList.t3d-dd.t3d-open,#adminTeacherGrid.t3d-dd.t3d-open,.t3d-own-list.t3d-dd.t3d-open{display:grid!important;gap:14px!important;width:100%!important}',
    '#weekList.t3d-dd.t3d-open,#adminWeekList.t3d-dd.t3d-open{grid-template-columns:1fr 1fr!important}',
    '#adminTeacherGrid.t3d-dd.t3d-open,.t3d-own-list.t3d-dd.t3d-open{grid-template-columns:1fr!important}',
    /* Kad 3D timbul kuat: kumpulan, minggu/folder, nama cikgu */
    '.kad-pilih-kumpulan,#weekList>div,#adminWeekList>div,#adminTeacherGrid>div,#groupListContainer>div,.t3d-own-card{position:relative;min-height:76px!important;padding:16px!important;color:#082f6b!important;background:linear-gradient(180deg,#ffffff 0%,#eaf4ff 45%,#c7e0ff 100%)!important;border:3px solid rgba(11,61,145,.6)!important;border-bottom:9px solid rgba(11,61,145,.85)!important;border-radius:20px!important;box-shadow:inset 0 2px 0 #fff,inset 0 -14px 22px rgba(37,99,235,.22),0 9px 0 rgba(8,47,107,.35),0 20px 30px rgba(8,47,107,.3)!important}',
    '.kad-pilih-kumpulan:active,#weekList>div:active,#adminWeekList>div:active,#adminTeacherGrid>div:active,.t3d-own-card:active{transform:translateY(5px);box-shadow:inset 0 2px 0 #fff,0 3px 0 rgba(8,47,107,.35),0 10px 18px rgba(8,47,107,.28)!important}',
    '.kad-pilih-kumpulan{width:100%!important;margin-bottom:14px!important}',
    '#adminTeacherGrid>*{display:flex!important;align-items:center;gap:12px;text-align:left}',
    '#adminTeacherGrid h4,#weekList *,#adminWeekList *{color:#082f6b!important}',
    '#adminTeacherGrid h4{font-size:17px!important;font-weight:900!important;line-height:1.3!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere}',
    '.t3d-own-card{display:flex;align-items:center;gap:12px;width:100%;cursor:pointer;text-align:left;font-size:17px;font-weight:900;line-height:1.3}',
    '.t3d-own-wrap{display:none}',
    '.t3d-own-wrap.t3d-ready{display:block}',
    /* RPH guru biasa hanya keluar selepas minggu + nama sendiri dipilih */
    '#teacherFilesArea.t3d-gated:not(.t3d-show){display:none!important}',
    /* Status kad cikgu: warna jelas */
    '#adminTeacherGrid>div.t3d-perlu{background:radial-gradient(circle at 20% 12%,#fff,transparent 38%),linear-gradient(135deg,#fffbeb,#fde68a)!important;border-color:#f59e0b!important;border-bottom-color:#9a3412!important;box-shadow:inset 0 2px 0 #fff,inset 0 -14px 22px rgba(234,88,12,.25),0 9px 0 rgba(154,52,18,.45),0 20px 30px rgba(154,52,18,.32)!important}',
    '#adminTeacherGrid>div.t3d-tiada{background:radial-gradient(circle at 20% 12%,#fff,transparent 38%),linear-gradient(135deg,#fff1f2,#fecdd3)!important;border-color:#fb7185!important;border-bottom-color:#475569!important}',
    '#adminTeacherGrid>div.t3d-sudah{background:radial-gradient(circle at 20% 12%,#fff,transparent 38%),linear-gradient(135deg,#f0fdf4,#bbf7d0)!important;border-color:#22c55e!important;border-bottom-color:#166534!important;box-shadow:inset 0 2px 0 #fff,inset 0 -14px 22px rgba(22,163,74,.25),0 9px 0 rgba(22,101,52,.45),0 20px 30px rgba(22,101,52,.32)!important}',
    '#adminTeacherGrid .t3d-badge{display:inline-block!important;padding:5px 11px!important;border-radius:999px!important;color:#fff!important;font-size:12px!important;font-weight:900!important;letter-spacing:.4px;white-space:nowrap}',
    '#adminTeacherGrid .t3d-badge-perlu{background:linear-gradient(180deg,#f97316,#dc2626)!important;box-shadow:0 4px 0 #991b1b,0 8px 14px rgba(220,38,38,.4)}',
    '#adminTeacherGrid .t3d-badge-tiada{background:linear-gradient(180deg,#94a3b8,#475569)!important;box-shadow:0 4px 0 #334155,0 8px 14px rgba(71,85,105,.4)}',
    '#adminTeacherGrid .t3d-badge-sudah{background:linear-gradient(180deg,#22c55e,#15803d)!important;box-shadow:0 4px 0 #14532d,0 8px 14px rgba(22,163,74,.4)}',
    'html body .t3d-star-wrap{width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow:visible!important}', 'html body .t3d-star-row{display:block!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow:visible!important}', 'html body .t3d-stars{display:flex!important;flex:1 1 100%!important;flex-wrap:nowrap!important;justify-content:space-between!important;align-items:center!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow:visible!important}', 'html body .t3d-star{flex:0 0 auto!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:48px!important;min-height:52px!important;font-size:34px!important;line-height:1!important;cursor:pointer}', 'html body .t3d-ulasan-btn{position:static!important;inset:auto!important;transform:none!important;flex:1 1 100%!important;order:99!important;width:100%!important;min-height:54px!important;margin-top:4px!important;font-size:16px!important;font-weight:900!important;border-radius:16px!important}', 'html body textarea{max-width:100%!important;box-sizing:border-box!important}', /* Butang POSTER SEKOLAH terapung: kecil, tidak tutup kad/folder */
    'html body div:has(>.btn-ulasan){display:block!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow:visible!important;height:auto!important}', 'html body div:has(>.star-icon){display:flex!important;flex-wrap:nowrap!important;justify-content:space-between!important;align-items:center!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;overflow:visible!important}', 'html body .star-icon{flex:0 0 auto!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:48px!important;min-height:52px!important;font-size:34px!important;line-height:1!important;cursor:pointer}', 'html body .btn-ulasan{position:static!important;inset:auto!important;transform:none!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;width:100%!important;max-width:100%!important;min-height:54px!important;margin-top:10px!important;clear:both!important;font-size:16px!important;font-weight:900!important;border-radius:16px!important;box-sizing:border-box!important}', '#btnPosterSekolah{left:10px!important;right:auto!important;bottom:10px!important;padding:8px 12px!important;font-size:11px!important;font-weight:900!important;border-radius:999px!important;max-width:44vw!important;opacity:.96}',
    '}'
  ].join('\n');
  var st = document.createElement('style');
  st.id = 'telefon-3d-css';
  st.textContent = css;
  document.head.appendChild(st);

  function $(id) { return document.getElementById(id); }
  function setOpen(box, open) {
    if (!box) return;
    box.classList.toggle('t3d-open', !!open);
    if (box._t3dBtn) box._t3dBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function setLabel(box, text) {
    if (box && box._t3dBtn) box._t3dBtn.querySelector('.t3d-label').textContent = text;
  }
  function makeToggle(box, label, openDefault) {
    if (!box || box._t3dBtn) return box;
    box.classList.add('t3d-dd');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 't3d-toggle';
    btn.setAttribute('aria-expanded', openDefault ? 'true' : 'false');
    btn.innerHTML = '<span class="t3d-label"></span><span class="t3d-chev">\u25BC</span>';
    btn.querySelector('.t3d-label').textContent = label;
    box.parentNode.insertBefore(btn, box);
    box._t3dBtn = btn;
    btn.addEventListener('click', function () {
      setOpen(box, !box.classList.contains('t3d-open'));
    });
    setOpen(box, !!openDefault);
    return box;
  }
  function ownName() {
    var s = document.querySelector('[aria-label^="Sesi masih log masuk sebagai"]');
    if (s) {
      var m = s.getAttribute('aria-label').match(/sebagai\s+(.+?)\s*\(/);
      if (m) return m[1];
    }
    return 'RPH SAYA';
  }

  var weekGuru, weekAdmin, gridCikgu, ownWrap, ownList, ownCard;
  function init() {
    weekGuru = makeToggle($('weekList'), '\uD83D\uDCC5 PILIH MINGGU', false);
    weekAdmin = makeToggle($('adminWeekList'), '\uD83D\uDCC5 PILIH MINGGU / FOLDER', false);
    gridCikgu = makeToggle($('adminTeacherGrid'), '\uD83D\uDC69\u200D\uD83C\uDFEB PILIH NAMA CIKGU', true);
    var area = $('teacherFilesArea');
    if (area) area.classList.add('t3d-gated');
    if (weekGuru && !ownWrap) {
      ownWrap = document.createElement('div');
      ownWrap.className = 't3d-own-wrap';
      ownList = document.createElement('div');
      ownList.className = 't3d-own-list';
      ownCard = document.createElement('button');
      ownCard.type = 'button';
      ownCard.className = 't3d-own-card';
      ownCard.innerHTML = '<span style="font-size:26px">\uD83D\uDCC1</span><span class="t3d-own-name">RPH SAYA</span>';
      ownList.appendChild(ownCard);
      ownWrap.appendChild(ownList);
      weekGuru.parentNode.insertBefore(ownWrap, weekGuru.nextSibling);
      makeToggle(ownList, '\uD83D\uDC69\u200D\uD83C\uDFEB PILIH NAMA CIKGU', true);
      ownCard.addEventListener('click', function () {
        if (!mq.matches) return;
        var a = $('teacherFilesArea');
        if (a) { a.classList.add('t3d-show'); a.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        setLabel(ownList, '\uD83D\uDC69\u200D\uD83C\uDFEB ' + ownName());
        setOpen(ownList, false);
      });
    }
    scan();
  }

  function scanStars() { Array.prototype.forEach.call(document.querySelectorAll('button, a, [role="button"], [onclick]'), function (btn) { if (!/ULASAN/.test(btn.textContent || '')) return; btn.classList.add('t3d-ulasan-btn'); if (mq.matches && btn.style) { btn.style.setProperty('position','static','important'); btn.style.setProperty('inset','auto','important'); btn.style.setProperty('flex','1 1 100%','important'); btn.style.setProperty('order','99','important'); btn.style.setProperty('width','100%','important'); btn.style.setProperty('min-height','54px','important'); } var row = btn.parentElement; var _climb = 0; while (row && _climb < 7 && Array.prototype.filter.call(row.querySelectorAll('*'), function (n) { return n.children.length === 0 && (n.textContent || '').trim() === 'star'; }).length < 5) { row = row.parentElement; _climb++; } if (!row) return; if (mq.matches && btn.parentElement !== row) row.appendChild(btn); row.classList.add('t3d-star-row'); if (mq.matches && row.style) { row.style.setProperty('display','block','important'); row.style.setProperty('width','100%','important'); row.style.setProperty('overflow','visible','important'); row.style.setProperty('height','auto','important'); } if (row.parentElement) row.parentElement.classList.add('t3d-star-wrap'); var stars = Array.prototype.filter.call(row.querySelectorAll('*'), function (n) { return n.children.length === 0 && (n.textContent || '').trim() === 'star'; }); Array.prototype.forEach.call(stars, function (s) { s.classList.add('t3d-star'); }); if (stars.length && stars[0].parentElement && stars[0].parentElement !== row) stars[0].parentElement.classList.add('t3d-stars'); }); } function scan() { scanStars();
    if (ownCard) ownCard.querySelector('.t3d-own-name').textContent = ownName();
    var grid = $('adminTeacherGrid');
    if (!grid) return;
    Array.prototype.forEach.call(grid.children, function (card) {
      var txt = card.textContent || '';
      var status = /PERLU DICERAP|PERLU SEMAKAN/.test(txt) ? 'perlu'
        : /SUDAH DICERAP|SELESAI/.test(txt) ? 'sudah'
        : /BELUM HANTAR|TIADA FAIL/.test(txt) ? 'tiada' : '';
      card.classList.remove('t3d-perlu', 't3d-tiada', 't3d-sudah');
      if (status) card.classList.add('t3d-' + status);
      Array.prototype.forEach.call(card.querySelectorAll('*'), function (n) {
        if (n.querySelector && n.querySelector('h4')) return;
        var t = (n.textContent || '').trim();
        if ((t.length < 26 && /(PERLU SEMAKAN|TIADA FAIL|SELESAI)$/.test(t)) || t === '\u2B50 SUDAH DICERAP') {
          n.classList.add('t3d-badge', 't3d-badge-' + status); if (mq.matches && n.style) { var bg = status === 'perlu' ? 'linear-gradient(180deg,#f97316,#dc2626)' : status === 'sudah' ? 'linear-gradient(180deg,#22c55e,#15803d)' : 'linear-gradient(180deg,#94a3b8,#475569)'; n.style.setProperty('background', bg, 'important'); n.style.setProperty('color', '#fff', 'important'); n.style.setProperty('display', 'inline-block', 'important'); n.style.setProperty('padding', '5px 11px', 'important'); n.style.setProperty('border-radius', '999px', 'important'); n.style.setProperty('font-size', '12px', 'important'); n.style.setProperty('font-weight', '900', 'important'); }
          if (mq.matches && /SELESAI$/.test(t)) n.textContent = '\u2B50 SUDAH DICERAP';
          if (!mq.matches && t === '\u2B50 SUDAH DICERAP') n.textContent = 'SELESAI';
        }
      });
    });
  }

  document.addEventListener('click', function (e) {
    if (!mq.matches) return;
    var t = e.target;
    if (t.closest('.kad-pilih-kumpulan')) {
      setLabel(weekGuru, '\uD83D\uDCC5 PILIH MINGGU'); setOpen(weekGuru, false);
      setLabel(weekAdmin, '\uD83D\uDCC5 PILIH MINGGU / FOLDER'); setOpen(weekAdmin, false);
      if (ownWrap) ownWrap.classList.remove('t3d-ready');
      var a0 = $('teacherFilesArea'); if (a0) a0.classList.remove('t3d-show');
      return;
    }
    var wg = t.closest('#weekList > *');
    if (wg) {
      var nameG = ((wg.textContent || '').match(/MINGGU\s*\d+/i) || ['MINGGU'])[0].toUpperCase(); var _xG = (wg.textContent || '').trim().split('\n')[0].trim();
      setLabel(weekGuru, '\uD83D\uDCC5 ' + nameG + ' \u2713');
      setOpen(weekGuru, false);
      if (ownWrap) ownWrap.classList.add('t3d-ready');
      setLabel(ownList, '\uD83D\uDC69\u200D\uD83C\uDFEB PILIH NAMA CIKGU');
      setOpen(ownList, true);
      var a1 = $('teacherFilesArea'); if (a1) a1.classList.remove('t3d-show');
      scan();
      return;
    }
    var wa = t.closest('#adminWeekList > *');
    if (wa) {
      var nameA = ((wa.textContent || '').match(/MINGGU\s*\d+/i) || ['MINGGU'])[0].toUpperCase(); var _xA = (wa.textContent || '').trim().split('\n')[0].trim();
      setLabel(weekAdmin, '\uD83D\uDCC5 ' + nameA + ' \u2713');
      setOpen(weekAdmin, false);
      setLabel(gridCikgu, '\uD83D\uDC69\u200D\uD83C\uDFEB PILIH NAMA CIKGU');
      setOpen(gridCikgu, true);
      setTimeout(scan, 600);
      return;
    }
    var tc = t.closest('#adminTeacherGrid > *');
    if (tc) {
      var h = tc.querySelector('h4');
      setLabel(gridCikgu, '\uD83D\uDC69\u200D\uD83C\uDFEB ' + (h ? h.textContent.trim() : 'NAMA CIKGU'));
      setOpen(gridCikgu, false);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  var timer = null;
  new MutationObserver(function () {
    clearTimeout(timer);
    timer = setTimeout(function () { init(); scan(); }, 250);
  }).observe(document.body, { childList: true, subtree: true });
  if (mq.addEventListener) mq.addEventListener('change', scan);
})();


/* Kad minggu telefon kemas: MINGGU di atas, nombor besar di bawah.
   Tiada teks status pada kad minggu telefon; status dibezakan warna kad:
   merah = belum hantar, kuning/oren = perlu semakan/menunggu dicerap,
   hijau = sudah dicerap/RPH OK. Folder pelbagai (cth RPT) kekal nama penuh.
   Semua peraturan hanya <=640px; komputer tidak berubah. Klik kad,
   dropdown nama cikgu dan restore pilihan terakhir tidak disentuh. */
(function () {
  'use strict';
  if (window.__t3dMinggu) return;
  window.__t3dMinggu = 1;
  var css = '@media (min-width:641px){.t3d-minggu-label{margin-right:.35em}}@media (max-width:640px){' +
    '#weekList>div.t3d-minggu-card,#adminWeekList>div.t3d-minggu-card,#weekList>div.t3d-folder-card,#adminWeekList>div.t3d-folder-card{min-height:118px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important;padding:14px 8px!important}' +
    '#weekList>div.t3d-minggu-card button,#adminWeekList>div.t3d-minggu-card button,#weekList>div.t3d-folder-card button,#adminWeekList>div.t3d-folder-card button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;width:100%!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;text-align:center!important;overflow-wrap:anywhere!important}' +
    '#weekList>div.t3d-folder-card,#adminWeekList>div.t3d-folder-card{font-size:22px!important;font-weight:1000!important;line-height:1.25!important}' +
    '.t3d-minggu-label{display:block!important;font-size:12px!important;font-weight:900!important;letter-spacing:3px!important;line-height:1.1!important}' +
    '.t3d-minggu-num{display:block!important;font-size:42px!important;font-weight:1000!important;line-height:1!important}' +
    '#weekList .minggu-status,#adminWeekList .minggu-status{display:none!important}' +
    '#weekList>div.t3d-st-belum,#adminWeekList>div.t3d-st-belum{background:linear-gradient(180deg,#fca5a5 0%,#ef4444 55%,#b91c1c 100%)!important;border:3px solid #7f1d1d!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.75),inset 0 -8px 0 rgba(0,0,0,.18),0 8px 0 #7f1d1d,0 18px 26px rgba(127,29,29,.45)!important}' +
    '#weekList>div.t3d-st-belum *,#adminWeekList>div.t3d-st-belum *{color:#ffffff!important;text-shadow:0 2px 3px rgba(0,0,0,.5)!important}' +
    '#weekList>div.t3d-st-semak,#adminWeekList>div.t3d-st-semak{background:linear-gradient(180deg,#fde68a 0%,#fbbf24 55%,#d97706 100%)!important;border:3px solid #92400e!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.8),inset 0 -8px 0 rgba(0,0,0,.14),0 8px 0 #92400e,0 18px 26px rgba(146,64,14,.42)!important}' +
    '#weekList>div.t3d-st-semak *,#adminWeekList>div.t3d-st-semak *{color:#451a03!important;text-shadow:0 1px 0 rgba(255,255,255,.65)!important}' +
    '#weekList>div.t3d-st-ok,#adminWeekList>div.t3d-st-ok{background:linear-gradient(180deg,#86efac 0%,#22c55e 55%,#15803d 100%)!important;border:3px solid #14532d!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.75),inset 0 -8px 0 rgba(0,0,0,.16),0 8px 0 #14532d,0 18px 26px rgba(20,83,45,.42)!important}' +
    '#weekList>div.t3d-st-ok *,#adminWeekList>div.t3d-st-ok *{color:#ffffff!important;text-shadow:0 2px 3px rgba(0,0,0,.45)!important}' +
    '}';
  var st = document.createElement('style');
  st.id = 'telefon-minggu-css';
  st.textContent = css;
  document.head.appendChild(st);
  function proses() {
    document.querySelectorAll('#weekList>div,#adminWeekList>div').forEach(function (card) {
      var status = card.querySelector('.minggu-status');
      var txt = status ? status.textContent.toUpperCase() : '';
      card.classList.remove('t3d-st-belum', 't3d-st-semak', 't3d-st-ok');
      if (/BELUM|SEMULA/.test(txt)) card.classList.add('t3d-st-belum');
      else if (/MENUNGGU|PERLU|SEMAK/.test(txt)) card.classList.add('t3d-st-semak');
      else if (/RPH OK|DICERAP|SUDAH/.test(txt)) card.classList.add('t3d-st-ok');
      if (card.dataset.t3dMinggu) return;
      var walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (status && status.contains(node)) continue;
        var m = node.nodeValue.trim().match(/^MINGGU\s+([0-9]{1,2})$/i);
        if (m) {
          var label = document.createElement('span');
          label.className = 't3d-minggu-label';
          label.textContent = 'MINGGU';
          var num = document.createElement('span');
          num.className = 't3d-minggu-num';
          num.textContent = m[1];
          var parent = node.parentNode;
          parent.insertBefore(label, node);
          parent.insertBefore(document.createTextNode(' '), node);
          parent.insertBefore(num, node);
          parent.removeChild(node);
          card.classList.add('t3d-minggu-card');
          card.dataset.t3dMinggu = '1';
          var btn = card.querySelector('button') || card;
          btn.setAttribute('aria-label', 'MINGGU ' + m[1] + (txt ? ' - ' + txt.replace(/^[^A-Z]+/, '') : ''));
          return;
        }
      }
      if (card.textContent.trim()) card.classList.add('t3d-folder-card');
    });
  }
  var timer;
  function jadwal() { clearTimeout(timer); timer = setTimeout(proses, 60); }
  new MutationObserver(jadwal).observe(document.body, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', proses);
  else proses();
})();

/* Folder pelbagai telefon: label dropdown kekal nama penuh (cth RPT). */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    if (!window.matchMedia('(max-width: 640px)').matches) return;
    var card = e.target.closest && e.target.closest('#weekList>div.t3d-folder-card,#adminWeekList>div.t3d-folder-card');
    if (!card || !card.parentElement || !card.parentElement._t3dBtn) return;
    var clone = card.cloneNode(true);
    clone.querySelectorAll('.minggu-status').forEach(function (n) { n.remove(); });
    var name = clone.textContent.replace(/\s+/g, ' ').trim();
    if (!name) return;
    var btn = card.parentElement._t3dBtn;
    setTimeout(function () {
      var label = btn.querySelector('.t3d-label');
      if (label) label.textContent = '\uD83D\uDCC5 ' + name + ' \u2713';
    }, 0);
  });
})();


/* Anti-lompat refresh telefon 20261226 (mod guru): loading kekal sekali sehingga kad minggu/markah/upload siap render dan susun atur stabil; dropdown yang dibuka automatik oleh restore pilihan ditutup senyap sebelum pengguna menyentuh skrin. Desktop tidak diubah. */
(function () {
  'use strict';
  try {
    if (window.__erphAntiLompat) return;
    window.__erphAntiLompat = 1;
    var H = document.documentElement;
    var telefon = function () { return window.innerWidth <= 760; };
    var st = document.createElement('style');
    st.id = 'erph-anti-lompat';
    st.textContent = '@media(max-width:760px){html{scrollbar-gutter:stable}' +
      'html:not(.erph-siap2) #erph-loading{opacity:1!important;visibility:visible!important;pointer-events:auto!important}' +
      'html:not(.erph-siap2) body>*:not(#erph-loading){visibility:hidden!important}}';
    (document.head || H).appendChild(st);
    var mula = Date.now(), sigAkhir = '', stabil = 0, pengguna = false, fonSiap = false;
    try {
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fonSiap = true; });
      else fonSiap = true;
    } catch (e) { fonSiap = true; }
    setTimeout(function () { fonSiap = true; }, 3000);
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, function (e) { if (e.isTrusted) pengguna = true; }, { capture: true, passive: true });
    });
    function tutupAuto() {
      if (pengguna) return;
      document.querySelectorAll('.t3d-open').forEach(function (el) { el.classList.remove('t3d-open'); });
      document.querySelectorAll('[aria-expanded="true"]').forEach(function (el) {
        if (/PILIH (MINGGU|KUMPULAN|GURU)/.test(el.textContent || '')) el.setAttribute('aria-expanded', 'false');
      });
    }
    var tutupTimer = setInterval(function () {
      tutupAuto();
      if (pengguna || Date.now() - mula > 45000) clearInterval(tutupTimer);
    }, 120);
    var klon = null;
    if (telefon()) {
      var asal = document.getElementById('erph-loading');
      if (asal) klon = asal.cloneNode(true);
      if (klon && document.body) {
        new MutationObserver(function () {
          if (!H.classList.contains('erph-siap2') && telefon() && !document.getElementById('erph-loading')) {
            document.body.appendChild(klon);
          }
        }).observe(document.body, { childList: true });
      }
    }
    function lepas() {
      if (H.classList.contains('erph-siap2')) return;
      tutupAuto();
      H.classList.add('erph-siap2');
      setTimeout(function () {
        var el = document.getElementById('erph-loading');
        if (el) el.remove();
      }, 500);
    }
    function tanda(t) {
      var g = document.getElementById('guruPanel');
      var n = document.querySelector('nav');
      var w = document.getElementById('weekList');
      return [
        document.body ? document.body.scrollHeight : 0,
        g ? g.offsetHeight : 0,
        g ? (g.innerText || '').length : 0,
        n ? n.offsetHeight : 0,
        w ? w.children.length : 0,
        t.indexOf('MARKAH TERKUMPUL') >= 0 ? 1 : 0,
        t.indexOf('MUAT NAIK FAIL') >= 0 ? 1 : 0
      ].join('|');
    }
    var timer = setInterval(function () {
      if (H.classList.contains('erph-siap2')) { clearInterval(timer); return; }
      var berlalu = Date.now() - mula;
      if (!telefon()) {
        if (H.classList.contains('erph-siap') || berlalu > 13000) { lepas(); clearInterval(timer); }
        return;
      }
      var t = document.body ? (document.body.innerText || '') : '';
      var guru = /PILIH MINGGU/.test(t) && !/SENARAI FOLDER/.test(t);
      if (berlalu > (guru ? 25000 : 13000)) { lepas(); clearInterval(timer); return; }
      if (!H.classList.contains('erph-siap') || !fonSiap) { stabil = 0; return; }
      if (document.querySelector('.t3d-open')) { tutupAuto(); stabil = 0; sigAkhir = ''; return; }
      var mingguAda = true;
      if (guru) {
        var w = document.getElementById('weekList');
        mingguAda = !!((w && w.children.length > 0) || /MINGGU\s*\d|RPT/.test(t));
        if (!/MARKAH TERKUMPUL/.test(t) || !/MUAT NAIK FAIL/.test(t)) { stabil = 0; sigAkhir = ''; return; }
      } else if (!/SENARAI FOLDER|Log Masuk|PILIH KUMPULAN/.test(t)) {
        stabil = 0; return;
      }
      var s = tanda(t);
      if (s === sigAkhir) stabil++; else { sigAkhir = s; stabil = 0; }
      var perlu = guru ? (mingguAda ? 6 : 20) : 4;
      if (stabil >= perlu) { lepas(); clearInterval(timer); }
    }, 200);
  } catch (e) {
    try { document.documentElement.classList.add('erph-siap2'); } catch (_) {}
  }
})();
