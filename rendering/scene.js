window.createJourney=function(screen,photos,wake){
 const T=window.THREE, scene=new T.Scene(), camera=new T.PerspectiveCamera(48,1,.08,135);
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
 const canvas=renderer.domElement, space=screen.querySelector('#space'), layer=photos[0].parentElement;
 canvas.setAttribute('aria-hidden','true');
 renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));
 screen.insertBefore(canvas,space);
 const mesh=(geo,mat,order=0)=>{
   const m=new T.Mesh(geo,mat);m.renderOrder=order;scene.add(m);return m;
 };
 const unit=new T.PlaneGeometry(1,1);
 const vertexShader=`
 varying vec2 vUv;
 void main(){
   vUv=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
 function shader(fragmentShader,values){
   const uniforms={};
   for(const [key,value] of Object.entries(values)) uniforms[key]={value};
   return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false});
 }
 const textures=location.protocol!=='file:';
 let loaded=false;
 const originals=textures?photos.map(photo=>{
   const image=new Image();
   image.src=photo.src;
   return image;
 }):[];
 const plates=originals.map((img,k)=>{
   const mat=shader(`
     varying vec2 vUv;
     uniform sampler2D still;
     uniform float opacity,amount;
     void main(){
       vec2 uv=vUv;
       vec3 color=texture2D(still,uv).rgb;
       float a=opacity;
       ${k===1?'a*=1.-smoothstep(.58,1.,uv.x);':''}
       ${k===2?'a*=smoothstep(.18,.32,uv.x)*(1.-smoothstep(.72,.86,uv.x));':''}
       ${k===3||k===4?'a*=smoothstep(0.,.16,uv.x);':''}
       ${k===8?'a*=amount;':''}
       a*=smoothstep(0.,.08,uv.y)*smoothstep(0.,.08,1.-uv.y);
       gl_FragColor=vec4(color,a);
     }`,{still:new T.Texture(img),opacity:0,amount:0});
   return mesh(unit,mat,10+k);
 });
 if(textures)Promise.all(originals.map(img=>img.decode())).then(()=>{
   plates.forEach(m=>m.material.uniforms.still.value.needsUpdate=true);
   loaded=true;wake();
 }).catch(()=>{loaded=false});

 const stars=new T.BufferGeometry();
 const starCount=900, starPos=new Float32Array(starCount*3);
 for(let i=0;i<starCount;i++){
   starPos[i*3]=(Math.random()-.5)*40;
   starPos[i*3+1]=(Math.random()-.5)*24;
   starPos[i*3+2]=-8-Math.random()*40;
 }
 stars.setAttribute('position',new T.BufferAttribute(starPos,3));
 const starField=new T.Points(stars,new T.PointsMaterial({color:0xb7e7f5,size:.035,transparent:true,opacity:.7}));
 scene.add(starField);

 const layers=new T.Group();
 scene.add(layers);
 const layerMats=[0x7ee7ff,0xe8c98a,0xc9a0ff,0x8affbf,0xff9ad4].map(color=>new T.MeshBasicMaterial({color,transparent:true,opacity:.18,side:T.DoubleSide}));
 for(let i=0;i<8;i++){
   const ring=new T.Mesh(new T.TorusGeometry(1.4+i*.22,.012,8,90),layerMats[i%layerMats.length]);
   ring.position.z=-2-i*1.4;
   layers.add(ring);
 }

 const globe=new T.Group();
 scene.add(globe);
 const globeMesh=new T.Mesh(
   new T.SphereGeometry(1,48,32),
   new T.MeshStandardMaterial({color:0x123044,metalness:.35,roughness:.45,emissive:0x0a2430,emissiveIntensity:.4})
 );
 globe.add(globeMesh);
 const wire=new T.Mesh(new T.SphereGeometry(1.02,24,16),new T.MeshBasicMaterial({color:0x7ee7ff,wireframe:true,transparent:true,opacity:.18}));
 globe.add(wire);
 globe.visible=false;

 scene.add(new T.AmbientLight(0x88aacc,.55));
 const key=new T.DirectionalLight(0xffffff,.8);key.position.set(2,3,4);scene.add(key);
 const stage=window.createMindStage(T,scene);

 const planet=document.querySelector('#planet');
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();throw new Error('lost')});

 function place(plate,frame,w,h){
   if(!frame||!frame.a){plate.visible=false;return}
   plate.visible=true;
   const dist=8;
   const v=Math.tan(camera.fov*Math.PI/360)*dist*2;
   const worldH=v, worldW=v*camera.aspect;
   plate.scale.set(frame.fw/w*worldW, frame.fit/h*worldH,1);
   plate.position.set((frame.cx/w-.5)*worldW, (.5-frame.cy/h)*worldH, -dist);
   plate.material.uniforms.opacity.value=frame.a;
   plate.material.uniforms.amount.value=frame.symbolic||0;
 }

 return function render(state){
   const {p,w,h,mobile,mx,my,time,frames,impact,flash,globe:map,summoned}=state;
   renderer.setSize(w,h,false);
   camera.aspect=w/h;camera.updateProjectionMatrix();
   camera.position.set(mx*.35, -my*.2, 0);
   camera.lookAt(0,0,-8);
   if(loaded){
     layer.hidden=true;
     plates.forEach((plate,k)=>place(plate,frames[k],w,h));
   }else{
     layer.hidden=false;
     plates.forEach(plate=>plate.visible=false);
   }
   starField.rotation.y=time*.02+p*.04;
   starField.material.opacity=.35+.25*Math.min(1,p/2);
   layers.rotation.z=time*.05;
   layers.children.forEach((ring,i)=>{
     ring.rotation.x=Math.sin(time*.2+i)*.2;
     ring.material.opacity=.006+.018*Math.max(0,1-Math.abs(p-3-i*.15));
     ring.position.z=-2-i*1.4+p*.35;
   });
   stage.update({p,time,summoned,mx,my});
   const showGlobe=map&&p>6.36;
   globe.visible=!!showGlobe;
   if(showGlobe){
     planet.classList.add('live');
     space.hidden=true;
     const dist=8;
     const v=Math.tan(camera.fov*Math.PI/360)*dist*2;
     globe.position.set((map.cx/w-.5)*v*camera.aspect, (.5-map.cy/h)*v, -dist);
     globe.scale.setScalar(map.r/h*v);
     globe.rotation.y=map.angle;
     globeMesh.material.opacity=map.opacity;
     wire.material.opacity=.18*map.opacity;
   }else{
     planet.classList.remove('live');
     space.hidden=false;
   }
   renderer.render(scene,camera);
 };
};
