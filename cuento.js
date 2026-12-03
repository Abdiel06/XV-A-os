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
const game=byId('game-targets'),status=byId('game-status'),jar=document.querySelector('.jar'),reset=byId('game-reset'),ignite=byId('jar-ignite'),positions=[[12,12],[42,0],[69,9],[7,52],[78,48]];
const flyArt='<svg viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="flyHalo"><stop stop-color="#fff7a4" stop-opacity=".95"/><stop offset="1" stop-color="#ffbf27" stop-opacity="0"/></radialGradient></defs><circle cx="30" cy="33" r="29" fill="url(#flyHalo)"/><g transform="rotate(27 30 30)"><g class="wing" fill="#fff4b7" stroke="#e8c66a" stroke-width=".7"><path d="M29 27C11 6 2 20 16 33L29 30Z"/><path d="M31 27C49 6 58 20 44 33L31 30Z"/><path d="M27 31Q10 29 14 41Q22 46 29 34"/><path d="M33 31Q50 29 46 41Q38 46 31 34"/></g><ellipse cx="30" cy="34" rx="6" ry="11" fill="#ffdb52" stroke="#e7a837"/><ellipse cx="30" cy="38" rx="5" ry="7" fill="#fff9a6"/><ellipse cx="30" cy="22" rx="5" ry="5" fill="#a5762e" stroke="#ffda70"/><path d="M27 19q-5-8-8-5m14 5q5-8 8-5" fill="none" stroke="#fbdc87" stroke-width="1.2" stroke-linecap="round"/></g></svg>';let caught=0,generation=0;
function finish(b,animate=true){if(b.disabled)return;let index=caught++,version=generation;const target=jar.querySelectorAll('.jar-light')[index];const from=b.getBoundingClientRect(),to=jar.getBoundingClientRect();b.disabled=true;b.classList.add('caught');
function light(){if(version!==generation)return;target.classList.add('caught');if(caught===5)jar.classList.add('full')}
if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof b.animate==='function'){const traveler=document.createElement('div');traveler.className='fly-traveler';traveler.innerHTML=flyArt;traveler.style.left=from.left+'px';traveler.style.top=from.top+'px';document.getElementById('luces').append(traveler);const dx=to.left+to.width*.59-from.left-24,dy=to.top+to.height*.66-from.top-24;traveler.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+dx*.45+'px,'+(dy*.4-55)+'px) scale(.8)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(.28)',opacity:0}],{duration:660,easing:'ease-in-out'}).finished.then(()=>{traveler.remove();light()}).catch(()=>{traveler.remove();light()});}else light();
status.textContent=caught+' / 5  ✦';if(caught===5){reset.hidden=false;ignite.hidden=true;status.setAttribute('aria-label','Cinco luciérnagas atrapadas');}}
function initGame(){generation++;caught=0;game.replaceChildren();jar.classList.remove('full');jar.querySelectorAll('.jar-light').forEach(c=>c.classList.remove('caught'));status.textContent='0 / 5  ✦';status.removeAttribute('aria-label');reset.hidden=true;ignite.hidden=false;positions.forEach(([x,y],i)=>{const b=document.createElement('button');b.type='button';b.className='game-fly';b.innerHTML=flyArt;b.setAttribute('aria-label','Atrapar luciérnaga '+(i+1));b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');b.style.setProperty('--delay',(-i*.55)+'s');b.addEventListener('click',()=>finish(b));game.append(b);});}
ignite.addEventListener('click',()=>game.querySelectorAll('button:not(:disabled)').forEach(b=>finish(b)));
reset.addEventListener('click',()=>{initGame();game.querySelector('button').focus({preventScroll:true});});initGame();
})();
