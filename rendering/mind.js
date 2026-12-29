window.buildMind=function(T){
 const mind=new T.Group();
 const material=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness,transparent:true});
 const glass=new T.MeshPhysicalMaterial({color:0x7ee7ff,metalness:.15,roughness:.12,transmission:.55,transparent:true,opacity:.55,thickness:.6});
 const core=new T.MeshStandardMaterial({color:0x9be7ff,emissive:0x2aa0c8,emissiveIntensity:1.4,metalness:.2,roughness:.25});
 const gold=material(0xe8c98a,.72,.28);
 const dark=material(0x102028,.4,.5);
 const glow=new T.MeshBasicMaterial({color:0x7ee7ff,transparent:true,opacity:.85});
 const node=new T.SphereGeometry(1,16,12);
 const link=new T.CylinderGeometry(.012,.012,1,6);
 function part(g,m,x,y,z,s=1){
   const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.setScalar(s);mind.add(o);return o;
 }
 part(new T.IcosahedronGeometry(1.05,2),glass,0,0,0);
 part(new T.IcosahedronGeometry(.42,1),core,0,0,0);
 const rings=[];
 for(let i=0;i<3;i++){
   const ring=new T.Mesh(new T.TorusGeometry(1.28+i*.18,.018,8,80),i===1?gold:glow);
   ring.rotation.x=Math.PI/2.4+i*.4;
   ring.rotation.y=i*.7;
   mind.add(ring);rings.push(ring);
 }
 const nodes=[], edges=[];
 const pts=[];
 for(let i=0;i<42;i++){
   const phi=Math.acos(1-2*(i+.5)/42), theta=Math.PI*(1+Math.sqrt(5))*i;
   const r=1.55+(i%5)*.04;
   const p=new T.Vector3(r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta));
   pts.push(p);
   const n=part(node,i%4?glow:gold,p.x,p.y,p.z,.045+(i%3)*.012);
   nodes.push(n);
 }
 for(let i=0;i<pts.length;i++){
   for(let j=i+1;j<pts.length;j++){
     if(pts[i].distanceTo(pts[j])<.72){
       const mid=pts[i].clone().add(pts[j]).multiplyScalar(.5);
       const dir=pts[j].clone().sub(pts[i]);
       const mesh=new T.Mesh(link,dark);
       mesh.position.copy(mid);
       mesh.scale.y=dir.length();
       mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize());
       mind.add(mesh);edges.push(mesh);
     }
   }
 }
 mind.userData={rings,nodes,core,glow,gold};
 return mind;
};

window.createMindStage=function(T,scene){
 const mind=window.buildMind(T);
 mind.visible=false;
 scene.add(mind);
 const light=new T.PointLight(0x7ee7ff,2.4,12);
 light.position.set(2.4,1.4,-4.2);
 scene.add(light);
 const fill=new T.PointLight(0xe8c98a,1.1,10);
 fill.position.set(.2,-.6,-4.6);
 scene.add(fill);
 let yaw=.4,pitch=.12,spell=0,drag=null;
 const pad=document.querySelector('#moveMind');
 const spells=[...document.querySelectorAll('[data-spell]')];
 function setSpell(n){
   spell=n;
   spells.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 }
 spells.forEach(b=>b.onclick=()=>setSpell(Number(b.dataset.spell)));
 document.querySelector('#resetMind').onclick=()=>{yaw=.4;pitch=.12};
 pad.addEventListener('pointerdown',e=>{
   drag={x:e.clientX,y:e.clientY,yaw,pitch};
   pad.setPointerCapture(e.pointerId);
 });
 pad.addEventListener('pointermove',e=>{
   if(!drag)return;
   yaw=drag.yaw+(e.clientX-drag.x)*.008;
   pitch=Math.max(-.7,Math.min(.7,drag.pitch+(e.clientY-drag.y)*.006));
 });
 pad.addEventListener('pointerup',()=>drag=null);
 pad.addEventListener('keydown',e=>{
   const step=.12;
   if(e.key==='ArrowLeft'){yaw-=step;e.preventDefault()}
   if(e.key==='ArrowRight'){yaw+=step;e.preventDefault()}
   if(e.key==='ArrowUp'){pitch=Math.min(.7,pitch+step);e.preventDefault()}
   if(e.key==='ArrowDown'){pitch=Math.max(-.7,pitch-step);e.preventDefault()}
   if(e.key==='Enter'){setSpell((spell+1)%3);e.preventDefault()}
 });
 return {
   mind,
   update({p,time,summoned,mx,my}){
     const show=summoned&&p>3.55&&p<4.55;
     mind.visible=show;
     light.intensity=show?2.6:0;
     fill.intensity=show?1.2:0;
     if(!show)return;
     mind.rotation.y=yaw+mx*.2;
     mind.rotation.x=pitch+my*.12;
     mind.position.set(1.55,.05,-6.1);
     const pulse=1+.04*Math.sin(time*2.2);
     mind.scale.setScalar(.72*pulse);
     mind.userData.rings.forEach((ring,i)=>{
       ring.rotation.z=time*(.25+i*.12)*(spell===1?1.6:1);
       ring.material.opacity=spell===2?.95:.7;
     });
     mind.userData.nodes.forEach((n,i)=>{
       const on=spell===0?Math.sin(time*3+i)>.1:spell===1?(i%3===Math.floor(time*2)%3):Math.sin(time*5+i*.4)>.35;
       n.scale.setScalar((on?.07:.035));
     });
     mind.userData.core.emissiveIntensity=spell===2?2.2:1.3;
   }
 };
};
