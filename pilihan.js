(function(){
var gerak=false,memulih=false,abaikan=false;
var seg=location.pathname.split('/').filter(Boolean);
var kod=(seg[0]&&seg[0]!=='-')?seg[0].toUpperCase():((new URLSearchParams(location.search).get('kod')||'').toUpperCase());
var KUNCI='erphPilihan2_'+kod;
function baca(){try{return JSON.parse(localStorage.getItem(KUNCI)||'null');}catch(e){return null;}}
function simpan(p){try{var o=baca()||{};for(var k in p){if(p[k])o[k]=p[k];else delete o[k];}o.masa=Date.now();localStorage.setItem(KUNCI,JSON.stringify(o));}catch(e){}}
function teks(e){return ((e&&e.textContent)||'').split('\n').join(' ').split('\t').join(' ').replace(/ +/g,' ').trim().replace(/MINGGU([0-9])/g,'MINGGU $1');}
function cariAwalan(awalan,maks){var els=[].slice.call(document.querySelectorAll('button,div,a,section,article,li,span')).filter(function(e){var t=teks(e);return t.length<maks&&t.toUpperCase().indexOf(awalan.toUpperCase())>-1;});els.sort(function(a,b){return teks(a).length-teks(b).length;});return els[0]||null;}
function tunggu(fn,had){return new Promise(function(res){var t=Date.now();var iv=setInterval(function(){var v=null;try{v=fn();}catch(e){}if(v||Date.now()-t>had){clearInterval(iv);res(v||null);}},300);});}
function klik(e){abaikan=true;e.click();abaikan=false;}
function cariKad(sel,needle){return [].slice.call(document.querySelectorAll(sel)).filter(function(e){var t=teks(e).toUpperCase();var i=t.indexOf(needle.toUpperCase());return i>-1&&!/^[0-9]/.test(t.slice(i+needle.length));})[0];}function bukaDD(label){var dd=[].slice.call(document.querySelectorAll('button')).filter(function(b){return teks(b).toUpperCase().indexOf(label)>-1;})[0];if(dd&&dd.getAttribute('aria-expanded')!=='true')klik(dd);if(dd)dd.setAttribute('aria-expanded','true');[].slice.call(document.querySelectorAll('#weekList,#adminWeekList,#adminTeacherGrid,.t3d-own-list')).forEach(function(x){x.classList.add('t3d-open');});} 
function bukaDD(label){if(window.innerWidth>640)return;var dd=[].slice.call(document.querySelectorAll('button')).filter(function(b){return teks(b).toUpperCase().indexOf(label)>-1;})[0];if(dd&&dd.getAttribute('aria-expanded')!=='true')klik(dd);if(dd)dd.setAttribute('aria-expanded','true');[].slice.call(document.querySelectorAll('#weekList,#adminWeekList,#adminTeacherGrid,.t3d-own-list')).forEach(function(x){x.classList.add('t3d-open');});}async function pulih(){try{var p=baca();if(!p||!p.minggu||gerak||memulih)return;memulih=true;if(p.kumpulan&&typeof activeGroup!=='undefined'&&activeGroup!==p.kumpulan&&typeof selectGroup==='function'){await tunggu(function(){return document.body.innerText.indexOf('SENARAI FOLDER')>-1;},20000);if(activeGroup!==p.kumpulan)selectGroup(p.kumpulan);}
async function pulih(){if(memulih||gerak)return;var p=baca();if(!p||!p.minggu)return;memulih=true;try{if(p.kumpulan&&typeof activeGroup!=='undefined'&&activeGroup!==p.kumpulan&&typeof selectGroup==='function')selectGroup(p.kumpulan);var kad=await tunggu(function(){bukaDD('PILIH MINGGU');return cariKad('#adminWeekList>div,#weekList>div',p.minggu); ;},30000);
var kad=await tunggu(function(){bukaDD('PILIH MINGGU');return cariKad('#adminWeekList>div,#weekList>div',p.minggu);},30000);if(kad)klik(kad);else if(!kad){memulih=false;return;}
if(p.cikgu){var kc=await tunggu(function(){bukaDD('PILIH NAMA CIKGU');return cariKad('#adminTeacherGrid>div',p.cikgu)||cariAwalan(p.cikgu,180);},30000);if(kc)klik(kc);}
}catch(e){}memulih=false;}
document.addEventListener('click',function(ev){if(abaikan)return;gerak=true;var el=ev.target,n=0;
while(el&&n<6){var t=teks(el);if(t&&t.length<180){
var mm=t.toUpperCase().match(/MINGGU\s*([0-9]+)/);if(mm&&t.length<80){var no=parseInt(mm[1],10);if(no){simpan({minggu:'MINGGU '+no,cikgu:''});return;}}
var kumpulan=['GURU BESAR','PENOLONG KANAN','KETUA PANITIA','GURU KELAS','PRASEKOLAH','PPKI','PEMULIHAN'];
for(var i=0;i<kumpulan.length;i++){if(t.toUpperCase().indexOf(kumpulan[i])===0&&t.length<70){simpan({kumpulan:kumpulan[i],minggu:'',cikgu:''});return;}}
}el=el.parentElement;n++;}
try{var badan=document.body.innerText;if(badan.indexOf('SENARAI NAMA CIKGU')>-1||badan.indexOf('FOLDER GURU')>-1){var q=ev.target;for(var j=0;j<6&&q;j++){var tt=teks(q);if(tt&&tt.length<180&&(tt.indexOf('Fail')>-1||tt.indexOf('TIADA FAIL')>-1||tt.indexOf('SELESAI')>-1)){var nama=tt.split(' Fail')[0].split(' TIADA')[0].split(' SELESAI')[0].trim();if(nama&&nama.length>1&&nama.indexOf('SENARAI')<0&&nama.indexOf('MINGGU')<0)simpan({cikgu:nama});return;}q=q.parentElement;}}}catch(e){}
},true);
setInterval(function(){try{
var t=gerak?document.body.innerText:'';var idx=t.indexOf('FAIL:');
if(idx>-1&&gerak){var potong=t.slice(idx+5,idx+120);var mi=potong.toUpperCase().indexOf(' MINGGU');if(mi>0){var nama2=potong.slice(0,mi).trim().toLowerCase();var no2=parseInt(potong.slice(mi+7),10);if(nama2&&no2)simpan({cikgu:nama2,minggu:'MINGGU '+no2});}}
var buang=document.getElementById('erphTukar');if(buang)buang.remove();var poster=[].slice.call(document.querySelectorAll('button')).filter(function(x){return teks(x).indexOf('POSTER SEKOLAH')>-1;})[0];var navFooter=document.querySelector('nav[aria-label="Bantuan dan maklumat"]');if(poster&&navFooter){poster.style.cssText='position:static !important;display:inline-block !important;margin:4px !important;padding:10px 18px !important;border-radius:999px !important;font-weight:800 !important;cursor:pointer !important;left:auto !important;right:auto !important;bottom:auto !important;top:auto !important;z-index:auto !important;transform:none !important';if(poster.parentElement!==navFooter)navFooter.appendChild(poster);}}catch(e){}},400);
}catch(e){}},400);
[1500,6000,12000,22000,38000].forEach(function(d){setTimeout(pulih,d);});
})();
