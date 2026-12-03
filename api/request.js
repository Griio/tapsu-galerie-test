const crypto=require('node:crypto');
const windows=new Map();const WINDOW=900000;const LIMIT=3;const GLOBAL_LIMIT=20;
let globalWindow={start:0,count:0};
function admit(ip,now){for(const [k,v] of windows)if(now-v.start>=WINDOW)windows.delete(k);if(now-globalWindow.start>=WINDOW)globalWindow={start:now,count:0};let v=windows.get(ip)||{start:now,count:0};if(v.count>=LIMIT||globalWindow.count>=GLOBAL_LIMIT||windows.size>=10000)return false;v.count++;globalWindow.count++;windows.set(ip,v);return true;}
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
const {RESEND_API_KEY:key,RESEND_FROM:from,REQUEST_EMAIL:to}=process.env;const configured=!!(key&&from&&to);
if(req.method==='GET')return res.json({configured});
if(req.method!=='POST')return res.status(405).json({error:'Methode nicht erlaubt'});
if(!configured)return res.status(503).json({error:'Versand noch nicht eingerichtet'});
const allowedOrigin='https://tapsu-galerie-test-griio.vercel.app';
const origin=req.headers.origin;const host=String(req.headers.host||'');
if(origin&&origin!==allowedOrigin&&!(host.endsWith('.vercel.app')&&origin==='https://'+host))return res.status(403).json({error:'Unerlaubte Herkunft'});
if(req.headers['sec-fetch-site']==='cross-site')return res.status(403).json({error:'Unerlaubte Herkunft'});
if(!String(req.headers['content-type']||'').toLowerCase().startsWith('application/json'))return res.status(415).json({error:'JSON erforderlich'});
const b=req.body||{};
if(typeof b.website!=='string'||b.website.trim()!=='')return res.status(400).json({error:'Anfrage konnte nicht verarbeitet werden'});
if(b.consent!==true||typeof b.name!=='string'||!b.name.trim()||b.name.length>150||typeof b.contact!=='string'||!b.contact.trim()||b.contact.length>300||typeof b.request!=='string'||b.request.length>25000||!b.request.trim())return res.status(400).json({error:'Anfrage unvollständig oder zu lang'});
const raw=String(req.headers['x-vercel-forwarded-for']||req.headers['x-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
const ip=crypto.createHash('sha256').update(raw).digest('hex');
if(!admit(ip,Date.now())){res.setHeader('Retry-After','900');return res.status(429).json({error:'Zu viele Anfragen. Bitte versuche es später erneut.'});}
const id=crypto.randomUUID().slice(0,8).toUpperCase();
try{
const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],subject:'tapsu | Neue Druckanfrage #'+id,text:'Anfrage #'+id+'\n'+new Date().toISOString()+'\n\n'+b.request}),signal:AbortSignal.timeout(12000)});
if(!r.ok)return res.status(502).json({error:'E-Mail-Versand fehlgeschlagen'});
const data=await r.json();if(!data.id)return res.status(502).json({error:'Versand konnte nicht bestätigt werden'});
return res.json({id});
}catch{return res.status(502).json({error:'Versanddienst nicht erreichbar'})}
};