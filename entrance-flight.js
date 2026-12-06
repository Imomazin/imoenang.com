/* Eternal Flame — original Imomazin artwork, one timeline, exact header handover. */
(()=>{'use strict';
window.imoEntranceFlight=({intro,complete})=>{
 const root=document.documentElement,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:true});
 const logo=intro.querySelector('.xp-entry-animation-source'),lit=intro.querySelector('.xp-eternal-lit'),header=document.querySelector('.xp-header .xp-logo img');
 const mobile=matchMedia('(max-width:600px)').matches,duration=mobile?2900:3800;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const mix=(a,b,p)=>a+(b-a)*p;
 const ease=(x,a,b)=>smooth((x-a)/(b-a));
 const set=(k,v)=>root.style.setProperty('--eternal-'+k,String(v));
 const nativeW=1672,nativeH=941,anchor={x:850,y:438};
 let done=false,frame=0,start=0,W=0,H=0,dpr=1,art=null,target=null,wait=0;
 let prepared=false;
 canvas.className='xp-eternal-canvas';canvas.setAttribute('aria-hidden','true');intro.prepend(canvas);
 const gold=(r,g,b,a)=>a>0&&r>85&&g>50&&r>g*.95&&b<g*.91;
 const partCanvas=()=>{const c=document.createElement('canvas');c.width=nativeW;c.height=nativeH;return c};
 function prepare(){
   if(prepared||!logo||!logo.complete||!logo.naturalWidth)return;
   prepared=true;
   try{
     const src=partCanvas(),sc=src.getContext('2d',{willReadFrequently:true});
     sc.drawImage(logo,0,0,nativeW,nativeH);
     const original=sc.getImageData(0,0,nativeW,nativeH);
     const base=partCanvas(),bc=base.getContext('2d');
     const rest=bc.createImageData(nativeW,nativeH);
     rest.data.set(original.data);
     const names=['upper','back','front'],images={};
     for(const name of names){const c=partCanvas(),context=c.getContext('2d');images[name]={c,context,data:context.createImageData(nativeW,nativeH)}}
     let count=0;
     for(let y=253;y<625;y++)for(let x=725;x<1015;x++){
       const i=(y*nativeW+x)*4,r=original.data[i],g=original.data[i+1],b=original.data[i+2],a=original.data[i+3];
       if(!gold(r,g,b,a))continue;
       // Keep the flag separate. The source figure's precise metallic pixels are used.
       if(y<275&&x>899)continue;
       const name=y<454?'upper':x<871?'back':'front';
       images[name].data.data.set(original.data.subarray(i,i+4),i);
       rest.data[i+3]=0;count++;
     }
     if(count<500)throw Error('Emblem figure mask unavailable');
     bc.putImageData(rest,0,0);
     for(const name of names)images[name].context.putImageData(images[name].data,0,0);
     art={base,upper:images.upper.c,back:images.back.c,front:images.front.c};
   }catch(_){art=null}
 }

 function resize(){
  W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,mobile?1.25:1.75);
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  const r=header?.getBoundingClientRect();
  if(r&&r.width&&r.height){const w=Math.min(r.width,r.height*nativeW/nativeH),h=w*nativeH/nativeW;target={x:r.left+(r.width-w)/2,y:r.top+(r.height-h)/2,w,h}}
  else target={x:20,y:20,w:100,h:100*nativeH/nativeW};
 }
 function finish(){if(done)return;done=true;cancelAnimationFrame(frame);clearTimeout(wait);removeEventListener('resize',resize);document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',hidden);canvas.remove();art=null;complete()}
 function key(e){if(e.key==='Escape'){e.preventDefault();finish()}}
 function hidden(){if(document.hidden)finish()}
 document.addEventListener('keydown',key);document.addEventListener('visibilitychange',hidden);addEventListener('resize',resize,{passive:true});
 if(!ctx||!logo||!lit||document.hidden){finish();return finish}
 resize();
 function flame(x,y,size,a,time){
   if(a<=0)return;
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=clamp(a);
   const aura=ctx.createRadialGradient(x,y,0,x,y,size*1.5);
   aura.addColorStop(0,'rgba(255,218,111,.38)');aura.addColorStop(.45,'rgba(234,123,30,.13)');
   aura.addColorStop(1,'rgba(211,80,14,0)');
   ctx.fillStyle=aura;ctx.beginPath();ctx.arc(x,y,size*1.5,0,Math.PI*2);ctx.fill();
   for(let k=2;k>=0;k--){
     const width=size*(.31-k*.073),height=size*(1.18-k*.16);
     const sway=Math.sin(time*16+k*2)*size*.08;
     const gradient=ctx.createLinearGradient(x,y+height*.55,x,y-height*.72);
     gradient.addColorStop(0,k===0?'#ff6b1b':k===1?'#ffb433':'#fff1bd');
     gradient.addColorStop(.7,k===0?'#ffbf4d':k===1?'#ffe4a4':'#fff9e3');
     gradient.addColorStop(1,'rgba(255,223,106,0)');
     ctx.fillStyle=gradient;
     ctx.beginPath();ctx.moveTo(x-width,y+height*.5);
     ctx.bezierCurveTo(x-width*1.15,y-height*.10,x+sway-width*.27,y-height*.38,x+sway,y-height*.72);
     ctx.bezierCurveTo(x+sway+width*.18,y-height*.40,x+width*1.05,y-height*.13,x+width,y+height*.5);
     ctx.closePath();ctx.fill();
   }
   ctx.restore();
 }
 function drawFigure(ox,oy,s,move,t){
   if(!art)return;
   const dx=-170*move,dy=250*move,zoom=1+.26*move;
   ctx.save();ctx.translate(ox,oy);ctx.scale(s,s);
   ctx.translate(anchor.x+dx,anchor.y+dy);
   ctx.rotate(-.085*move);ctx.scale(zoom,zoom);ctx.translate(-anchor.x,-anchor.y);
   ctx.shadowColor='#372310';ctx.shadowBlur=15*move;ctx.shadowOffsetY=12*move;
   function limb(name,hx,hy,angle){
     ctx.save();ctx.translate(hx,hy);ctx.rotate(angle);ctx.translate(-hx,-hy);
     ctx.drawImage(art[name],0,0);ctx.restore();
   }
   limb('back',818,466,-.13*move+Math.sin(t*13)*.025*move);
   ctx.drawImage(art.upper,0,0);
   limb('front',889,460,.14*move-Math.sin(t*11)*.035*move);
   ctx.restore();
 }

 function draw(time){
  // Stage time is shared by motion, light, typography and the real homepage.
  const t=Math.min(2.16,time*2.16/2.46),dock=ease(time,2.45,3.57),reveal=ease(time,2.28,3.36),handover=ease(time,3.38,3.64);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const width0=Math.min(W*(mobile?.95:.88),H*1.45,940);
  const width=mix(width0*(.96+.04*ease(time,0,.65)),target.w,dock),s=width/nativeW,height=nativeH*s;
  const ox=mix((W-width0)/2,target.x,dock)+(width0*(1-(.96+.04*ease(time,0,.65))))/2*(1-dock);
  const oy=mix(H*.39-width0*nativeH/nativeW/2,target.y,dock);
  const scene=(x,y)=>({x:ox+x*s,y:oy+y*s});
  // The first frame is continuous with the poster, followed by controlled depth and light.
  ctx.fillStyle='#07140f';ctx.fillRect(0,0,W,H);
  const pool=ctx.createRadialGradient(W*.5,H*.39,0,W*.5,H*.39,Math.max(W,H)*.69);
  pool.addColorStop(0,'rgba(31,64,47,.62)');pool.addColorStop(.55,'rgba(8,26,17,.38)');pool.addColorStop(1,'rgba(0,0,0,.13)');ctx.fillStyle=pool;ctx.fillRect(0,0,W,H);
  // Sparse ambient metal dust, deterministic and fading before the handover.
  ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<(mobile?13:30);i++){const angle=i*2.39996,rad=(.18+(i%11)*.037)*Math.min(W,H);const px=W*.5+Math.cos(angle+time*.045)*rad,py=H*.39+Math.sin(angle+time*.045)*rad-time*3;ctx.globalAlpha=(.12+.12*Math.sin(i+time*1.7)**2)*(1-reveal);ctx.fillStyle='#d4b778';ctx.beginPath();ctx.arc(px,py,i%5===0?1.15:.55,0,Math.PI*2);ctx.fill()}ctx.restore();
  // An expanding light aperture gives the real page a soft continuous reveal.
  if(reveal>0){ctx.save();ctx.globalCompositeOperation='destination-out';const flag=scene(1165,135),x=flag.x,y=flag.y;const r=Math.hypot(W,H)*(.08+reveal*1.3);const aperture=ctx.createRadialGradient(x,y,0,x,y,r);aperture.addColorStop(0,'rgba(0,0,0,1)');aperture.addColorStop(.62,'rgba(0,0,0,1)');aperture.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=aperture;ctx.fillRect(0,0,W,H);ctx.globalAlpha=ease(time,2.75,3.45);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.restore()}
  const detach=smooth((t-.12)/.40),returning=smooth((t-1.09)/.67),move=detach*(1-returning),stable=t<.12||t>=1.76;
  const litAmount=ease(time,2.05,2.4);
  ctx.save();ctx.globalAlpha=(1-handover)*(1-(lit.complete&&lit.naturalWidth?litAmount:0));
  if(stable||!art){ctx.drawImage(logo,ox,oy,width,height)}
  else{ctx.drawImage(art.base,ox,oy,width,height);drawFigure(ox,oy,s,move,t)}
  if(litAmount>0&&lit.complete&&lit.naturalWidth){ctx.globalAlpha=(1-handover)*litAmount;ctx.drawImage(lit,ox,oy,width,height)}ctx.globalAlpha=1-handover;
   // The fire is gathered from beneath the figure and guided into the actual flag.
   if(t>=.43&&t<=1.98){
     const rise=smooth((t-.48)/.34),journey=smooth((t-1.09)/.67);
     const low=scene(550,815),hand=scene(590,650),flag=scene(1165,135);
     let fx=low.x+(hand.x-low.x)*rise,fy=low.y+(hand.y-low.y)*rise;
     if(journey>0){
       const q=journey;
       const x1=hand.x+width*.015,y1=hand.y-height*.38,x2=flag.x-width*.08,y2=flag.y+height*.18;
       fx=Math.pow(1-q,3)*hand.x+3*Math.pow(1-q,2)*q*x1+3*(1-q)*q*q*x2+q*q*q*flag.x;
       fy=Math.pow(1-q,3)*hand.y+3*Math.pow(1-q,2)*q*y1+3*(1-q)*q*q*y2+q*q*q*flag.y;
       if(q>.07){
         ctx.save();ctx.globalCompositeOperation='lighter';
         ctx.strokeStyle='rgba(254,189,86,'+(Math.sin(Math.PI*q)*.65)+')';
         ctx.shadowColor='#ffbb54';ctx.shadowBlur=14;
         ctx.lineWidth=Math.max(1.2,width*.0022);
         ctx.beginPath();ctx.moveTo(hand.x,hand.y);
         for(let i=1;i<=12;i++){const z=q*i/12,ix=Math.pow(1-z,3)*hand.x+3*Math.pow(1-z,2)*z*x1+3*(1-z)*z*z*x2+z*z*z*flag.x,iy=Math.pow(1-z,3)*hand.y+3*Math.pow(1-z,2)*z*y1+3*(1-z)*z*z*y2+z*z*z*flag.y;ctx.lineTo(ix,iy)}
         ctx.stroke();ctx.restore();
       }
     }
     const appear=smooth((t-.43)/.16)*(1-smooth((t-1.75)/.22));
     flame(fx,fy,Math.max(18,width*.069)*(1-.35*journey),appear,t);
   }
   // A single localized flash crowns the unaltered original flag.
   if(t>=1.76&&t<2.14){
     const impact=smooth((t-1.76)/.08)*(1-smooth((t-1.86)/.26)),point=scene(1165,135);
     ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=impact*.75;
     const g=ctx.createRadialGradient(point.x,point.y,0,point.x,point.y,width*.18);
     g.addColorStop(0,'rgba(255,245,185,.92)');g.addColorStop(.15,'rgba(255,210,99,.37)');
     g.addColorStop(1,'rgba(255,176,66,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(point.x,point.y,width*.18,0,Math.PI*2);ctx.fill();
     ctx.restore();
   }
   // The newly gathered fire becomes the enduring, restrained signature of the flag.
   if(t>=1.77&&time<2.65){
     const kindle=smooth((t-1.77)/.20);
     const tip=scene(1165,135),size=Math.max(11,width*.028);
     flame(tip.x,tip.y-size*.5,size,kindle*.75*(1-ease(time,2.16,2.65)),time);
   }
   // A small reflective sweep gives the finished metallic signature its final weight.
   if(t>=1.86&&t<2.14){
     const q=smooth((t-1.86)/.28);
     ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=(1-q)*.32;
     ctx.translate(ox+width*(.2+q*.65),oy+height*.66);
     ctx.rotate(-.25);const ray=ctx.createLinearGradient(-width*.05,0,width*.05,0);
     ray.addColorStop(0,'rgba(255,255,255,0)');ray.addColorStop(.5,'#ffda85');
     ray.addColorStop(1,'rgba(255,255,255,0)');
     ctx.fillStyle=ray;ctx.fillRect(-width*.05,-height*.05,width*.1,height*.26);ctx.restore();
   }
   ctx.restore();

  set('text',(1-ease(time,2.11,2.69)));intro.querySelector('#xp-enter').style.opacity=String(1-ease(time,3.25,3.68));set('progress',time/3.8);set('logo',handover);
  set('portrait',ease(time,2.45,3.35));set('copy',ease(time,2.62,3.46));set('role',ease(time,2.78,3.57));set('detail',ease(time,2.91,3.73));
 }
 function tick(now){if(done)return;if(!start)start=now;const time=Math.min(3.8,(now-start)/duration*3.8);try{draw(time)}catch{finish();return}if(time>=3.8){finish();return}frame=requestAnimationFrame(tick)}
 function begin(){if(done)return;if(!logo.complete||!logo.naturalWidth){finish();return}prepare();intro.classList.add('is-live');intro.dataset.flightStyle='eternal-flame';frame=requestAnimationFrame(tick)}
 if(logo.complete&&logo.naturalWidth&&lit.complete&&lit.naturalWidth)begin();else{wait=setTimeout(begin,650);Promise.allSettled([logo.decode(),lit.decode()]).then(()=>{if(done||start||intro.classList.contains('is-live'))return;clearTimeout(wait);begin()})}
 return finish;
};
})();
