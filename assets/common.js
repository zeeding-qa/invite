// Shared by both pages: language switch and calls to the tracker.
var API = 'https://script.google.com/macros/s/AKfycbxnh9o2KGs2GV4YiuKFyr0midQfAdC1e8bU-3mislPEVTnNFDQFICEUlEXnX28peq_A/exec';
// Cookies are left out on purpose: a browser signed in to several Google accounts would otherwise get a Google error page.
function api(action, body){
  return fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(Object.assign({ action: action }, body)) })
    .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
}
// The private part of a link sits after '#', so it is never sent to the web host.
var HASH = decodeURIComponent(location.hash.slice(1));
window.addEventListener('hashchange', function(){ location.reload(); });
var $ = function(id){ return document.getElementById(id); };
var L = 'en';
try { if (localStorage.getItem('bp_lang') === 'ar') L = 'ar'; } catch (e) {}
function t(k){ return T[L][k]; }
function applyLang(){
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(function(x){ x.textContent = t(x.getAttribute('data-t')); });
  $('lang').querySelector('span').textContent = L === 'ar' ? 'English' : 'العربية';
  $('lang').lang = L === 'ar' ? 'en' : 'ar';
  onLang();
}
$('lang').addEventListener('click', function(){
  L = L === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('bp_lang', L); } catch (e) {}
  applyLang();
});
