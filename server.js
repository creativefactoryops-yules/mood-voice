const express=require('express'),path=require('path'),app=express();
app.use(express.json({limit:'50mb'}));app.use(express.static(path.join(__dirname,'public')));
app.post('/api/analyze',(req,res)=>{
  const t=req.body.type||'mood',f=req.body.features||{};
  if(t==='cough')res.json(analyzeCough(f));
  else if(t==='snore')res.json(analyzeSnore(f));
  else if(t==='focus')res.json(analyzeFocus(f));
  else res.json(analyzeMood(f));
});
app.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Mood Voice+ on :'+(process.env.PORT||3000)));

function analyzeMood(f){
  let p=f.pitch||180,e=f.energy||40,r=f.rhythm||40;
  if(p>250&&e>55)return{mood:'Excited / Animated',emoji:'🎉',color:'#f59e0b',conf:81,desc:'Elevated pitch and high energy — excitement or enthusiasm.',advice:'Channel it into something creative!',tip:'Great energy!'};
  if(p>250&&e<=45)return{mood:'Anxious / Stressed',emoji:'😰',color:'#ef4444',conf:77,desc:'Higher pitch with lower volume — tension or anxiety.',advice:'Try box breathing: 4-4-4-4.',tip:'Deep breath'};
  if(p<160&&e>55)return{mood:'Frustrated / Agitated',emoji:'😤',color:'#dc2626',conf:79,desc:'Lower pitch with high energy — frustration or anger.',advice:'Step away for 5 minutes.',tip:'Walk it off'};
  if(p<160&&e<=35)return{mood:'Low / Fatigued',emoji:'😔',color:'#6366f1',conf:76,desc:'Lower energy and pitch — sadness or fatigue.',advice:'Be gentle with yourself.',tip:'Rest if needed'};
  if(p>=160&&p<=250&&e>45&&r>50)return{mood:'Happy / Upbeat',emoji:'😊',color:'#00f5d4',conf:83,desc:'Balanced pitch with good energy — positive!',advice:'Savor this feeling.',tip:'You are glowing!'};
  if(p>=160&&p<=250&&e>35&&e<=55&&r>=30&&r<=55)return{mood:'Calm / Balanced',emoji:'🧘',color:'#7c3aed',conf:80,desc:'Balanced, centered state.',advice:'Perfect for focused work.',tip:'Flow state'};
  if(e<20)return{mood:'Exhausted / Drained',emoji:'😩',color:'#6b7280',conf:72,desc:'Very low vocal energy — exhaustion.',advice:'Rest is not optional. Take a nap.',tip:'Power down'};
  if(r>65&&e>35)return{mood:'Racing Thoughts',emoji:'⚡',color:'#f97316',conf:75,desc:'Fast speech rhythm — racing thoughts.',advice:'Write down what is on your mind.',tip:'Externalize'};
  if(r<30&&e>25)return{mood:'Reflective',emoji:'🤔',color:'#8b5cf6',conf:73,desc:'Slow, deliberate — deep thought.',advice:'Give yourself space to think.',tip:'Processing'};
  return{mood:'Neutral / Present',emoji:'👤',color:'#94a3b8',conf:65,desc:'Neutral, present state.',advice:'You are fine.',tip:'Just being you'};
}

function analyzeCough(f){
  let e=f.energy||40,p=f.pitch||300,r=f.rhythm||50;
  if(e>60&&p>400)return{mood:'Dry / Hacking Cough',emoji:'😤',color:'#ef4444',conf:77,desc:'Sharp, high-energy cough — dry hacking.',advice:'Try honey with warm water. Stay hydrated.',tip:'Irritation'};
  if(e>50&&p<300)return{mood:'Wet / Chesty Cough',emoji='🤧',color:'#f59e0b',conf:75,desc:'Lower, rattling sound — chest congestion.',advice:'Steam inhalation may help. Consult a doctor if persisting.',tip:'Congestion'};
  if(e<30)return{mood:'Light / Tickly Cough',emoji:'😶',color:'#a78bfa',conf:72,desc:'Brief, light cough — throat tickle.',advice:'Sip water slowly. Avoid dry air.',tip:'Throat tickle'};
  return{mood:'Normal Cough / Clear',emoji:'🙂',color:'#00f5d4',conf:68,desc:'Standard clear cough — nothing unusual.',advice:'Nothing to worry about.',tip:'Normal'};
}

function analyzeSnore(f){
  let p=f.pitch||200,e=f.energy||30,r=f.rhythm||20;
  if(e>50&&p<150)return{mood:'Loud Snoring',emoji:'🌊',color:'#ef4444',conf:80,desc:'Loud, low-frequency snoring — possible sleep apnea risk.',advice:'Consider sleeping on your side. Consult a sleep specialist.',tip:'Side sleeping helps'};
  if(e>30&&e<=50&&p>=150&&p<=300)return{mood:'Moderate Snoring',emoji:'😴',color:'#f59e0b',conf:74,desc:'Moderate snoring — nasal congestion or sleep position.',advice:'Try a nasal strip or elevate your pillow.',tip:'Elevate head'};
  if(e<=30)return{mood:'Light / Occasional',emoji:'💤',color:'#00f5d4',conf:70,desc:'Light occasional snoring — typically not a concern.',advice:'Sleep position matters. Back sleeping increases snoring.',tip:'Side is better'};
  return{mood:'Quiet Sleep',emoji:'😇',color:'#7c3aed',conf:65,desc:'You sound like you are sleeping peacefully.',advice:'No snoring detected — great!',tip:'Rest well'};
}

function analyzeFocus(f){
  let e=f.energy||30,r=f.rhythm||40;
  if(e<25&&r<35)return{mood:'Deep Focus / Flow',emoji:'🧠',color:'#00f5d4',conf:86,desc:'Very quiet with minimal movement — deep focus state.',advice:'This is peak productivity. Keep going!',tip:'You are in flow'};
  if(e>=25&&e<45&&r>=35&&r<55)return{mood:'Light Focus',emoji:'📘',color:'#7c3aed',conf:78,desc:'Light to moderate activity — you are working.',advice:'Good pace. Consider a 5-min break every 25 min.',tip:'Pomodoro ready'};
  if(e>=45||r>=55)return{mood:'Distracted / Noisy',emoji:'🌪️',color:'#f59e0b',conf:75,desc:'Higher noise or movement — distracted environment.',advice:'Try noise-cancelling headphones or relocating.',tip:'Reduce noise'};
  if(e<15)return{mood:'Away / Inactive',emoji:'💤',color:'#6366f1',conf:70,desc:'No activity detected.',advice:'You may have stepped away. Take a moment to refocus.',tip:'Re-engage'};
  return{mood:'Variable',emoji:'🔄',color:'#94a3b8',conf:65,desc:'Mixed activity levels.',advice:'Try single-tasking for the next 25 minutes.',tip:'One thing at a time'};
}
