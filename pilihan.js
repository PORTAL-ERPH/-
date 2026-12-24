(function(){
var gerak=false,memulih=false,abaikan=false;
var seg=location.pathname.split('/').filter(Boolean);
var kod=(seg[0]&&seg[0]!=='-')?seg[0].toUpperCase():((new URLSearchParams(location.search).get('kod')||'').toUpperCase());
var KUNCI='erphPilihan2_'+kod;
function baca(){try{return JSON.parse(localStorage.getItem(KUNCI)||'null');}catch(e){return null;}}
function simpan(p){try{var o=baca()||{};for(var k in p){if(p[k])o[k]=p[k];else delete o[k];}o.masa=Date.now();localStorage.setItem(KUNCI,JSON.stringify(o));}catch(e){}}
function teks(e){return ((e&&e.innerText)||'').split('\n').join(' ').split('\t').join(' ').replace(/ +/g,' ').trim().replace(/MINGGU([0-9])/g,'MINGGU $1');}
function cariAwalan(awalan,maks){var els=[].slice.call(document.querySelectorAll('button,div,a')).filter(function(e){var t=teks(e);return e.offsetParent&&t.length<maks&&t.toUpperCase().indexOf(awalan.toUpperCase())>-1;});els.sort(function(a,b){return teks(a).length-teks(b).length;});return els[0]||null;}
function tunggu(fn,had){return new Promise(function(res){var t=Date.now();var iv=setInterval(function(){var v=null;try{v=fn();}catch(e){}if(v||Date.now()-t>had){clearInterval(iv);res(v||null);}},300);});}
function klik(e){abaikan=true;e.click();abaikan=false;}
async function pulih(){if(memulih||gerak)return;var p=baca();if(!p||!p.minggu)return;memulih=true;try{
if(p.kumpulan&&typeof activeGroup!=='undefined'&&activeGroup!==p.kumpulan&&typeof selectGroup==='function'){await tunggu(function(){return document.body.innerText.indexOf('SENARAI FOLDER')>-1;},20000);if(activeGroup!==p.kumpulan)selectGroup(p.kumpulan);}
var kad=await tunggu(function(){return cariAwalan(p.minggu+' ',80)||cariAwalan(p.minggu,20);},30000);
if(kad&&!gerak)klik(kad);else if(!kad)simpan({minggu:'',cikgu:''});
if(p.cikgu){var kc=await tunggu(function(){return cariAwalan(p.cikgu,180);},30000);if(kc&&!gerak)klik(kc);}
}catch(e){}memulih=false;}
document.addEventListener('click',function(ev){if(abaikan)return;gerak=true;var el=ev.target,n=0;
while(el&&n<6){var t=teks(el);if(t&&t.length<180){
if(t.toUpperCase().indexOf('MINGGU ')===0){var no=parseInt(t.split(' ')[1],10);if(no){simpan({minggu:'MINGGU '+no,cikgu:''});return;}}
var kumpulan=['GURU BESAR','PENOLONG KANAN','KETUA PANITIA','GURU KELAS','PRASEKOLAH','PPKI','PEMULIHAN'];
for(var i=0;i<kumpulan.length;i++){if(t.toUpperCase().indexOf(kumpulan[i])===0&&t.length<70){simpan({kumpulan:kumpulan[i]});return;}}
}el=el.parentElement;n++;}
try{var badan=document.body.innerText;if(badan.indexOf('SENARAI NAMA CIKGU')>-1||badan.indexOf('FOLDER GURU')>-1){var q=ev.target;for(var j=0;j<6&&q;j++){var tt=teks(q);if(tt&&tt.length<180&&(tt.indexOf('Fail')>-1||tt.indexOf('TIADA FAIL')>-1||tt.indexOf('SELESAI')>-1)){var nama=tt.split(' Fail')[0].split(' TIADA')[0].split(' SELESAI')[0].trim();if(nama&&nama.length>1&&nama.indexOf('SENARAI')<0&&nama.indexOf('MINGGU')<0)simpan({cikgu:nama});return;}q=q.parentElement;}}}catch(e){}
},true);
setInterval(function(){try{
var t=document.body.innerText;var idx=t.indexOf('FAIL:');
if(idx>-1&&gerak){var potong=t.slice(idx+5,idx+120);var mi=potong.toUpperCase().indexOf(' MINGGU');if(mi>0){var nama2=potong.slice(0,mi).trim().toLowerCase();var no2=parseInt(potong.slice(mi+7),10);if(nama2&&no2)simpan({cikgu:nama2,minggu:'MINGGU '+no2});}}
var poster=[].slice.call(document.querySelectorAll('button')).filter(function(x){return teks(x).indexOf('POSTER SEKOLAH')>-1;})[0];var navFooter=document.querySelector('nav[aria-label="Bantuan dan maklumat"]');if(poster&&navFooter&&poster.parentElement!==navFooter){poster.style.cssText='position:static;display:inline-block;margin:4px;padding:10px 14px;border-radius:999px;font-weight:800;cursor:pointer';navFooter.appendChild(poster);} var ada=baca();var lama=document.getElementById('erphTukarPilihan');if(!ada||!ada.minggu){if(lama)lama.remove();}else if(!lama&&document.body){var b=document.createElement('button');b.id='erphTukarPilihan';b.type='button';b.textContent='TUKAR KUMPULAN / MINGGU';b.title='Padam pilihan terakhir dan pilih kumpulan atau minggu lain';b.style.cssText='display:block;width:calc(100% - 24px);max-width:560px;margin:12px auto;padding:14px 16px;background:#0f766e;color:#fff;border:3px solid #99f6e4;border-radius:16px;font-weight:900;font-size:15px;box-shadow:0 6px 0 #115e59;cursor:pointer';b.onclick=function(){gerak=true;try{localStorage.removeItem(KUNCI);}catch(e){}b.remove();var g=document.querySelector('button[title="Kumpulan"]')||cariAwalan('Kumpulan',60);if(g)g.click();setTimeout(function(){window.scrollTo({top:0,behavior:'smooth'});var h=cariAwalan('PILIH KUMPULAN ANDA',80);if(h)h.scrollIntoView({behavior:'smooth',block:'start'});if(window.Swal)Swal.fire({icon:'success',title:'Pilihan dipadam',text:'Pilihan terakhir telah dipadam. Sila pilih kumpulan dan minggu baharu.',confirmButtonText:'OK'});else alert('Pilihan terakhir telah dipadam. Sila pilih kumpulan dan minggu baharu.');},350);};var utama=document.querySelector('main');if(utama&&utama.firstChild)utama.insertBefore(b,utama.firstChild);else document.body.insertBefore(b,document.body.firstChild);}
}catch(e){}},1200);
[1500,6000,12000,22000,38000].forEach(function(d){setTimeout(pulih,d);});
})();
