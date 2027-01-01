// Rules, screens and saves. Everything about history lives in stories/.
{
for(const S of STORIES)for(const c of S.cards){c.ch=S.chapters[c.c];c.st=S}
const TOUTES=STORIES.flatMap(S=>S.cards);
const CENTRES={"840":[-98,39]};
const ico=p=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${p}</svg>`)}")`;
const ICO=[
 `<path fill-rule="evenodd" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-1.200 4h2.400v1.600c1.800.3 3 1.400 3.100 3h-2.500c-.1-.7-.8-1.100-1.800-1.100-1.100 0-1.700.4-1.700 1 0 .7.700.9 2.300 1.200 2.200.5 3.900 1.200 3.900 3.300 0 1.800-1.300 2.900-3.300 3.200V19h-2.400v-1.800c-2-.3-3.300-1.500-3.400-3.300h2.500c.1.900.9 1.400 2.200 1.400 1.200 0 1.900-.4 1.900-1.100s-.6-1-2.300-1.300c-2.200-.4-3.900-1.100-3.900-3.200 0-1.700 1.200-2.800 3-3.100z"/>`,
 `<path d="M12 1l3.100 7.200 7.900.7-6 5.200 1.800 7.700L12 17.700l-6.800 4.100L7 14.100 1 8.900l7.900-.7z"/>`,
 `<circle cx="12" cy="6.500" r="4.500"/><path d="M3.500 23c0-7 3-10.500 8.500-10.500s8.500 3.500 8.500 10.500z"/><circle cx="3.800" cy="9.500" r="2.800"/><circle cx="20.200" cy="9.500" r="2.800"/><path d="M0 21c0-4 1-7.500 4.500-7.500L2.500 21zM24 21c0-4-1-7.500-4.500-7.500L21.500 21z"/>`,
 `<path d="M2 17h20l-3.500 6h-13zM11 1h2v15h-2zM14 3c6 3 6 9 0 12zM10 4c-7 4-7 8-6 11h6z"/>`
].map(ico);
// CLE garde son nom d'origine pour retrouver les parties déjà enregistrées
const CLE="le-conseiller-v1", PAR_CHAP=6, IMPOTS=15, $=document.getElementById("jeu");
const par=id=>TOUTES.find(c=>c.id===id);
const S=()=>STORIES.find(s=>s.id===E.actif);      // l'histoire ouverte
const P=()=>E.h[E.actif];                          // sa progression
const melange=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const vide=()=>({vus:{},revoir:[],run:null});
const neuf=()=>({v:2,actif:STORIES[0].id,h:Object.fromEntries(STORIES.map(s=>[s.id,vide()]))});
const pl=(n,m)=>`${n} ${m}${n===1?"":"s"}`;
const titreDe=s=>`${s.title}, ${s.from}–${s.to===2026?"today":s.to}`;
let E=neuf();

/* ── sauvegarde ── */
// Tout ce qui est relu (navigateur ou code collé) passe par valider() : rien d'inattendu n'entre dans le jeu.
const PHASES=["chapitre","carte","revele","frise","corrige","crise","fin"];
function validerUne(s,st){
  const N=vide();if(!s||typeof s!=="object"||!s.vus||typeof s.vus!=="object")return N;
  const id=x=>typeof x==="string"&&par(x)?.st===st,ent=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
  const ids=l=>Array.isArray(l)&&l.every(id)&&new Set(l).size===l.length, jau=l=>Array.isArray(l)&&l.length===4&&l.every(v=>ent(v,0,100));
  for(const k of Object.keys(s.vus))if(id(k))N.vus[k]=1;
  if(Array.isArray(s.revoir))N.revoir=[...new Set(s.revoir.filter(id))];
  const R=s.run;
  if(R&&typeof R==="object"&&ent(R.chap,0,st.chapters.length-1)&&PHASES.includes(R.phase)&&ids(R.main)&&R.main.length&&R.main.every(x=>par(x).c===R.chap)
    &&ent(R.i,0,R.main.length)&&jau(R.j)&&jau(R.debut)&&ent(R.bons,0,1e6)&&ent(R.total,0,1e6)&&R.choix&&typeof R.choix==="object"){
    const C={};for(const k in R.choix)if(id(k)&&(R.choix[k]==="g"||R.choix[k]==="d"))C[k]=R.choix[k];
    const ok={chapitre:true,fin:true,carte:R.i<R.main.length,revele:R.i<R.main.length&&!!C[R.main[R.i]],crise:ent(R.crise,0,3),
      frise:ids(R.frise)&&ids(R.ordre)&&R.ordre.every(x=>R.frise.includes(x)),
      corrige:Array.isArray(R.vrai)&&R.vrai.length>0&&R.vrai.every(v=>v&&id(v.id))}[R.phase];
    if(ok){
      N.run={j:[...R.j],choix:C,bons:R.bons,total:R.total,chap:R.chap,i:R.i,main:[...R.main],debut:[...R.debut],phase:R.phase};
      if(R.phase==="crise")N.run.crise=R.crise;
      if(R.phase==="frise"){N.run.frise=[...R.frise];N.run.ordre=[...R.ordre]}
      if(R.phase==="corrige")N.run.vrai=R.vrai.map(v=>({id:v.id,ok:!!v.ok}));
    }
  }
  return N;
}
function valider(s,base){
  if(!s||typeof s!=="object")return null;
  const N=base?JSON.parse(JSON.stringify(base)):neuf();
  if(s.v===2&&s.h&&typeof s.h==="object"){for(const st of STORIES)N.h[st.id]=validerUne(s.h[st.id],st);if(STORIES.some(x=>x.id===s.actif))N.actif=s.actif}
  else if(s.vus&&typeof s.vus==="object"){N.h.us1=validerUne(s,STORIES.find(x=>x.id==="us1"));N.actif="us1"} // parties d'avant les histoires multiples
  else return null;
  if(Number.isFinite(s.date))N.date=s.date;
  return N;
}
const lire=()=>{try{return valider(JSON.parse(localStorage.getItem(CLE)))}catch{return null}};
const contenu=()=>JSON.stringify(E.h);
let dernier="",bloque=false;
function sauver(){
  const c=contenu();
  if(c!==dernier){if(dernier&&aJoue()){E.date=Date.now();prevoir()}dernier=c}
  try{localStorage.setItem(CLE,JSON.stringify(E));bloque=false}catch{bloque=true}
}
const aJoue=()=>Object.values(E.h).some(p=>p.run||Object.keys(p.vus).length);
// Code court : une copie de la partie est gardée en ligne (functions/api/save.js), rien ne part avant l'ouverture de l'écran Save.
// nuage : {code, key, retard}. La clé reste sur l'appareil, retard = des coups n'ont pas encore été envoyés.
const CLE_CODE="lmh-code";
let nuage=null,minuteur=0,envoi=null;
try{const n=JSON.parse(localStorage.getItem(CLE_CODE));if(n&&/^[A-Z]{3}-\d{3}$/.test(n.code)&&typeof n.key==="string")nuage={code:n.code,key:n.key,retard:!!n.retard}}catch{}
const garder=()=>{try{localStorage.setItem(CLE_CODE,JSON.stringify(nuage))}catch{}};
const poster=()=>fetch("/api/save",{method:"POST",keepalive:true,headers:{"content-type":"application/json"},body:JSON.stringify({data:{v:2,actif:E.actif,h:E.h,date:E.date},code:nuage?.code,key:nuage?.key})});
function prevoir(){if(!nuage)return;nuage.retard=true;garder();clearTimeout(minuteur);minuteur=setTimeout(()=>envoyer().catch(()=>{}),2500)}
// un seul envoi à la fois ; s'il y a eu un coup entre-temps, on renvoie
function envoyer(){
  clearTimeout(minuteur);
  return envoi||=(async()=>{
    try{
      for(;;){
        const c=contenu(),x=await poster();if(!x.ok)throw Error(x.status);
        const n=await x.json();nuage={code:n.code,key:n.key,retard:c!==contenu()};garder();
        if(!nuage.retard)return;
      }
    }finally{envoi=null}
  })();
}
async function majCode(){
  if(!aJoue())return;
  let ok=true;
  if(!nuage||nuage.retard)try{await envoyer()}catch{ok=false}
  const t=document.getElementById("moncode"),b=document.querySelector("[data-a=copier]"),a=document.getElementById("aide");if(!t)return;
  t.textContent=nuage?.code||"· · ·";b.disabled=!nuage;b.hidden=!nuage;
  a.textContent=ok?"It always holds your latest progress, and it never changes on this device.":nuage?"No connection: your last moves will be added to this code later.":"No connection: open this screen again when you are online to get your code.";
}
// anciens codes longs, toujours acceptés
function lireCode(t){
  const m=t.replace(/\s+/g,"").match(/^LMH([12])\.([A-Za-z0-9+/]+)$/);
  if(!m)return null;
  try{return valider(JSON.parse(atob(m[2])),m[1]==="1"?E:null)}catch{return null}
}
function quand(){
  if(bloque)return "Your browser blocks saving. Keep a save code.";
  if(!aJoue())return "Your game will save itself.";
  if(!E.date)return "Game saved";
  const d=new Date(E.date),h=d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
  return d.toDateString()===new Date().toDateString()?`Game saved at ${h}`:`Game saved on ${d.toLocaleDateString("en-GB",{day:"numeric",month:"long"})} at ${h}`;
}
// rend une partie, null si le code n'existe pas ; échoue sans connexion
async function chercher(t){
  const m=t.toUpperCase().replace(/[^A-Z0-9]/g,"").match(/^([A-Z]{3})(\d{3})$/);
  if(!m)return lireCode(t);
  const r=await fetch(`/api/save?code=${m[1]}-${m[2]}`);
  if(r.status===404||r.status===400){if((await r.json()).error)return null}
  if(!r.ok)throw Error(r.status);
  return valider((await r.json()).data);
}
const etat=(p,s)=>!p.run?"Not started":p.run.phase==="fin"?"Finished":`Chapter ${p.run.chap+1} of ${s.chapters.length}`;
const resume=N=>STORIES.map(s=>`${s.title}: ${etat(N.h[s.id],s).toLowerCase()}, ${pl(Object.keys(N.h[s.id].vus).length,"event")} found`).join(". ");
let recu=null,message="",sur=false,lieu=null; // lieu : pays touché sur le globe {id,nom}

/* ── règles ── */
function ouvrirChapitre(n){
  const p=P(),R=p.run,dispo=S().cards.filter(c=>c.c===n);
  // jamais vues d'abord, puis ratées, puis au hasard ; toujours jouées dans l'ordre du temps
  const note=c=>(p.vus[c.id]?0:2)+(p.revoir.includes(c.id)?1:0);
  const main=melange(dispo).sort((a,b)=>note(b)-note(a)).slice(0,PAR_CHAP).map(c=>c.id);
  Object.assign(R,{chap:n,i:0,main:dispo.filter(c=>main.includes(c.id)).map(c=>c.id),debut:[...R.j],phase:"chapitre"});
}
function nouvelle(){
  // une partie en cours n'est jamais effacée sans confirmation
  if(P().run&&P().run.phase!=="fin"&&!sur){sur=true;return rendre("histoire")}
  sur=false;navigator.storage?.persist?.().catch(()=>{});
  P().run={j:[50,50,50,50],choix:{},bons:0,total:0};ouvrirChapitre(0);rendre();
}
function choisir(cote){
  const R=P().run,c=par(R.main[R.i]),ef=(cote==="g"?c.g:c.e)[1];
  R.j=R.j.map((v,k)=>Math.max(0,Math.min(100,v+ef[k])));
  R.choix[c.id]=cote;P().vus[c.id]=1;R.phase="revele";rendre();
}
function suite(){
  const R=P().run,k=R.j.findIndex(v=>v<=0);
  if(k>=0){R.crise=k;R.phase="crise"}
  else if(++R.i<R.main.length)R.phase="carte";
  else preparerFrise();
  rendre();
}
function preparerFrise(){
  const R=P().run,ans=new Set,pris=[];
  const ajoute=(ids,max)=>{for(const id of ids){if(pris.length>=max)break;const a=par(id).an;if(!ans.has(a)){ans.add(a);pris.push(id)}}};
  ajoute(melange(P().revoir.filter(id=>!R.main.includes(id)&&par(id).c<=R.chap)),2);
  ajoute(melange(R.main),4);
  R.frise=melange(pris);R.ordre=[];R.phase="frise";
}
function corriger(){
  const p=P(),R=p.run,vrai=[...R.frise].sort((a,b)=>par(a).an-par(b).an);
  R.vrai=vrai.map((id,i)=>({id,ok:R.ordre[i]===id}));
  const ok=R.vrai.filter(v=>v.ok).length;
  for(const v of R.vrai){p.revoir=p.revoir.filter(x=>x!==v.id);if(!v.ok)p.revoir.push(v.id)}
  R.bons+=ok;R.total+=vrai.length;
  for(let n=0;n<ok;n++){const k=R.j.indexOf(Math.min(...R.j));R.j[k]=Math.min(100,R.j[k]+5)}
  R.phase="corrige";rendre();
}
function finChapitre(){
  const R=P().run;
  if(R.chap+1<S().chapters.length){R.j[0]=Math.min(100,R.j[0]+IMPOTS);ouvrirChapitre(R.chap+1)}else R.phase="fin";
  rendre();
}
function reprendreChapitre(){
  const R=P().run;
  S().cards.filter(c=>c.c===R.chap).forEach(c=>delete R.choix[c.id]);R.j=R.debut.map(v=>Math.max(v,40));ouvrirChapitre(R.chap);rendre();
}

/* ── écrans ── */
let avant=[];
const jauges=()=>{const R=P().run;return `<div class="jauges">${S().gauges.map((n,k)=>`<div class="jauge ${R.j[k]<=20?"bas":""}" role="img" aria-label="${n}: ${R.j[k]} out of 100"><b></b><i style="--v0:${avant[k]??R.j[k]}%;--v:${R.j[k]}%;--i:${ICO[k].replace(/"/g,"'")}"></i><span>${n}</span></div>`).join("")}<button class="pause" data-a="histoire" aria-label="Pause, your game is saved"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg></button></div>`};
// grand écran : l'illustration reste à gauche du texte ; cachée sur téléphone
const decor=()=>{const R=P().run;return `<div class="scene decor"><div class="carte">${carteSVG(par(R.main[Math.min(R.i,R.main.length-1)]))}</div></div>`};
const pied=()=>`<div class="pied"><button class="nu" data-a="journal">Journal</button><button class="nu" data-a="sauvegarde">Save</button><button class="nu" data-a="son" aria-pressed="${!MUSIQUE.coupe}">Music ${MUSIQUE.coupe?"off":"on"}</button></div>`;
const feuilleMonde=()=>{
  if(!lieu)return `<h2>Pick a place</h2><p>Spin the globe and tap a country to find its periods.</p><button class="or" data-a="lieu" data-id="840">United States, ${pl(STORIES.length,"period")}</button>`;
  const hs=STORIES.filter(s=>s.country===lieu.id);
  return `<div class="tete-lieu"><h2>${hs[0]?.place||lieu.nom}</h2><button class="fermer" data-a="fermer" aria-label="Back to the whole globe">×</button></div>
  ${hs.length?hs.map((s,n)=>{const p=E.h[s.id],vus=Object.keys(p.vus).length;return `<button class="histoire" data-a="ouvrir" data-id="${s.id}"><span class="num">${n+1}</span><span><b>${s.title}</b><small>${s.from}–${s.to===2026?"today":s.to} · ${etat(p,s)}</small><i class="barre"><i style="width:${vus/s.cards.length*100}%"></i></i></span></button>`}).join(""):`<p>No period here yet. The gold countries on the globe have one.</p>`}`;
};
const ecrans={
 monde(){
  return `<header class="haut-monde"><h1>Let’s make history</h1></header>
  <div class="globe"><canvas id="globe" tabindex="0" role="img" aria-label="World globe. Drag to spin it, tap a country to see its stories."></canvas></div>
  <div class="feuille lieu" id="lieu">${feuilleMonde()}</div>${pied()}`},
 histoire(){
  const s=S(),p=P(),R=p.run,n=STORIES.filter(x=>x.country===s.country).indexOf(s)+1;
  return `<div class="affiche">${carteSVG(par(s.cover))}</div>
  <div class="titre"><p class="ans">${s.place}, period ${n}</p><h1>${s.title}</h1><p>${s.intro}</p></div>
  <div class="pile">${R&&R.phase!=="fin"?`<button class="or" data-a="reprendre">Resume: ${s.chapters[R.chap].n}, ${s.chapters[R.chap].de}–${s.chapters[R.chap].a}</button><button data-a="nouvelle">${sur?"Yes, erase this game":`Start over in ${s.from}`}</button>`:`${R?`<button class="or" data-a="reprendre">See my recap</button><button data-a="nouvelle">Play again from ${s.from}</button>`:`<button class="or" data-a="nouvelle">Start in ${s.from}</button>`}`}
  <div class="pied"><button class="nu" data-a="monde">Globe</button><button class="nu" data-a="journal">Journal</button><button class="nu" data-a="son" aria-pressed="${!MUSIQUE.coupe}">Music ${MUSIQUE.coupe?"off":"on"}</button></div>
  <p class="etat">${sur?"Your journal will be kept.":quand()}</p></div>`},
 sauvegarde(){
  return `<div class="defile"><div class="feuille"><h2>Save</h2><p><b>${quand()}</b></p>
  <p>The game saves after every move, on this device. To continue on another one, type this code there.</p>
  ${aJoue()?`<p class="code" id="moncode" aria-live="polite">${nuage?.code||"· · ·"}</p><p class="aide" id="aide">${nuage?"":"Getting your code…"}</p><button class="plein" data-a="copier" ${nuage?"":"hidden"}>Copy my code</button>`:`<p>You will get a code as soon as you start playing.</p>`}
  <h3>Continue with a code</h3>
  <input id="code" placeholder="ABC-123" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" aria-label="Code to restore">
  ${recu?`<p>After loading, you will have: ${resume(recu)}.${aJoue()?" This replaces your current progress.":""}</p><button class="plein" data-a="restaurer">Load and continue</button>`:`<button class="plein" data-a="verifier">Find my game</button>`}
  <p class="message" role="status">${message}</p></div></div>
  <button class="or" data-a="retour">Back</button>`},
 chapitre(){
  const R=P().run,c=S().chapters[R.chap];
  return `<div class="affiche haut">${carteSVG(par(R.main[R.main.length-1]))}</div>
  <div class="chap"><p class="ans">Chapter ${R.chap+1} of ${S().chapters.length}, ${c.de}–${c.a}</p><h1>${c.n}</h1><p>${c.txt}</p>
  ${R.chap===0?`<p>Swipe the card left or right to decide<span class="clavier">, or use the ← and → keys</span>. If a gauge drops to zero, you face a crisis.</p>`:`<p>Taxes are in: ${S().gauges[0]} +${IMPOTS}.</p>`}</div>
  <button class="or" data-a="jouer">Take office</button>`},
 carte(){
  const R=P().run,c=par(R.main[R.i]);
  return `${jauges()}<div class="date"><span>${c.d}</span><span>${R.i+1} of ${R.main.length}</span></div>
  <p class="question">${c.q}</p>
  <div class="scene"><div class="carte" id="carte">${carteSVG(c)}<div class="avis"></div><div class="nom">${c.qui}</div></div></div>
  <div class="choix"><button data-a="g">←&nbsp;${c.g[0]}</button><button data-a="d">${c.e[0]}&nbsp;→</button></div>`},
 revele(){
  const R=P().run,c=par(R.main[R.i]),co=R.choix[c.id],oui=co===c.h,ef=(co==="g"?c.g:c.e)[1];
  return `${decor()}${jauges()}<div class="defile"><div class="feuille"><span class="verdict ${oui?"oui":""}">${oui?"Just like in history":"Your country takes another path"}</span>
  <div class="an">${c.an}</div><h2>${c.t}</h2><p>${oui?"":`You chose “${(co==="g"?c.g:c.e)[0]}”. Here is what really happened. `}${c.r}</p>
  <div class="effets">${S().gauges.map((n,k)=>ef[k]?`<span>${n} <b>${ef[k]>0?"+":"−"}${Math.abs(ef[k])}</b></span>`:"").join("")}</div></div></div>
  <button class="or" data-a="suite">Continue</button>`},
 frise(){
  const R=P().run;
  return `${decor()}${jauges()}<div class="defile"><div class="feuille"><h2>Put history back in order</h2><p>Tap the events from oldest to most recent. Each one in the right place strengthens your weakest gauge.</p>
  <ol class="frise">${R.frise.map(id=>{const n=R.ordre.indexOf(id);return `<li><button data-f="${id}" class="${n>=0?"pris":""}"><span class="num">${n>=0?n+1:"?"}</span><span>${par(id).t}</span></button></li>`}).join("")}</ol></div></div>
  ${R.ordre.length===R.frise.length?`<button class="or" data-a="corriger">Check</button>`:`<button data-a="effacer" ${R.ordre.length?"":"disabled style='opacity:.5'"}>Clear the order</button>`}`},
 corrige(){
  const R=P().run,ok=R.vrai.filter(v=>v.ok).length,n=R.vrai.length;
  return `${decor()}${jauges()}<div class="defile"><div class="feuille"><h2>${ok===n?"Perfect timeline":`${ok} out of ${n} in the right place`}</h2>
  ${ok===n?"":`<p>The misplaced events can come back in a later timeline.</p>`}
  <ol class="frise">${R.vrai.map(v=>`<li class="ligne ${v.ok?"ok":""}"><span class="num">${par(v.id).an}</span><span>${par(v.id).t}<small>${v.ok?"Right place":"To review"}</small></span></li>`).join("")}</ol></div></div>
  <button class="or" data-a="finchap">${R.chap+1<S().chapters.length?"Next chapter":"See my results"}</button>`},
 crise(){
  const R=P().run,c=S().crises[R.crise];
  return `${decor()}${jauges()}<div class="defile"><div class="feuille"><span class="verdict">${S().gauges[R.crise]} at zero</span><h2>${c[0]}</h2><p>${c[1]}</p><p>What you discovered stays in your journal. You can play this chapter again, differently.</p></div></div>
  <div class="pile"><button class="or" data-a="rejouer">Replay “${S().chapters[R.chap].n}”</button><button class="nu" data-a="monde">Back to the globe</button></div>`},
 fin(){
  // récap : chaque choix de la partie, comparé à ce qui s'est vraiment passé
  const s=S(),R=P().run,faits=s.cards.filter(c=>R.choix[c.id]),bon=c=>R.choix[c.id]===c.h,id=faits.filter(bon).length;
  const fort=R.j.indexOf(Math.max(...R.j)),reste=s.cards.length-Object.keys(P().vus).length;
  const ligne=c=>`<details class="${bon(c)?"bon":"faux"}"><summary><b>${c.an}</b><span>${c.t}<small>You chose: ${(R.choix[c.id]==="g"?c.g:c.e)[0]}</small>${bon(c)?"":`<small>In history: ${(c.h==="g"?c.g:c.e)[0]}</small>`}</span><em>${bon(c)?"✓ Right":"✗ Wrong"}</em></summary><p>${c.r}</p></details>`;
  return `${decor()}${jauges()}<div class="defile"><div class="feuille journal recap"><span class="verdict oui">${s.from}–${s.to}</span><h2>${s.endings[fort]}</h2>
  <p>You placed ${R.bons} of ${R.total} events correctly in the timelines. ${reste?`You still have ${pl(reste,"event")} to discover: you will see them first in your next game.`:`You discovered all ${s.cards.length} events.`}</p>
  <h2 class="sh">Your choices: ${id} right out of ${faits.length}</h2><p>“Right” means that your choice matches what really happened, not that it was a good decision. Tap an event to read what happened.</p>
  ${s.chapters.map((ch,n)=>{const l=faits.filter(c=>c.c===n);return l.length?`<h3>${ch.n}, ${ch.de}–${ch.a}<span>${l.filter(bon).length} of ${l.length} right</span></h3>${l.map(ligne).join("")}`:""}).join("")}</div></div>
  <div class="pile"><button class="or" data-a="monde">Back to the globe</button><button class="nu" data-a="nouvelle">Play again from ${s.from}</button></div>`},
 journal(){
  return `<div class="defile"><div class="feuille journal"><h2>My journal</h2><p>Tap an event to read again what happened.</p>
  ${STORIES.map(s=>`<h2 class="sh">${titreDe(s)}</h2><p>${Object.keys(E.h[s.id].vus).length} of ${s.cards.length} events found</p>${s.chapters.map((ch,n)=>`<h3>${ch.n}, ${ch.de}–${ch.a}</h3>${s.cards.filter(c=>c.c===n).map(c=>E.h[s.id].vus[c.id]?`<details><summary><b>${c.an}</b><span>${c.t}</span></summary><p>${c.r}</p></details>`:`<details class="vide"><summary><b>?</b><span>Not found yet</span></summary><p>Keep playing to come across this event.</p></details>`).join("")}`).join("")}`).join("")}</div></div>
  <button class="or" data-a="retour">Back</button>`}
};
const HORS=["monde","histoire","journal","sauvegarde"];
let vue="monde",origine="monde";
function rendre(v){
  vue=v||P().run.phase;
  if(vue!=="histoire")sur=false;
  if(vue==="monde"||vue==="histoire")origine=vue;
  const ch=S().chapters[P().run?.chap||0];
  document.documentElement.style.setProperty("--fond",vue==="monde"||(HORS.includes(vue)&&origine==="monde")?"#a8202c":ch.fond);
  MUSIQUE.jouer(HORS.includes(vue)&&!(vue==="histoire"&&P().run&&P().run.phase!=="fin")||vue==="fin"?"menu":ch.music);
  sauver();
  $.dataset.vue=vue;
  $.innerHTML=ecrans[vue]();
  if(vue==="carte")brancher();
  if(vue==="monde")monterGlobe();
  if(vue==="sauvegarde")majCode();
  avant=P().run?[...P().run.j]:[];
}
function monterGlobe(){
  const nb={};for(const s of STORIES)nb[s.country]=(nb[s.country]||0)+1;
  GLOBE.monter(document.getElementById("globe"),Object.keys(nb).map(id=>({id,n:nb[id],centre:CENTRES[id]})),f=>{
    lieu=f?{id:f.id,nom:esc(f.properties.name)}:null;GLOBE.choisirForme(f);majLieu();
  });
  if(lieu)GLOBE.choisir(lieu.id);
}
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const majLieu=()=>{const l=document.getElementById("lieu");if(l)l.innerHTML=feuilleMonde()};

/* ── glisser la carte ── */
let occupe=false;
function apercu(cote){
  const R=P().run,c=par(R.main[R.i]),ef=cote?(cote==="g"?c.g:c.e)[1]:[0,0,0,0];
  document.querySelectorAll(".jauge b").forEach((b,k)=>b.className=!ef[k]?"":Math.abs(ef[k])>=10?"g":"p");
  const a=document.querySelector(".avis");
  a.style.opacity=cote?1:0;
  if(cote){a.textContent=(cote==="g"?c.g:c.e)[0];a.style.textAlign=cote==="g"?"right":"left"}
}
function lancer(cote){
  if(occupe||vue!=="carte")return;occupe=true;
  const el=document.getElementById("carte"),s=cote==="g"?-1:1;
  apercu(cote);el.classList.add("lache");el.style.transform=`translateX(${s*130}%) rotate(${s*18}deg)`;
  setTimeout(()=>{occupe=false;choisir(cote)},260);
}
function brancher(){
  const el=document.getElementById("carte");let x0=null,dx=0;
  el.onpointerdown=e=>{if(occupe)return;x0=e.clientX;dx=0;el.setPointerCapture(e.pointerId);el.classList.remove("lache")};
  el.onpointermove=e=>{if(x0===null||occupe)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;el.style.setProperty("--dx",Math.max(-200,Math.min(200,dx)));apercu(Math.abs(dx)>28?(dx<0?"g":"d"):null)};
  const fin=ok=>{if(x0===null)return;x0=null;if(ok&&Math.abs(dx)>80)lancer(dx<0?"g":"d");else{el.classList.add("lache");el.style.transform="";el.style.setProperty("--dx",0);apercu(null)}};
  el.onpointerup=()=>fin(true);el.onpointercancel=()=>fin(false);
}
const actions={
  nouvelle,reprendre:()=>rendre(),journal:()=>rendre("journal"),retour:()=>rendre(origine),
  monde(){lieu={id:S().country,nom:S().place};rendre("monde")},histoire(){sur=false;rendre("histoire")},
  lieu(b){lieu={id:b.dataset.id,nom:""};GLOBE.choisir(b.dataset.id);majLieu()},
  fermer(){lieu=null;GLOBE.choisir(null);majLieu()},
  ouvrir(b){E.actif=b.dataset.id;avant=[];rendre("histoire")},
  son(){MUSIQUE.basculer();document.querySelectorAll("[data-a=son]").forEach(x=>{x.textContent=`Music ${MUSIQUE.coupe?"off":"on"}`;x.setAttribute("aria-pressed",!MUSIQUE.coupe)})},
  sauvegarde(){recu=null;message="";rendre("sauvegarde")},
  async copier(){
    const t=document.getElementById("moncode"),m=document.querySelector(".message");
    try{await navigator.clipboard.writeText(t.textContent);m.textContent="Code copied."}
    catch{getSelection().selectAllChildren(t);m.textContent="The code is selected: copy it, or just write it down."}
  },
  async verifier(b){
    const t=document.getElementById("code").value;
    if(!t.trim()){document.querySelector(".message").textContent="Type your code in the box first.";return}
    if(b)b.disabled=true;document.querySelector(".message").textContent="Looking for your game…";
    let N=null,panne=false;try{N=await chercher(t)}catch{panne=true}
    const c=document.getElementById("code");if(!c)return;
    if(c.value!==t){if(b)b.disabled=false;document.querySelector(".message").textContent="";return}
    recu=N;message=N?"":panne?"The game could not be reached. Check your connection and try again.":"No game has this code. Check it and try again. Nothing has changed.";
    rendre("sauvegarde");document.getElementById("code").value=t;
    (document.querySelector("[data-a=restaurer]")||document.querySelector(".message")).scrollIntoView({block:"center"});
  },
  restaurer(){if(!recu)return;E=recu;E.date=Date.now();recu=null;message="";rendre("histoire")},
  jouer(){P().run.phase="carte";rendre()},g:()=>lancer("g"),d:()=>lancer("d"),suite,corriger,
  effacer(){P().run.ordre=[];rendre()},finchap:finChapitre,rejouer:reprendreChapitre
};
$.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.f){const o=P().run.ordre,i=o.indexOf(b.dataset.f);i>=0?o.splice(i,1):o.push(b.dataset.f);return rendre()}
  actions[b.dataset.a]?.(b);
});
$.addEventListener("input",e=>{if(e.target.id==="code"&&recu){recu=null;const t=e.target.value;rendre("sauvegarde");const c=document.getElementById("code");c.value=t;c.focus()}});
addEventListener("pagehide",()=>{sauver();if(nuage?.retard)poster().catch(()=>{})});
addEventListener("online",()=>{if(nuage?.retard)envoyer().catch(()=>{})});
$.addEventListener("keydown",e=>{if(e.target.id==="code"&&e.key==="Enter"&&!recu)actions.verifier(document.querySelector("[data-a=verifier]"))});
addEventListener("keydown",e=>{if(vue==="carte"&&e.key==="ArrowLeft")lancer("g");if(vue==="carte"&&e.key==="ArrowRight")lancer("d")});

function demarrer(d){
  const s=valider(d?.E)||lire();
  if(s)E=s;
  rendre(HORS.includes(d?.vue)?d.vue:d?.vue&&P().run?P().run.phase:"monde");
  if(nuage?.retard)envoyer().catch(()=>{});
}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({E,vue}));
hot?.ready?hot.ready(demarrer):demarrer(hot?.data);
}
