(() => {
 const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const screen=$('#screen'), stops=all('#stops div'), photos=all('#photos img');
 const beats=all('.beat'), rail=all('#rail a'), nav=all('nav a'), motion=$('#motion');
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const labels=['Scroll to explore','Next idea','Next method','Enter the mind','See generation','Look to the horizon','Open the atlas','Restart'];
 const passages=[
   ['01  /  Narrow AI','One task, mastered'],
   ['02  /  Machine Learning','Patterns from data'],
   ['03  /  Deep Learning','Layers of perception'],
   ['The Mind  /  Interactive','Perceive, reason, generate'],
   ['Creation','New words and images'],
   ['Horizon','Beyond a single task'],
   ['Landscape','A map of the field']
 ];
 const clamp=n=>Math.min(1,Math.max(0,n));
 const smooth=n=>clamp(n)**2*(3-2*clamp(n));
 let firstRead=true,legHeight=stops[1].offsetTop;
 let moving=!preference.matches, rendering, desired=0, p=0, index=-1;
 let x=0,y=0,mx=0,my=0,frame=0,last=0,time=0;
 const wake=()=>{if(!frame)frame=requestAnimationFrame(draw)};
 const summon=$('#summon');
 summon.onclick=()=>{
   const active=summon.getAttribute('aria-pressed')!=='true';
   summon.setAttribute('aria-pressed',active);
   summon.textContent=active?'Return to the still':'Summon the mind in 3D';
   wake();
 };
 const reveal=$('#reveal');
 let hovering=false,locked=false,keyPreview=false,symbolic=0;
 function swap(){
   const active=hovering||locked||keyPreview;
   reveal.setAttribute('aria-pressed',String(active));
   reveal.querySelector('span').textContent=active?'Neural AI':'Reveal symbolic AI';
   wake();
 }
 reveal.onpointermove=e=>{
   if(e.pointerType==='mouse'&&!hovering&&!locked){hovering=true;swap()}
 };
 reveal.onpointerleave=()=>{hovering=false;swap()};
 reveal.onfocus=()=>{keyPreview=reveal.matches(':focus-visible');swap()};
 reveal.onblur=()=>{keyPreview=locked=false;swap()};
 reveal.onclick=()=>{locked=!locked;keyPreview=hovering=false;swap()};
 reveal.onkeydown=e=>{if(e.key==='Escape'){locked=keyPreview=hovering=false;swap()}};
 function read(){
   const height=stops[1].offsetTop;
   if(height!==legHeight){
     legHeight=height;
     if(!firstRead&&screen.getBoundingClientRect().bottom>0)
       scrollTo({top:desired*height,behavior:'instant'});
   }
   firstRead=false;
   desired=Math.max(0,Math.min(7,scrollY/height));
   wake();
 }
 function go(i){
   stops[i].scrollIntoView({behavior:moving?'smooth':'instant'});
   history.replaceState(null,'','#'+stops[i].id);
 }
 document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
   if(e.ctrlKey||e.shiftKey||e.metaKey)return;
   const n=stops.indexOf($(link.hash));
   if(n>=0){e.preventDefault();go(n)}
 });
 addEventListener('keydown',e=>{
   if(e.target.id==='moveMind'||$('#roster').open||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.target.matches('input,select,textarea'))return;
   const dir={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,PageDown:1,PageUp:-1}[e.key];
   if(e.key==='Home'){e.preventDefault();go(0)}
   else if(dir){
     const dest=Math.round(desired)+dir;
     if(dest>=0&&dest<stops.length){e.preventDefault();go(dest)}
   }
 });
 function toggle(value,first=false){
   const i=Math.round(desired);
   moving=value;
   document.body.classList.toggle('still',!value);
   motion.setAttribute('aria-pressed',value);
   motion.title='Motion '+(value?'on':'off');
   motion.querySelector('b').textContent=value?'on':'off';
   if(!moving)mx=my=0;
   legHeight=stops[1].offsetTop;
   if(!first)stops[i].scrollIntoView({behavior:'instant'});
   read();
 }
 motion.onclick=()=>toggle(!moving);
 preference.onchange=()=>toggle(!preference.matches);
 addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse'){x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
 });
 for(const event of ['scroll','resize','pageshow','orientationchange'])addEventListener(event,read,{passive:true});
 $('#roster').addEventListener('close',wake);
 function update(i){
   index=i;
   if(i!==0){locked=keyPreview=hovering=false;symbolic=0;swap()}
   screen.dataset.shot=i;
   rail.forEach((a,k)=>k===i?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
   nav.forEach((a,k)=>k===(i===7?2:i?1:0)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
   $('.count span').textContent='0'+(i+1);
   $('#next').href='#'+stops[(i+1)%8].id;
   $('#next').textContent=labels[i];
 }
 function draw(now){
   frame=0;
   const dt=Math.min(80,now-last);last=now;
   const ease=moving?1-Math.exp(-dt/85):1;
   p=moving?p+(desired-p)*ease:Math.round(desired);
   if(moving){time+=dt/1000;mx+=(x-mx)*ease;my+=(y-my)*ease}
   const i=Math.round(p);
   if(index!==i)update(i);
   if($('#roster').open)return;
   if(screen.getBoundingClientRect().bottom<1)return;
   const w=screen.clientWidth,h=screen.clientHeight,mobile=matchMedia('(max-aspect-ratio:1/1),(max-width:700px)').matches;
   const impact=smooth((p-5.04)/.8);
   const flash=moving?Math.exp(-(((p-5.78)*10)**2)):0;
   if(!$('#space').hidden)$('#space').style.setProperty('--fall',(impact*15)+'vmin');
   $('#flare').style.opacity=flash*.88;
   screen.style.setProperty('--progress',Math.min(100,(1+p)*100/8)+'%');
   const leg=Math.min(6,Math.floor(p)), mid=1-smooth((Math.abs(p-leg-.5)-.055)/.165);
   const passage=$('#passage');
   if(passage.dataset.leg!==String(leg)){
     passage.dataset.leg=leg;
     passage.querySelector('small').textContent=passages[leg][0];
     passage.querySelector('span').textContent=passages[leg][1];
   }
   passage.style.opacity=mid;
   passage.style.transform='translateX('+((leg+.5-p)*12)+'vw)';
   screen.style.setProperty('--grade',1-mid*.58);
   beats.forEach((el,k)=>{
     const d=p-k;
     const opacity=1-smooth((Math.abs(d)-(k===4?.19:.09))/(k===4?.20:.27));
     el.style.opacity=opacity;
     el.inert=opacity<.25;
     if(k===7) el.style.transform='none';
     else el.style.transform='translateY(calc(-50% - '+(d*19)+'svh))';
   });
   const summoned=summon.getAttribute('aria-pressed')==='true';
   $('#moveMind').inert=!summoned||i!==4||Math.abs(p-4)>.26;
   window.worldAudio?.(p);
   const target=Number(hovering||locked||keyPreview);
   symbolic+=(target-symbolic)*(moving?1-Math.exp(-dt/170):1);
   if(Math.abs(symbolic-target)<.001)symbolic=target;
   reveal.inert=p>.23;
   reveal.style.opacity=1-smooth(p/.24);
   const frames=photos.map((img,k)=>{
     const hero=k===0||k===8;
     const chapter=[0,1,2,3,4,5,6,6,0,7][k];
     const d=p-chapter;
     const alpha=1-smooth((Math.abs(d)-.08)/.34);
     const a=alpha*[1,1,1,1,summoned?.22:1,.94,.78,.55,symbolic,1][k];
     if(!a){img.style.opacity=0;return {a}}
     const aspect=img.naturalHeight?img.naturalWidth/img.naturalHeight:1.78;
     const cover=Math.max(h,w/aspect);
     let height=cover*1.07,cx=.5*w,cy=.5*h;
     if(hero){
       height=cover*(1.06+.04*symbolic);
       cy=h*.48;
     }else if(k===1){
       height=Math.max(h*(mobile?.77:1.04),w/aspect);
       cx=w*(mobile?.47:.435);cy=h*(mobile?.34:.43);
     }else if(k===2){
       height=mobile?Math.min(.61*h,w*.83):Math.min(.92*h,.55*w);
       cx=w*(mobile?.5:.694);cy=h*(mobile?.36:.48);
     }else if(k===3){
       height=Math.max(h*(mobile?.81:1.10),w/aspect*1.04);
       cx=w*(mobile?.51:.655);cy=h*(mobile?.34:.5);
     }else if(k===4){
       cx=w*(mobile?.5:.66);cy=h*(mobile?.39:.5);
     }else if(k===7){
       cy=h*.5+(height-h)*.08;
     }else if(k===9){
       cy=h*.5;
     }
     const fit=height*(1+d*.48),fw=fit*aspect;
     cx+=mx*17+d*w*(k%2?.14:-.10);
     cy+=my*12-d*h*.08;
     img.style.opacity=a;
     img.style.width=fw+'px';
     img.style.height=fit+'px';
     img.style.transform='translate3d('+(cx-w/2)+'px,'+(cy-h/2)+'px,0) translate(-50%,-50%)';
     return {cx,cy,fw,fit,a,d,symbolic};
   });
   const globe=atlas.layout(w,h,mobile,p,mx,my,time);
   if(rendering){
     try{rendering({p,w,h,mobile,mx,my,time,frames,impact,flash,globe,summoned})}
     catch(e){
       console.warn('Photo fallback',e);rendering=null;screen.querySelector('canvas')?.remove();
       $('#planet').classList.remove('live');$('#photos').hidden=false;$('#space').hidden=false;
     }
   }
   if(moving)wake();
 }
 toggle(moving,true);p=desired;
 const start=stops.findIndex(stop=>'#'+stop.id===location.hash);
 if(start>0) requestAnimationFrame(()=>{stops[start].scrollIntoView({behavior:'instant'});read()});
 window.visitAtlas=name=>{go(7);window.atlas.select(name);wake()};
 window.drawAgain=wake;
 const cdn=document.createElement('script');
 cdn.src='https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js';
 cdn.onload=()=>{
   try{rendering=window.createJourney(screen,photos,wake);wake()}
   catch(e){console.warn('WebGL unavailable. Using photographs.',e)}
 };
 document.head.append(cdn);
})();
