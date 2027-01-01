// Composer's desk: this file writes the loops found in music/. The game itself does not load it.
// To change a tune, edit MORCEAUX, then run tools/render.py to write the MP3 files again.
// Old tunes are in the public domain (Yankee Doodle, Minuet in G, To Anacreon in Heaven, John Brown's Body).
// The other loops were written for this game.
const COMPOSER=(()=>{
  const TON={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const midi=n=>{const m=n.match(/^([A-G])([#b]?)(\d)$/);return 12*(+m[3]+1)+TON[m[1]]+(m[2]==="#"?1:m[2]==="b"?-1:0)};
  const hz=m=>440*2**((m-69)/12);
  // "G4:.5 A4 R:1" : la durée (en temps) reste la même tant qu'on n'en donne pas une autre
  const lire=(txt,t0=0,tr=0)=>{let d=1,t=t0;const o=[];for(const x of txt.split(/[\s|]+/)){if(!x)continue;const[n,l]=x.split(":");if(l)d=+l;if(n!=="R")o.push([t,d,midi(n)+tr]);t+=d}o.fin=t;return o};
  const ACC={"":[0,4,7],m:[0,3,7],"7":[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],m9:[3,7,10,14],"9":[0,4,7,14]};
  const acc=(s,o=3)=>{const m=s.match(/^([A-G][#b]?)(.*)$/);const r=midi(m[1]+o);return{r,n:ACC[m[2]].map(i=>r+i)}};

  /* ── instruments : (studio, temps, durée, note, force) ── */
  const osc=(S,type,f,t,d,out,det=0)=>{const o=S.c.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=det;o.connect(out);o.start(t);o.stop(t+d);return o};
  const env=(S,t,a,v,d,r,sus=.7)=>{const g=S.c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.linearRampToValueAtTime(v*sus,t+Math.max(a+.01,d*.5));g.gain.setValueAtTime(v*sus,t+Math.max(a+.02,d));g.gain.linearRampToValueAtTime(0,t+Math.max(a+.02,d)+r);return g};
  const perc=(S,t,v,d)=>{const g=S.c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+d);return g};
  const filtre=(S,type,f,q=.7)=>{const b=S.c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b};
  const vib=(S,o,t,d,f,p)=>{const l=S.c.createOscillator(),g=S.c.createGain();l.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+Math.min(.35,d));l.connect(g);g.connect(o.detune);l.start(t);l.stop(t+d+.5)};
  const bruit=(S,t,d,out)=>{const b=S.c.createBufferSource();b.buffer=S.bruit;b.loop=true;b.connect(out);b.start(t,(t*7.3)%1);b.stop(t+d)};
  const INS={
    fifre(S,t,d,m,v){const g=env(S,t,.02,v*.3,d*.82,.05,.8);g.connect(S.o);const o=osc(S,"triangle",hz(m),t,d+.1,g);vib(S,o,t,d,5.5,9);const g2=S.c.createGain();g2.gain.value=.25;g2.connect(g);osc(S,"sine",hz(m+12),t,d+.1,g2)},
    clavecin(S,t,d,m,v){const h=filtre(S,"highpass",250),g=perc(S,t,v*.16,1.1);h.connect(g);g.connect(S.o);osc(S,"sawtooth",hz(m),t,1.1,h);osc(S,"square",hz(m+12),t,1.1,h,4)},
    violon(S,t,d,m,v){const f=filtre(S,"lowpass",2400),g=env(S,t,.07,v*.15,d*.9,.12,.85);f.connect(g);g.connect(S.o);for(const x of[-5,5])vib(S,osc(S,"sawtooth",hz(m),t,d+.25,f,x),t,d,5.6,11)},
    cordes(S,t,d,m,v){const f=filtre(S,"lowpass",1100),g=env(S,t,.28,v*.085,d,.45,.9);f.connect(g);g.connect(S.o);for(const x of[-8,0,8])osc(S,"sawtooth",hz(m),t,d+.5,f,x)},
    guitare(S,t,d,m,v){const f=filtre(S,"lowpass",2600),g=perc(S,t,v*.34,1.5);f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(500,t+.7);f.connect(g);g.connect(S.o);osc(S,"triangle",hz(m),t,1.5,f);const g2=S.c.createGain();g2.gain.value=.3;g2.connect(f);osc(S,"sawtooth",hz(m),t,1.5,g2,3)},
    harmonica(S,t,d,m,v){const f=filtre(S,"bandpass",1500,.6),g=env(S,t,.06,v*.2,d*.92,.1,.85);f.connect(g);g.connect(S.o);for(const[ty,x]of[["square",-4],["sawtooth",5]])vib(S,osc(S,ty,hz(m),t,d+.15,f,x),t,d,5,16)},
    piano(S,t,d,m,v){const g=perc(S,t,v*.34,1.1+d);g.connect(S.o);[[0,1],[12,.35],[19,.14],[24,.08]].forEach(([i,a])=>{const k=S.c.createGain();k.gain.value=a;k.connect(g);osc(S,i?"sine":"triangle",hz(m+i),t,1.1+d,k)})},
    rhodes(S,t,d,m,v){const g=env(S,t,.006,v*.2,d,.25,.45);g.connect(S.o);const o=osc(S,"sine",hz(m),t,d+.3,g),k=perc(S,t,hz(m)*1.4,.35);osc(S,"sine",hz(m)*2,t,.4,k);k.connect(o.frequency)},
    basse(S,t,d,m,v){const f=filtre(S,"lowpass",600,3),g=env(S,t,.008,v*.34,d*.85,.06,.7);f.frequency.setValueAtTime(950,t);f.frequency.exponentialRampToValueAtTime(260,t+.22);f.connect(g);g.connect(S.o);osc(S,"sawtooth",hz(m),t,d+.1,f);const s=S.c.createGain();s.gain.value=.8;s.connect(g);osc(S,"sine",hz(m),t,d+.1,s)},
    contrebasse(S,t,d,m,v){const g=perc(S,t,v*.5,.5+d*.5);g.connect(S.o);osc(S,"triangle",hz(m),t,1+d,g)},
    synthe(S,t,d,m,v){const f=filtre(S,"lowpass",2200,1.5),g=env(S,t,.02,v*.1,d*.9,.18,.8);f.connect(g);g.connect(S.o);for(const x of[-11,0,11])vib(S,osc(S,"sawtooth",hz(m),t,d+.2,f,x),t,d,5,8)},
    arpege(S,t,d,m,v){const f=filtre(S,"lowpass",1800,5),g=perc(S,t,v*.14,.3);f.frequency.setValueAtTime(2800,t);f.frequency.exponentialRampToValueAtTime(600,t+.2);f.connect(g);g.connect(S.o);osc(S,"square",hz(m),t,.3,f)},
    nappe(S,t,d,m,v){const f=filtre(S,"lowpass",1300),g=env(S,t,.5,v*.075,d,.9,.9);f.connect(g);g.connect(S.o);for(const x of[-6,6])osc(S,"triangle",hz(m),t,d+1,f,x);osc(S,"sine",hz(m+12),t,d+1,f)},
    cloche(S,t,d,m,v){const g=perc(S,t,v*.22,1.8);g.connect(S.o);osc(S,"sine",hz(m),t,1.8,g);const k=perc(S,t,v*.07,.6);k.connect(S.o);osc(S,"sine",hz(m)*2.76,t,.6,k)},
    wah(S,t,d,m,v){const f=filtre(S,"bandpass",600,4),g=perc(S,t,v*.3,.13);f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(2200,t+.09);f.connect(g);g.connect(S.o);for(const i of[0,3,7])osc(S,"sawtooth",hz(m+i),t,.14,f)},
    grosse(S,t,d,m,v){const g=perc(S,t,v*.75,.34);g.connect(S.sec);const o=osc(S,"sine",130,t,.35,g);o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(44,t+.12)},
    caisse(S,t,d,m,v){const f=filtre(S,"highpass",1300),g=perc(S,t,v*.3,.17);f.connect(g);g.connect(S.o);bruit(S,t,.18,f);const k=perc(S,t,v*.22,.1);k.connect(S.o);osc(S,"triangle",190,t,.12,k)},
    charley(S,t,d,m,v){const f=filtre(S,"highpass",7000),g=perc(S,t,v*.13,.05);f.connect(g);g.connect(S.sec);bruit(S,t,.06,f)},
    clap(S,t,d,m,v){for(const x of[0,.012,.026]){const f=filtre(S,"bandpass",1500,1),g=perc(S,t+x,v*.34,.13);f.connect(g);g.connect(S.o);bruit(S,t+x,.14,f)}},
    tambour(S,t,d,m,v){const f=filtre(S,"bandpass",2100,.6),g=perc(S,t,v*.24,.12);f.connect(g);g.connect(S.o);bruit(S,t,.13,f);const k=perc(S,t,v*.3,.14);k.connect(S.o);osc(S,"triangle",155,t,.15,k)},
    timbale(S,t,d,m,v){const g=perc(S,t,v*.55,.9);g.connect(S.o);const o=osc(S,"sine",82,t,1,g);o.frequency.setValueAtTime(96,t);o.frequency.exponentialRampToValueAtTime(70,t+.2)}
  };
  /* ── aides d'écriture ── */
  // motif de batterie : x fort, o doux, une case = pas (en temps)
  const bat=(i,p,n,pas=.25,v=1,t0=0)=>{const o=[];const L=p.length;for(let k=0;k<n/pas;k++){const c=p[k%L];if(c!==".")o.push([t0+k*pas,.2,60,i,v*(c==="x"?1:.45)])}return o};
  const voix=(i,v,l)=>l.map(([t,d,m])=>[t,d,m,i,v]);
  const tenu=(i,v,a,d,o=3,t0=0)=>a.flatMap((x,k)=>acc(x,o).n.map(m=>[t0+k*d,d,m,i,v]));

  const YANKEE="C5:.5 C5 D5 E5 C5 E5 D5:1 C5:.5 C5 D5 E5 C5:1 B4:1 C5:.5 C5 D5 E5 F5 E5 D5 C5 B4 G4 A4 B4 C5:1 C5:1 A4:.75 B4:.25 A4:.5 G4 A4 B4 C5:1 G4:.75 A4:.25 G4:.5 F4 E4:1 G4:1 A4:.75 B4:.25 A4:.5 G4 A4 B4 C5 A4 G4 C5 B4 D5 C5:1 C5:1";
  const MENUET="D5:1 G4:.5 A4 B4 C5 D5:1 G4 G4 E5:1 C5:.5 D5 E5 F#5 G5:1 G4 G4 C5:1 D5:.5 C5 B4 A4 B4:1 C5:.5 B4 A4 G4";
  const HYMNE_A="G4:.75 E4:.25 C4:1 E4 G4 C5:2 E5:.75 D5:.25 C5:1 E4 F#4 G4:2 G4:.5 G4 E5:1.5 D5:.5 C5:1 B4:2 A4:.75 B4:.25 C5:1 C5 G4 E4 C4";
  const HYMNE_B="E5:.5 E5 E5:1 F5 G5 G5:2 F5:.5 E5 D5:1 E5 F5 F5:2 F5:1 E5:1.5 D5:.5 C5:1 B4:2 A4:.5 B4 C5:1 E4 F#4 G4:2 G4:1 C5:1 C5 C5:.5 B4 A4:1 A4 A4 D5:1 F5:.5 E5 D5 C5 C5:1 B4 G4:.5 G4 C5:1.5 D5:.5 E5 F5 G5:2 C5:.5 D5 E5:1.5 F5:.5 D5:1 C5:2";
  const BROWN_A="G4:.75 G4:.25 G4:.75 F4:.25 E4:.75 G4:.25 C5:.75 D5:.25 E5:.75 E5:.25 E5:.75 D5:.25 C5:1 C5:.75 B4:.25 A4:.75 A4:.25 A4:.75 B4:.25 C5:.75 B4:.25 C5:.75 A4:.25 G4:.75 A4:.25 G4:.75 E4:.25 G4:1 G4:.75 G4:.25 G4:.75 G4:.25 G4:.75 F4:.25 E4:.75 G4:.25 C5:.75 D5:.25 E5:.75 E5:.25 E5:.75 D5:.25 C5:1 C5:1 D5:1 D5 C5 B4 C5:3";
  const BROWN_B="G4:1.5 F4:.5 E4:.75 G4:.25 C5:.75 D5:.25 E5:2 C5:2 A4:1.5 B4:.5 C5:.75 B4:.25 C5:.75 A4:.25 G4:2 E4:2 G4:1.5 F4:.5 E4:.75 G4:.25 C5:.75 D5:.25 E5:2 C5:1 C5:.75 C5:.25 D5:1 D5 C5 B4 C5:3";

  const MORCEAUX={
    menu(){const a=["C9","Am7","FM7","G9","C9","Em7","FM7","G9"],L=32;
      return{bpm:66,L,rev:.45,n:[...tenu("nappe",1,a,4,3),...voix("cloche",.8,lire("E5:1.5 G5:.5 C6:2 B5:1.5 A5:.5 E5:2 A5:1 G5 E5 C5 D5:3 R:1 E5:1.5 G5:.5 C6:2 D6:1 B5 G5:2 A5:1.5 G5:.5 F5:1 E5 D5:3 R:1")),...a.flatMap((x,k)=>[[k*4,3,acc(x,2).r,"contrebasse",.5],[k*4+2.5,1,acc(x,2).r+7,"contrebasse",.3]])]}},
    revolution(){const L=68,m=lire(YANKEE,4),m2=lire(YANKEE,36);
      const tamb=bat("tambour","x.oox.o.x.ooxxo.",L,.25,.8);
      const ac=["C","C","C","G","C","F","G","C","F","F","C","G","F","F","G","C"];
      return{bpm:108,L,rev:.2,n:[...voix("fifre",.9,m),...voix("fifre",.8,m2.map(([t,d,x])=>[t,d,x+12])),...voix("violon",.5,m2.map(([t,d,x])=>[t,d,x-12])),...tamb,...bat("timbale","x...",L,.5,.45),...[4,36].flatMap(t0=>ac.flatMap((x,k)=>[[t0+k*2,.5,acc(x,3).r,"contrebasse",.45],[t0+k*2+1,.5,acc(x,3).r+7-12,"contrebasse",.35]]))]}},
    republic(){const ph=lire(MENUET+" F#4:1 G4:.5 A4 B4 G4 A4:3"),ph2=lire(MENUET+" A4:1 B4:.5 A4 G4 F#4 G4:3",24);
      const b=["G","G","C","G","Am","G","D","D","G","G","C","G","Am","G","D","G"];const L=96;
      const bas=t0=>b.flatMap((x,k)=>{const c=acc(x,2);return[[t0+k*3,1,c.r+12,"clavecin",.5],[t0+k*3+1,1,c.n[1]+12,"clavecin",.35],[t0+k*3+2,1,c.n[2]+12,"clavecin",.35]]});
      const A=[...ph,...ph2];return{bpm:104,L,rev:.25,n:[...voix("clavecin",1,A),...bas(0),...voix("clavecin",.9,A.map(([t,d,m])=>[t+48,d,m])),...voix("violon",.55,A.map(([t,d,m])=>[t+48,d,m])),...bas(48),...b.flatMap((x,k)=>acc(x,3).n.map(m=>[48+k*3,3,m,"cordes",.5]))]}},
    anthem(){const a=lire(HYMNE_A,2),b=lire(HYMNE_A,26),c=lire(HYMNE_B,50);const L=99;
      const ac=["C","C","C","G","C","G","C","C","C","C","C","G","C","G","C","C","C","C","G","G","C","G","C","G","C","F","Dm","G","C","C","G","C"];
      return{bpm:88,L,rev:.35,n:[...voix("piano",1,a),...voix("violon",.75,b),...voix("piano",.5,b),...voix("violon",.85,c),...voix("piano",.55,c),...ac.flatMap((x,k)=>{const q=acc(x,2),t=3+k*3;return[[t,1,q.r+12,"contrebasse",.5],[t+1,1,q.n[1]+12,"guitare",.35],[t+1,1,q.n[2]+12,"guitare",.35],[t+2,1,q.n[1]+12,"guitare",.3],[t+2,1,q.n[2]+12,"guitare",.3]]}),...ac.slice(8).flatMap((x,k)=>acc(x,3).n.map(m=>[27+k*3,3,m,"cordes",.45]))]}},
    frontier(){const ac=["Dm","C","Bb","F","Gm","Dm","A","Dm"],L=64;
      const g=[0,32].flatMap(t0=>ac.flatMap((x,k)=>{const q=acc(x,2),n=[q.r,q.n[2],q.r+12,q.n[1]+12,q.n[2]+12,q.n[1]+12,q.r+12,q.n[2]];return n.map((m,i)=>[t0+k*4+i*.5,.5,m,"guitare",i?.55:.85])}));
      const m=lire("A4:1.5 D5:.5 F5:1 E5 E5:1.5 D5:.5 C5:2 D5:1.5 C5:.5 Bb4:1 F4 A4:3 R:1 Bb4:1.5 A4:.5 G4:1 Bb4 A4 D5 F5:2 E5:1.5 D5:.5 C#5:1 E5 D5:3 R:1");
      const m2=lire("D5:1.5 E5:.5 F5:1 A5 G5:1.5 F5:.5 E5:1 C5 D5:1 F5 Bb4:2 C5:1.5 Bb4:.5 A4:2 G4:1 Bb4 D5 G5 F5:1.5 E5:.5 D5:2 C#5:1 E5 A4 C#5 D5:3 R:1",32);
      return{bpm:80,L,rev:.35,n:[...g,...voix("harmonica",.9,m),...voix("violon",.8,m2),...voix("harmonica",.35,m2.map(([t,d,x])=>[t,d,x-12])),...bat("tambour","o..o..o.",L,.5,.22)]}},
    civilwar(){const a=lire(BROWN_A,3),b=lire(BROWN_B,36);const L=68;
      const ac=["C","C","F","C","C","Am","Dm","C","C","C","F","C","C","Am","Dm","C"];
      return{bpm:76,L,rev:.5,n:[...voix("violon",.85,a),...voix("cordes",1.5,b),...voix("violon",.7,b),...voix("piano",.3,b.map(([t,d,m])=>[t,d,m-12])),...ac.flatMap((x,k)=>acc(x,3).n.map(m=>[4+k*4,4,m-(m>58?12:0),"cordes",.65])),...ac.map((x,k)=>[4+k*4,4,acc(x,2).r,"contrebasse",.55]),...bat("tambour","x...x...x.ooxooo",L,.25,.4),...bat("timbale","x.......",L,.5,.6)]}},
    seventies(){const ac=["Em7","A7","Em7","A7","CM7","Bm7","Am7","B7"],L=64,T=[0,32];
      return{bpm:98,L,rev:.2,n:[...T.flatMap(t0=>ac.flatMap((x,k)=>{const q=acc(x,1),t=t0+k*4;return[...[[0,0],[.75,0],[1.5,12],[2.25,7],[2.75,10],[3.5,7]].map(([d,i])=>[t+d,.4,q.r+12+i,"basse",.85]),...[.5,1.75,2.5,3.25].flatMap(d=>acc(x,3).n.map(m=>[t+d,.35,m+(m<55?12:0),"rhodes",.5]))]})),
        ...bat("grosse","x......x..x.....",L,.25,.9),...bat("caisse","....x..o....x..o",L,.25,.8),...bat("charley","xoxoxoxoxoxoxoxx",L,.25,1),...bat("wah","..x..x.x..x.x.x.",32,.25,.5,32).map(n=>[n[0],n[1],64,n[3],n[4]]),
        ...voix("cordes",1.1,lire("B4:2 D5:1 E5 C#5:3 R:1 B4:2 G4:1 B4 A4:4 E5:2 D5:1 B4 D5:2 A4 C5 E5:1 C5 D#5:4",32)),...voix("fifre",.35,lire("B4:.5 D5 E5 G5 E5:1 D5:1 R:4 B4:.5 D5 E5 B5 A5:1 G5:1 R:4 E5:.5 G5 B5 G5 E5:2 D5:.5 F#5 A5 F#5 D5:2 C5:.5 E5 G5 E5 C5:1 A4:1 B4:3 R:1"))]}},
    eighties(){const ac=["Am","F","C","G"],L=64;
      const all=Array.from({length:16},(_,k)=>ac[k%4]);
      return{bpm:112,L,rev:.35,n:[...all.flatMap((x,k)=>{const b=acc(x,1).r+12,q=acc(x,3).n,t=k*4;return[...Array.from({length:8},(_,i)=>[t+i*.5,.45,b+(i%2?12:0),"basse",.7]),...Array.from({length:16},(_,i)=>[t+i*.25,.2,[...q,q[0]+12][[0,1,2,3,2,1,2,3][i%8]]+12,"arpege",.75]),...q.map(m=>[t,4,m,"synthe",.42])]}),
        ...bat("grosse","x...",L,.25,.95),...bat("clap","....x.......x...",L,.25,1),...bat("charley","..x.",L,.25,1.3),...voix("synthe",1.5,lire("E5:1.5 D5:.5 C5:1 A4 C5:1.5 A4:.5 F4:1 A4 G4 C5 E5:1.5 D5:.5 D5:3 R:1 E5:1.5 G5:.5 E5:1 C5 F5:1.5 E5:.5 C5:2 E5:1 D5 C5 G4 B4:2 D5 E5:1.5 D5:.5 C5:1 A4 A5:1.5 G5:.5 F5:2 G5:1 E5 C5 E5 D5:3 R:1",16))]}},
    nineties(){const ac=["Dm9","Gm9","BbM7","A7"],L=32;const sw=(l)=>l.map(n=>{const q=Math.round((n[0]%1)*4);return q%2?[n[0]+.07,...n.slice(1)]:n});
      return{bpm:88,L,rev:.3,n:[...[0,16].flatMap(t0=>ac.flatMap((x,k)=>{const b=acc(x,1).r+12,t=t0+k*4;return[...acc(x,3).n.map(m=>[t,3.6,m,"rhodes",.45]),[t,1.3,b,"basse",.9],[t+1.75,.4,b,"basse",.7],[t+2.5,.9,b+7,"basse",.7]]})),
        ...voix("piano",.75,lire("A4:.5 F4 D4:1 E4:.5 F4 A4:1 Bb4:.5 G4 D4:1 F4:.5 G4 Bb4:1 A4:.5 F4 D4:1 C5 Bb4 C#5:.5 A4 G4:1 E4:2 D5:.5 A4 F4:1 E4:.5 F4 A4:1 D5:.5 Bb4 G4:1 F4:.5 G4 Bb4:1 F5:.5 D5 C5:1 A4 Bb4 A4:3 R:1")),
        ...voix("cordes",.9,lire("A4:4 Bb4 D5 C#5",16)),...sw(bat("grosse","x......x.xx.....",L,.25,1)),...sw(bat("caisse","....x.......x..o",L,.25,.95)),...sw(bat("charley","x.xox.x.x.xox.xo",L,.25,.9))]}},
    today(){const ac=["FM7","Am7","Dm7","BbM7"],L=64,all=Array.from({length:16},(_,k)=>ac[k%4]);
      return{bpm:104,L,rev:.45,n:[...all.flatMap((x,k)=>{const q=acc(x,3).n,b=acc(x,1).r+12,t=k*4;return[...q.map(m=>[t,3.8,m,"nappe",1]),[t,1.4,b,"basse",.7],[t+1.5,.9,b,"basse",.6],[t+2.75,1,b+12,"basse",.5],...[0,.75,1.5,2.25,3,3.5].map((d,i)=>[t+d,.3,q[[0,2,3,1,2,3][i]]+12,"cloche",.55])]}),
        ...bat("grosse","x.....x...x.....",L,.25,.85),...bat("clap","....x.......x...",48,.25,.7,16),...bat("charley","..xo..x...xo.xx.",48,.25,1.1,16),...voix("piano",.7,lire("C5:1.5 A4:.5 G4:1 A4 E5:1.5 D5:.5 C5:2 D5:1 F5 E5 C5 D5:3 R:1 C5:1.5 F5:.5 E5:1 C5 G5:1.5 E5:.5 C5:2 A5:1 F5 E5 D5 C5:3 R:1",32))]}}
  };

  /* ── rendu et lecture ── */
  async function rendre(nom,taux=32000){
    const M=MORCEAUX[nom](),b=60/M.bpm,T=M.L*b,queue=3;
    const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;
    const c=new C(1,Math.ceil((T+queue)*taux),taux);
    const S={c,bruit:c.createBuffer(1,taux*2,taux)};{const d=S.bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
    const bus=c.createGain();bus.gain.value=.8;const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;bus.connect(comp);comp.connect(c.destination);
    S.o=c.createGain();S.sec=bus;S.o.connect(bus);
    const ir=c.createBuffer(1,taux*1.8,taux);{const d=ir.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}
    const rev=c.createConvolver();rev.buffer=ir;const g=c.createGain();g.gain.value=M.rev;S.o.connect(rev);rev.connect(g);g.connect(bus);
    for(const[t,d,m,i,v]of M.n)INS[i](S,t*b+.005,d*b,m,v);
    const R=c.startRendering(),brut=(await(R||new Promise(ok=>c.oncomplete=e=>ok(e.renderedBuffer)))).getChannelData(0);
    // la fin qui résonne est remise au début : la boucle ne s'entend pas
    const n=Math.round(T*taux),son=new Float32Array(brut.subarray(0,n));for(let i=n;i<brut.length&&i-n<n;i++)son[i-n]+=brut[i];
    let max=0;for(const x of son)max=Math.max(max,Math.abs(x));if(max)for(let i=0;i<n;i++)son[i]*=.85/max;
    return{son,taux};
  }
  return{noms:Object.keys(MORCEAUX),rendre,MORCEAUX};
})();
