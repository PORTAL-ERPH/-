/* Portal eRPH pantas.js - muat ikut pilihan sahaja, cache SWR, simpan pilihan terakhir.
   Dimuat SEBELUM app.js. Tidak ubah data pelayan; hanya kawal masa & cache bacaan. */
(function(){
'use strict';
var mula=Date.now(), gerakPengguna=false;
['pointerdown','keydown','touchstart','click'].forEach(function(ev){addEventListener(ev,function(){if(!window.__erphAbaikanKlik)gerakPengguna=true;},{capture:true,passive:true});});
function kodSekolah(){var seg=location.pathname.split('/').filter(Boolean);return (seg[0]&&seg[0]!=='-')?seg[0].toUpperCase():'UMUM';}
function akaunSemasa(){try{var u=(typeof user!=='undefined')?user:null;if(u&&(u.username||u.email))return String(u.username||u.email).toLowerCase();}catch(e){}try{var s=JSON.parse(localStorage.getItem('erphSesi_'+kodSekolah())||localStorage.getItem('erphSesi')||'null');if(s&&(s.username||s.email))return String(s.username||s.email).toLowerCase();}catch(e){}return 'tetamu';}
/* ---------- Cache bacaan (stale-while-revalidate) ---------- */
var TTL={getSchoolInfo:[120000,1800000],getWeeks:[600000,86400000],getAllGroups:[600000,86400000],getMyGroups:[300000,3600000],getTetapanSekolah:[600000,86400000],getMarkahTetapan:[600000,86400000],getAdminSubmissionsData:[60000,1800000],getTeacherSubmissions:[60000,1800000],getPublicLeaderboard:[300000,3600000],getPublicMatrix:[300000,3600000],getPublicChecklist:[300000,3600000],getTeacherFiles:[60000,1800000],getLeaderboard:[120000,1800000],getMyAiUrl:[600000,86400000]};
var BERAT_AWAL={getPublicLeaderboard:1,getPublicMatrix:1,getPublicChecklist:1,getGlobalStats:1,getAnalisisLaporan:1};
var TULIS=/^(save|update|delete|upload|submit|set|add|create|rate|beri|hantar|padam|kemas|login|logout|register|tukar|jana)/i;
function kunciCache(action,payload){var p={};Object.keys(payload||{}).sort().forEach(function(k){if(!/token|password|kata|auth|session/i.test(k))p[k]=payload[k];});return 'erphPantas1_'+kodSekolah()+'_'+action+'_'+JSON.stringify(p);}
function bacaCache(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&v.t?v:null;}catch(e){return null;}}
function simpanCache(k,teks){try{if(teks&&teks.length<1500000)localStorage.setItem(k,JSON.stringify({t:Date.now(),d:teks}));}catch(e){try{Object.keys(localStorage).filter(function(x){return x.indexOf('erphPantas1_')===0;}).slice(0,40).forEach(function(x){localStorage.removeItem(x);});localStorage.setItem(k,JSON.stringify({t:Date.now(),d:teks}));}catch(e2){}}}
function luputCacheData(){try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('erphPantas1_')===0&&/getAdminSubmissionsData|getTeacherSubmissions|getWeeks|getPublic/.test(k))localStorage.removeItem(k);});}catch(e){}}
var fetchAsal=window.fetch.bind(window), sedangRefresh={};function catat(a,t0,jenis){try{var log=JSON.parse(localStorage.getItem('erphMasaLog')||'[]');log.push({a:a,mula:t0-mula,ms:Date.now()-t0,jenis:jenis});localStorage.setItem('erphMasaLog',JSON.stringify(log.slice(-80)));}catch(e){}}
function responsCache(teks){return new Response(teks,{status:200,headers:{'Content-Type':'application/json'}});}
function refreshLatar(input,init,k){if(sedangRefresh[k])return;sedangRefresh[k]=1;var jalan=function(){fetchAsal(input,init).then(function(r){return r.clone().text();}).then(function(t){if(t&&t.indexOf('"success":true')>-1||t&&t.indexOf('"success": true')>-1)simpanCache(k,t);}).catch(function(){}).then(function(){delete sedangRefresh[k];});};if(window.requestIdleCallback)requestIdleCallback(jalan,{timeout:4000});else setTimeout(jalan,800);}
window.fetch=function(input,init){
 var payload=null,action='';
 try{if(init&&typeof init.body==='string'){payload=JSON.parse(init.body);action=payload.action||'';payload=payload.data||payload;}}catch(e){}
 if(!action)return fetchAsal(input,init);
 if(TULIS.test(action))luputCacheData();try{if(gerakPengguna&&payload&&payload.week&&(action==='getAdminSubmissionsData'||action==='getTeacherFiles'))simpanPilihan({kumpulan:payload.group||'',minggu:String(payload.week).toUpperCase(),cikgu:action==='getTeacherFiles'?(payload.userName||''):''});}catch(e){}
 var ttl=TTL[action];
 if(!ttl){
   /* Data berat bukan pilihan utama: jangan sekat pembukaan portal. */
   if(BERAT_AWAL[action]&&!gerakPengguna&&Date.now()-mula<20000){
     return new Promise(function(res){var pergi=function(){res(fetchAsal(input,init));};
       if(window.requestIdleCallback)requestIdleCallback(function(){setTimeout(pergi,2500);},{timeout:9000});else setTimeout(pergi,3500);});
   }
   return fetchAsal(input,init);
 }
 var k=kunciCache(action,payload),c=bacaCache(k),umur=c?Date.now()-c.t:Infinity;
 if(c&&umur<ttl[0]){catat(action,Date.now(),'cache');return Promise.resolve(responsCache(c.d));}
 if(c&&umur<ttl[1]){refreshLatar(input,init,k);return Promise.resolve(responsCache(c.d));}
 var tNet=Date.now();return fetchAsal(input,init).then(function(r){catat(action,tNet,'rangkaian');try{r.clone().text().then(function(t){if(t&&(t.indexOf('"status":"success"')>-1||t.indexOf('"success":true')>-1))simpanCache(k,t);});}catch(e){}return r;});
};
/* ---------- Simpan & pulih pilihan terakhir ---------- */
function kunciPilihan(){return 'erphPilihan1_'+kodSekolah()+'_'+akaunSemasa();}
function bacaPilihan(){try{return JSON.parse(localStorage.getItem(kunciPilihan())||'null');}catch(e){return null;}}
function simpanPilihan(patch){try{var p=bacaPilihan()||{};Object.keys(patch).forEach(function(k){if(patch[k])p[k]=patch[k];else delete p[k];});p.masa=Date.now();localStorage.setItem(kunciPilihan(),JSON.stringify(p));}catch(e){}}
function teksEl(el){return el?(el.innerText||el.textContent||'').trim():'';}
function cariKlik(teks,tepat){var els=[].slice.call(document.querySelectorAll('button,div,a'));var calon=els.filter(function(e){if(!e.offsetParent)return false;var t=teksEl(e);return tepat?t===teks:t.indexOf(teks)===0;});calon.sort(function(a,b){return teksEl(a).length-teksEl(b).length;});return calon[0]||null;}
function tunggu(fn,had){return new Promise(function(res){var t=Date.now();var iv=setInterval(function(){var v=null;try{v=fn();}catch(e){}if(v||Date.now()-t>had){clearInterval(iv);res(v||null);}},250);});}
var memulih=false;
function pulihPilihan(){
 var p=bacaPilihan();if(!p||memulih||gerakPengguna)return;
 if(!p.kumpulan&&!p.minggu)return;memulih=true;
 (async function(){
  try{
   if(p.kumpulan&&typeof activeGroup!=='undefined'&&activeGroup!==p.kumpulan&&typeof selectGroup==='function'){
     var ada=await tunggu(function(){return cariKlik(p.kumpulan,true)||document.body.innerText.indexOf('SENARAI FOLDER')>-1;},20000);
     if(ada&&ada!==true&&typeof activeGroup!=='undefined'&&activeGroup!==p.kumpulan)selectGroup(p.kumpulan);
   }
   if(p.minggu){
     var kadMinggu=await tunggu(function(){var rx=new RegExp('^'+p.minggu+'(\D|$)','i');var els=[].slice.call(document.querySelectorAll('button,div,a')).filter(function(e){return e.offsetParent&&rx.test(teksEl(e))&&teksEl(e).length<80;});els.sort(function(a,b){return teksEl(a).length-teksEl(b).length;});return els[0]||null;},30000);
     if(kadMinggu&&!gerakPengguna){window.__erphAbaikanKlik=true;kadMinggu.click();window.__erphAbaikanKlik=false;}
     else if(!kadMinggu){simpanPilihan({minggu:'',cikgu:''});try{localStorage.setItem(kunciPilihan(),JSON.stringify({kumpulan:p.kumpulan||'',masa:Date.now()}));}catch(e){}}
   }
   if(p.cikgu){
     var kadCikgu=await tunggu(function(){var e=cariKlik(p.cikgu,false);return e&&teksEl(e).length<160?e:null;},30000);
     if(kadCikgu&&!gerakPengguna){window.__erphAbaikanKlik=true;kadCikgu.click();window.__erphAbaikanKlik=false;}
   }
  }catch(e){}finally{memulih=false;}
 })();
}
/* Rekod pilihan bila pengguna klik kad kumpulan / minggu / cikgu. */
document.addEventListener('click',function(ev){
 if(window.__erphAbaikanKlik)return;
 var el=ev.target,naik=0;
 while(el&&naik<6){var t=teksEl(el);
   if(t&&t.length<180){
     var m=t.match(/^MINGGU\s+\d+/i);if(m){simpanPilihan({minggu:m[0].toUpperCase(),cikgu:''});return;}
     if(/^(GURU BESAR|PENOLONG KANAN|KETUA PANITIA|GURU KELAS|PRASEKOLAH|PPKI|PEMULIHAN)/i.test(t)&&t.length<60){simpanPilihan({kumpulan:t.split('\n')[0].trim()});return;}
   }
   el=el.parentElement;naik++;
 }
 /* Kad cikgu: dalam senarai nama cikgu, baris pertama ialah nama. */
 try{if(/SENARAI NAMA CIKGU|FOLDER GURU/.test(document.body.innerText)){var n=ev.target;for(var i=0;i<6&&n;i++){var tt=teksEl(n);if(tt&&tt.length<160&&/Fail|TIADA FAIL|SELESAI|PERLU SEMAKAN/.test(tt)){var nama=tt.split('\n').map(function(s){return s.trim();}).filter(Boolean)[0];if(nama&&nama.length>1&&!/SENARAI|MINGGU/.test(nama))simpanPilihan({cikgu:nama});return;}n=n.parentElement;}}}catch(e){}
},true);
/* Butang tukar pilihan: kembali ke senarai kumpulan dengan satu klik. */
function butangTukar(){
 if(document.getElementById('erphTukarPilihan'))return;
 var b=document.createElement('button');b.id='erphTukarPilihan';b.type='button';b.textContent='↩ TUKAR PILIHAN';
 b.style.cssText='position:fixed;right:12px;bottom:76px;z-index:99990;background:#0f766e;color:#fff;border:3px solid #fff;border-radius:999px;padding:10px 14px;font-weight:800;font-size:13px;box-shadow:0 8px 20px rgba(0,0,0,.35);cursor:pointer';
 b.onclick=function(){gerakPengguna=true;try{localStorage.removeItem(kunciPilihan());}catch(e){}var g=[].slice.call(document.querySelectorAll('button')).filter(function(e){return /Kumpulan/.test(teksEl(e))&&e.offsetParent;})[0];if(g)g.click();else location.reload();};
 document.body.appendChild(b);
}
/* Thumbnail & imej: lazy load, jangan sekat paparan utama. */
function lazyImej(){document.querySelectorAll('img:not([loading])').forEach(function(img){img.loading='lazy';img.decoding='async';});}
function mulaPantas(){setTimeout(function(){document.documentElement.classList.add('erph-ready');var m=document.getElementById('erph-loading');if(m){m.style.cssText+=';height:56px!important;min-height:56px!important;bottom:auto!important;opacity:.92';}},900);
 setTimeout(pulihPilihan,1200);setTimeout(pulihPilihan,5000);setTimeout(pulihPilihan,11000);setInterval(butangTukar,1500);setTimeout(pulihPilihan,20000);setTimeout(pulihPilihan,35000);setInterval(function(){try{var t=document.body.innerText;localStorage.setItem('erphDebugPilihan',JSON.stringify({gerak:gerakPengguna,adaFolder:/FOLDER GURU/.test(t),adaFail:/FAIL:/.test(t)}));if(!gerakPengguna)return;var m=t.match(/FOLDER GURU[^0-9]{0,30}MINGGU\s*(\d+)/i);if(m)simpanPilihan({minggu:'MINGGU '+m[1]});var f=t.match(/FAIL:\s*([^
]+?)\s+MINGGU\s*(\d+)/i);if(f)simpanPilihan({cikgu:f[1].trim().toLowerCase(),minggu:'MINGGU '+f[2]});}catch(e){}},1000);lazyImej();
 try{new MutationObserver(function(){lazyImej();}).observe(document.body,{childList:true,subtree:true});}catch(e){}
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mulaPantas);else mulaPantas();window.__erphPantas={pulih:pulihPilihan,pilihan:bacaPilihan};
})();
