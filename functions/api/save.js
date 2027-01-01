// Cloud saves. GET ?code=KTM-492 reads a game, POST {data, code?, key?} stores one.
// A code only lets you read: changing a stored game also takes the key kept on the device that made it.
const LETTRES="BCDFGHJKLMNPQRSTVWXZ"; // no vowels: no accidental words, no O that looks like 0
const FORME=/^[BCDFGHJKLMNPQRSTVWXZ]{3}-\d{3}$/, TAILLE=16000, PAR_JOUR=2000;
const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{"content-type":"application/json","cache-control":"no-store"}});
const hasard=n=>{const t=new Uint32Array(1);crypto.getRandomValues(t);return t[0]%n};
const nouveau=()=>[0,0,0].map(()=>LETTRES[hasard(LETTRES.length)]).join("")+"-"+String(hasard(1000)).padStart(3,"0");

export async function onRequestGet({request,env}){
  const code=new URL(request.url).searchParams.get("code")||"";
  if(!FORME.test(code))return json({error:"code"},400);
  const r=await env.DB.prepare("SELECT data FROM saves WHERE code=?").bind(code).first();
  return r?json({data:JSON.parse(r.data)}):json({error:"unknown"},404);
}

export async function onRequestPost({request,env}){
  const t=await request.text();
  if(t.length>TAILLE)return json({error:"size"},413);
  let b;try{b=JSON.parse(t)}catch{return json({error:"json"},400)}
  const d=b?.data;
  if(!d||d.v!==2||!d.h||typeof d.h!=="object")return json({error:"data"},400);
  const data=JSON.stringify({v:2,actif:d.actif,h:d.h,date:d.date}),jour=new Date().toISOString().slice(0,10);
  if(typeof b.code==="string"&&typeof b.key==="string"){
    const r=await env.DB.prepare("UPDATE saves SET data=?,updated=? WHERE code=? AND key=?").bind(data,jour,b.code,b.key).run();
    if(r.meta.changes)return json({code:b.code,key:b.key});
  }
  const {n}=await env.DB.prepare("SELECT COUNT(*) n FROM saves WHERE created=?").bind(jour).first();
  if(n>=PAR_JOUR)return json({error:"busy"},503);
  const key=crypto.randomUUID();
  for(let i=0;i<8;i++){
    const code=nouveau();
    const r=await env.DB.prepare("INSERT OR IGNORE INTO saves(code,key,data,created,updated) VALUES(?,?,?,?,?)").bind(code,key,data,jour,jour).run();
    if(r.meta.changes)return json({code,key});
  }
  return json({error:"busy"},503);
}
