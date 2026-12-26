// The mesh contains scaled XYZ positions, normals and triangle indices.
(() => {
 const c = document.querySelector('#tooth'), scene = c.parentNode;
 const gl = c.getContext('webgl', {antialias:true, alpha:true, preserveDrawingBuffer:true});
 if (!gl || typeof toothData === 'undefined') return;
 const program = gl.createProgram();
 function shader(type, source){
   const s=gl.createShader(type);
   gl.shaderSource(s,source); gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 pos,normal;
 uniform vec2 angle;
 varying vec3 N,P;
 mat2 turn(float v){ return mat2(cos(v),sin(v),-sin(v),cos(v)); }
 vec3 rotate(vec3 p){
   p.xz=turn(angle.x)*p.xz;
   p.yz=turn(angle.y)*p.yz;
   p.xy=turn(-.23)*p.xy;
   return p;
 }
 void main(){
   P=rotate(pos*2.);
   N=rotate(normal);
   gl_Position=vec4(P.xy*.556,-P.z*.38,1.-P.z*.073);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 N,P;
 void main(){
   vec3 n=normalize(N), v=normalize(vec3(0.,0.,12.)-P);
   vec3 r=reflect(-v,n);
   float fres=pow(1.-clamp(dot(n,v),0.,1.),2.1);
   float light=dot(n,normalize(vec3(-.65,1.,.59)));
   vec3 col=mix(vec3(.16,.37,.76),vec3(.81,.92,1.),smoothstep(-.95,.64,light));
   col+=vec3(.23,.14,.08)*max(0.,light);
   col+=vec3(.06,.07,.17)*pow(max(0.,n.z),4.);
   col+=vec3(.07,.32,.51)*smoothstep(.30,.96,n.x)*(.8-.5*n.y);
   col+=vec3(.28,.16,.15)*max(0.,-n.y)*max(0.,-n.x);
   col=mix(col,vec3(.79,.96,1.),fres*.89);
   col+=vec3(.54,.56,.57)*pow(max(0.,dot(r,normalize(vec3(-.8,.9,.24)))),18.);
   col+=vec3(.35,.43,.53)*pow(max(0.,dot(r,normalize(vec3(.97,.36,-.24)))),32.);
   vec2 a=abs(r.xy-vec2(-.53,.31));
   float strip=(1.-smoothstep(.045,.18,a.x))*(1.-smoothstep(.28,.62,a.y))*smoothstep(.0,.5,r.z);
   col+=vec3(.21,.23,.19)*strip;
   col+=vec3(.65,.65,.7)*pow(max(dot(r,normalize(vec3(.27,.94,.3))),0.),88.);
   gl_FragColor=vec4(col,1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
 gl.useProgram(program);
 const bytes=Uint8Array.from(atob(toothData),v=>v.charCodeAt(0));
 const start=toothSize*12;
 function upload(kind,data){
   gl.bindBuffer(kind,gl.createBuffer());gl.bufferData(kind,data,gl.STATIC_DRAW);
 }
 upload(gl.ARRAY_BUFFER,bytes.subarray(0,start));
 upload(gl.ELEMENT_ARRAY_BUFFER,bytes.subarray(start));
 for(const [name,offset] of [['pos',0],['normal',6]]){
   const id=gl.getAttribLocation(program,name);
   gl.enableVertexAttribArray(id); gl.vertexAttribPointer(id,3,gl.SHORT,true,12,offset);
 }
 const angle=gl.getUniformLocation(program,'angle');
 gl.enable(gl.DEPTH_TEST);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let yaw=.36, pitch=.37, target=yaw, tilt=pitch, drag, frame=0;
 function draw(){
   frame=0;
   const factor=reduced.matches?1:.17;
   yaw+=(target-yaw)*factor; pitch+=(tilt-pitch)*factor;
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform2f(angle,yaw,pitch);
   gl.drawElements(gl.TRIANGLES,(bytes.length-start)/2,gl.UNSIGNED_SHORT,0);
   if(Math.abs(target-yaw)+Math.abs(tilt-pitch)>.001) schedule();
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function resize(){
   const w=Math.max(1,Math.min(1350,Math.round(c.clientWidth*Math.min(devicePixelRatio,2.5))));
   c.width=c.height=w;gl.viewport(0,0,w,w); schedule();
 }
 new ResizeObserver(resize).observe(c);resize();
 scene.classList.add('ready');
 c.tabIndex=0;
 c.addEventListener('pointerdown',e=>{
   if(!e.isPrimary || e.button!==0)return;
   drag={x:e.clientX,y:e.clientY,a:target,b:tilt};
   c.setPointerCapture(e.pointerId);scene.classList.add('dragging');
 });
 c.addEventListener('pointermove',e=>{
   if(!drag||!e.isPrimary)return;
   target=drag.a-(e.clientX-drag.x)*5/c.clientWidth;
   tilt=Math.max(-1.25,Math.min(1.25,drag.b+(e.clientY-drag.y)*3/c.clientHeight));
   schedule();
 });
 function release(){drag=null;scene.classList.remove('dragging')}
 c.addEventListener('lostpointercapture',release);
 c.addEventListener('pointerup',e=>{
   if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5){target-=Math.PI/2;schedule()}
   release();
 });
 c.addEventListener('keydown',e=>{
   if(['ArrowLeft','ArrowRight','Enter',' ','Home'].includes(e.key)){
    e.preventDefault();
    if(e.key==='Home'){target=.36;tilt=.37}
    else target+=e.key==='ArrowLeft'?.55:-.55;
    schedule();
   }
 });
 c.addEventListener('webglcontextlost',()=>{scene.classList.remove('ready');c.tabIndex=-1});
})();
