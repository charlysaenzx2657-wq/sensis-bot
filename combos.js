/* Combos de habilidades: sección oculta. Se abre con 3 toques en el botón Combos del feed; el contenido está cifrado en combos.dat */
(()=>{
const Q=[
 {t:'¿Con quién juegas?',o:[['solo','1','Solo','Todo depende de ti'],['duo','2','Dúo','Tú y un compañero'],['squad','4','Escuadra','Equipo completo']]},
 {t:'¿Qué buscas?',o:[['rush','⚡','Rushear','Entrar rápido y presionar'],['dano','✦','Más daño','Que cada bala pese'],['cadencia','≋','Disparar más rápido','Velocidad de disparo'],['correr','➤','Correr más','Velocidad de movimiento'],['aguante','🛡','Resistir balas','Recibir menos daño'],['sinbot','∞','Sin botiquines','Curación automática y resistencia'],['ep','◆','Usar los PE','Romper chalecos y bloquear daño'],['curar','✚','Curar','Sostener la vida'],['lejos','◎','A distancia','Pegar de lejos con mira'],['paredes','✹','Romper paredes','Que la Gloo no los salve'],['ver','◉','Rastrear','Saber dónde está el enemigo']]},
 {t:'¿Qué arma usas más?',o:[['var','✱','De todo','No cambia el combo'],['esc','▰','Escopeta','Cerca y rápido'],['rifle','▬','Rifle de asalto','Distancia media'],['franco','⌖','Francotirador o tirador','De lejos']]},
 {t:'¿Qué te complica más?',o:[['nada','○','Nada en especial','Mascota del combo'],['granada','✸','Las granadas','Menos daño explosivo'],['espalda','↶','Me disparan por la espalda','Protección trasera'],['marca','◈','Que me marquen','Marcas más cortas'],['curando','✚','Me atacan curándome','Menos daño al curarte']]}
];
const ARMA={esc:'Caroline',rifle:'Lila',franco:'Rafael'};
const PET={granada:'Yeti',espalda:'Flash',marca:'Tigri Sensei',curando:'Moony'};
// nombre del combo y [activa, pasiva x3, mascota, herramienta] para solo, dúo y escuadra. La 3.ª pasiva es la que cede su lugar a la del arma.
const M='Martillo de mejora',S='Superbolsillos',E='Soporte de equipo',T='Mercado táctico';
const C={
 rush:['Relámpago',['Tatsuya','Jota','Dasha','Kelly La Veloz','Rockie',M],['Alok Renacido','Jota','Dasha','Kelly La Veloz','Rockie',M],['Alok Renacido','Jota','Luna','Kelly La Veloz','Rockie',M]],
 dano:['Verdugo',['Clu','Maro','Wolfrahh','Moco Enigma','Detective Pandita',M],['Clu','Maro','Wolfrahh','Moco Enigma','Detective Pandita',M],['Clu','Maro','Moco Enigma','Wolfrahh','Dragoncito',M]],
 cadencia:['Metralla',['Tatsuya','Dasha','Luna','Microchip de Jai','Rockie',M],['Alok Renacido','Dasha','Luna','Microchip de Jai','Rockie',M],['Xayne','Dasha','Luna','Nikita','Rockie',M]],
 correr:['Viento',['Alok Renacido','Kelly La Veloz','Di Bee','Joseph','Don Cuack',S],['Alok Renacido','Kelly La Veloz','Dasha','Joseph','Tiburoncin',S],['Alok Renacido','Kelly La Veloz','Di Bee','Joseph','Tiburoncin',E]],
 aguante:['Muralla',['Microchip de Chrono','Frey','Antonio','Hayato Rebelde','Robo',S],['Microchip de Chrono','Frey','Andrew El Imparable','Antonio','Robo',E],['Dimitri','Andrew El Imparable','Frey','Shani','Flash',E]],
 sinbot:['Inagotable',['Alok Renacido','Leon','Ford','Frey','Detective Pandita',S],['Alok Renacido','Leon','Ford','Frey','Detective Pandita',E],['Dimitri','Leon','Olivia','Frey','Colmillo',E]],
 ep:['Rompechalecos',['K','Kairos','Miguel','Microchip de JBiebs','Kactus',S],['K','Kairos','Microchip de JBiebs','Miguel','Kactus',M],['K','Kairos','Microchip de JBiebs','Miguel','Agente C',E]],
 curar:['Sanatorio',['Alok Renacido','Leon','Jota','Ford','Zorrito Espiritual',S],['Alok Renacido','Olivia','Thiva','Leon','Lutrino',E],['Dimitri','Olivia','Thiva','Kapella','Lutrino',E]],
 lejos:['Halcón',['Clu','Maro','Laura','Rafael','Bubo',M],['Clu','Maro','Laura','Moco Enigma','Bubo',M],['Clu','Maro','Moco Enigma','Laura','Dragoncito',T]],
 paredes:['Demolición',['Skyler','Rin','Paloma','Lila','Sr Wagger',M],['Skyler','Rin','Moco Enigma','Paloma','Sr Wagger',M],['Ignis','Rin','Moco Enigma','Nikita','Sr Wagger',T]],
 ver:['Radar',['Koda','Moco Enigma','Maro','Shirou','Dragoncito',S],['Koda','Moco Enigma','Shirou','Otho','Dragoncito',T],['Clu','Moco Enigma','Shirou','Otho','Bubo',T]]
};
// [categoría, % que suma en el total (0 = condicional o no sumable), lo que da según la tarjeta]
const K={
'Alok Renacido':[['vel',15,'+15% de velocidad durante 10 s'],['vida',0,'5 PV/s por 10 s = 50 PV (25% de tu vida). Enfría en 45 s']],
'Tatsuya':[['vel',0,'Impulso de 0,3 s; al derribar se restablece. Enfría en 90 s']],
'Clu':[['vel',10,'+10% de velocidad mientras rastrea'],['info',0,'Revela enemigos de pie en 80 m por 10 s']],
'Koda':[['vel',15,'+15% de velocidad durante 8 s'],['info',0,'Revela enemigos a cubierto en 50 m']],
'Xayne':[['def',0,'+70 puntos de escudo por 15 s, y otros 70 por derribo']],
'Microchip de Chrono':[['def',0,'Campo que bloquea 1000 de daño por 10 s. Enfría en 45 s']],
'Dimitri':[['vida',0,'10 PV/s por 6 s = 60 PV (30% de tu vida) para quien esté dentro']],
'K':[['pe',0,'Sube los PE máximos y recupera 3 PE/s hasta 250, o convierte PE en PV mucho más rápido']],
'Skyler':[['pared',0,'500 de daño por segundo a las paredes en 4 m. 2 cargas']],
'Ignis':[['pared',0,'400 de daño a la pared al tocarla y 150 por segundo']],
'Jota':[['vida',0,'Recuperas PV al acertar y 40 PV (20%) al derribar']],
'Dasha':[['cad',18,'+18% de velocidad de disparo 10 s tras derribar'],['vel',12,'+12% de velocidad 10 s tras derribar']],
'Kelly La Veloz':[['vel',6,'+6% al correr'],['dan',0,'Tras correr 4 s, el primer disparo sube a 106%']],
'Luna':[['cad',5,'+5% de velocidad de disparo'],['vel',0,'Al acertar, hasta 10% de cadencia se vuelve velocidad']],
'Maro':[['dan',25,'Hasta +20% por distancia y +5% a marcados']],
'Wolfrahh':[['dan',0,'Hasta +30% en tiros a la cabeza (por acumulaciones)'],['def',0,'Hasta -12% de daño de tiros a la cabeza recibidos']],
'Moco Enigma':[['info',0,'Marca al enemigo que dañas, para el equipo']],
'Microchip de Jai':[['cad',0,'Recarga el 100% del cargador al derribar o usar la activa']],
'Nikita':[['cad',0,'Recarga 20% más rápido'],['dan',0,'El rival herido se cura 50% menos por 6 s']],
'Di Bee':[['vel',0,'+50% de velocidad al moverte mientras disparas'],['dan',0,'+60% de precisión en ese momento']],
'Joseph':[['vel',10,'+10% por 5 s si te aplican una debilitación, e inmunidad']],
'Frey':[['def',12,'1% menos daño por cada golpe, hasta 12%']],
'Antonio':[['def',0,'+20 puntos de escudo y los recupera tras el combate']],
'Hayato Rebelde':[['def',0,'2% menos daño frontal por cada 10% de vida perdida'],['dan',0,'+3,5% de penetración por cada 10% de vida perdida']],
'Andrew El Imparable':[['def',4,'+4% de defensa del chaleco, +1% por compañero cerca, y dura 40% más']],
'Shani':[['def',0,'30 de escudo para ti y aliados al usar la activa']],
'Leon':[['vida',0,'A los 4 s de recibir daño, 4 PV/s por 15 s = 60 PV (30%)']],
'Ford':[['vida',0,'Al recibir daño, 10 PV/s por 3 s = 30 PV (15%). Enfría en 20 s']],
'Olivia':[['vida',0,'+30% de curación y reparte 90% a aliados en 20 m']],
'Thiva':[['vida',0,'Levantas 70% más rápido; el aliado recupera 60 PV']],
'Kapella':[['vida',0,'Tus balas curan aliados un 20% del daño']],
'Kairos':[['pe',0,'Recupera 2 PE/s. Con PE llenos, también resta escudo o chaleco por el 90% del daño, gastando 20 PE/s']],
'Miguel':[['pe',0,'+200 PE por cada derribo']],
'Microchip de JBiebs':[['def',8,'Bloquea 8% del daño gastando PE (tú y aliados en 15 m)'],['pe',0,'Lo que gastan tus aliados vuelve a tus PE']],
'Laura':[['dan',0,'+60% de precisión con mira']],
'Rafael':[['dan',0,'Silencia francotirador y tirador; el derribado sangra 85% más rápido']],
'Rin':[['pared',0,'Un kunái cada 8 s (hasta 3); hasta 12 de daño a paredes o enemigos']],
'Paloma':[['pared',0,'Más precisión 10 s tras romper una pared']],
'Lila':[['info',0,'Con rifle o tirador ralentiza 10% y puede darte 2 paredes']],
'Shirou':[['info',0,'Marca 8 s a quien te dispare a menos de 100 m']],
'Otho':[['info',0,'Al derribar marca y ralentiza 25% a los cercanos']],
'Caroline':[['vel',16,'+16% de velocidad con escopeta']],
'Rockie':[['extra',0,'15% menos de enfriamiento de la activa']],
'Detective Pandita':[['vida',0,'10 PV por cada eliminación']],
'Dragoncito':[['info',0,'Cuenta los enemigos en 50 m por 6 s']],
'Don Cuack':[['vel',0,'+60% de velocidad agachado']],
'Tiburoncin':[['vel',4,'+4% de velocidad cuando cae un jugador cerca']],
'Robo':[['def',0,'+100 PV a tu Pared Gloo']],
'Flash':[['def',0,'25% menos daño por la espalda, hasta 150 puntos. Enfría en 90 s']],
'Yeti':[['def',0,'30% menos daño de explosivos cada 90 s']],
'Tigri Sensei':[['def',0,'Las marcas enemigas duran 50% menos']],
'Moony':[['def',0,'35% menos daño mientras usas botiquín u hongos']],
'Colmillo':[['pe',0,'30 PE cuando derriban a un compañero (15 PV si no estás lleno)']],
'Kactus':[['pe',0,'Quieto 6 s: 10 PE/s hasta 100']],
'Agente C':[['pe',0,'+50 PE cada vez que se cierra la zona']],
'Zorrito Espiritual':[['vida',0,'+10 PV por botiquín']],
'Lutrino':[['pe',0,'Quien cures recupera en PE el 65% de los PV']],
'Bubo':[['info',0,'Escaneos con +10 m y +2,5 s']],
'Sr Wagger':[['pared',0,'Con menos de 2 paredes, fabrica 1 cada 100 s']],
'Martillo de mejora':[['extra',0,'Mejora tu arma al máximo (en Duelo de Escuadras, una pared extra)']],
'Superbolsillos':[['extra',0,'Fogatas, katanas y mejor armadura']],
'Soporte de equipo':[['extra',0,'Potenciadores y ayuda a distancia para el equipo']],
'Mercado táctico':[['extra',0,'Dispositivos tácticos; en BR, lanzarrayos']]
};
const CAT={vel:['Velocidad','%'],cad:['Cadencia','%'],dan:['Daño y puntería','%'],def:['Resistencia','%'],vida:['Vida (tienes 200 PV)',''],pe:['PE',''],pared:['Contra paredes',''],info:['Información',''],extra:['Extras','']};
const ROLE=['Activa','Pasiva','Pasiva','Pasiva','Mascota','Herramienta'];
const COL=['#35d07f','#4cc9f0','#4cc9f0','#4cc9f0','#e8c77a','#e8c77a'];
function combo([team,goal,gun,pain]){
  const row=C[goal], parts=[...row[{solo:1,duo:2,squad:3}[team]]], notes=[];
  const swap=(i,nm,why)=>{ if(nm&&!parts.includes(nm)){ notes.push(`${nm} entra por ${parts[i]} ${why}`); parts[i]=nm; } };
  swap(3,ARMA[gun],'por tu arma'); swap(4,PET[pain],'por lo que te complica');
  return {name:row[0],parts,notes};
}
let items=null, ans=[], root, taps=0, last=0, timer;
const q=s=>root.querySelector(s);
const CSS=`
#cx{position:fixed;inset:0;z-index:100000;overflow-y:auto;background:radial-gradient(110% 55% at 50% 0,#14304f,#070c17 65%,#05080f);color:#f1ece0;padding:calc(14px + env(safe-area-inset-top,0px)) 18px 60px;animation:cxFade .5s ease}
#cx *{box-sizing:border-box;margin:0;padding:0}#cx [hidden]{display:none!important}#cx button{font:inherit;color:inherit;cursor:pointer;background:none;border:0}
#cx .w{max-width:460px;margin:auto}#cx .top{display:flex;justify-content:space-between;min-height:38px}#cx .ic{width:38px;height:38px;border-radius:50%;border:1px solid #e8c77a55;color:#e8c77a}
#cx h2{font:400 27px/1.2 Marcellus,Georgia,serif;text-align:center;letter-spacing:.5px}#cx .eb{text-align:center;color:#e8c77a;font-size:11px;letter-spacing:4px;text-transform:uppercase;margin:18px 0 10px}
#cx .sub{text-align:center;color:#93a3bb;font-size:13px;margin:8px 0 0}#cx hr{width:56px;height:1px;border:0;margin:16px auto;background:linear-gradient(90deg,transparent,#e8c77a,transparent)}
#cx .lk{width:84px;height:84px;margin:9vh auto 8px;transform:rotate(45deg);border:1px solid #e8c77a;display:grid;place-items:center;box-shadow:0 0 0 7px #e8c77a12;animation:cxGlow 2.6s ease-in-out infinite}#cx .lk span{transform:rotate(-45deg);font-size:28px}
#cx input{display:block;width:100%;margin:20px 0 12px;padding:15px;text-align:center;letter-spacing:3px;font-size:16px;color:#fff;background:#ffffff0a;border:1px solid #e8c77a44;border-radius:2px;outline:0}#cx input:focus{border-color:#e8c77a}
#cx .go{width:100%;padding:15px;background:linear-gradient(100deg,#c9a45a,#f5dfa6,#c9a45a) 0/200%;color:#1a1204;font-weight:700;letter-spacing:2px;text-transform:uppercase;font-size:12px;border-radius:2px;animation:cxShine 3.5s linear infinite}
#cx .bad{animation:cxShake .4s}#cx .bar{height:1px;background:#ffffff18;margin:8px 0}#cx .bar i{display:block;height:1px;background:#e8c77a;transition:width .5s}
#cx .op{display:flex;align-items:center;gap:16px;width:100%;text-align:left;margin-top:10px;padding:14px 16px;border:1px solid #ffffff1c;border-radius:2px;background:#ffffff06;animation:cxUp .45s both;transition:border-color .2s,transform .2s}
#cx .op:active{border-color:#e8c77a;transform:scale(.98)}#cx .op em{width:34px;text-align:center;font-style:normal;font-size:21px;color:#e8c77a}#cx .op b{display:block;font:400 18px Marcellus,Georgia,serif}#cx .op small{color:#93a3bb;font-size:12px}
#cx .spin{width:58px;height:58px;margin:22vh auto 26px;border:1px solid #e8c77a;animation:cxSpin 1.1s ease-in-out infinite}
#cx .it{margin-top:10px;border:1px solid #ffffff1c;border-left:2px solid var(--c);background:#ffffff06;animation:cxUp .5s both}
#cx .it>button{display:flex;gap:14px;align-items:center;width:100%;text-align:left;padding:11px}#cx .it img.th{width:58px;height:58px;border-radius:2px}
#cx .it span{flex:1;min-width:0}#cx .it small{display:block;color:var(--c);font-size:10px;letter-spacing:3px;text-transform:uppercase}#cx .it b{display:block;font:400 18px Marcellus,Georgia,serif}#cx .it u{display:block;text-decoration:none;color:#a9b7cc;font-size:12px}
#cx .it .card{display:block;width:100%;animation:cxFade .35s}#cx .act{display:grid;gap:10px;margin-top:20px}#cx .gh{padding:14px;border:1px solid #e8c77a66;color:#e8c77a;font-size:12px;letter-spacing:2px;text-transform:uppercase}
#cx .st{margin-top:8px;padding:11px 14px;border:1px solid #e8c77a33;background:#e8c77a0a;animation:cxUp .5s both}#cx .st>div{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}#cx .st b{font:400 16px Marcellus,Georgia,serif;color:#e8c77a}#cx .st em{font-style:normal;font-weight:700;font-size:19px}#cx .st p{font-size:12px;color:#a9b7cc;margin-top:3px}#cx .st i{font-style:normal;color:#f1ece0}
@keyframes cxFade{from{opacity:0}}@keyframes cxUp{from{opacity:0;transform:translateY(18px)}}@keyframes cxShine{to{background-position:200% 0}}@keyframes cxGlow{50%{box-shadow:0 0 0 12px #e8c77a08,0 0 34px #e8c77a44}}
@keyframes cxSpin{to{transform:rotate(225deg)}}@keyframes cxShake{20%,60%{margin-left:-14px}40%,80%{margin-left:14px}}
@media(prefers-reduced-motion:reduce){#cx,#cx *{animation:none!important}}`;
async function unlock(pass){
  const r=await fetch('combos.dat?v=1'); if(!r.ok) throw new Error('archivo');
  const raw=new Uint8Array(await r.arrayBuffer());
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass.toUpperCase().replace(/[^A-Z0-9]/g,'')),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:raw.slice(0,16),iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  const d=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(16,28)},key,raw.slice(28)));
  const n=new DataView(d.buffer).getUint32(0), meta=JSON.parse(new TextDecoder().decode(d.slice(4,4+n)));
  let o=4+n; const url=(len,type)=>{const u=URL.createObjectURL(new Blob([d.slice(o,o+len)],{type}));o+=len;return u};
  return meta.map(([t,name,a,b])=>({t,name,card:url(a,'image/avif'),th:url(b,'image/webp')}));
}
function open_(){
  if(document.getElementById('cx')) return;
  if(!document.getElementById('cxCss')){const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Marcellus&display=swap';const s=document.createElement('style');s.id='cxCss';s.textContent=CSS;document.head.append(f,s);}
  root=document.createElement('div'); root.id='cx'; root.setAttribute('translate','no');
  root.innerHTML=`<div class="w"><div class="top"><button class="ic back" aria-label="Atrás" hidden>‹</button><span></span><button class="ic x" aria-label="Cerrar">✕</button></div><div class="body"></div></div>`;
  document.body.appendChild(root);
  q('.x').onclick=()=>{clearTimeout(timer);root.remove()};
  q('.back').onclick=()=>{clearTimeout(timer);ans.pop();step()};
  ans=[]; items?step():lock();
}
function lock(){
  q('.body').innerHTML=`<form><div class="lk"><span>🔒</span></div><p class="eb">Acceso privado</p><h2>Combos de habilidades</h2><input type="password" autocomplete="off" autocapitalize="characters" placeholder="Contraseña" aria-label="Contraseña" required><button class="go">Desbloquear</button><p class="sub msg" role="status"></p></form>`;
  q('form').onsubmit=async e=>{e.preventDefault(); const go=q('.go'),msg=q('.msg'),inp=q('input'); go.disabled=true; msg.textContent='Comprobando…'; inp.classList.remove('bad');
    try{ items=await unlock(inp.value); step(); }
    catch(x){ msg.textContent=!window.crypto?.subtle?'Abre la web con https.':x.name==='OperationError'?'Contraseña incorrecta':'No se pudo cargar combos.dat'; void inp.offsetWidth; inp.classList.add('bad'); go.disabled=false; }};
}
function step(){
  const n=ans.length; q('.back').hidden=n===0; root.scrollTop=0;
  if(n===Q.length) return build();
  q('.body').innerHTML=`<p class="eb">Paso ${n+1} de ${Q.length}</p><div class="bar"><i style="width:${(n+1)/Q.length*100}%"></i></div><h2 style="margin-top:18px">${Q[n].t}</h2><hr>`;
  Q[n].o.forEach(([v,icon,name,desc],i)=>{const b=document.createElement('button');b.type='button';b.className='op';b.style.animationDelay=i*70+'ms';b.innerHTML=`<em>${icon}</em><span><b>${name}</b><small>${desc}</small></span>`;b.onclick=()=>{ans.push(v);step()};q('.body').appendChild(b)});
}
function build(){
  q('.body').innerHTML='<div class="spin"></div><h2>Armando tu combo…</h2>';
  timer=setTimeout(result,1100);
}
function result(){
  const {name,parts,notes}=combo(ans), label=Q[1].o.find(o=>o[0]===ans[1])[2]+' · '+Q[0].o.find(o=>o[0]===ans[0])[2];
  q('.body').innerHTML=`<p class="eb">${label}</p><h2>Combo «${name}»</h2><hr><div class="sum"></div>${notes.map(n=>`<p class="sub">${n}</p>`).join('')}<div class="list"></div><div class="act"><button class="go copy">Copiar combo</button><button class="gh again">Elegir otro estilo</button></div>`;
  parts.forEach((nm,i)=>{const it=items.find(x=>x.name===nm), d=document.createElement('div');d.className='it';d.style.setProperty('--c',COL[i]);d.style.animationDelay=i*110+'ms';
    d.innerHTML=`<button type="button" aria-expanded="false"><img class="th" src="${it.th}" alt=""><span><small>${ROLE[i]}</small><b>${nm}</b><u>${K[nm].map(x=>x[2]).join(' · ')}</u></span></button>`;
    d.firstChild.onclick=e=>{const old=d.querySelector('.card'); if(old) old.remove(); else{const im=new Image();im.src=it.card;im.alt=nm;im.className='card';d.appendChild(im)} e.currentTarget.setAttribute('aria-expanded',!old)};
    q('.list').appendChild(d)});
  const all=parts.flatMap(p=>K[p].map(([c,v,t])=>({p,c,v,t})));
  q('.sum').innerHTML=Object.entries(CAT).filter(([c])=>c!=='extra'&&all.some(x=>x.c===c)).map(([c,[title,u]],i)=>{const L=all.filter(x=>x.c===c), total=L.reduce((n,x)=>n+x.v,0);
    return `<div class="st" style="animation-delay:${i*70}ms"><div><b>${title}</b>${total?`<em>${c==='def'?'−':'+'}${total}${u}</em>`:''}</div>${L.map(x=>`<p><i>${x.p}:</i> ${x.t}</p>`).join('')}</div>`}).join('')
    +'<p class="sub">Los totales suman los porcentajes de las tarjetas con todas sus condiciones activas. El juego puede combinarlos distinto.</p>';
  q('.again').onclick=()=>{ans=[];step()};
  q('.copy').onclick=async e=>{const b=e.currentTarget; try{await navigator.clipboard.writeText('Combo '+name+' ('+label+')\n'+parts.map((p,i)=>ROLE[i]+': '+p).join('\n'));b.textContent='✓ Copiado'}catch(x){b.textContent='No se pudo copiar'} setTimeout(()=>b.textContent='Copiar combo',1800)};
}
document.addEventListener('click',e=>{
  if(!e.target.closest?.('#comboLockedBtn')) return;
  const now=Date.now(); taps=now-last<700?taps+1:1; last=now;
  if(taps===3){taps=0;open_();}
},true);
})();
