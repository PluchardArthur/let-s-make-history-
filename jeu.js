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
const lire=()=>{try{return JSON.parse(localStorage.getItem(CLE))}catch{return null}};
const sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(E))}catch{}};

/* ── règles ── */
function ouvrirChapitre(n){
  const R=E.run, dispo=CARTES.filter(c=>c.c===n);
  // jamais vues d'abord, puis ratées, puis au hasard ; toujours jouées dans l'ordre du temps
  const note=c=>(E.vus[c.id]?0:2)+(E.revoir.includes(c.id)?1:0);
  const main=melange(dispo).sort((a,b)=>note(b)-note(a)).slice(0,PAR_CHAP).map(c=>c.id);
  Object.assign(R,{chap:n,i:0,main:CARTES.filter(c=>main.includes(c.id)).map(c=>c.id),debut:[...R.j],phase:"chapitre"});
}
function nouvelle(){E.run={j:[50,50,50,50],choix:{},bons:0,total:0};ouvrirChapitre(0);rendre()}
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
const jauges=()=>`<div class="jauges">${J.map((n,k)=>`<div class="jauge ${E.run.j[k]<=20?"bas":""}" role="img" aria-label="${n} : ${E.run.j[k]} sur 100"><b></b><i style="--v:${E.run.j[k]}%;--i:${ICO[k].replace(/"/g,"'")}"></i><span>${n}</span></div>`).join("")}</div>`;
const ecrans={
 titre(){
  const R=E.run,nb=Object.keys(E.vus).length;
  return `<div class="affiche">${carteSVG(par("decl"))}</div>
  <div class="titre"><h1 lang="en">Let’s make history</h1><p>Les États-Unis de 1776 à 1865. À chaque crise, c'est toi qu'on écoute.</p></div>
  <div class="pile">${R&&R.phase!=="fin"?`<button class="or" data-a="reprendre">Reprendre : ${CHAPITRES[R.chap].n}, ${CHAPITRES[R.chap].de}-${CHAPITRES[R.chap].a}</button><button data-a="nouvelle">Recommencer en 1776</button>`:`<button class="or" data-a="nouvelle">Commencer en 1776</button>`}
  <button class="nu" data-a="journal">Mon journal : ${nb} événement${nb>1?"s":""} sur ${CARTES.length}</button></div>`},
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
  <div class="choix"><button data-a="g">← ${c.g[0]}</button><button data-a="d">${c.e[0]} →</button></div>`},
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
let vue="titre";
function rendre(v){
  vue=v||E.run.phase;
  const n=vue==="titre"||vue==="journal"?(E.run?.chap||0):E.run.chap;
  document.documentElement.style.setProperty("--fond",CHAPITRES[n].fond);
  $.innerHTML=ecrans[vue]();
  if(vue==="carte")brancher();
  sauver();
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
  el.onpointermove=e=>{if(x0===null||occupe)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;apercu(Math.abs(dx)>28?(dx<0?"g":"d"):null)};
  const fin=ok=>{if(x0===null)return;x0=null;if(ok&&Math.abs(dx)>80)lancer(dx<0?"g":"d");else{el.classList.add("lache");el.style.transform="";apercu(null)}};
  el.onpointerup=()=>fin(true);el.onpointercancel=()=>fin(false);
}
const actions={
  nouvelle,reprendre:()=>rendre(),journal:()=>rendre("journal"),titre:()=>rendre("titre"),
  jouer(){E.run.phase="carte";rendre()},g:()=>lancer("g"),d:()=>lancer("d"),suite,corriger,
  effacer(){E.run.ordre=[];rendre()},finchap:finChapitre,rejouer:reprendreChapitre
};
$.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.f){const o=E.run.ordre,i=o.indexOf(b.dataset.f);i>=0?o.splice(i,1):o.push(b.dataset.f);return rendre()}
  actions[b.dataset.a]?.();
});
addEventListener("keydown",e=>{if(vue==="carte"&&e.key==="ArrowLeft")lancer("g");if(vue==="carte"&&e.key==="ArrowRight")lancer("d")});

function demarrer(d){
  const s=d?.E||lire();
  if(s&&s.vus)E=Object.assign(neuf(),s);
  rendre(d?.vue&&(E.run||d.vue==="titre"||d.vue==="journal")?d.vue:"titre");
}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({E,vue}));
hot?.ready?hot.ready(demarrer):demarrer(hot?.data);
}
