/* Traffic on Dawson Russell's three sites. No link text, queries or form values. */
(()=>{
'use strict';
if(window.__siteMetrics)return;
window.__siteMetrics=true;
const endpoint='https://makestuffwithai.com/api/measure';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const privateMode=navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl;
let off=privateMode||get('traffic-opt-out')==='1';
function settings(){
 const btn=document.querySelector('[data-analytics-toggle]');
 if(!btn||btn.dataset.ready)return;
 btn.dataset.ready='1';
 btn.textContent=privateMode?'Measurement disabled by your browser':off?'Allow audience measurement':'Turn off audience measurement';
 btn.disabled=!!privateMode;
 btn.addEventListener('click',()=>{
  set('traffic-opt-out',off?'0':'1');
  if(get('traffic-opt-out')!==(off?'0':'1')){btn.textContent='Please use your browser’s privacy settings.';return}
  off=true;try{localStorage.removeItem('traffic-session')}catch{}location.reload()
 })
}
settings();
if(off||navigator.webdriver||/bot|crawler|spider|headless|preview/i.test(navigator.userAgent)||! /^(www\.)?(six19creative|dawsonrussell|makestuffwithai)\.com$/.test(location.hostname))return;
const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,'0')).join('');
const calendar=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'});
const day=t=>calendar.format(t);
function source(){
 const tag=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
 if(/^(newsletter|email|google|bing|youtube|instagram|facebook|tiktok|linkedin|reddit|threads|substack|kick|x)$/.test(tag))return tag;
 try{const h=new URL(document.referrer).hostname.replace(/^www\./,'');if(h&&h!==location.hostname.replace(/^www\./,''))return h.slice(0,80)}catch{}
 return 'direct'
}
let session,state,checked=0,lastSave=0;
const isVisible=()=>document.visibilityState==='visible';
const video=()=>Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&!v.ended&&!v.autoplay);
function open(t,p){
 let old;try{old=JSON.parse(get('traffic-session'))}catch{}
 const d=day(t),same=old?.day===d&&/^[a-f0-9]{16}$/.test(old.visitor);
 session=same&&t-old.at<1800000&&/^[a-f0-9]{16}$/.test(old.id)?old:{day:d,id:id(),visitor:same?old.visitor:id(),source:source()};
 save(t);
 state={id:id(),path:p.slice(0,144),last:t,active:0,activity:t,visible:isVisible(),playing:video(),actions:new Set(),depth:0,lastJSON:'',threshold:10};
 send(t);
}
function save(t){session.at=t;set('traffic-session',JSON.stringify(session));lastSave=t}
function accrue(t){
 if(state.visible){
  state.active+=Math.max(0,(state.playing?t:Math.min(t,state.activity+60000))-state.last);
  const room=document.documentElement.scrollHeight-innerHeight;
  if(room>0)state.depth=Math.max(state.depth,Math.min(100,Math.round(100*scrollY/room)))
 }
 state.last=t
}
function send(t){
 if(off||day(t)!==session.day||get('traffic-opt-out')==='1')return;
 const body=JSON.stringify({visitor:session.visitor,session:session.id,view:state.id,path:state.path,source:session.source,seconds:Math.min(86400,Math.floor(state.active/1000)),depth:state.depth,actions:[...state.actions]});
 if(body===state.lastJSON)return;
 state.lastJSON=body;
 fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},body,keepalive:true}).catch(()=>{if(state.lastJSON===body)state.lastJSON=''})
}
function active(force=false){
 const t=Date.now();
 if(!force&&t-checked<400)return;
 checked=t;
 if(session.day!==day(t)||(!state.playing&&t-state.activity>=1800000)){open(t,location.pathname);return}
 accrue(t);state.activity=t;
 if(t-lastSave>=15000)save(t)
}
function mark(name){
 active(true);
 if(!state.actions.has(name)){state.actions.add(name);send(Date.now())}
}
function route(){
 settings();
 if(location.pathname===state.path)return;
 const t=Date.now();accrue(t);send(t);open(t,location.pathname)
}
open(Date.now(),location.pathname);
for(const event of ['pointerdown','keydown','mousemove','touchstart','scroll'])window.addEventListener(event,()=>active(),{passive:true});
for(const event of ['play','pause','ended'])document.addEventListener(event,e=>{
 if(e.target.tagName!=='VIDEO'||e.target.autoplay)return;
 active(true);state.playing=video();if(event==='play')mark('video')
},true);
document.addEventListener('click',e=>{
 const el=e.target.closest?.('a,button');if(!el)return;
 if(el.matches('[data-open],[data-project],[data-builder]'))mark('project');
 if(el.matches('[data-contact],a[href="#contact"]:not([data-open])'))mark('contact');
 if(el.matches('[data-copy],#copy,#copyPrompt'))mark('copy');
 if(el.matches('.vote-button'))mark('vote');
 if(el.protocol==='mailto:')mark('email');
 else if(el.pathname==='/skool'||/(^|\.)skool\.com$/.test(el.hostname||''))mark('skool');
 else if(el.hostname&&el.hostname!==location.hostname)mark('outbound')
},true);
window.addEventListener('newsletter',e=>{if(['view','start','success'].includes(e.detail))mark('signup_'+e.detail)});
function visibility(visible){
 const t=Date.now();accrue(t);state.visible=visible;
 if(visible){active(true);state.playing=video()}else send(t)
}
document.addEventListener('visibilitychange',()=>visibility(isVisible()));
window.addEventListener('pagehide',()=>visibility(false));
window.addEventListener('pageshow',e=>{if(e.persisted)visibility(isVisible())});
window.addEventListener('storage',e=>{if(e.key==='traffic-opt-out'&&e.newValue==='1')off=true});
for(const op of ['pushState','replaceState']){
 const original=history[op];
 history[op]=function(...args){const result=original.apply(this,args);setTimeout(route,0);return result}
}
window.addEventListener('popstate',route);
setInterval(()=>{
 if(!isVisible()||off)return;
 if(location.pathname!==state.path){route();return}
 const t=Date.now();
 if(state.playing)active(true);else accrue(t);
 if(state.active/1000>=state.threshold){send(t);state.threshold=state.threshold===10?30:state.threshold===30?60:state.threshold+60}
},1000);
})();
