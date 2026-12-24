/* laju.js selamat: tiada pintas semasa log masuk Google. Cache bacaan hanya selepas sesi wujud; tindakan auth/tulis sentiasa terus. */
(function(){
var seg=location.pathname.split('/').filter(Boolean);
var kod=(seg[0]&&seg[0]!=='-')?seg[0].toUpperCase():'';
if(kod!=='DBA8012')return;
var mula=Date.now();
function adaSesi(){try{return !!(localStorage.getItem('erphSesi_DBA8012')||localStorage.getItem('erphSesi'));}catch(e){return false;}}
var CACHE={getSchoolInfo:120000,getWeeks:60000,getAllGroups:60000,getMyGroups:60000,getAdminSubmissionsData:30000,getTeacherFiles:30000,getPublicLeaderboard:120000,getPublicMatrix:120000,getLeaderboard:120000};
var BERAT={getPublicLeaderboard:1,getPublicMatrix:1,getPublicChecklist:1,getGlobalStats:1,getAnalisisLaporan:1,getLeaderboard:1};
var TULIS=/save|update|delete|upload|submit|set|add|create|rate|beri|hantar|padam|kemas|login|logout|register|tukar|jana|google|auth|verify/i;
var asal=window.fetch.bind(window);
function kunci(a,p){var o={};Object.keys(p||{}).sort().forEach(function(k){if(!/token|password|kata|auth|session/i.test(k))o[k]=p[k];});return 'erphLaju1_'+a+'_'+JSON.stringify(o);}
function baca(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&v.d?v:null;}catch(e){return null;}}
function simpan(k,t){try{if(t&&t.length<1200000)localStorage.setItem(k,JSON.stringify({t:Date.now(),d:t}));}catch(e){}}
function respons(t){return new Response(t,{status:200,headers:{'Content-Type':'application/json'}});}
window.fetch=function(input,init){
var action='',payload={};
try{if(init&&typeof init.body==='string'){var j=JSON.parse(init.body);action=j.action||'';payload=j.data||j;}}catch(e){}
if(!action||!adaSesi()||TULIS.test(action))return asal(input,init);
var ttl=CACHE[action];
if(BERAT[action]&&Date.now()-mula<15000&&!window.__erphBeratDibuka){
return new Promise(function(res){var pergi=function(){res(asal(input,init));};if(window.requestIdleCallback)requestIdleCallback(function(){setTimeout(pergi,2000);},{timeout:8000});else setTimeout(pergi,3000);});
}
if(!ttl)return asal(input,init);
var k=kunci(action,payload),c=baca(k);
if(c&&Date.now()-c.t<ttl)return Promise.resolve(respons(c.d));
return asal(input,init).then(function(r){try{r.clone().text().then(function(t){if(t&&(t.indexOf('"status":"success"')>-1||t.indexOf('"success":true')>-1))simpan(k,t);});}catch(e){}return r;});
};
document.addEventListener('click',function(e){var t=(e.target&&e.target.innerText)||'';if(/Papan Pendahulu|DASHBOARD|LAPORAN|Analisis/i.test(t))window.__erphBeratDibuka=true;},true);
function lazy(){try{document.querySelectorAll('img:not([loading])').forEach(function(i){i.loading='lazy';i.decoding='async';});}catch(e){}}
setInterval(lazy,1500);lazy();
})();
