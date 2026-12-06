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
     const width=size*(.31-k*.073),height=size*(1.18-k*.16)*(1+.09*Math.sin(time*23+k*2.3));
     const sway=(Math.sin(time*19+k*2)+.45*Math.sin(time*31+k*1.3))*size*.105;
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
  const litAmount=ease(t,1.91,2.15);
  ctx.save();ctx.globalAlpha=(1-handover)*(1-(lit.complete&&lit.naturalWidth?litAmount:0));
  if(stable||!art){ctx.drawImage(logo,ox,oy,width,height)}
  else{ctx.drawImage(art.base,ox,oy,width,height);drawFigure(ox,oy,s,move,t)}
  if(litAmount>0&&lit.complete&&lit.naturalWidth){ctx.globalAlpha=(1-handover)*litAmount;ctx.drawImage(lit,ox,oy,width,height)}ctx.globalAlpha=1-handover;
   // A flame at the actual gripping hand, carried up the pole, then transferred
   // along the flag's upper silhouette to its existing lit tip.
   const handAt=m=>{
     const dx=-170*m,dy=250*m,z=1+.26*m,angle=-.085*m;
     const x=(858-anchor.x)*z,y=(266-anchor.y)*z;
     return {x:anchor.x+dx+x*Math.cos(angle)-y*Math.sin(angle),y:anchor.y+dy+x*Math.sin(angle)+y*Math.cos(angle)};
   };
   const bezier=(p0,p1,p2,p3,q)=>{const u=1-q;return {x:u*u*u*p0.x+3*u*u*q*p1.x+3*u*q*q*p2.x+q*q*q*p3.x,y:u*u*u*p0.y+3*u*u*q*p1.y+3*u*q*q*p2.y+q*q*q*p3.y}};
   const route=tt=>{
     const m=smooth((tt-.12)/.40)*(1-smooth((tt-1.09)/.67)),hand=handAt(m);
     // The little flame travels beside the upper grip, outside the climber's face.
     const grip={x:hand.x-13,y:hand.y-12};
     if(tt<.93){const q=ease(tt,.47,.93);return bezier({x:594,y:828},{x:610,y:735},{x:grip.x-30,y:grip.y+54},grip,q)}
     if(tt<1.57)return grip;
     const launch=handAt(smooth((1.57-.12)/.40)*(1-smooth((1.57-1.09)/.67)));
     const a={x:launch.x-13,y:launch.y-12},finial={x:970,y:43},tip={x:1165,y:135};
     if(tt<1.76)return bezier(a,{x:892,y:210},{x:941,y:91},finial,ease(tt,1.57,1.76));
     return bezier(finial,{x:1027,y:45},{x:1124,y:128},tip,ease(tt,1.76,1.92));
   };
   if(t>=.43&&t<=2.10){
     const point=route(t),fire=scene(point.x,point.y);
     const lift=ease(t,.43,.59),carry=ease(t,.70,.96),transfer=ease(t,1.57,1.92),fade=1-ease(t,1.92,2.10);
     const size=Math.max(8,width*(.042-.018*carry+.013*transfer));
     // The trail consists of cooling embers with short lifetimes, not a solid beam.
     ctx.save();ctx.globalCompositeOperation='lighter';
     for(let k=1;k<=13;k++){
       const age=k*.013,tt=t-age;if(tt<.44)continue;
       const previous=route(tt),p=scene(previous.x,previous.y);
       const spread=(k/13)*width*.009,dx=Math.sin(k*12.9+time*5.3)*spread,dy=-k*width*.0017;
       const alpha=lift*fade*(1-k/14)*.66;
       ctx.globalAlpha=alpha;ctx.fillStyle=k<4?'#fff1b6':'#ee9b40';ctx.beginPath();ctx.arc(p.x+dx,p.y+dy,Math.max(.6,width*.0015*(1-k/17)),0,Math.PI*2);ctx.fill();
     }
     ctx.restore();
     flame(fire.x,fire.y-size*.36,size,lift*fade,t);
   }
   // A single localized flash crowns the unaltered original flag.
   if(t>=1.92&&t<2.16){
     const impact=smooth((t-1.92)/.08)*(1-smooth((t-2.00)/.15)),point=scene(1165,135);
     ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=impact*.55;
     const g=ctx.createRadialGradient(point.x,point.y,0,point.x,point.y,width*.18);
     g.addColorStop(0,'rgba(255,245,185,.92)');g.addColorStop(.15,'rgba(255,210,99,.37)');
     g.addColorStop(1,'rgba(255,176,66,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(point.x,point.y,width*.18,0,Math.PI*2);ctx.fill();
     ctx.restore();
   }
   // The newly gathered fire becomes the enduring, restrained signature of the flag.
   if(t>=1.92&&time<2.65){
     const kindle=smooth((t-1.92)/.12);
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
  set('portrait',ease(time,2.45,3.35));set('portrait-zoom',ease(time,2.80,3.79));set('copy',ease(time,2.62,3.46));set('role',ease(time,2.78,3.57));set('detail',ease(time,2.91,3.73));
 }
 function tick(now){if(done)return;if(!start)start=now;const time=Math.min(3.8,(now-start)/duration*3.8);try{draw(time)}catch{finish();return}if(time>=3.8){finish();return}frame=requestAnimationFrame(tick)}
 function begin(){if(done)return;if(!logo.complete||!logo.naturalWidth){finish();return}prepare();intro.classList.add('is-live');intro.dataset.flightStyle='eternal-flame';frame=requestAnimationFrame(tick)}
 if(logo.complete&&logo.naturalWidth&&lit.complete&&lit.naturalWidth)begin();else{wait=setTimeout(begin,650);Promise.allSettled([logo.decode(),lit.decode()]).then(()=>{if(done||start||intro.classList.contains('is-live'))return;clearTimeout(wait);begin()})}
 return finish;
};
})();
