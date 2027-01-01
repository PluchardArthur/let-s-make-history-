// The 3D globe: drag to spin, pinch or scroll to zoom, tap a country.
const GLOBE=(()=>{
  const PAYS=topojson.feature(WORLD,WORLD.objects.countries).features;
  const TERRE=topojson.feature(WORLD,WORLD.objects.land);
  const FRONTIERES=topojson.mesh(WORLD,WORLD.objects.countries,(a,b)=>a!==b);
  const GRILLE=d3.geoGraticule().step([20,20])();
  // chaque nuage : plusieurs bulles réunies en une seule forme
  const NUAGES={type:"GeometryCollection",geometries:[[-150,24,1],[-52,-26,1.1],[-28,44,.9],[24,-38,1],[76,-10,1.1],[100,58,.9],[158,30,1],[-172,-36,1],[-104,-50,.9],[14,16,.7],[-95,8,.7]]
    .flatMap(([x,y,e])=>[[0,0,6.5],[7,1.5,5],[-7,.5,4.5],[12.5,-.5,3.4],[-12,-1,3],[3,4,4.4]].map(([a,b,r])=>d3.geoCircle().center([x+a*e/Math.cos(y*Math.PI/180),y+b*e]).radius(r*e).precision(15)()))};
  const ETOILES=Array.from({length:90},(_,i)=>[(i*.618034)%1,(i*.381966+i*i*.013)%1,.6+i%3*.5,i%5]);
  const calme=matchMedia("(prefers-reduced-motion:reduce)");
  let cv,g,W=0,H=0,CX=0,CY=0,place=0,dpr=1,R=100,rot=[60,-18],vit=.12,zoom=1,but=null,raf=0,choisi=null,pays=new Map,auClic=()=>{},touche=false,t0=0,lent=16,qualite=2;
  const sol=d3.geoOrthographic().clipAngle(90), haut=d3.geoOrthographic().clipAngle(90), ciel=d3.geoOrthographic().clipAngle(90);
  const angle=(a,b)=>((a-b+540)%360)-180;
  const point=(ll,alt)=>{ // position d'un point en altitude, et s'il est devant
    const c=d3.geoRotation(rot)(ll).map(v=>v*Math.PI/180),x=Math.cos(c[1])*Math.sin(c[0]),y=-Math.sin(c[1]),z=Math.cos(c[1])*Math.cos(c[0]);
    return[CX+x*R*alt,CY+y*R*alt,z];
  };
  function taille(){
    const b=cv.getBoundingClientRect();if(!b.width)return;
    dpr=Math.min(qualite,devicePixelRatio||1);W=b.width;H=b.height;
    // le globe se centre dans sa zone ; le canevas, lui, peut déborder pour le halo et les étoiles
    const z=cv.parentElement.getBoundingClientRect();CX=z.left+z.width/2-b.left;CY=z.top+z.height/2-b.top;place=Math.min(z.width,z.height);cv.width=W*dpr;cv.height=H*dpr;
  }
  function dessin(t){
    raf=0;if(!cv?.isConnected)return;
    const dt=Math.min(50,t-(t0||t));t0=t;
    if(but){const k=1-Math.pow(.004,dt/700),dx=angle(but[0],rot[0]),dy=but[1]-rot[1];rot=[rot[0]+dx*k,rot[1]+dy*k];zoom+=(but[2]-zoom)*k;if(Math.abs(dx)+Math.abs(dy)<.05&&Math.abs(but[2]-zoom)<.003)but=null}
    else if(!touche){rot[0]+=vit*dt/16;vit+=((choisi||calme.matches?0:.12)-vit)*.03}
    R=place*.45*zoom;
    // appareil lent : on dessine un peu moins fin
    if(dt){lent=lent*.95+dt*.05;if(lent>30&&dpr>1.2){lent=16;qualite=Math.max(1.2,dpr*.75);taille()}}
    for(const[p,k]of[[sol,1],[haut,1.022],[ciel,1.06]])p.rotate(rot).translate([CX,CY]).scale(R*k);
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    for(const[x,y,r,k]of ETOILES){g.globalAlpha=.35+.45*Math.abs(Math.sin(t/900+k*1.3));g.fillStyle="#fff";g.beginPath();g.arc(x*W,y*H,r,0,7);g.fill()}
    g.globalAlpha=1;
    const rond=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7)};
    let d=g.createRadialGradient(CX,CY,R*.96,CX,CY,R*1.17);d.addColorStop(0,"rgba(255,226,180,.75)");d.addColorStop(1,"rgba(255,226,180,0)");g.fillStyle=d;rond(CX,CY,R*1.17);g.fill();
    d=g.createRadialGradient(CX-R*.38,CY-R*.42,R*.1,CX,CY,R*1.02);d.addColorStop(0,"#5fb0da");d.addColorStop(.6,"#2c78b4");d.addColorStop(1,"#1a4c86");g.fillStyle=d;rond(CX,CY,R);g.fill();
    const trace=(p,o)=>{g.beginPath();d3.geoPath(p,g)(o)};
    g.strokeStyle="rgba(255,255,255,.13)";g.lineWidth=1;trace(sol,GRILLE);g.stroke();
    // relief : une tranche sombre au sol, la terre claire un peu plus haut
    g.fillStyle="rgba(8,30,66,.35)";g.save();g.translate(R*.018,R*.026);trace(sol,TERRE);g.fill();g.restore();
    g.fillStyle="#a8743f";trace(sol,TERRE);g.fill();g.strokeStyle="#a8743f";g.lineWidth=R*.02;g.lineJoin="round";g.stroke();
    g.fillStyle="#f4dcae";trace(haut,TERRE);g.fill();
    for(const f of PAYS){const joue=pays.has(f.id),sel=f===choisi;if(!joue&&!sel)continue;g.fillStyle=joue?"#ffc93c":"#fff4dc";trace(haut,f);g.fill()}
    g.strokeStyle="rgba(120,74,36,.42)";g.lineWidth=.8;trace(haut,FRONTIERES);g.stroke();
    if(choisi){g.strokeStyle="#a8202c";g.lineWidth=2.5;trace(haut,choisi);g.stroke()}
    // nuages et leur ombre
    const cr=[rot[0]+(calme.matches?0:t/420),rot[1]];
    ciel.rotate(cr);const o=d3.geoOrthographic().clipAngle(90).rotate(cr).translate([CX+R*.03,CY+R*.045]).scale(R);
    g.fillStyle="rgba(20,40,80,.13)";trace(o,NUAGES);g.fill("nonzero");
    g.fillStyle="rgba(255,255,255,.72)";trace(ciel,NUAGES);g.fill("nonzero");
    // lumière et nuit
    d=g.createRadialGradient(CX-R*.45,CY-R*.5,R*.25,CX-R*.2,CY-R*.2,R*1.45);d.addColorStop(0,"rgba(255,248,220,.26)");d.addColorStop(.42,"rgba(255,248,220,0)");d.addColorStop(.72,"rgba(18,10,48,.16)");d.addColorStop(1,"rgba(18,10,48,.68)");g.fillStyle=d;rond(CX,CY,R*1.025);g.fill();
    // épingles plantées dans le globe
    for(const[,p]of pays){
      const a=point(p.centre,1.02),saut=1.2+(calme.matches?0:.02*Math.sin(t/420)),b=point(p.centre,saut);p.ecran=null;
      if(a[2]<-.02)continue;
      const e=Math.max(.7,Math.min(1.15,R/190));
      g.fillStyle="rgba(20,10,40,.3)";g.beginPath();g.ellipse(a[0]+5*e,a[1]+3*e,10*e,5*e,.3,0,7);g.fill();
      g.strokeStyle="#5a1219";g.lineWidth=4*e;g.lineCap="round";g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
      const r=17*e;g.fillStyle="#a8202c";rond(b[0],b[1],r);g.fill();g.fillStyle="rgba(0,0,0,.16)";g.beginPath();g.arc(b[0],b[1],r,-.9,2.3);g.fill();
      g.strokeStyle="#fff";g.lineWidth=3*e;rond(b[0],b[1],r);g.stroke();
      g.fillStyle="#fff";g.font=`700 ${18*e}px "Libre Franklin",system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(p.n,b[0],b[1]+1);
      p.ecran=[b[0],b[1],r];
    }
    if(!calme.matches||but||touche)demande();
  }
  const demande=()=>{raf||=requestAnimationFrame(dessin)};
  function viser(f){const c=pays.get(f.id)?.centre||d3.geoCentroid(f);but=[-c[0],Math.max(-60,Math.min(60,-c[1]))*.85,1.22];vit=0;demande()}
  function toucher(x,y){
    for(const[id,p]of pays)if(p.ecran&&Math.hypot(x-p.ecran[0],y-p.ecran[1])<p.ecran[2]+12)return auClic(PAYS.find(f=>f.id===id));
    if(Math.hypot(x-CX,y-CY)>R*1.02)return auClic(null);
    const ll=haut.invert([x,y]);auClic(ll&&PAYS.find(f=>d3.geoContains(f,ll))||null);
  }
  const doigts=new Map;let ecart=0,bouge=0;
  function gestes(){
    const xy=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);doigts.set(e.pointerId,xy(e));touche=true;but=null;if(doigts.size===1)bouge=0;else{const[a,b]=[...doigts.values()];ecart=Math.hypot(a[0]-b[0],a[1]-b[1]);bouge=99}demande()};
    cv.onpointermove=e=>{const a=doigts.get(e.pointerId);if(!a)return;const b=xy(e),dx=b[0]-a[0],dy=b[1]-a[1];doigts.set(e.pointerId,b);
      if(doigts.size===2){const[p,q]=[...doigts.values()],n=Math.hypot(p[0]-q[0],p[1]-q[1]);zoom=Math.max(.8,Math.min(3,zoom*n/(ecart||n)));ecart=n}
      else{bouge+=Math.abs(dx)+Math.abs(dy);if(bouge<7)return;const k=57.3/R;rot=[rot[0]+dx*k,Math.max(-80,Math.min(80,rot[1]-dy*k))];vit=dx*k*.8}
      demande()};
    const fin=e=>{const a=doigts.get(e.pointerId);if(!a)return;doigts.delete(e.pointerId);if(doigts.size)return;touche=false;if(e.type==="pointerup"&&bouge<7)toucher(...a);demande()};
    cv.onpointerup=fin;cv.onpointercancel=fin;
    cv.onwheel=e=>{e.preventDefault();but=null;zoom=Math.max(.8,Math.min(3,zoom*Math.exp(-e.deltaY*.0015)));demande()};
    cv.onkeydown=e=>{const k={ArrowLeft:[12,0],ArrowRight:[-12,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(!k)return;e.preventDefault();but=[rot[0]+k[0],Math.max(-80,Math.min(80,rot[1]+k[1])),zoom];demande()};
  }
  let ro;
  return{
    // lieux : [{id, centre:[lon,lat], n: nombre d'histoires}]
    monter(canvas,lieux,clic){cv=canvas;g=cv.getContext("2d");pays=new Map(lieux.map(l=>[l.id,l]));auClic=clic;taille();gestes();ro?.disconnect();ro=new ResizeObserver(()=>{taille();demande()});ro.observe(cv);ro.observe(cv.parentElement);t0=0;demande()},
    choisir(id){choisi=id?PAYS.find(f=>f.id===id)||null:null;if(choisi)viser(choisi);else{but=[rot[0],-18,1];demande()}},
    choisirForme(f){choisi=f;if(f)viser(f);else{but=[rot[0],-18,1];demande()}},
    pays:PAYS
  };
})();
