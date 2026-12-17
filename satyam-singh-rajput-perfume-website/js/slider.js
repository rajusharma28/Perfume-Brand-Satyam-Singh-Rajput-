document.querySelectorAll('.hero[data-slider]').forEach(hero=>{
 const slides=[...hero.querySelectorAll('.hero-slide')], dots=hero.querySelector('.dots');
 if(slides.length<2)return;
 let index=0,timer;
 slides.forEach((s,i)=>{if(i>0)s.hidden=true;});
 if(dots){dots.innerHTML='';slides.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Go to slide '+(i+1));b.addEventListener('click',()=>show(i));dots.appendChild(b);});}
 function show(n){
  index=(n+slides.length)%slides.length;
  slides.forEach((s,i)=>{
   s.hidden=i!==index;
   s.setAttribute('aria-hidden',String(i!==index));
  });
  if(dots)[...dots.children].forEach((d,i)=>{
   d.classList.toggle('active',i===index);
   d.setAttribute('aria-current',i===index?'true':'false');
  });
 }
 hero.querySelector('[data-prev]')?.addEventListener('click',()=>{show(index-1);restart();});
 hero.querySelector('[data-next]')?.addEventListener('click',()=>{show(index+1);restart();});
 function restart(){clearInterval(timer);timer=setInterval(()=>show(index+1),5500);}
 show(0);restart();
});
