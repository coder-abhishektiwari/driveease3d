// DriveEase 3D — Main JS

// LOADER
window.addEventListener('load',()=>{
  const fill=document.getElementById('ldFill');
  const loader=document.getElementById('loader');
  let w=0;
  const iv=setInterval(()=>{
    w+=Math.random()*14+4;
    if(w>=100){w=100;clearInterval(iv);}
    if(fill)fill.style.width=w+'%';
    if(w>=100)setTimeout(()=>{if(loader)loader.classList.add('hide');},500);
  },100);
});

// CURSOR
const cur=document.getElementById('cur');
const curf=document.getElementById('curf');
let mx=0,my=0,fx=0,fy=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  if(cur){cur.style.left=mx+'px';cur.style.top=my+'px';}
});
(function animCur(){
  fx+=(mx-fx)*0.13;fy+=(my-fy)*0.13;
  if(curf){curf.style.left=fx+'px';curf.style.top=fy+'px';}
  requestAnimationFrame(animCur);
})();
document.querySelectorAll('a,button,.fcard,.pay-card,.step-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{if(curf)curf.style.transform='translate(-50%,-50%) scale(2.2)';});
  el.addEventListener('mouseleave',()=>{if(curf)curf.style.transform='translate(-50%,-50%) scale(1)';});
});

// NAVBAR SCROLL
const nb=document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  if(nb)nb.classList.toggle('scrolled',window.scrollY>50);
});

// MOBILE MENU
const hb=document.getElementById('hb');
const mm=document.getElementById('mm');
if(hb&&mm){
  hb.addEventListener('click',()=>mm.classList.toggle('open'));
  mm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mm.classList.remove('open')));
}

// HERO 3D TILT
const hCard=document.getElementById('hCard');
if(hCard){
  document.addEventListener('mousemove',e=>{
    const r=hCard.getBoundingClientRect();
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    const rx=((e.clientY-cy)/22).toFixed(1);
    const ry=((-(e.clientX-cx))/22).toFixed(1);
    hCard.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  hCard.addEventListener('mouseleave',()=>{
    hCard.style.transform='perspective(900px) rotateY(-8deg) rotateX(4deg)';
  });
}

// SCROLL REVEAL
const sObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');sObs.unobserve(e.target);}});
},{threshold:0.08});
document.querySelectorAll('.fcard,.pay-card,.step-card,.stat-box').forEach(el=>sObs.observe(el));

// COUNTER ANIMATION
const cObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el=e.target;
      const target=parseInt(el.dataset.target);
      const isD=el.dataset.decimal==='true';
      let cur=0;const step=target/60;
      const iv=setInterval(()=>{
        cur+=step;
        if(cur>=target){cur=target;clearInterval(iv);}
        el.textContent=isD?(cur/10).toFixed(1):Math.floor(cur);
      },18);
      cObs.unobserve(el);
    }
  });
},{threshold:0.5});
document.querySelectorAll('[data-target]').forEach(el=>cObs.observe(el));

// FLEET FILTER
window.filterFleet=function(cat,btn){
  document.querySelectorAll('.ff-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.fcard').forEach(c=>{
    const show=cat==='all'||c.dataset.cat===cat;
    c.classList.toggle('hidden',!show);
  });
};

// PAYMENT SELECTION
document.querySelectorAll('.pay-opt').forEach(opt=>{
  opt.addEventListener('click',()=>{
    document.querySelectorAll('.pay-opt').forEach(o=>o.classList.remove('sel'));
    opt.classList.add('sel');
    const pi=document.getElementById('selPay');
    if(pi)pi.value=opt.dataset.method;
  });
});

// BOOKING PRICE CALC
let selRate=6000,selDays=0;
window.updateCar=function(val){
  selRate=parseInt(val)||6000;
  const names={6000:'Mercedes C-Class',7000:'BMW 3 Series',8000:'Mercedes AMG GT',4500:'Toyota Fortuner',2800:'Hyundai Creta',3500:'Mahindra XUV700',2200:'Skoda Slavia',2500:'Tata Nexon EV',1800:'Honda City',1200:'Maruti Baleno'};
  const sc=document.getElementById('sumCar');
  const sr=document.getElementById('sumRate');
  if(sc)sc.textContent=names[val]||'';
  if(sr)sr.textContent='₹'+parseInt(val).toLocaleString('en-IN')+'/day';
  calcTotal();
};
window.calcDays=function(){
  const p=document.getElementById('bkPickup');
  const r=document.getElementById('bkReturn');
  if(!p||!r||!p.value||!r.value)return;
  selDays=Math.max(1,Math.round((new Date(r.value)-new Date(p.value))/86400000));
  const sd=document.getElementById('sumDays');
  const sp=document.getElementById('sumPickup');
  const sr2=document.getElementById('sumReturn');
  if(sd)sd.textContent=selDays+' day(s)';
  if(sp)sp.textContent=p.value;
  if(sr2)sr2.textContent=r.value;
  calcTotal();
};
function calcTotal(){
  const sub=selRate*selDays;
  const tax=Math.round(sub*0.18);
  const total=sub+tax;
  const fmt=n=>'₹'+n.toLocaleString('en-IN');
  ['sumSub','sumTax','sumTotal'].forEach((id,i)=>{
    const el=document.getElementById(id);
    if(el)el.textContent=fmt([sub,tax,total][i]);
  });
}

// BOOKING MODAL
window.confirmBooking=function(e){
  if(e)e.preventDefault();
  const m=document.getElementById('bModal');
  if(m)m.classList.add('show');
};
window.closeModal=function(){
  const m=document.getElementById('bModal');
  if(m)m.classList.remove('show');
};
