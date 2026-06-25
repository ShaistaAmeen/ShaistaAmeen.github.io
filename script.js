/* SHAISTA AMEEN — PORTFOLIO v6 */

// CURSOR
const dot=document.getElementById('cursor-dot');
const ring=document.getElementById('cursor-ring');
let mx=window.innerWidth/2,my=window.innerHeight/2,rx=mx,ry=my;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.13;ry+=(my-ry)*.13;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{dot.style.width='16px';dot.style.height='16px';dot.style.background='var(--vlt)'});
  el.addEventListener('mouseleave',()=>{dot.style.width='8px';dot.style.height='8px';dot.style.background='var(--cyan)'});
});

// NAV
const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>50),{passive:true});

// BURGER
const burger=document.getElementById('burger');
const navLinks=document.getElementById('nav-links');
burger.addEventListener('click',()=>{
  const o=navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded',o);
  document.body.style.overflow=o?'hidden':'';
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  navLinks.classList.remove('open');
  burger.setAttribute('aria-expanded',false);
  document.body.style.overflow='';
}));

// TYPEWRITER
const preEl=document.getElementById('pre-typed');
const descEl=document.getElementById('hero-desc');
const preTxt='initializing portfolio.exe ...';
const descTxt='CS student. Policy builder. Freelancer. I work at the intersection of technology and human impact — and I\'m coming for the rooms where those two worlds meet.';
function type(el,txt,spd,cb){let i=0;const iv=setInterval(()=>{el.textContent+=txt[i++];if(i>=txt.length){clearInterval(iv);if(cb)setTimeout(cb,200);}},spd);}
window.addEventListener('load',()=>setTimeout(()=>type(preEl,preTxt,35,()=>type(descEl,descTxt,22,null)),300));

// HERO CANVAS
(function(){
  const cv=document.getElementById('hero-canvas');
  if(!cv)return;
  const ctx=cv.getContext('2d');
  let W,H;
  function resize(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;}
  resize();
  addEventListener('resize',resize,{passive:true});
  const DOTS=Array.from({length:70},()=>({
    x:Math.random(),y:Math.random(),
    r:Math.random()*1.4+.3,
    vx:(Math.random()-.5)*.00022,vy:(Math.random()-.5)*.00022,
    col:Math.random()>.6?[168,85,247]:[0,245,255]
  }));
  function frame(){
    ctx.clearRect(0,0,W,H);
    const hy=H*.5;
    for(let i=0;i<=20;i++){const p=i/20,e=Math.pow(p,2.2),y=hy+(H-hy)*e,a=.025+e*.09;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.strokeStyle=`rgba(0,245,255,${a})`;ctx.lineWidth=.5;ctx.stroke();}
    for(let i=0;i<=22;i++){const x=(i/22)*W;ctx.beginPath();ctx.moveTo(W/2,hy);ctx.lineTo(x,H);ctx.strokeStyle='rgba(0,245,255,.035)';ctx.lineWidth=.5;ctx.stroke();}
    DOTS.forEach(d=>{
      d.x+=d.vx;d.y+=d.vy;
      if(d.x<0||d.x>1)d.vx*=-1;if(d.y<0||d.y>1)d.vy*=-1;
      ctx.beginPath();ctx.arc(d.x*W,d.y*H,d.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${d.col},.45)`;ctx.fill();
    });
    for(let i=0;i<DOTS.length;i++)for(let j=i+1;j<DOTS.length;j++){
      const dx=(DOTS[i].x-DOTS[j].x)*W,dy=(DOTS[i].y-DOTS[j].y)*H,dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<110){ctx.beginPath();ctx.moveTo(DOTS[i].x*W,DOTS[i].y*H);ctx.lineTo(DOTS[j].x*W,DOTS[j].y*H);ctx.strokeStyle=`rgba(0,245,255,${.065*(1-dist/110)})`;ctx.lineWidth=.4;ctx.stroke();}
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

// SCROLL REVEAL
const allRev=document.querySelectorAll('.rev');
const io=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const siblings=[...(entry.target.parentElement?.children||[])];
    const idx=siblings.indexOf(entry.target);
    setTimeout(()=>entry.target.classList.add('vis'),idx*90);
    io.unobserve(entry.target);
  });
},{threshold:.08});
allRev.forEach(el=>io.observe(el));
