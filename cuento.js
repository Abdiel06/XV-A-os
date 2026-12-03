'use strict';
(() => {
const byId=id=>document.getElementById(id);
const envelope=document.querySelector('.envelope');
if(envelope) envelope.addEventListener('click',()=>byId('open').click());
const star=byId('wish-star'), answer=byId('wish-answer');
star.addEventListener('click',()=>{star.classList.add('lit');star.setAttribute('aria-expanded','true');answer.hidden=false;});
byId('add-calendar').addEventListener('click',()=>{
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Okianys XV//Invitacion//ES','BEGIN:VEVENT','UID:okianys-xv-20261226@invitacion.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART:20261227T000000Z','SUMMARY:Mis XV años - Okianys Lianeth','LOCATION:Sala Comunal de Limón','END:VEVENT','END:VCALENDAR'];
 const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='Okianys-XV.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
const list=byId('photos'),dots=byId('gallery-dots');
function updateDots(){const items=[...list.querySelectorAll('.photo')]; if(!items.length)return; let best=0,min=Infinity;const rect=list.getBoundingClientRect();items.forEach((item,i)=>{const r=item.getBoundingClientRect();const distance=Math.abs((r.left+r.right-rect.left-rect.right)/2);if(distance<min){min=distance;best=i}});[...dots.children].forEach((x,i)=>x.classList.toggle('active',i===best));}
for(const item of list.querySelectorAll('.photo'))dots.append(document.createElement('span'));
list.addEventListener('scroll',updateDots,{passive:true});window.addEventListener('resize',updateDots);byId('open').addEventListener('click',()=>setTimeout(updateDots,1300));
const game=byId('game-targets'),status=byId('game-status'),jar=document.querySelector('.jar'),reset=byId('game-reset'),positions=[[10,12],[65,8],[25,42],[75,44],[43,3]];let caught=0;
function initGame(){caught=0;game.replaceChildren();jar.classList.remove('full');jar.querySelectorAll('circle').forEach(c=>c.classList.remove('caught'));status.textContent='0 / 5 luciérnagas';reset.hidden=true;positions.forEach(([x,y],i)=>{const b=document.createElement('button');b.type='button';b.className='game-fly';b.setAttribute('aria-label','Atrapar luciérnaga '+(i+1));b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');b.style.setProperty('--delay',(-i*.55)+'s');b.addEventListener('click',()=>{if(b.disabled)return;b.disabled=true;b.classList.add('caught');jar.querySelectorAll('circle')[caught].classList.add('caught');caught++;status.textContent=caught+' / 5 luciérnagas';if(caught===5){jar.classList.add('full');status.textContent='¡Gracias por iluminar mi noche!';reset.hidden=false;reset.focus({preventScroll:true});}});game.append(b);});}
reset.addEventListener('click',()=>{initGame();game.querySelector('button').focus({preventScroll:true});});initGame();
})();
