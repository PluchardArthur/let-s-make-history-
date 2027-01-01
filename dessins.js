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
    tricorne:`<path d="M124 204q-2-40 14-50h84q16 10 14 50-8-24-18-30h-76q-10 6-18 30z" fill="${g.poil}"/><g transform="translate(0 15)"><path d="M84 168q30-62 96-66 66 4 96 66-46-26-96-26t-96 26z" fill="#211c2b"/><path d="M84 168q46-32 96-32t96 32" fill="none" stroke="${g.galon||"#eee"}" stroke-width="5"/></g>`,
    chapeau:`<path d="M128 198l6-36h92l6 36q-10-16-20-20h-64q-10 4-20 20z" fill="${g.poil}"/><path d="M134 164q0-64 46-60t46 60z" fill="#6a4628"/><path d="M180 104q46-4 46 60h-36z" fill="${omb}"/><path d="M76 168q104-34 208 0-50 20-104 20T76 168z" fill="#7d5533"/><path d="M134 158q46 12 92 0v-12q-46 10-92 0z" fill="#2e1d1a"/>`,
    kepi:`<path d="M126 200l4-34h100l4 34q-10-16-18-20h-72q-10 4-18 20z" fill="${g.poil}"/><path d="M130 168l8-54q42-16 84 0l8 54q-50-16-100 0z" fill="#1f3766"/><path d="M130 168q50-16 100 0l6 12q-56-16-112 0z" fill="#14141c"/><path d="M134 146q46-14 92 0" fill="none" stroke="${g.galon}" stroke-width="6"/>`
  }[g.tete];
  const barbe={
    barbe:`<path d="M126 222q2 74 54 78 52-4 54-78-10 22-32 18-22-8-44 0-22 4-32-18z" fill="${g.poil}"/><path d="M164 256q16 8 32 0" stroke="#7a2f2c" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    favoris:`<path d="M124 200q-2 46 20 62l2-34zM236 200q2 46-20 62l-2-34z" fill="${g.poil}"/>`,
    moustache:`<path d="M148 252q16-18 32-8 16-10 32 8-18 2-32-2-14 4-32 2z" fill="${g.poil}"/>`
  }[g.barbe]||"";
  const bouche=g.barbe==="barbe"||g.barbe==="moustache"?"":f?`<path d="M164 256q8-6 16-2 8-4 16 2-16 14-32 0z" fill="#b23b48"/>`:`<path d="M162 258q18 8 36-2" stroke="#8a3a36" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const cl=-(Math.random()*4).toFixed(2);
  const oeil=x=>`<ellipse cx="${x}" cy="212" rx="8" ry="9" fill="#fff"/><g class="regard"><g class="cherche" style="animation-delay:${cl}s"><circle cx="${x+1.5}" cy="213" r="5.5" fill="#241a26"/><circle cx="${x+3.5}" cy="210.5" r="1.8" fill="#fff"/></g></g><ellipse class="paupiere" style="animation-delay:${cl}s" cx="${x}" cy="212" rx="9.5" ry="10.5" fill="${g.peau}"/><path class="sourcil" d="M${x-13} ${f?196:194}q13-9 26 0" stroke="${/^#(e|f|d|c|b9)/.test(g.poil)?"#8b8088":g.poil}" stroke-width="${f?4:7}" fill="none" stroke-linecap="round"/>`;
  return `<g class="tete">${derriere}</g>
  <path d="M28 460q0-118 92-132h120q92 14 92 132z" fill="${g.habit}"/>
  <path d="M206 328h34q92 14 92 132H236z" fill="${omb}"/>
  <path d="M28 460q0-118 92-132" stroke="${lum}" stroke-width="6" fill="none"/>
  <path d="M136 326h88l-28 134h-32z" fill="${g.gilet}"/>
  <path d="M152 270h56v52q-28 34-56 0z" fill="${g.peau}"/><path d="M152 284q28 30 56 0v24q-30 20-56 0z" fill="${omb}"/>
  ${f?`<path d="M120 328q34 52 60 54 26-2 60-54l-28-8q-32 36-64 0z" fill="#fffaf3"/>`:`<path d="M146 314q34 24 68 0l4 24-38 14-38-14z" fill="#fffdf9"/><path d="M180 346l-20 44q20 14 40 0z" fill="#fffdf9"/><path d="M182 346l18 44q-8 6-18 7z" fill="${omb}"/><path d="M128 326l-22 34 42 30-8 70h20L146 326zM232 326l22 34-42 30 8 70h-20l14-134z" fill="${g.habit}" stroke="${omb}" stroke-width="2"/>`}
  ${g.galon?`<g fill="${g.galon}"><path d="M46 372q20-34 62-38l6 16q-40 4-58 34zM314 372q-20-34-62-38l-6 16q40 4 58 34z"/><circle cx="122" cy="410" r="6"/><circle cx="238" cy="410" r="6"/><circle cx="126" cy="440" r="6"/><circle cx="234" cy="440" r="6"/></g>`:""}
  <g class="tete"><ellipse cx="124" cy="220" rx="10" ry="16" fill="${g.peau}"/><ellipse cx="236" cy="220" rx="10" ry="16" fill="${g.peau}"/>
  <path d="M126 192q0-54 54-54t54 54q4 66-26 88-28 20-56 0-30-22-26-88z" fill="${g.peau}"/>
  <path d="M204 142q32 10 30 50 4 66-26 88-12 9-26 10 40-50 22-148z" fill="${omb}"/>
  ${oeil(156)}${oeil(204)}<path d="M180 214q12 22 2 26-6 2-10-1" stroke="rgba(90,30,30,.45)" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${f?`<circle cx="144" cy="236" r="9" fill="rgba(220,70,70,.22)"/><circle cx="216" cy="236" r="9" fill="rgba(220,70,70,.22)"/>`:""}
  ${bouche}${barbe}<g class="parle"><ellipse cx="180" cy="${g.barbe==="moustache"?265:259}" rx="${f?10:12}" ry="8" fill="#5b1a22"/><path d="M${f?173:171} ${g.barbe==="moustache"?261:255}h${f?14:18}v3h-${f?14:18}z" fill="#fff"/></g>${devant}
  ${g.lunettes?`<g fill="none" stroke="#2b2530" stroke-width="4"><circle cx="156" cy="212" r="17"/><circle cx="204" cy="212" r="17"/><path d="M173 210q7-5 14 0"/></g>`:""}</g>`;
}
function bras(nom){
  const g=GENS[nom];
  return `<g class="bras"><path d="M262 470l20-112q20-12 42 2l-4 110z" fill="${g.habit}"/><path d="M306 352q12 0 18 8l-4 110h-26z" fill="rgba(30,10,40,.2)"/><path d="M279 346q24-10 48 2l-2 16q-22-8-48-1z" fill="${g.galon||"#fffaf3"}"/><g class="main"><path d="M284 348l-2-22-15-16q-5-8 3-10 5-1 9 4l10 9-2-35q1-8 7-7 5 0 6 7l3 24 2-30q1-8 7-8t7 8l0 30 5-25q2-7 8-6t5 9l-6 48-6 22q-20-8-41 2z" fill="${g.peau}"/><path d="M322 314l10-34q3 2 2 7l-6 41-6 20q-6-3-12-3 12-12 12-31z" fill="rgba(30,10,40,.16)"/></g></g>`;
}
function decor(s,ch){
  const L=ch.loin,S=ch.sol, n=s==="nuit", N=s==="neige";
  const maison=(x,y,w,h)=>`${fumee(x+w-14,y-30)}<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${S}"/><path d="M${x-6} ${y}l${w/2+6}-34 ${w/2+6} 34z" fill="${S}"/><path d="M${x+w/2} ${y-34}l${w/2+6} 34v0h-6v${h}h-${w/2}z" fill="rgba(0,0,0,.14)"/>`+[0,1].map(i=>`<rect x="${x+12+i*(w-36)}" y="${y+18}" width="12" height="18" fill="#ffe2a0" ${i?an("scint",2.6,-x/50):""}/>`).join("");
  const D={
    ville:`<path d="M0 250h46v-50h30v34h40v-60h20v76h80v-40h34v24h50v-60h60v280H0z" fill="${L}"/><path d="M150 174v-62h10l8-44 8 44h10v62z" transform="translate(140 0)" fill="${L}"/>${maison(4,246,82,200)}${maison(268,232,88,210)}`,
    capitole:`<g fill="${L}"><path d="M0 250h360v200H0z"/><path d="M128 190a52 56 0 0 1 104 0z"/><path d="M174 116h12v24h-12z"/><path d="M122 190h116v60H122z"/></g><path d="M180 134a52 56 0 0 1 52 56h6v60h-58z" fill="rgba(0,0,0,.1)"/><g fill="rgba(255,255,255,.3)">${[8,34,60,86,262,288,314,340].map(x=>`<path d="M${x} 262h10v110h-10z"/>`).join("")}</g><path d="M0 250h360v8H0z" fill="rgba(255,255,255,.35)"/>${drapeau(180,72,"us",52)}${oiseaux(60)}`,
    port:`<path d="M0 262h360v200H0z" fill="${L}"/><path d="M0 285q40-9 80 0t80 0 80 0 80 0 80 0 80 0v60H0z" fill="rgba(255,255,255,.16)" ${an("vague",6,0,"animation-direction:reverse")}/><g transform="translate(-10 0)"><g ${an("roule",3.4,0,"--a:3deg;transform-origin:50% 100%",1)}><path d="M14 270h104l-14 34H32z" fill="#4a2b25"/><path d="M62 130h5v142h-5z" fill="#4a2b25"/><path d="M70 140q44 24 4 60zM70 206q54 24 4 58zM58 150q-34 22-4 50zM58 206q-46 26-4 58z" fill="#fff6e6"/></g></g><g transform="translate(262 40) scale(.8)"><g ${an("roule",4.2,-2,"--a:3deg;transform-origin:50% 100%",1)}><path d="M14 270h104l-14 34H32z" fill="${S}"/><path d="M62 130h5v142h-5z" fill="${S}"/><path d="M70 140q44 24 4 60zM70 206q54 24 4 58zM58 150q-34 22-4 50zM58 206q-46 26-4 58z" fill="rgba(255,255,255,.7)"/></g></g><path d="M0 302q40-12 80 0t80 0 80 0 80 0 80 0 80 0v160H0z" fill="${S}" ${an("vague",4.5)}/>${oiseaux(70)}`,
    plaine:`<path d="M0 270q90-40 190-16t170-10v220H0z" fill="${L}"/><path d="M0 310q120-34 360 4v150H0z" fill="${S}"/><g stroke="#e9b64d" stroke-width="5" stroke-linecap="round">${Array.from({length:19},(_,i)=>`<path d="M${i*20+2} 340l${i%3*4-4}-${30+i%4*9}" ${an("roule",2.2,-i*.17,"--a:7deg;transform-origin:50% 100%",1)}/>`).join("")}</g>${maison(286,262,56,60)}`,
    montagne:`<path d="M0 250L88 96l74 122 50-62 50 50 42-58 56 92v220H0z" fill="${L}"/><path d="M88 96l74 122 42 52h-98z" fill="rgba(0,0,0,.1)"/><path d="M88 96l-26 48 18-8 10 14 12-12 16 8z" fill="#fff"/><path d="M0 320q100-40 360-6v150H0z" fill="${S}"/><g fill="${S}">${[14,48,300,336].map((x,i)=>`<path d="M${x} ${226+i%2*26}l26 106h-52z" ${an("roule",3.6,-i,"--a:1.5deg;transform-origin:50% 100%",1)}/>`).join("")}</g>${oiseaux(70)}`,
    neige:`<path d="M0 262q80-34 180-14t180-16v230H0z" fill="${L}"/><path d="M0 296h360v160H0z" fill="#dfeefa"/><path d="M0 306l60-8 44 14 70-12 80 14 106-12v20l-90 8-90-10-100 12-80-10z" fill="#fff"/>`,
    bureau:`<path d="M0 0h360v460H0z" fill="${L}"/><path d="M214 30h120v210H214z" fill="${ch.ciel[1]}"/><path d="M214 30h120v210H214zM274 30v210M214 100h120M214 170h120" fill="none" stroke="#fff8ec" stroke-width="8"/><path d="M200 16h26v250h-26z" fill="${ch.fond}" ${an("rideau",4,0,"transform-origin:0 0",1)}/><path d="M322 16h48v250h-48z" fill="${ch.fond}" ${an("rideau",4.6,-2,"transform-origin:100% 0",1)}/><path d="M0 60h120v10H0zM0 130h120v10H0zM0 200h120v10H0z" fill="${S}"/>${[0,1,2].map(r=>[6,20,37,50,66,79,95].map((x,i)=>`<rect x="${x}" y="${60+r*70-34-(i*7+r*5)%14}" width="12" height="${34+(i*7+r*5)%14}" fill="${["#a8202c","#1d4a9a","#e9b64d","#fff1da"][(i+r)%4]}"/>`).join("")).join("")}<path d="M0 330h360v130H0z" fill="${S}"/><path d="M24 284h22v50H24z" fill="#fff6e6"/><path d="M14 332h42v8H14z" fill="#e9b64d"/>${flamme(35,284,.8)}${poussiere()}`
  };
  const ciel=n?["#1d1738","#5b3355"]:N?["#7f9fc4","#dbe8f3"]:ch.ciel;
  const astre=n?`<circle cx="284" cy="74" r="28" fill="#fdf0cf"/><g fill="#fff">${Array.from({length:22},(_,i)=>`<circle cx="${i*83%360}" cy="${i*37%210}" r="${1+i%2}" ${i%2?an("scint",1.6+i%4*.5,-i*.4,"",1):""}/>`).join("")}</g>`:s==="bureau"||N?"":`<circle cx="280" cy="86" r="46" fill="rgba(255,246,221,.35)" ${an("halo",3.5,0,"",1)}/><circle cx="280" cy="86" r="34" fill="#fff6dd"/>${nuages()}`;
  return {ciel, corps:astre+(D[n?"plaine":s]||"")};
}
/* ── animations ── */
// an(nom, durée, décalage, style en plus, aller-retour)
function an(k,t,d=0,x="",ar=0){return `class="a" style="animation:${k} ${t}s ${ar?"ease-in-out":"linear"} ${d.toFixed(2)}s infinite ${ar?"alternate":""};${x}"`}
const suite_=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const nuages=()=>`<g fill="rgba(255,255,255,.6)">${[[40,.9,34,-6],[92,.6,46,-30],[20,.7,58,-44]].map(([y,e,t,d])=>`<g transform="translate(-110 ${y}) scale(${e})"><path d="M10 34a14 14 0 0 1 8-26 22 22 0 0 1 40-2 16 16 0 0 1 28 28z" ${an("derive",t,d)}/></g>`).join("")}</g>`;
const oiseaux=y=>suite_(3,i=>`<g ${an("derive",17+i*3,-i*5-3)}><path d="M${-60-i*24} ${y+i*17}q7-9 13 0 6-9 13 0" fill="none" stroke="#2b2233" stroke-width="3" stroke-linecap="round" ${an("bat",.35,-i*.1,"",1)}/></g>`);
const fumee=(x,y)=>suite_(3,i=>`<circle cx="${x}" cy="${y}" r="8" fill="rgba(255,255,255,.55)" ${an("monte",4.5,-i*1.5)}/>`);
const flamme=(x,y,e=1)=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 0c-16-8-13-26-2-42 3 12 17 20 13 34-2 5-6 8-11 8z" fill="#f2732b" ${an("flamme",.42,-x/90,"transform-origin:50% 100%",1)}/><path d="M1-1c-8-5-7-14-1-23 3 8 9 12 7 18-1 3-3 5-6 5z" fill="#ffd257" ${an("flamme",.33,-x/70,"transform-origin:50% 100%",1)}/></g>`;
const poussiere=()=>`<g fill="#fff3cf">${suite_(7,i=>`<circle cx="${226+i*41%110}" cy="${120+i*53%150}" r="${1.5+i%2}" ${an("flotte",5+i%3,-i*1.3,"",1)}/>`)}</g>`;
function drapeau(x,y,k,w=70){
  const n=8,l=w/n,h=w*.62;
  const pan=i=>{const X=x+4+i*l,L=l+.6;
    if(k==="france")return `<path d="M${X} ${y}h${L}v${h}h-${L}z" fill="#fffdf6"/>`+(i%2?`<path d="M${X} ${y+h*.24}h3v5h-3zM${X} ${y+h*.64}h3v5h-3z" fill="#e0a92e"/>`:"");
    if(k==="texas")return i<3?`<path d="M${X} ${y}h${L}v${h}h-${L}z" fill="#1d3f86"/>`:`<path d="M${X} ${y}h${L}v${h/2}h-${L}z" fill="#fff"/><path d="M${X} ${y+h/2}h${L}v${h/2}h-${L}z" fill="#c8283a"/>`;
    return `<path d="M${X} ${y}h${L}v${h}h-${L}z" fill="#fff"/>`+[0,2,4,6].map(b=>`<path d="M${X} ${y+b*h/7}h${L}v${h/7}h-${L}z" fill="#c8283a"/>`).join("")+(i<4?`<path d="M${X} ${y}h${L}v${h*4/7}h-${L}z" fill="#1d3f86"/><circle cx="${X+l/2}" cy="${y+h*(i%2?.16:.4)}" r="1.6" fill="#fff"/>`:"")};
  return `<path d="M${x} ${y-6}h4v${k==="us"?74:200}h-4z" fill="#4a3030"/>${suite_(n,i=>`<g ${an("onde",.9,-i*.16,`--h:${(1+i*.55).toFixed(1)}px`,1)}>${pan(i)}</g>`)}${k==="texas"?`<path d="M${x+4+l*1.5} ${y+h*.26}l3.500 8 8.500.6-6.500 5.600 2 8.400-7.500-4.600-7.500 4.600 2-8.400-6.500-5.600 8.500-.6z" fill="#fff" ${an("onde",.9,-.16,"--h:1.5px",1)}/>`:""}`;
}
// f = derrière le personnage, d = devant lui
const EFFETS={
  feux:{f:()=>[[62,70,"#ffd257",0],[300,150,"#fff",-.9],[180,44,"#ff8d6b",-1.7],[34,170,"#fff",-2.3]].map(([x,y,c,d])=>`<g transform="translate(${x} ${y})"><g ${an("eclate",3,d,"transform-box:view-box;transform-origin:0 0")} stroke="${c}" stroke-width="5" stroke-linecap="round">${suite_(10,i=>`<path d="M0-20v-26" transform="rotate(${i*36})"/>`)}</g></g>`).join("")},
  neige:{d:()=>`<g fill="#fff">${suite_(26,i=>`<circle cx="${i*67%380-10}" cy="-12" r="${2+i%4}" ${an("tombe",4+i%5,-i*.73,`--x:${i%2?34:-26}px;--r:0deg`)}/>`)}</g>`},
  barque:{f:()=>`<g ${an("traverse",16,-6)}><g ${an("onde",1.4,0,"--h:2px",1)}><path d="M-120 288h92l-14 20h-62z" fill="#3b2430"/>${[-104,-84,-64,-46].map(x=>`<path d="M${x} 288v-18q0-9 7-9t7 9v18z" fill="#28324f"/><path d="M${x+1} 262q6-10 12 0z" fill="#1c1420"/>`).join("")}<g stroke="#7a5233" stroke-width="3">${suite_(2,i=>`<path d="M${-96+i*40} 284l-14 30" ${an("roule",.9,-i*.2,"--a:16deg;transform-origin:100% 0",1)}/>`)}</g></g></g><g fill="#fff" stroke="#b9d3e8" stroke-width="2">${suite_(5,i=>`<path d="M${-70-i%2*20} ${310+i*11%36}h${30+i*6}l8 7-10 6h-${28+i*6}l-7-6z" ${an("derive",13+i*2,-i*3.7)}/>`)}</g>`},
  canons:{f:()=>`${[[26,258,0],[330,250,-1.1],[72,244,-2.2]].map(([x,y,d])=>`<g ${an("flash",3.3,d)}><circle cx="${x}" cy="${y}" r="30" fill="rgba(255,210,87,.55)"/><circle cx="${x}" cy="${y}" r="14" fill="#fff4c9"/></g>${suite_(2,i=>`<circle cx="${x}" cy="${y-6}" r="14" fill="rgba(245,240,240,.6)" ${an("monte",3.3,d+.1-i*.5)}/>`)}`).join("")}<circle cx="26" cy="250" r="6" fill="#1c1420" ${an("boulet",3.3,0,"--x:300px")}/><circle cx="330" cy="244" r="6" fill="#1c1420" ${an("boulet",3.3,-1.1,"--x:-300px")}/>`},
  flammes:{d:()=>[[12,362,1.7],[50,370,1.2],[78,376,.8]].map(a=>flamme(...a)).join("")+braises()},
  torches:{d:()=>[[34,258]].map(([x,y],i)=>`<g ${an("roule",1.8,-i,"--a:4deg;transform-origin:50% 100%",1)}><path d="M${x-5} ${y}h10l-2 130h-6z" fill="#5a3826"/>${flamme(x,y+4,1.35)}</g>`).join("")+braises()},
  plume:{d:()=>`<g transform="translate(8 268) rotate(-5)"><path d="M0 0h104v92H0z" fill="#fff3d6"/><path d="M0 0h104v8H0z" fill="#ecd7a8"/>${[20,32,44,56].map((y,i)=>`<path d="M10 ${y}h${[84,76,82,50][i]}" stroke="#8d7a66" stroke-width="3" stroke-linecap="round"/>`).join("")}<path d="M14 76q10-16 16-2t14-4 12 2 16-6 14 4" fill="none" stroke="#1d2c5e" stroke-width="3.500" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" ${an("signe",4)}/><g ${an("plume",4)}><path d="M14 76l5-14q12-46 40-58-2 34-36 62z" fill="#fff" stroke="#b7a9b5" stroke-width="1.500"/><path d="M14 76q16-40 42-68" fill="none" stroke="#b7a9b5" stroke-width="2"/></g></g>`},
  pieces:{d:()=>suite_(14,i=>`<g ${an("tombe",2.8+i%4*.5,-i*.61,`--x:${i%2?16:-14}px;--r:0deg`)}><g ${an("tourne",.9+i%3*.2,-i*.3)}><circle cx="${[18,52,84,282,314,342,120][i%7]}" cy="-20" r="${10+i%3*2}" fill="#f2b92f" stroke="#b97c12" stroke-width="2.500"/><path d="M${[18,52,84,282,314,342,120][i%7]} -25v10" stroke="#b97c12" stroke-width="3" stroke-linecap="round"/></g></g>`)},
  papiers:{d:()=>suite_(9,i=>`<g ${an("tombe",5+i%3,-i*1.1,`--x:${i%2?70:-60}px;--r:${i%2?220:-260}deg`)}><path d="M${i*47%350} -46h26v34h-26z" fill="#fffaf0"/><path d="M${i*47%350+5} -38h16m-16 7h16m-16 7h10" stroke="#8d7a8c" stroke-width="2"/></g>`)},
  feuilles:{d:()=>suite_(13,i=>`<path d="M${i*59%360} -14q12-16 24 0-12 14-24 0z" fill="${["#d9572b","#f2a33a","#a8352c"][i%3]}" ${an("tombe",5+i%4,-i*.83,`--x:${i%2?80:-46}px;--r:${i%2?400:-340}deg`)}/>`)},
  confettis:{d:()=>suite_(20,i=>`<path d="M${i*53%360} -12h9v6h-9z" fill="${["#c8283a","#fff","#2a59a8","#ffd257"][i%4]}" ${an("tombe",3.4+i%4*.5,-i*.47,`--x:${i%2?30:-30}px;--r:${i%2?700:-620}deg`)}/>`)},
  pluie:{f:()=>`<path d="M-20-20h400v500H-20z" fill="rgba(20,20,50,.34)"/>`,d:()=>`<g stroke="rgba(225,238,255,.75)" stroke-width="2.500" stroke-linecap="round">${suite_(26,i=>`<path d="M${i*71%420} -30l-7 24" ${an("tombe",.75+i%4*.1,-i*.13,"--x:-120px;--r:0deg")}/>`)}</g>`},
  eclair:{f:()=>`<path d="M-20-20h400v500H-20z" fill="#fff" ${an("flash",5,0,"--f:.5")}/><path d="M70 0l-34 96h26l-22 84 58-108H70l28-72z" fill="#fff4b8" ${an("flash",5)}/>`},
  colombe:{f:()=>suite_(2,i=>`<g ${an("traverse",11,-i*5.5-2)}><g ${an("onde",1.1,-i*.4,"--h:9px",1)}><path d="M${-96} ${78+i*56}q20-14 44-4l16-3-10 11q-12 16-34 12l-20 8z" fill="#fff"/><path d="M-74 ${78+i*56}q-4-32 26-40-2 24-4 40z" fill="#e6edf6" ${an("bat",.4,0,"transform-origin:50% 100%",1)}/></g></g>`)},
  aigle:{f:()=>`<g ${an("traverse",13,-4)}><g ${an("onde",1.6,0,"--h:10px",1)}><path d="M-130 96q34-30 54-6 20-24 54 6-28-10-42 6l-12 18-12-18q-14-16-42-6z" fill="#3a2430" ${an("bat",.9,0,"",1)}/><circle cx="-76" cy="90" r="7" fill="#fff"/></g></g>`},
  balance:{d:()=>`<g transform="translate(312 196)"><path d="M-4-16h8v150h-8zM-26 130h52v10h-52z" fill="#8a5f1d"/><circle cy="-18" r="8" fill="#f2b92f"/><g ${an("bascule",4,0,"transform-box:view-box;transform-origin:0 0",1)}><path d="M-42-4h84v7h-84z" fill="#f2b92f"/>${[-40,40].map(x=>`<g transform="translate(${x} 0)"><g ${an("contre",4,0,"transform-box:view-box;transform-origin:0 0",1)}><path d="M0 0l-15 46M0 0l15 46" stroke="#8a5f1d" stroke-width="2"/><path d="M-20 46h40q-4 17-20 17t-20-17z" fill="#f2b92f"/></g></g>`).join("")}</g></g>`},
  marche:{f:()=>`<g ${an("traverse",26,-9)} fill="#2b1c2e">${suite_(6,i=>`<g ${an("onde",.5,-i*.17,"--h:1.5px",1)}><circle cx="${-22-i*20}" cy="${262+i%3*3}" r="5"/><path d="M${-29-i*20} ${292}l3-20q4-7 8 0l3 20z"/></g>`)}</g>`},
  chariot:{f:()=>suite_(2,i=>`<g ${an("traverse",19,-i*9.5-5)}><g ${an("onde",.35,-i*.1,"--h:1.2px",1)}><path d="M-120 262q0-38 34-36t34 36z" fill="#fff6e6"/><path d="M-108 232v30m22-36v36m22-30v30" stroke="#d8c3a0" stroke-width="3"/><path d="M-122 262h74l-6 16h-62z" fill="#6a4128"/><path d="M-30 260q16-8 26 0l10-13 7 6-9 15v14h-5v-12h-18v12h-5v-16z" fill="#3b2430"/></g>${[-108,-62].map(x=>`<g transform="translate(${x} 282)"><g ${an("roue",1.6)}><circle r="11" fill="none" stroke="#2b1c22" stroke-width="3.500"/><path d="M-11 0h22M0-11v22" stroke="#2b1c22" stroke-width="2.500"/></g></g>`).join("")}</g>`)},
  or:{d:()=>suite_(14,i=>{const x=[16,48,80,290,322,348,64][i%7],y=70+i*47%290;return `<path d="M${x} ${y-13}l3.500 9.500 9.500 3.500-9.500 3.500-3.500 9.500-3.500-9.500-9.500-3.500 9.500-3.500z" fill="${i%2?"#fff6cf":"#ffcf3f"}" ${an("brille",1.8+i%3*.4,-i*.37)}/>`})+suite_(8,i=>`<path d="M${i*47%350} -12l7-5 7 4 1 8-8 5-8-4z" fill="#f2b92f" stroke="#b97c12" stroke-width="1.500" ${an("tombe",3+i%3,-i*.7,"--x:10px;--r:300deg")}/>`)},
  lanterne:{f:()=>`<path d="M62 42l4.500 12 12 4.500-12 4.500-4.500 12-4.500-12-12-4.500 12-4.500z" fill="#fff" ${an("halo",1.6,0,"",1)}/>`,d:()=>`<g ${an("roule",2.4,0,"--a:9deg;transform-origin:50% 0",1)}><circle cx="316" cy="282" r="62" fill="rgba(255,196,77,.24)" ${an("scint",1.1,0,"",1)}/><path d="M314 200h4v44h-4z" fill="#1c1420"/><path d="M298 244h36l6 12h-48zM294 306h44v9h-44z" fill="#1c1420"/><path d="M297 256h38v50h-38z" fill="#ffd257"/><path d="M314 256h4v50h-4z" fill="#1c1420"/></g><g fill="#fff0a0">${suite_(8,i=>`<circle cx="${[18,40,70,92,272,348,56,28][i]}" cy="${190+i*37%150}" r="3" ${an("luciole",2.2+i%3*.6,-i*.7,"",1)}/>`)}</g>`},
  chaine:{f:()=>{const m=(x,y,a)=>`<rect x="${x}" y="${y}" width="34" height="18" rx="9" fill="none" stroke="#cfd3de" stroke-width="6" transform="rotate(${a} ${x+17} ${y+9})"/>`;return `<g transform="translate(0 -276)"><g ${an("brise",4,0,"--x:-26px;--r:-16deg;transform-origin:0 50%")}>${m(-8,322,8)}${m(17,326,8)}${m(42,330,8)}${m(67,333,8)}</g><g ${an("brise",4,0,"--x:26px;--r:16deg;transform-origin:100% 50%")}>${m(334,322,-8)}${m(309,326,-8)}${m(284,330,-8)}${m(259,333,-8)}</g><path d="M92 341Q180 352 268 341" fill="none" stroke="#cfd3de" stroke-width="7" stroke-dasharray="15 9" stroke-linecap="round" ${an("tient",4)}/><g transform="translate(180 346)"><g ${an("casse",4,0,"transform-box:view-box;transform-origin:0 0")} stroke="#ffd257" stroke-width="6" stroke-linecap="round">${suite_(9,i=>`<path d="M0-24v-26" transform="rotate(${i*40})"/>`)}</g></g></g>`}},
  aube:{f:()=>`<g transform="translate(180 220)"><g ${an("roue",50,0,"transform-box:view-box;transform-origin:0 0")} fill="rgba(255,226,140,.3)">${suite_(10,i=>`<path d="M0 0l-34-420h68z" transform="rotate(${i*36})"/>`)}</g></g>`},
  france:{f:()=>drapeau(18,92,"france",78)}, texas:{f:()=>drapeau(14,92,"texas",84)}
};
const braises=()=>`<g fill="#ffb347">${suite_(10,i=>`<circle cx="${[10,30,52,70,16,38,60,82,22,46][i]}" cy="350" r="${2+i%2}" ${an("braise",2.4+i%3*.5,-i*.43,`--x:${i%2?16:-12}px`)}/>`)}</g>`;
// l'effet de chaque événement (plusieurs possibles)
const ANIMS={
  decl:"feux papiers",dela:"neige barque",alli:"france",york:"canons",paix:"plume colombe",shay:"torches",cons:"plume papiers",
  dett:"pieces",bill:"papiers colombe",neut:"colombe",whis:"torches",adie:"feuilles",sedi:"papiers eclair",alte:"confettis",
  loui:"pieces",lewi:"aigle feuilles",emba:"pluie",g1812:"canons flammes",flor:"plume",miss:"balance",monr:"plume papiers",
  remo:"marche feuilles",banq:"pieces papiers",null:"pluie eclair",texa:"texas",mexi:"canons",sene:"papiers colombe",gold:"or",
  fugi:"lanterne",kans:"flammes chariot",dred:"balance eclair",sumt:"canons flammes",home:"chariot",eman:"aube chaine",am13:"aube chaine confettis"
};
let _n=0;
function carteSVG(c){
  const ch=CHAPITRES[c.c], d=decor(c.s,ch), id="ciel"+(++_n), fx=(ANIMS[c.id]||"").split(" ").filter(x=>EFFETS[x]);
  const couche=k=>fx.map(x=>EFFETS[x][k]?.()||"").join("");
  return `<svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${d.ciel[0]}"/><stop offset=".65" stop-color="${d.ciel[1]}"/></linearGradient></defs><path d="M-200-200h800v900h-800z" fill="url(#${id})"/><g class="loin">${d.corps}${couche("f")}</g><g transform="translate(0 4)"><g class="arrive"><g class="souffle">${personnage(c.p)}</g>${/balance|lanterne/.test(ANIMS[c.id])?"":bras(c.p)}</g></g><g class="pres">${couche("d")}</g></svg>`;
}
