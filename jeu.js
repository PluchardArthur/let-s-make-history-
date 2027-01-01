{
const J=["Trésor","Union","Opinion","Diplomatie"];
const ico=p=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${p}</svg>`)}")`;
const ICO=[
 `<path fill-rule="evenodd" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-1.200 4h2.400v1.600c1.800.3 3 1.400 3.100 3h-2.500c-.1-.7-.8-1.100-1.800-1.100-1.100 0-1.700.4-1.700 1 0 .7.700.9 2.300 1.200 2.200.5 3.900 1.200 3.900 3.300 0 1.800-1.300 2.900-3.300 3.200V19h-2.400v-1.800c-2-.3-3.300-1.500-3.400-3.300h2.500c.1.900.9 1.400 2.200 1.400 1.200 0 1.900-.4 1.900-1.100s-.6-1-2.300-1.300c-2.200-.4-3.900-1.100-3.900-3.200 0-1.700 1.200-2.800 3-3.100z"/>`,
 `<path d="M12 1l3.100 7.200 7.900.7-6 5.200 1.800 7.700L12 17.700l-6.800 4.100L7 14.100 1 8.900l7.900-.7z"/>`,
 `<circle cx="12" cy="6.500" r="4.500"/><path d="M3.500 23c0-7 3-10.500 8.500-10.500s8.500 3.500 8.500 10.500z"/><circle cx="3.800" cy="9.500" r="2.800"/><circle cx="20.200" cy="9.500" r="2.800"/><path d="M0 21c0-4 1-7.500 4.500-7.500L2.500 21zM24 21c0-4-1-7.500-4.500-7.500L21.500 21z"/>`,
 `<path d="M2 17h20l-3.500 6h-13zM11 1h2v15h-2zM14 3c6 3 6 9 0 12zM10 4c-7 4-7 8-6 11h6z"/>`
].map(ico);
const CRISES=[
 ["Les caisses sont vides","Plus de solde pour les soldats, plus de crédit auprès des banques. Le gouvernement ne peut plus rien décider."],
 ["L'Union éclate","Plusieurs États claquent la porte. Il n'y a plus de nation à conseiller."],
 ["Le peuple se soulève","Plus personne n'écoute le gouvernement. Ton conseil est le premier qu'on accuse."],
 ["Le pays est isolé","Plus d'alliés, plus de traités respectés. À l'étranger, la parole des États-Unis ne vaut plus rien."]
];
const CLE="le-conseiller-v1", PAR_CHAP=6, IMPOTS=15, $=document.getElementById("jeu");
const par=id=>CARTES.find(c=>c.id===id);
const melange=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const neuf=()=>({vus:{},revoir:[],run:null});
let E=neuf();

/* ── sauvegarde ── */
// Tout ce qui est relu (navigateur ou code collé) passe par valider() : rien d'inattendu n'entre dans le jeu.
const PHASES=["chapitre","carte","revele","frise","corrige","crise","fin"];
function valider(s){
  if(!s||typeof s!=="object"||!s.vus||typeof s.vus!=="object")return null;
  const N=neuf(),id=x=>typeof x==="string"&&!!par(x),ent=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
  const ids=l=>Array.isArray(l)&&l.every(id)&&new Set(l).size===l.length, jau=l=>Array.isArray(l)&&l.length===4&&l.every(v=>ent(v,0,100));
  for(const k of Object.keys(s.vus))if(id(k))N.vus[k]=1;
  if(Array.isArray(s.revoir))N.revoir=[...new Set(s.revoir.filter(id))];
  if(Number.isFinite(s.date))N.date=s.date;
  const R=s.run;
  if(R&&typeof R==="object"&&ent(R.chap,0,CHAPITRES.length-1)&&PHASES.includes(R.phase)&&ids(R.main)&&R.main.length&&R.main.every(x=>par(x).c===R.chap)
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
const lire=()=>{try{return valider(JSON.parse(localStorage.getItem(CLE)))}catch{return null}};
const contenu=()=>JSON.stringify({...E,date:0});
let dernier="",bloque=false;
function sauver(){
  const c=contenu();
  if(c!==dernier){if(dernier&&aJoue())E.date=Date.now();dernier=c}
  try{localStorage.setItem(CLE,JSON.stringify(E));bloque=false}catch{bloque=true}
}
const aJoue=()=>!!E.run||Object.keys(E.vus).length>0;
const faireCode=()=>"LMH1."+btoa(JSON.stringify({vus:E.vus,revoir:E.revoir,run:E.run})).replace(/=+$/,"");
function lireCode(t){
  const m=t.replace(/\s+/g,"").match(/^LMH1\.([A-Za-z0-9+/]+)$/);
  if(!m)return null;
  try{return valider(JSON.parse(atob(m[1])))}catch{return null}
}
function quand(){
  if(bloque)return "Ton navigateur bloque l'enregistrement. Garde un code de sauvegarde.";
  if(!aJoue())return "Ta partie s'enregistrera toute seule.";
  if(!E.date)return "Partie enregistrée";
  const d=new Date(E.date),h=d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
  return d.toDateString()===new Date().toDateString()?`Partie enregistrée à ${h}`:`Partie enregistrée le ${d.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})} à ${h}`;
}
const resume=S=>{const n=Object.keys(S.vus).length,R=S.run;return `${R?(R.phase==="fin"?"partie terminée":`époque « ${CHAPITRES[R.chap].n} »`):"aucune partie en cours"}, ${n} événement${n>1?"s":""} dans le journal`};
let recu=null,message="",sur=false;

/* ── règles ── */
function ouvrirChapitre(n){
  const R=E.run, dispo=CARTES.filter(c=>c.c===n);
  // jamais vues d'abord, puis ratées, puis au hasard ; toujours jouées dans l'ordre du temps
  const note=c=>(E.vus[c.id]?0:2)+(E.revoir.includes(c.id)?1:0);
  const main=melange(dispo).sort((a,b)=>note(b)-note(a)).slice(0,PAR_CHAP).map(c=>c.id);
  Object.assign(R,{chap:n,i:0,main:CARTES.filter(c=>main.includes(c.id)).map(c=>c.id),debut:[...R.j],phase:"chapitre"});
}
function nouvelle(){
  // une partie en cours n'est jamais effacée sans confirmation
  if(E.run&&E.run.phase!=="fin"&&!sur){sur=true;return rendre("titre")}
  sur=false;navigator.storage?.persist?.().catch(()=>{});
  E.run={j:[50,50,50,50],choix:{},bons:0,total:0};ouvrirChapitre(0);rendre()}
function choisir(cote){
  const R=E.run,c=par(R.main[R.i]),ef=(cote==="g"?c.g:c.e)[1];
  R.j=R.j.map((v,k)=>Math.max(0,Math.min(100,v+ef[k])));
  R.choix[c.id]=cote;E.vus[c.id]=1;R.phase="revele";rendre();
}
function suite(){
  const R=E.run,k=R.j.findIndex(v=>v<=0);
  if(k>=0){R.crise=k;R.phase="crise"}
  else if(++R.i<R.main.length)R.phase="carte";
  else preparerFrise();
  rendre();
}
function preparerFrise(){
  const R=E.run,ans=new Set,pris=[];
  const ajoute=(ids,max)=>{for(const id of ids){if(pris.length>=max)break;const a=par(id).an;if(!ans.has(a)){ans.add(a);pris.push(id)}}};
  ajoute(melange(E.revoir.filter(id=>!R.main.includes(id)&&par(id).c<=R.chap)),2);
  ajoute(melange(R.main),4);
  R.frise=melange(pris);R.ordre=[];R.phase="frise";
}
function corriger(){
  const R=E.run,vrai=[...R.frise].sort((a,b)=>par(a).an-par(b).an);
  R.vrai=vrai.map((id,i)=>({id,ok:R.ordre[i]===id}));
  const ok=R.vrai.filter(v=>v.ok).length;
  for(const v of R.vrai){E.revoir=E.revoir.filter(x=>x!==v.id);if(!v.ok)E.revoir.push(v.id)}
  R.bons+=ok;R.total+=vrai.length;
  for(let n=0;n<ok;n++){const k=R.j.indexOf(Math.min(...R.j));R.j[k]=Math.min(100,R.j[k]+5)}
  R.phase="corrige";rendre();
}
function finChapitre(){
  if(E.run.chap+1<CHAPITRES.length){E.run.j[0]=Math.min(100,E.run.j[0]+IMPOTS);ouvrirChapitre(E.run.chap+1)}else E.run.phase="fin";
  rendre();
}
function reprendreChapitre(){
  const R=E.run,ids=CARTES.filter(c=>c.c===R.chap).map(c=>c.id);
  ids.forEach(id=>delete R.choix[id]);R.j=R.debut.map(v=>Math.max(v,40));ouvrirChapitre(R.chap);rendre();
}

/* ── écrans ── */
let avant=[];
const jauges=()=>`<div class="jauges">${J.map((n,k)=>`<div class="jauge ${E.run.j[k]<=20?"bas":""}" role="img" aria-label="${n} : ${E.run.j[k]} sur 100"><b></b><i style="--v0:${avant[k]??E.run.j[k]}%;--v:${E.run.j[k]}%;--i:${ICO[k].replace(/"/g,"'")}"></i><span>${n}</span></div>`).join("")}<button class="pause" data-a="titre" aria-label="Pause, la partie est enregistrée"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg></button></div>`;
const ecrans={
 titre(){
  const R=E.run,nb=Object.keys(E.vus).length;
  return `<div class="affiche">${carteSVG(par("decl"))}</div>
  <div class="titre"><h1 lang="en">Let’s make history</h1><p>Les États-Unis de 1776 à 1865. À chaque crise, c'est toi qu'on écoute.</p></div>
  <div class="pile">${R&&R.phase!=="fin"?`<button class="or" data-a="reprendre">Reprendre : ${CHAPITRES[R.chap].n}, ${CHAPITRES[R.chap].de}-${CHAPITRES[R.chap].a}</button><button data-a="nouvelle">${sur?"Oui, effacer cette partie":"Recommencer en 1776"}</button>`:`<button class="or" data-a="nouvelle">Commencer en 1776</button>`}
  <div class="deux"><button class="nu" data-a="journal">Journal : ${nb} sur ${CARTES.length}</button><button class="nu" data-a="sauvegarde">Sauvegarde</button></div>
  <p class="etat">${sur?"Ton journal sera conservé.":quand()}</p></div>`},
 sauvegarde(){
  return `<div class="defile"><div class="feuille"><h2>Sauvegarde</h2><p><b>${quand()}</b></p>
  <p>Le jeu enregistre après chaque geste, sur cet appareil. Pour continuer ailleurs, ou par sécurité, garde ce code.</p>
  ${aJoue()?`<textarea id="moncode" readonly rows="3" aria-label="Mon code de sauvegarde">${faireCode()}</textarea><button class="plein" data-a="copier">Copier mon code</button>`:`<p>Tu auras un code dès que tu auras commencé à jouer.</p>`}
  <h3>Reprendre avec un code</h3>
  <textarea id="code" rows="3" placeholder="Colle ton code ici" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Code à restaurer"></textarea>
  ${recu?`<p>Ce code contient : ${resume(recu)}.${aJoue()?" Il remplacera ta progression actuelle.":""}</p><button class="plein" data-a="restaurer">Remplacer et continuer</button>`:`<button class="plein" data-a="verifier">Lire ce code</button>`}
  <p class="message" role="status">${message}</p></div></div>
  <button class="or" data-a="titre">Retour</button>`},
 chapitre(){
  const R=E.run,c=CHAPITRES[R.chap];
  return `<div class="affiche haut">${carteSVG(par(R.main[R.main.length-1]))}</div>
  <div class="chap"><p class="ans">Époque ${R.chap+1} sur ${CHAPITRES.length}, ${c.de}-${c.a}</p><h1>${c.n}</h1><p>${c.txt}</p>
  ${R.chap===0?`<p>Glisse la carte à gauche ou à droite pour trancher. Si une jauge tombe à zéro, c'est la crise.</p>`:`<p>Les impôts sont rentrés : Trésor +${IMPOTS}.</p>`}</div>
  <button class="or" data-a="jouer">Entrer en fonction</button>`},
 carte(){
  const R=E.run,c=par(R.main[R.i]);
  return `${jauges()}<div class="date"><span>${c.d}</span><span>${R.i+1} sur ${R.main.length}</span></div>
  <p class="question">${c.q}</p>
  <div class="scene"><div class="carte" id="carte">${carteSVG(c)}<div class="avis"></div><div class="nom">${c.qui}</div></div></div>
  <div class="choix"><button data-a="g">←&nbsp;${c.g[0]}</button><button data-a="d">${c.e[0]}&nbsp;→</button></div>`},
 revele(){
  const R=E.run,c=par(R.main[R.i]),co=R.choix[c.id],oui=co===c.h,ef=(co==="g"?c.g:c.e)[1];
  return `${jauges()}<div class="defile"><div class="feuille"><span class="verdict ${oui?"oui":""}">${oui?"Comme dans l'Histoire":"Ton histoire diverge"}</span>
  <div class="an">${c.an}</div><h2>${c.t}</h2><p>${oui?"":`Tu as choisi « ${(co==="g"?c.g:c.e)[0].replace(/^./,x=>x.toLowerCase())} ». Voici ce qui s'est vraiment passé. `}${c.r}</p>
  <div class="effets">${J.map((n,k)=>ef[k]?`<span>${n} <b>${ef[k]>0?"+":"−"}${Math.abs(ef[k])}</b></span>`:"").join("")}</div></div></div>
  <button class="or" data-a="suite">Continuer</button>`},
 frise(){
  const R=E.run;
  return `${jauges()}<div class="defile"><div class="feuille"><h2>Remets l'Histoire en ordre</h2><p>Touche les événements du plus ancien au plus récent. Chaque bonne place renforce ta jauge la plus faible.</p>
  <ol class="frise">${R.frise.map(id=>{const n=R.ordre.indexOf(id);return `<li><button data-f="${id}" class="${n>=0?"pris":""}"><span class="num">${n>=0?n+1:"?"}</span><span>${par(id).t}</span></button></li>`}).join("")}</ol></div></div>
  ${R.ordre.length===R.frise.length?`<button class="or" data-a="corriger">Vérifier</button>`:`<button data-a="effacer" ${R.ordre.length?"":"disabled style='opacity:.5'"}>Effacer l'ordre</button>`}`},
 corrige(){
  const R=E.run,ok=R.vrai.filter(v=>v.ok).length,n=R.vrai.length;
  return `${jauges()}<div class="defile"><div class="feuille"><h2>${ok===n?"Frise parfaite":`${ok} bonne${ok>1?"s":""} place${ok>1?"s":""} sur ${n}`}</h2>
  ${ok===n?"":`<p>Les événements mal placés reviendront dans une prochaine frise.</p>`}
  <ol class="frise">${R.vrai.map(v=>`<li class="ligne ${v.ok?"ok":""}"><span class="num">${par(v.id).an}</span><span>${par(v.id).t}<small>${v.ok?"Bien placé":"À revoir"}</small></span></li>`).join("")}</ol></div></div>
  <button class="or" data-a="finchap">${R.chap+1<CHAPITRES.length?"Époque suivante":"Voir mon bilan"}</button>`},
 crise(){
  const R=E.run,c=CRISES[R.crise];
  return `${jauges()}<div class="defile"><div class="feuille"><span class="verdict">${J[R.crise]} à zéro</span><h2>${c[0]}</h2><p>${c[1]}</p><p>Ce que tu as découvert reste dans ton journal. Tu peux rejouer cette époque autrement.</p></div></div>
  <div class="pile"><button class="or" data-a="rejouer">Rejouer « ${CHAPITRES[R.chap].n} »</button><button class="nu" data-a="titre">Retour à l'accueil</button></div>`},
 fin(){
  const R=E.run,ids=Object.keys(R.choix),id=ids.filter(i=>R.choix[i]===par(i).h).length,div=CARTES.filter(c=>R.choix[c.id]&&R.choix[c.id]!==c.h);
  const fort=R.j.indexOf(Math.max(...R.j)),nb=Object.keys(E.vus).length;
  const sur=["Tu laisses un pays prospère","Tu laisses un pays soudé","Tu laisses un pays qui croit en ses dirigeants","Tu laisses un pays respecté"][fort];
  return `${jauges()}<div class="defile"><div class="feuille"><span class="verdict oui">1776-1865</span><h2>${sur}</h2>
  <p>Tu as suivi l'Histoire ${id} fois sur ${ids.length}, et bien placé ${R.bons} événements sur ${R.total} dans les frises.</p>
  ${nb<CARTES.length?`<p>Il te reste ${CARTES.length-nb} événement${CARTES.length-nb>1?"s":""} à découvrir : ils sortiront en premier à la prochaine partie.</p>`:`<p>Tu as découvert les ${CARTES.length} événements.</p>`}
  ${div.length?`<p><b>Là où ton pays a bifurqué</b></p><ol class="frise">${div.map(c=>`<li class="ligne"><span class="num">${c.an}</span><span>${c.t}<small>Toi : ${(R.choix[c.id]==="g"?c.g:c.e)[0].replace(/^./,x=>x.toLowerCase())}</small></span></li>`).join("")}</ol>`:""}</div></div>
  <div class="pile"><button class="or" data-a="nouvelle">Rejouer depuis 1776</button><button class="nu" data-a="journal">Ouvrir mon journal</button></div>`},
 journal(){
  return `<div class="defile"><div class="feuille journal"><h2>Mon journal</h2><p>Touche un événement pour relire ce qui s'est passé.</p>
  ${CHAPITRES.map((ch,n)=>`<h3>${ch.n}, ${ch.de}-${ch.a}</h3>${CARTES.filter(c=>c.c===n).map(c=>E.vus[c.id]?`<details><summary><b>${c.an}</b><span>${c.t}</span></summary><p>${c.r}</p></details>`:`<details class="vide"><summary><b>?</b><span>Pas encore découvert</span></summary><p>Continue à jouer pour tomber sur cet événement.</p></details>`).join("")}`).join("")}</div></div>
  <button class="or" data-a="titre">Retour</button>`}
};
const HORS=["titre","journal","sauvegarde"];
let vue="titre";
function rendre(v){
  vue=v||E.run.phase;
  if(vue!=="titre")sur=false;
  const n=HORS.includes(vue)?(E.run?.chap||0):E.run.chap;
  document.documentElement.style.setProperty("--fond",CHAPITRES[n].fond);
  sauver();
  $.innerHTML=ecrans[vue]();
  if(vue==="carte")brancher();
  avant=E.run?[...E.run.j]:[];
}

/* ── glisser la carte ── */
let occupe=false;
function apercu(cote){
  const R=E.run,c=par(R.main[R.i]),ef=cote?(cote==="g"?c.g:c.e)[1]:[0,0,0,0];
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
  nouvelle,reprendre:()=>rendre(),journal:()=>rendre("journal"),titre:()=>{sur=false;rendre("titre")},
  sauvegarde(){recu=null;message="";rendre("sauvegarde")},
  async copier(){
    const t=document.getElementById("moncode"),m=document.querySelector(".message");
    try{await navigator.clipboard.writeText(t.value);m.textContent="Code copié. Colle-le dans tes notes ou envoie-le-toi."}
    catch{t.focus();t.select();m.textContent="Le code est sélectionné : copie-le avec le menu de ton téléphone."}
  },
  verifier(){
    const t=document.getElementById("code").value;recu=lireCode(t);
    message=recu?"":t.trim()?"Ce code est incomplet ou n'est pas un code de ce jeu. Rien n'a changé.":"Colle d'abord ton code dans la case.";
    rendre("sauvegarde");document.getElementById("code").value=t;
    (document.querySelector("[data-a=restaurer]")||document.querySelector(".message")).scrollIntoView({block:"center"});
  },
  restaurer(){if(!recu)return;E=recu;E.date=Date.now();recu=null;message="";rendre("titre")},
  jouer(){E.run.phase="carte";rendre()},g:()=>lancer("g"),d:()=>lancer("d"),suite,corriger,
  effacer(){E.run.ordre=[];rendre()},finchap:finChapitre,rejouer:reprendreChapitre
};
$.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.f){const o=E.run.ordre,i=o.indexOf(b.dataset.f);i>=0?o.splice(i,1):o.push(b.dataset.f);return rendre()}
  actions[b.dataset.a]?.();
});
$.addEventListener("input",e=>{if(e.target.id==="code"&&recu){recu=null;const t=e.target.value;rendre("sauvegarde");const c=document.getElementById("code");c.value=t;c.focus()}});
addEventListener("pagehide",sauver);
addEventListener("keydown",e=>{if(vue==="carte"&&e.key==="ArrowLeft")lancer("g");if(vue==="carte"&&e.key==="ArrowRight")lancer("d")});

function demarrer(d){
  const s=valider(d?.E)||lire();
  if(s)E=s;
  rendre(HORS.includes(d?.vue)?d.vue:d?.vue&&E.run?E.run.phase:"titre");
}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({E,vue}));
hot?.ready?hot.ready(demarrer):demarrer(hot?.data);
}
