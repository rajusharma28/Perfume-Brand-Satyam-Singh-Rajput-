const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.navlinks');
if(toggle&&links){
  const setMenuOpen=open=>{
    links.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
  };
  toggle.addEventListener('click',()=>{
    setMenuOpen(!links.classList.contains('open'));
  });
  links.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click',()=>setMenuOpen(false));
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')setMenuOpen(false);
  });
  window.addEventListener('resize',()=>{
    if(window.innerWidth>850)setMenuOpen(false);
  });
}
document.querySelectorAll('[data-wa]').forEach(el=>{
  el.addEventListener('click',e=>{
    const message=el.dataset.message||'Hello! I am interested in Satyam Singh Rajput perfumes. Please share the collection details and prices.';
    window.open('https://wa.me/917307312385?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
  });
});
document.querySelectorAll('.product [data-product]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const card=btn.closest('.product');
    const name=card?.dataset.name||'your perfume collection';
    const desc=card?.dataset.description||'';
    const price=card?.dataset.price||'';
    const msg=`Hello! I am interested in ${name}. ${desc} ${price}. Please share availability and ordering details.`;
    window.open('https://wa.me/917307312385?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
  });
});
const form=document.querySelector('#contactForm');
if(form){form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const d=new FormData(form);
  const msg=[
    'Hello Satyam Singh Rajput Perfumes',
    `Name: ${d.get('name')}`,
    `Email: ${d.get('email')}`,
    `Phone: ${d.get('phone')}`,
    `Message: ${d.get('message')}`
  ].join('\n');
  window.open('https://wa.me/917307312385?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
