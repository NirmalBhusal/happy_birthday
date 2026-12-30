const stars = document.getElementById('stars');
const petals = document.getElementById('petals');
const begin = document.getElementById('begin');
const wishBtn = document.getElementById('wishBtn');
const wishResult = document.getElementById('wishResult');
const replay = document.getElementById('replay');

for (let i=0;i<65;i++){
  const s=document.createElement('span');s.className='star';s.textContent=Math.random()>.5?'✧':'·';
  s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';
  s.style.fontSize=(7+Math.random()*13)+'px';s.style.animationDelay=(Math.random()*4)+'s';stars.appendChild(s);
}
function shower(count=24){
  const symbols=['✿','❀','✧','♡','✦'];
  for(let i=0;i<count;i++){
    const p=document.createElement('span');p.className='petal';p.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    p.style.left=Math.random()*100+'vw';p.style.fontSize=(12+Math.random()*18)+'px';
    p.style.setProperty('--x',(Math.random()*220-110)+'px');
    p.style.animationDuration=(5+Math.random()*6)+'s';p.style.animationDelay=(Math.random()*2)+'s';
    petals.appendChild(p);p.addEventListener('animationend',()=>p.remove());
  }
}
setInterval(()=>shower(2),1700);
begin.addEventListener('click',()=>{document.getElementById('message').scrollIntoView({behavior:'smooth'});shower(30)});
wishBtn.addEventListener('click',()=>{
  wishResult.textContent='Your wish is on its way. May something wonderful find you. ✨';
  shower(55);
  wishBtn.textContent='Wish sent with love ✓';
});
replay.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});shower(45)});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
