// Personnages et décors dessinés en SVG, à partir de quelques réglages.
const GENS = {
  delegue:{peau:"#eebf9c",tete:"perruque",poil:"#eceaf0",habit:"#2f4f86",gilet:"#e8c65a"},
  officier:{peau:"#e3a983",tete:"tricorne",poil:"#5a3a2a",habit:"#25437c",gilet:"#f1e4c8",galon:"#f2c84b"},
  general:{peau:"#f0c3a2",tete:"perruque",poil:"#f5f2f2",habit:"#f2efe9",gilet:"#2a59a8",galon:"#f2c84b"},
  emissaire:{peau:"#f0c3a2",tete:"chignon",poil:"#7a3b22",habit:"#c43a4c",gilet:"#f5dfd3",femme:1},
  fermier:{peau:"#cf9169",tete:"chapeau",poil:"#8a5a30",habit:"#8c6a3f",gilet:"#e9dcc0",barbe:"barbe"},
  imprimeuse:{peau:"#dba37c",tete:"bonnet",poil:"#3b2a26",habit:"#4a6f8f",gilet:"#f3eee6",femme:1},
  imprimeur:{peau:"#e3a983",tete:"court",poil:"#b0642d",habit:"#5d4a6e",gilet:"#f3eee6",barbe:"favoris"},
  commis:{peau:"#eebf9c",tete:"court",poil:"#2c2422",habit:"#3f3a52",gilet:"#d9573f",lunettes:1},
  bourgeoise:{peau:"#eebf9c",tete:"chignon",poil:"#33262a",habit:"#6b3f86",gilet:"#f0d7e0",femme:1},
  diplomate:{peau:"#e3b08b",tete:"court",poil:"#4b3326",habit:"#1e2f4f",gilet:"#f4f1ea",galon:"#f2c84b",barbe:"favoris"},
  trappeuse:{peau:"#c98a63",tete:"chapeau",poil:"#4a2d1e",habit:"#a3552c",gilet:"#e5cf9f",femme:1},
  elu:{peau:"#e3a983",tete:"court",poil:"#8f3f1e",habit:"#335c4c",gilet:"#efe0b8"},
  senateur:{peau:"#eebf9c",tete:"court",poil:"#c9c6c9",habit:"#2b2b38",gilet:"#8d2f38",barbe:"favoris"},
  cherokee:{peau:"#b5754e",tete:"long",poil:"#1d1719",habit:"#2d4a6a",gilet:"#d9a441"},
  planteur:{peau:"#eebf9c",tete:"chapeau",poil:"#d9d3cc",habit:"#efe7d6",gilet:"#a89a7c",barbe:"moustache"},
  dragon:{peau:"#d79a72",tete:"kepi",poil:"#3a261c",habit:"#28497f",gilet:"#f2c84b",galon:"#f2c84b",barbe:"moustache"},
  militante:{peau:"#eebf9c",tete:"bonnet",poil:"#b9b2b2",habit:"#27303f",gilet:"#ffffff",femme:1},
  mineur:{peau:"#cf9169",tete:"chapeau",poil:"#5c3a22",habit:"#b5362f",gilet:"#e0c08a",barbe:"barbe"},
  passeuse:{peau:"#6f4430",tete:"bonnet",poil:"#1b1414",habit:"#8c3a3a",gilet:"#e8d9b8",femme:1},
  avocat:{peau:"#5f3a2a",tete:"court",poil:"#1b1516",habit:"#26304a",gilet:"#f1ede4",barbe:"favoris"},
  soldat:{peau:"#6b4230",tete:"kepi",poil:"#171112",habit:"#2a4b86",gilet:"#f2c84b",galon:"#f2c84b"}
};
function personnage(nom){
  const g=GENS[nom], f=g.femme, omb="rgba(30,10,40,.2)", lum="rgba(255,255,255,.28)";
  const derriere={
    perruque:`<path d="M124 196q-20 64 6 92h100q26-28 6-92z" fill="${g.poil}"/><path d="M196 190h40q20 60-6 98h-34z" fill="${omb}"/>`,
    long:`<path d="M120 190q-16 80 0 130h120q16-50 0-130z" fill="${g.poil}"/>`,
    chignon:`<circle cx="180" cy="116" r="30" fill="${g.poil}"/><path d="M118 200q-6-76 62-76t62 76l-6 44H124z" fill="${g.poil}"/>`,
    bonnet:`<path d="M106 226q-16-118 74-118t74 118q-10 34-34 46h-80q-24-12-34-46z" fill="#f7f3ee"/><path d="M186 108q84 4 68 118-10 34-34 46h-34z" fill="${omb}"/>`,
    chapeau:f?`<path d="M122 190q-14 70 4 110h108q18-40 4-110z" fill="${g.poil}"/>`:""
  }[g.tete]||"";
  const devant={
    perruque:`<path d="M124 204q-6-78 56-78t56 78q-8-38-30-44-26 8-52 0-22 6-30 44z" fill="${g.poil}"/><g fill="${g.poil}"><ellipse cx="121" cy="214" rx="15" ry="10"/><ellipse cx="121" cy="233" rx="14" ry="9"/><ellipse cx="239" cy="214" rx="15" ry="10"/><ellipse cx="239" cy="233" rx="14" ry="9"/></g>`,
    long:`<path d="M122 214q-8-90 58-90t58 90q-8-46-58-60-50 14-58 60z" fill="${g.poil}"/>`,
    court:`<path d="M124 206q-16-88 60-86 66 2 52 86-6-30-22-42-34 8-62-8-22 14-28 50z" fill="${g.poil}"/>`,
    chignon:`<path d="M122 214q-4-84 58-84t58 84q-10-44-58-58-48 14-58 58z" fill="${g.poil}"/>`,
    bonnet:`<path d="M126 196q6-50 54-50t54 50q-20-28-54-28t-54 28z" fill="${g.poil}"/><path d="M116 190q8-66 64-66t64 66q-22-38-64-38t-64 38z" fill="#fffdf9"/>`,
    tricorne:`<path d="M124 204q-2-40 14-50h84q16 10 14 50-8-24-18-30h-76q-10 6-18 30z" fill="${g.poil}"/><path d="M84 168q30-62 96-66 66 4 96 66-46-26-96-26t-96 26z" fill="#211c2b"/><path d="M84 168q46-32 96-32t96 32" fill="none" stroke="${g.galon||"#eee"}" stroke-width="5"/>`,
    chapeau:`<path d="M128 198l6-36h92l6 36q-10-16-20-20h-64q-10 4-20 20z" fill="${g.poil}"/><path d="M134 164q0-64 46-60t46 60z" fill="#6a4628"/><path d="M180 104q46-4 46 60h-36z" fill="${omb}"/><path d="M76 168q104-34 208 0-50 20-104 20T76 168z" fill="#7d5533"/><path d="M134 158q46 12 92 0v-12q-46 10-92 0z" fill="#2e1d1a"/>`,
    kepi:`<path d="M126 200l4-34h100l4 34q-10-16-18-20h-72q-10 4-18 20z" fill="${g.poil}"/><path d="M130 168l8-54q42-16 84 0l8 54q-50-16-100 0z" fill="#1f3766"/><path d="M130 168q50-16 100 0l6 12q-56-16-112 0z" fill="#14141c"/><path d="M134 146q46-14 92 0" fill="none" stroke="${g.galon}" stroke-width="6"/>`
  }[g.tete];
  const barbe={
    barbe:`<path d="M126 222q2 74 54 78 52-4 54-78-10 22-32 18-22-8-44 0-22 4-32-18z" fill="${g.poil}"/><path d="M164 256q16 8 32 0" stroke="#7a2f2c" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    favoris:`<path d="M124 200q-2 46 20 62l2-34zM236 200q2 46-20 62l-2-34z" fill="${g.poil}"/>`,
    moustache:`<path d="M148 252q16-18 32-8 16-10 32 8-18 2-32-2-14 4-32 2z" fill="${g.poil}"/>`
  }[g.barbe]||"";
  const bouche=g.barbe==="barbe"||g.barbe==="moustache"?"":f?`<path d="M164 256q8-6 16-2 8-4 16 2-16 14-32 0z" fill="#b23b48"/>`:`<path d="M162 258q18 8 36-2" stroke="#8a3a36" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const oeil=x=>`<ellipse cx="${x}" cy="212" rx="8" ry="9" fill="#fff"/><circle cx="${x+1.5}" cy="213" r="5.5" fill="#241a26"/><circle cx="${x+3.5}" cy="210.500" r="1.800" fill="#fff"/><path d="M${x-13} ${f?196:194}q13-9 26 0" stroke="${/^#(e|f|d|c|b9)/.test(g.poil)?"#8b8088":g.poil}" stroke-width="${f?4:7}" fill="none" stroke-linecap="round"/>`;
  return `${derriere}
  <path d="M28 460q0-118 92-132h120q92 14 92 132z" fill="${g.habit}"/>
  <path d="M206 328h34q92 14 92 132H236z" fill="${omb}"/>
  <path d="M28 460q0-118 92-132" stroke="${lum}" stroke-width="6" fill="none"/>
  <path d="M136 326h88l-28 134h-32z" fill="${g.gilet}"/>
  <path d="M152 270h56v52q-28 34-56 0z" fill="${g.peau}"/><path d="M152 284q28 30 56 0v24q-30 20-56 0z" fill="${omb}"/>
  ${f?`<path d="M120 328q34 52 60 54 26-2 60-54l-28-8q-32 36-64 0z" fill="#fffaf3"/>`:`<path d="M146 314q34 24 68 0l4 24-38 14-38-14z" fill="#fffdf9"/><path d="M180 346l-20 44q20 14 40 0z" fill="#fffdf9"/><path d="M182 346l18 44q-8 6-18 7z" fill="${omb}"/><path d="M128 326l-22 34 42 30-8 70h20L146 326zM232 326l22 34-42 30 8 70h-20l14-134z" fill="${g.habit}" stroke="${omb}" stroke-width="2"/>`}
  ${g.galon?`<g fill="${g.galon}"><path d="M46 372q20-34 62-38l6 16q-40 4-58 34zM314 372q-20-34-62-38l-6 16q40 4 58 34z"/><circle cx="122" cy="410" r="6"/><circle cx="238" cy="410" r="6"/><circle cx="126" cy="440" r="6"/><circle cx="234" cy="440" r="6"/></g>`:""}
  <ellipse cx="124" cy="220" rx="10" ry="16" fill="${g.peau}"/><ellipse cx="236" cy="220" rx="10" ry="16" fill="${g.peau}"/>
  <path d="M126 192q0-54 54-54t54 54q4 66-26 88-28 20-56 0-30-22-26-88z" fill="${g.peau}"/>
  <path d="M204 142q32 10 30 50 4 66-26 88-12 9-26 10 40-50 22-148z" fill="${omb}"/>
  ${oeil(156)}${oeil(204)}<path d="M180 214q12 22 2 26-6 2-10-1" stroke="rgba(90,30,30,.45)" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${f?`<circle cx="144" cy="236" r="9" fill="rgba(220,70,70,.22)"/><circle cx="216" cy="236" r="9" fill="rgba(220,70,70,.22)"/>`:""}
  ${bouche}${barbe}${devant}
  ${g.lunettes?`<g fill="none" stroke="#2b2530" stroke-width="4"><circle cx="156" cy="212" r="17"/><circle cx="204" cy="212" r="17"/><path d="M173 210q7-5 14 0"/></g>`:""}`;
}
function decor(s,ch){
  const L=ch.loin,S=ch.sol, n=s==="nuit", N=s==="neige";
  const maison=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${S}"/><path d="M${x-6} ${y}l${w/2+6}-34 ${w/2+6} 34z" fill="${S}"/><path d="M${x+w/2} ${y-34}l${w/2+6} 34v0h-6v${h}h-${w/2}z" fill="rgba(0,0,0,.14)"/>`+[0,1].map(i=>`<rect x="${x+12+i*(w-36)}" y="${y+18}" width="12" height="18" fill="#ffe2a0"/>`).join("");
  const D={
    ville:`<path d="M0 250h46v-50h30v34h40v-60h20v76h80v-40h34v24h50v-60h60v280H0z" fill="${L}"/><path d="M150 174v-62h10l8-44 8 44h10v62z" transform="translate(140 0)" fill="${L}"/>${maison(4,246,82,200)}${maison(268,232,88,210)}`,
    capitole:`<g fill="${L}"><path d="M0 250h360v200H0z"/><path d="M128 190a52 56 0 0 1 104 0z"/><path d="M174 116h12v24h-12z"/><path d="M122 190h116v60H122z"/></g><path d="M180 134a52 56 0 0 1 52 56h6v60h-58z" fill="rgba(0,0,0,.1)"/><g fill="rgba(255,255,255,.3)">${[8,34,60,86,262,288,314,340].map(x=>`<path d="M${x} 262h10v110h-10z"/>`).join("")}</g><path d="M0 250h360v8H0z" fill="rgba(255,255,255,.35)"/>`,
    port:`<path d="M0 262h360v200H0z" fill="${L}"/><path d="M0 300q40-10 80 0t80 0 80 0 80 0 80 0v160H0z" fill="${S}"/><g transform="translate(-10 0)"><path d="M14 270h104l-14 34H32z" fill="#4a2b25"/><path d="M62 130h5v142h-5z" fill="#4a2b25"/><path d="M70 140q44 24 4 60zM70 206q54 24 4 58zM58 150q-34 22-4 50zM58 206q-46 26-4 58z" fill="#fff6e6"/></g><g transform="translate(262 40) scale(.8)"><path d="M14 270h104l-14 34H32z" fill="${S}"/><path d="M62 130h5v142h-5z" fill="${S}"/><path d="M70 140q44 24 4 60zM70 206q54 24 4 58zM58 150q-34 22-4 50zM58 206q-46 26-4 58z" fill="rgba(255,255,255,.7)"/></g>`,
    plaine:`<path d="M0 270q90-40 190-16t170-10v220H0z" fill="${L}"/><path d="M0 310q120-34 360 4v150H0z" fill="${S}"/><g stroke="#e9b64d" stroke-width="5" stroke-linecap="round">${Array.from({length:19},(_,i)=>`<path d="M${i*20+2} 340l${i%3*4-4}-${30+i%4*9}"/>`).join("")}</g>${maison(286,262,56,60)}`,
    montagne:`<path d="M0 270L70 150l46 66 66-120 74 122 42-58 62 110v200H0z" fill="${L}"/><path d="M182 96l74 122 42 52H200z" fill="rgba(0,0,0,.1)"/><path d="M182 96l-26 48 18-8 10 14 12-12 16 8z" fill="#fff"/><path d="M0 320q100-40 360-6v150H0z" fill="${S}"/><g fill="${S}">${[14,48,300,336].map((x,i)=>`<path d="M${x} ${226+i%2*26}l26 106h-52z"/>`).join("")}</g>`,
    neige:`<path d="M0 262q80-34 180-14t180-16v230H0z" fill="${L}"/><path d="M0 296h360v160H0z" fill="#dfeefa"/><path d="M0 306l60-8 44 14 70-12 80 14 106-12v20l-90 8-90-10-100 12-80-10z" fill="#fff"/><g fill="#fff">${Array.from({length:26},(_,i)=>`<circle cx="${i*67%360}" cy="${i*41%290}" r="${2+i%3}"/>`).join("")}</g>`,
    bureau:`<path d="M0 0h360v460H0z" fill="${L}"/><path d="M214 30h120v210H214z" fill="${ch.ciel[1]}"/><path d="M214 30h120v210H214zM274 30v210M214 100h120M214 170h120" fill="none" stroke="#fff8ec" stroke-width="8"/><path d="M200 16h26v250h-26zM322 16h38v250h-38z" fill="${ch.fond}"/><path d="M0 60h120v10H0zM0 130h120v10H0zM0 200h120v10H0z" fill="${S}"/>${[0,1,2].map(r=>[6,20,37,50,66,79,95].map((x,i)=>`<rect x="${x}" y="${60+r*70-34-(i*7+r*5)%14}" width="12" height="${34+(i*7+r*5)%14}" fill="${["#a8202c","#1d4a9a","#e9b64d","#fff1da"][(i+r)%4]}"/>`).join("")).join("")}<path d="M0 330h360v130H0z" fill="${S}"/>`
  };
  const ciel=n?["#1d1738","#5b3355"]:N?["#7f9fc4","#dbe8f3"]:ch.ciel;
  const astre=n?`<circle cx="284" cy="74" r="28" fill="#fdf0cf"/><g fill="#fff">${Array.from({length:22},(_,i)=>`<circle cx="${i*83%360}" cy="${i*37%210}" r="${1+i%2}"/>`).join("")}</g>`:s==="bureau"||N?"":`<circle cx="280" cy="86" r="34" fill="#fff6dd"/>`;
  return {ciel, corps:astre+(D[n?"plaine":s]||"")};
}
let _n=0;
function carteSVG(c){
  const ch=CHAPITRES[c.c], d=decor(c.s,ch), id="ciel"+(++_n);
  return `<svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${d.ciel[0]}"/><stop offset=".65" stop-color="${d.ciel[1]}"/></linearGradient></defs><path d="M-200-200h800v900h-800z" fill="url(#${id})"/>${d.corps}<g transform="translate(0 4)">${personnage(c.p)}</g></svg>`;
}
