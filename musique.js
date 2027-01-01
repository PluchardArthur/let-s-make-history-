// Plays the loop of each era. The files in music/ are made by tools/render.py.
const MUSIQUE=(()=>{
  // durée exacte de chaque boucle, en secondes (temps × 60 / tempo) ; le fichier a 0,25 s de marge de chaque côté
  const DUREES={menu:32*60/66,revolution:68*60/108,republic:96*60/104,anthem:99*60/88,frontier:64*60/80,civilwar:68*60/76,seventies:64*60/98,eighties:64*60/112,nineties:32*60/88,today:64*60/104};
  const MARGE=.25,CLE_SON="lets-make-history-sound",VOLUME=.5;
  let ctx=null,active=null,voulu=null,jeton=0,coupe=false;
  try{coupe=localStorage.getItem(CLE_SON)==="off"}catch{}
  const cache=new Map();
  const charger=nom=>{
    if(!cache.has(nom)){
      if(cache.size>2)cache.delete(cache.keys().next().value);
      const p=fetch(`music/${nom}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,non)=>ctx.decodeAudioData(b,ok,non)));
      p.catch(()=>cache.delete(nom));cache.set(nom,p);
    }
    return cache.get(nom);
  };
  async function lancer(){
    const nom=voulu,moi=++jeton;
    if(!ctx||coupe||!nom||active?.nom===nom)return;
    try{
      const buf=await charger(nom);
      if(moi!==jeton||coupe)return;
      arreter(1.2);
      const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;
      s.buffer=buf;s.loop=true;s.loopStart=MARGE;s.loopEnd=MARGE+DUREES[nom];s.connect(g);g.connect(ctx.destination);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(VOLUME,t+1.2);s.start(t,MARGE);
      active={nom,stop(d){const n=ctx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+d);s.stop(n+d+.05)}};
    }catch{ // page ouverte sans serveur : lecteur ordinaire du navigateur
      if(moi!==jeton||coupe)return;
      arreter();const a=new Audio(`music/${nom}.mp3`);a.loop=true;a.volume=VOLUME;a.play().catch(()=>{});
      active={nom,stop(){a.pause()}};
    }
  }
  const arreter=(d=.4)=>{active?.stop(d);active=null};
  // le navigateur n'autorise le son qu'après un premier geste
  function reveiller(){
    if(coupe)return;
    try{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state!=="running")ctx.resume();lancer()}catch{}
  }
  for(const e of["pointerup","keydown","click"])addEventListener(e,reveiller);
  document.addEventListener("visibilitychange",()=>{if(ctx)document.hidden?ctx.suspend():!coupe&&ctx.resume()});
  return{
    jouer(nom){if(nom===voulu)return;voulu=nom;lancer()},
    get coupe(){return coupe},
    basculer(){coupe=!coupe;try{localStorage.setItem(CLE_SON,coupe?"off":"on")}catch{}if(coupe){jeton++;arreter()}else reveiller()},
    get enCours(){return active?.nom||null}
  };
})();
