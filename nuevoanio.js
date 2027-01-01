/* Año Nuevo 2027: contador en EN VIVO, entrada con fuegos artificiales y regalo (+5 sensis/5h permanentes).
   El regalo lo da app.js (window.sgRegaloAnio) y lo exigen las reglas de Firebase: no se puede adelantar cambiando la hora del celular. */
(()=>{
const OPEN_AT=Date.parse('2027-01-01T00:00:00-05:00'); // debe coincidir con las reglas (05:00 UTC) y con _NY_OPEN de app.js
const FLAG='sg_ny2027';
let skew=0, abierto=false;
fetch('nuevoanio.js',{method:'HEAD',cache:'no-store'}).then(r=>{const d=Date.parse(r.headers.get('date'));if(d)skew=d-Date.now()}).catch(()=>{}); // hora del servidor
const left=()=>OPEN_AT-(Date.now()+skew);
const flag=()=>{try{return localStorage.getItem(FLAG)==='1'}catch(e){return false}};
const setFlag=()=>{try{localStorage.setItem(FLAG,'1')}catch(e){}};
const p2=n=>String(n).padStart(2,'0');
function clock(ms){const t=Math.max(0,Math.ceil(ms/1000)),d=Math.floor(t/86400);return (d?d+'d ':'')+p2(Math.floor(t/3600)%24)+':'+p2(Math.floor(t/60)%60)+':'+p2(t%60)}
const CSS=`
#nyBanner{display:flex;align-items:center;justify-content:center;gap:12px;width:calc(100% - 24px);margin:8px 12px 0;padding:9px 14px;color:#fff;font:inherit;cursor:default;border-radius:18px;border:1.5px solid #ffffff40;background:linear-gradient(135deg,#ffffff1f,#ffffff08),linear-gradient(100deg,#ef444433,#eab30833,#3b82f633);box-shadow:inset 0 1px 1px #ffffff59,0 6px 18px #0005}
#nyBanner .y{font-size:1.5rem;font-weight:900;letter-spacing:2px;background:linear-gradient(100deg,#fde047,#f97316,#ef4444);-webkit-background-clip:text;background-clip:text;color:transparent;animation:nyGlow 2s ease-in-out infinite alternate}
#nyBanner .t{font-size:12px;line-height:1.3;text-align:left;color:#ffffffb3}#nyBanner b{display:block;font-size:15px;color:#fff;font-variant-numeric:tabular-nums;letter-spacing:1px}
#nyBanner.go{cursor:pointer;animation:nyPulse 1.6s ease-in-out infinite}
#nyOv{position:fixed;inset:0;z-index:100001;overflow-y:auto;background:radial-gradient(120% 60% at 50% 0,#1e3a8a 0%,#070b18 60%,#03050b);color:#fff;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;animation:nyIn .5s}
#nyOv canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#nyOv .box{position:relative;max-width:440px;margin:auto;padding:calc(26px + env(safe-area-inset-top,0px)) 18px 40px;text-align:center}
#nyOv .big{font-size:clamp(4.2rem,24vw,6.4rem);font-weight:900;line-height:1;letter-spacing:4px;background:linear-gradient(100deg,#fde047,#f97316,#ef4444,#ec4899,#fde047);background-size:250%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 26px #f9731688);animation:nyZoom 1.1s cubic-bezier(.2,1.4,.4,1) both,nyShine 4s linear infinite}
#nyOv .card{margin-top:22px;padding:20px 18px;text-align:left;border-radius:24px;border:1.5px solid #ffffff40;background:linear-gradient(135deg,#ffffff24,#ffffff0a);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 14px 40px #0008,inset 0 1px 1px #ffffff59;animation:nyUp .7s .5s both}
#nyOv .card p{margin:0 0 12px;font-size:13.5px;line-height:1.55;color:#ffffffcc}#nyOv .card .h{font-size:16px;font-weight:800;color:#fff;line-height:1.35}
#nyOv .gift{margin:14px 0;padding:14px;border-radius:18px;border:2px solid #eab308;background:linear-gradient(145deg,#eab30833,#eab30808);box-shadow:0 0 22px #eab30833}#nyOv .gift b{display:block;font-size:15px;margin-bottom:4px;color:#fde047}#nyOv .gift span{font-size:13px;line-height:1.5;color:#ffffffd9}
#nyOv button{display:block;width:100%;border:0;font:inherit;color:#fff;cursor:pointer}#nyOv .go{padding:15px;border-radius:16px;font-weight:800;letter-spacing:1px;text-transform:uppercase;background:linear-gradient(100deg,#ef4444,#f97316,#eab308)}#nyOv .go:disabled{opacity:.6}
#nyOv .later{margin-top:6px;padding:10px;background:none;color:#ffffff8c;font-size:13px}#nyOv .m{margin:8px 0 0;text-align:center;font-size:13px;min-height:1em;color:#fde047}
@keyframes nyIn{from{opacity:0}}@keyframes nyUp{from{opacity:0;transform:translateY(26px)}}@keyframes nyZoom{from{opacity:0;transform:scale(.2) rotate(-6deg)}}@keyframes nyShine{to{background-position:250%}}
@keyframes nyGlow{to{filter:drop-shadow(0 0 8px #f97316aa)}}@keyframes nyPulse{50%{transform:scale(1.02);box-shadow:0 0 24px #f9731666,inset 0 1px 1px #ffffff59}}
@media(prefers-reduced-motion:reduce){#nyOv *,#nyBanner,#nyBanner *{animation:none!important}}`;
const css=()=>{ if(document.getElementById('nyCss')) return; const s=document.createElement('style'); s.id='nyCss'; s.textContent=CSS; document.head.appendChild(s); };

// ── Contador (solo en EN VIVO, junto al buscador) ──
let tick;
function banner(){
  const tb=document.getElementById('feedToolbar'); if(!tb) return;
  let b=document.getElementById('nyBanner');
  const llego=left()<=0;
  if(llego&&flag()){ if(b) b.remove(); clearInterval(tick); return; }
  if(!b){ css(); b=document.createElement('button'); b.id='nyBanner'; b.type='button'; b.setAttribute('translate','no'); tb.parentNode.insertBefore(b,tb); b.onclick=()=>{ if(left()<=0) celebrar(); }; }
  b.style.display=tb.style.display==='none'?'none':'';
  b.classList.toggle('go',llego);
  const html=llego?'<span class="y">🎁</span><span class="t"><b>¡Feliz 2027!</b>Toca para abrir tu regalo</span>':`<span class="y">2027</span><span class="t">Faltan para el Año Nuevo<b>${clock(left())}</b></span>`;
  if(b.dataset.h!==html){ b.dataset.h=html; b.innerHTML=html; }
}

// ── Fuegos artificiales ──
function fuegos(cv){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return ()=>{};
  const c=cv.getContext('2d'); let W,H,ps=[],raf,vivo=true,next=0;
  const fit=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight}; fit(); addEventListener('resize',fit);
  const cols=['#ef4444','#f97316','#eab308','#10b981','#3b82f6','#a855f7','#ec4899','#ffffff'];
  const boom=(x,y)=>{const col=cols[Math.random()*cols.length|0];for(let i=0;i<46;i++){const a=Math.PI*2*i/46,s=1.4+Math.random()*3.2;ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:col})}};
  (function loop(t){
    if(!vivo) return;
    c.globalCompositeOperation='destination-out'; c.fillStyle='rgba(0,0,0,.22)'; c.fillRect(0,0,W,H); c.globalCompositeOperation='lighter';
    if(t>next){ boom(W*(.12+Math.random()*.76),H*(.1+Math.random()*.42)); next=t+350+Math.random()*450; }
    ps=ps.filter(p=>p.l>0);
    for(const p of ps){ p.x+=p.vx; p.y+=p.vy; p.vy+=.03; p.vx*=.985; p.l-=.012; c.globalAlpha=Math.max(p.l,0); c.fillStyle=p.c; c.fillRect(p.x,p.y,2.6,2.6); }
    c.globalAlpha=1; raf=requestAnimationFrame(loop);
  })(0);
  return ()=>{vivo=false;cancelAnimationFrame(raf);removeEventListener('resize',fit)};
}

// ── Entrada de Año Nuevo ──
function celebrar(){
  if(abierto) return; abierto=true; css();
  const o=document.createElement('div'); o.id='nyOv'; o.setAttribute('translate','no'); o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true');
  o.innerHTML=`<canvas></canvas><div class="box"><div class="big">2027</div><div class="card">
<p class="h">¡Feliz Año Nuevo a toda la comunidad de SENSIS BOT y SENSIS GOOD FF! 🎆</p>
<p>Queremos agradecerles por confiar en nuestra plataforma durante todo este año para encontrar su sensibilidad ideal. Seguiremos trabajando para traerles herramientas más rápidas y precisas este 2027. ¡A darle con todo en este nuevo año!</p>
<div class="gift"><b>🎁 Feliz año nuevo para ti</b><span>Un regalo de parte de SENSIS GOOD FF: <b style="display:inline;font-size:13px;color:#fff">+5 sensis/5h permanentes</b>. ¡No te quedes sin límite!</span></div>
<button class="go">Reclamar mi regalo</button><button class="later">Más tarde</button><p class="m" role="status"></p></div></div>`;
  document.body.appendChild(o);
  const stop=fuegos(o.querySelector('canvas')), go=o.querySelector('.go'), later=o.querySelector('.later'), m=o.querySelector('.m');
  const cerrar=()=>{stop();o.remove();abierto=false;banner()};
  later.onclick=cerrar;
  go.onclick=async()=>{
    go.disabled=true; m.textContent='Abriendo tu regalo…';
    let r=await window.sgRegaloAnio();
    for(let i=0;i<5&&r==='pronto';i++){ m.textContent='Ya casi es medianoche… un momento ⏳'; await new Promise(t=>setTimeout(t,3000)); r=await window.sgRegaloAnio(); }
    if(r==='ok'||r==='ya'){
      setFlag();
      m.textContent=r==='ok'?'🎉 ¡Listo! +5 sensis/5h permanentes. Tu límite ahora es '+window.sgLimiteActual()+'.':'✅ Ya tenías tu regalo. Tu límite es '+window.sgLimiteActual()+'.';
      go.style.display='none'; later.textContent='¡A darle con todo!'; later.style.cssText='color:#fff;font-weight:800;font-size:15px';
    }else{ m.textContent='⚠️ No se pudo acreditar ahora. Inténtalo de nuevo.'; go.disabled=false; }
  };
}

// ── Cuándo mostrarla: al llegar el año (o al abrir la app después), con la sesión iniciada y sin otra ventana encima ──
const visible=id=>{const el=document.getElementById(id); if(!el) return false; const c=getComputedStyle(el); return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.05&&c.pointerEvents!=='none'};
const ocupado=()=>['splashScreen','loginScreen','tutDim','tutTooltip','tutSkipModal'].some(visible)||!!document.querySelector('[id$="Modal"].show')||!!document.getElementById('cx')||!!document.getElementById('cxAd')||!!document.getElementById('nyOv');
let libre=0, consultando=false;
async function vigila(){
  banner();
  if(left()>0||flag()||abierto||consultando){ libre=0; return; }
  libre=ocupado()?0:libre+1; if(libre<3) return;
  consultando=true;
  try{ const e=await window.sgRegaloEstado?.(); if(e==='ya'){ setFlag(); banner(); } else if(e==='libre') celebrar(); }finally{ consultando=false; }
}
tick=setInterval(vigila,700);
})();
