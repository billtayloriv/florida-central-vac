// The phone bar steps aside while call and text buttons are already on screen
{
 const bar=document.getElementById('bar'),seen=new Set();
 const watch=new IntersectionObserver(all=>{all.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));bar.classList.toggle('away',seen.size>0)});
 document.querySelectorAll('[data-contact]').forEach(e=>watch.observe(e));
}
// Quote form: shown once its Web3Forms key is set, checked here, then sent to the business inbox
{
 const f=document.getElementById('quote'),status=document.getElementById('q-status'),send=f.querySelector('button');
 f.hidden=!f.elements.access_key.value;
 const rules={
  name:v=>v.trim()?'':'Enter your name.',
  phone:v=>/^1?\d{10}$/.test(v.replace(/\D/g,''))?'':'Enter a 10-digit phone number.',
  message:v=>v.trim()?'':'Tell us what is going on.'
 };
 const check=n=>{const el=f.elements[n],m=rules[n](el.value);document.getElementById(el.id+'-e').textContent=m;el.setAttribute('aria-invalid',!!m);return !m};
 for(const n in rules)f.elements[n].addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')check(n)});
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  const bad=Object.keys(rules).filter(n=>!check(n));
  if(bad.length)return f.elements[bad[0]].focus();
  status.textContent='';send.disabled=true;send.textContent='Sending';
  try{
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
   if(!r.ok||!(await r.json()).success)throw 0;
   const done=document.createElement('div');done.className='quote-form';done.tabIndex=-1;
   done.innerHTML='<h3>We got your request</h3><p>We reply within a day. Need us sooner? Call or text <a href="tel:+16097038404">(609) 703-8404</a>.</p>';
   f.replaceWith(done);done.focus();
  }catch{
   status.textContent='That did not send. Please call or text (609) 703-8404.';send.disabled=false;send.textContent='Send request';
  }
 });
}
