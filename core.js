export const sizes=['Extreme wide','Wide','Medium','Close-up','Extreme close-up'];
export const moves=['Static','Pan','Tilt','Dolly in','Dolly out','Tracking','Handheld','Crane','Orbit'];
export const ratios=['16:9','21:9','9:16','4:3','1:1'];
export const statuses=['Planned','Ready','Rendered','Approved'];
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export const newShot=()=>({id:uid(),title:'Untitled shot',scene:'Scene 01',duration:8,size:'Medium',lens:'50mm',movement:'Static',ratio:'16:9',subject:'',location:'',lighting:'',action:'',status:'Planned',continuity:''});
export const newProject=()=>({version:1,name:'Untitled film',episode:'Episode 01',shots:[],continuity:[],budget:[],currency:'INR',limit:0});
const str=(v,f='')=>typeof v==='string'?v.slice(0,10000):f;
const num=(v,f=0)=>Number.isFinite(Number(v))&&Number(v)>=0?Number(v):f;
const choice=(v,opts,f)=>opts.includes(v)?v:f;
export function normalize(p){
 if(!p||typeof p!=='object'||p.version!==1||!Array.isArray(p.shots)||!Array.isArray(p.continuity)||!Array.isArray(p.budget))throw Error('Invalid CineFlow project (version 1 required).');
 return {version:1,name:str(p.name,'Untitled film'),episode:str(p.episode),currency:choice(p.currency,['INR','USD','EUR','GBP'],'INR'),limit:num(p.limit),shots:p.shots.slice(0,1000).map(s=>{s=s||{};let d=newShot();return {...d,id:uid(),title:str(s.title,d.title),scene:str(s.scene),duration:num(s.duration,8),size:choice(s.size,sizes,d.size),lens:str(s.lens,d.lens),movement:choice(s.movement,moves,d.movement),ratio:choice(s.ratio,ratios,d.ratio),subject:str(s.subject),location:str(s.location),lighting:str(s.lighting),action:str(s.action),status:choice(s.status,statuses,d.status),continuity:str(s.continuity)}}),continuity:p.continuity.slice(0,1000).map(c=>({id:uid(),name:str(c?.name),reference:str(c?.reference),notes:str(c?.notes),locked:!!c?.locked})),budget:p.budget.slice(0,1000).map(b=>({id:uid(),name:str(b?.name),estimate:num(b?.estimate),actual:num(b?.actual)}))};
}
export function totals(p){return {duration:p.shots.reduce((s,x)=>s+num(x.duration),0),approved:p.shots.filter(s=>s.status==='Approved').length,estimate:p.budget.reduce((s,b)=>s+num(b.estimate),0),actual:p.budget.reduce((s,b)=>s+num(b.actual),0)}}
export function promptFor(s,records=[]){return [s.title+' — cinematic shot',s.subject&&'Subject: '+s.subject,s.location&&'Location: '+s.location,s.action&&'Action: '+s.action,'Camera: '+s.size+', '+s.lens+' lens, '+s.movement+'.','Aspect ratio: '+s.ratio+'; target duration: '+s.duration+' seconds.',s.lighting&&'Lighting and mood: '+s.lighting,s.continuity&&'Shot continuity: '+s.continuity,...records.filter(c=>c.locked&&c.notes.trim()).map(c=>'Locked reference ('+c.name+'): '+c.notes),'Keep the established character identity, costume and spatial continuity. Avoid unintended morphing, flicker and excessive camera motion.'].filter(Boolean).join('\n')}
export const formatDuration=s=>Math.floor(s/60)+'m '+Math.round(s%60)+'s';
