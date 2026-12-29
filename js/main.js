{
 const $=i=>document.getElementById(i),f=$('f');
 // Service links pick the matching choice in the form
 document.querySelectorAll('[data-need]').forEach(a=>a.onclick=()=>{f.querySelector(`[value="${a.dataset.need}"]`).checked=true});
 // The phone bar steps aside while the form is on screen
 new IntersectionObserver(([e])=>$('bar').classList.toggle('away',e.isIntersecting)).observe(f.parentElement);
 // Form checks
 const digits=()=>$('ph').value.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
 const rules={nm:()=>$('nm').value.trim()?'':'Enter your name.',ph:()=>digits().length===10?'':'Enter a 10-digit phone number.',nt:()=>$('nt').value.trim()?'':'Tell us what is going on.'};
 const check=i=>{const m=rules[i]();$(i+'-e').textContent=m;m?$(i).setAttribute('aria-invalid','true'):$(i).removeAttribute('aria-invalid');return !m};
 for(const i in rules)$(i).oninput=()=>{if($(i).hasAttribute('aria-invalid'))check(i)};
 f.onsubmit=e=>{
  e.preventDefault();
  const bad=Object.keys(rules).filter(i=>!check(i));
  if(bad.length)return $(bad[0]).focus();
  // PREVIEW: send the request to a real inbox here, then show a real confirmation with the phone number
  const d=document.createElement('div');d.className='quote-form';d.tabIndex=-1;
  d.innerHTML='<h3>This is a preview, so nothing was sent.</h3><p>Once the form is connected, this is where the confirmation will show.</p>';
  f.replaceWith(d);d.focus();
 };
}
