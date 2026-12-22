// Снег для всех лендингов. Щоб вимкнути — зітріть увесь код у цьому файлі.
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
document.body.appendChild(c);
const x=c.getContext('2d');let w,h,f=[];
const N=innerWidth<700?28:55;
function rs(){const d=devicePixelRatio||1;w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
rs();addEventListener('resize',rs);
for(let i=0;i<N;i++)f.push({x:Math.random()*w,y:Math.random()*h,r:8+Math.random()*10,s:.3+Math.random()*.8,a:Math.random()*6.28,o:.6+Math.random()*.35});
function t(){x.clearRect(0,0,w,h);for(const p of f){p.y+=p.s;p.a+=.012;p.x+=Math.sin(p.a)*.5;if(p.y>h+5){p.y=-5;p.x=Math.random()*w}
x.globalAlpha=p.o;x.font=p.r+'px sans-serif';x.fillStyle='#fff';x.shadowColor='rgba(90,130,180,.55)';x.shadowBlur=4;x.fillText('❄',p.x,p.y)}
requestAnimationFrame(t)}t()})();
