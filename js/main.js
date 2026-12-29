// The phone bar steps aside while call and text buttons are already on screen
{
 const bar=document.getElementById('bar'),seen=new Set();
 const watch=new IntersectionObserver(all=>{all.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));bar.classList.toggle('away',seen.size>0)});
 document.querySelectorAll('[data-contact]').forEach(e=>watch.observe(e));
}
