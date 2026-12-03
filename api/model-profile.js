// Read only public model metadata. No authenticated sessions or arbitrary outbound URLs.
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','public, s-maxage=300, stale-while-revalidate=600');
if(req.method!=='GET')return res.status(405).json({error:'Methode nicht erlaubt'});
let u;try{u=new URL(req.query.url)}catch{return res.status(400).json({error:'Ungültiger Modelllink'})}
const m=u.pathname.match(/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?models\/(\d{1,12})(?:-[^/]+)?\/?$/i);
if(u.protocol!=='https:'||!['makerworld.com','www.makerworld.com'].includes(u.hostname)||!m)return res.json({profiles:[],reason:'Für diese Plattform sind keine automatischen Druckprofildaten verfügbar.'});
const id=m[1], requested=u.hash.match(/profileId-(\d+)/)?.[1];
const num=(x,max)=>typeof x==='number'&&Number.isFinite(x)&&x>0&&x<=max?x:null;
function parse(list){return (Array.isArray(list)?list:[]).slice(0,200).map(p=>{let grams=num(p.weight_grams??p.weight,100000),seconds=num(p.print_seconds??p.prediction,10000000);let printer=typeof p.printer==='string'?p.printer:p.printer?.printer||p.printer?.name||p.printerModel||p.printerName||p.deviceName||p.printerModelName||'';const other=(Array.isArray(p.other_printers)?p.other_printers:[]).map(x=>x.printer||'');let match=/\bX2D\b/i.test([printer,...other].join(' '));return {id:String(p.profileId??p.profile_id??p.id??''),title:String(p.title||'Druckprofil').slice(0,200),printer:String(printer).slice(0,100),grams,seconds,x2d:match}}).filter(p=>p.grams!==null||p.seconds!==null).sort((a,b)=>Number(b.id===requested)-Number(a.id===requested)||Number(b.x2d)-Number(a.x2d)||Number(!!b.grams&&!!b.seconds)-Number(!!a.grams&&!!a.seconds)).slice(0,50)}
try{
let r=await fetch('https://api.bambulab.com/v1/design-service/design/'+id,{headers:{Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(6000)});
if(r.ok){let d=await r.json();let profiles=parse(d.instances??d.data?.instances??d.design?.instances);if(profiles.length)return res.json({profiles,source:'MakerWorld · öffentliches Druckprofil'});}
}catch{}
if(process.env.APISH_KEY){try{let r=await fetch('https://api.api.sh/makerworld/v1/model?id='+id,{headers:{'x-api-key':process.env.APISH_KEY},redirect:'error',signal:AbortSignal.timeout(10000)});if(r.ok){let d=await r.json();let profiles=parse(d.print_profiles??d.model?.print_profiles??d.data?.print_profiles);if(profiles.length)return res.json({profiles,source:'MakerWorld · API.SH Druckprofil'});}}catch{}}
return res.json({profiles:[],reason:'Keine öffentlich abrufbaren Gewichts- oder Zeitangaben. Bitte Druckprofil manuell übernehmen.'});
};