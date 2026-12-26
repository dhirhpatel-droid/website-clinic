{
const $=i=>document.getElementById(i),demo=$('demo');
const show=()=>{
  const n=demo.value.trim()||'Your Business';
  const d=n.normalize('NFD').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'')||'yourbusiness';
  document.querySelectorAll('[data-n]').forEach(e=>e.textContent=n);
  document.querySelectorAll('[data-d]').forEach(e=>e.textContent=d+'.ca');
};
demo.addEventListener('input',show);demo.addEventListener('focus',()=>demo.select());show();

// Sends messages to my email through formsubmit.co. The code in the address stands in for my email.
// If the site moves to a new web address, FormSubmit emails a new "Activate" link. Click it once.
const f=$('f'),m=$('msg'),b=$('send');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  const o=Object.fromEntries(new FormData(f));
  if(o._honey)return;
  b.disabled=true;b.textContent='Sending';m.textContent='';
  // the form service can be slow, so after 15 seconds offer text or email instead
  let ok=false;
  try{
    const r=await fetch('https://formsubmit.co/ajax/3cee8613002a8d181e4cae126d9fe9e5',{method:'POST',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...o,_subject:'Website request from '+o.business,_template:'table'})});
    const j=await r.json();ok=r.ok&&String(j.success)==='true';
  }catch{}
  b.disabled=false;b.textContent='Send message';
  if(ok){f.reset();m.textContent="Message sent. I'll get back to you soon.";return}
  const t=encodeURIComponent(`Hi Dhir, I'm ${o.name} from ${o.business}. ${o.message||"I'd like to ask about a website."} You can reach me at ${o.reach}.`);
  m.textContent="That may not have sent. Your message is still here, so you can ";
  const a=(x,y)=>{const l=document.createElement('a');l.href=x;l.textContent=y;m.append(l)};
  a('sms:+17055075569?&body='+t,'text it to me');m.append(' or ');a('mailto:dhirhpatel@gmail.com?subject=Website%20request&body='+t,'email it to me');m.append(' instead.');
});
}

// Keeps what someone typed if the page reloads inside a Claude preview. Does nothing on the live site.
{const h=self.claude?.hot,$=i=>document.getElementById(i),I=['who','biz','reach','need'];h?.snapshot(()=>Object.fromEntries(I.map(i=>[i,$(i).value])));h?.ready?.(d=>I.forEach(i=>{if(d?.[i])$(i).value=d[i]}))}
