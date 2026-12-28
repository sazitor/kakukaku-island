// 爆発の見た目。全部、四角い粒と光だけで描く
import * as THREE from 'three';
export const BO=[0,1,2,3].map(()=>new THREE.Vector4(0,0,0,0));
const lights=[],R=Math.random,rr=(a,b)=>a+(b-a)*Math.random();
export const FX={list:[],flash:0,slow:1,kick:0,cap:2600};let scene,cube,glow,rings=[],T=0,lastF=-9;
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),P=new THREE.Vector3(),S=new THREE.Vector3(),C=new THREE.Color(),UP=new THREE.Vector3(0,1,0);
export function init(s,small){scene=s;FX.cap=small?700:2600;
 cube=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({vertexColors:true}),FX.cap);const g=cube.geometry,n=g.attributes.normal,c=[];for(let i=0;i<n.count;i++){const v=n.getY(i)>.5?1:n.getY(i)<-.5?.62:Math.abs(n.getX(i))>.5?.8:.9;c.push(v,v,v)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'rgba(255,255,255,.55)');gr.addColorStop(.6,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
 glow=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),260);
 for(const m of[cube,glow]){m.frustumCulled=false;m.setColorAt(0,C);m.count=0;scene.add(m)}glow.renderOrder=6;
 for(let i=0;i<14;i++){const dome=i>9;const m=new THREE.Mesh(dome?new THREE.SphereGeometry(1,28,16):new THREE.RingGeometry(.72,1,56,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{a:{value:0},c:{value:new THREE.Color()}},
  vertexShader:'varying vec3 n,v;varying vec2 q;void main(){q=position.xy;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',
  fragmentShader:dome?'varying vec3 n,v;varying vec2 q;uniform float a;uniform vec3 c;void main(){float f=pow(1.-abs(dot(n,v)),2.6);gl_FragColor=vec4(c*f*a,1.);}':'varying vec3 n,v;varying vec2 q;uniform float a;uniform vec3 c;void main(){float r=(length(q)-.72)/.28;gl_FragColor=vec4(c*a*r*r*smoothstep(1.,.86,r),1.);}'}));m.visible=false;m.frustumCulled=false;m.renderOrder=5;m.dome=dome;scene.add(m);rings.push(m)}}
export function clear(){FX.list.length=0;lights.length=0;FX.flash=0;FX.slow=1;FX.kick=0;for(const m of rings)m.visible=false}
const add=o=>{o.a=o.a||0;o.r0=R()*6;o.rs=rr(-4,4);FX.list.push(o);return o};
function ring(x,y,z,r,l,dome,col=[1,.8,.5],a=1){const m=rings.find(q=>!q.visible&&q.dome===!!dome);if(!m)return;m.visible=true;m.position.set(x,y,z);m.rotation.x=dome?0:-Math.PI/2;m.t=0;m.l=l;m.r=r;m.k=a;m.material.uniforms.c.value.setRGB(...col)}
const light=(x,y,z,i,l)=>lights.push({x,y,z,i,l,t:0});
export function boom(x,y,z,r,cols,wet){const k=r/4,big=r>5,q=Math.min(1,FX.cap*.5/(FX.list.length+60)),N=n=>Math.max(2,Math.round(n*q));
 for(let i=0;i<N(26*k);i++){const a=R()*6.283,e=rr(-.15,1.45),s=rr(4,17)*k;add({t:'f',x,y:y+.3,z,vx:Math.cos(a)*Math.cos(e)*s,vy:Math.sin(e)*s*.9+1,vz:Math.sin(a)*Math.cos(e)*s,d:4.2,g:2.4,l:rr(.7,1.5),s:rr(.55,1.7)*k})}
 for(let i=0;i<N(13*k);i++){const a=R()*6.283,s=rr(1.5,7)*k;add({t:'s',x:x+Math.cos(a)*k,y:y+rr(0,1.6),z:z+Math.sin(a)*k,vx:Math.cos(a)*s,vy:rr(3,8),vz:Math.sin(a)*s,d:1.7,g:1.1,l:rr(1.8,3.6),s:rr(1,2.3)*k,c:rr(.2,.42)})}
 for(let i=0;i<N(9*k);i++){const a=R()*6.283,s=rr(3,13)*k;add({t:'b',x,y:y+.6,z,vx:Math.cos(a)*s,vy:rr(9,22)*Math.sqrt(k),vz:Math.sin(a)*s,d:.12,g:-21,l:rr(1.6,2.8),s:rr(.35,.95),c:cols.length?cols[Math.floor(R()*cols.length)]:[.55,.5,.5]})}
 for(let i=0;i<N(17*k);i++){const a=R()*6.283,e=rr(0,1.5),s=rr(14,36)*k;add({t:'k',x,y:y+.4,z,vx:Math.cos(a)*Math.cos(e)*s,vy:Math.sin(e)*s,vz:Math.sin(a)*Math.cos(e)*s,d:1.5,g:-13,l:rr(.45,1),s:rr(.08,.2)*k})}
 for(let i=0;i<N(6);i++)add({t:'m',x:x+rr(-3,3)*k,y:y+rr(0,3),z:z+rr(-3,3)*k,vx:rr(-1,1),vy:rr(1,3.2),vz:rr(-1,1),d:.4,g:.4,l:rr(1.6,3.4),s:rr(.4,.8)});
 if(wet)for(let i=0;i<N(26);i++){const a=R()*6.283,s=rr(1,6);add({t:'w',x,y:y+1,z,vx:Math.cos(a)*s,vy:rr(10,24),vz:Math.sin(a)*s,d:.3,g:-22,l:rr(1.1,2),s:rr(.25,.75)})}
 add({t:'g',x,y:y+1,z,vx:0,vy:0,vz:0,d:0,g:0,l:.42,s:17*k,c:[1,.86,.55]});add({t:'g',x,y:y+2,z,vx:0,vy:2,vz:0,d:0,g:0,l:1.1,s:11*k,c:[1,.42,.12]});
 ring(x,y+.6,z,17*k,.62);ring(x,y,z,r*2.3,.34,1,[1,.9,.7],.9);light(x,y+2,z,big?2.4:1.7,.75);FX.kick=Math.min(9,FX.kick+(big?4:3))}
// 連鎖の最後にだけ出るキノコ雲
export function mushroom(x,y,z,s=1,age=0,lm=1){const z0=FX.cap>1500?.66:1;
 for(let i=0;i<Math.round(FX.cap*.3);i++)add({t:'c',x,y,z,a:age,l:rr(6.6,8.4)*lm,th:R()*6.283,ph:R()*6.283,q:Math.sqrt(rr(.3,1)),w:rr(1.1,1.9),S:s,s:rr(1.6,3.2)*s*z0,h:rr(-.12,.12),dl:0});
 for(let i=0;i<Math.round(FX.cap*.13);i++)add({t:'p',x,y,z,a:age,l:rr(6,7.8)*lm,th:R()*6.283,q:R(),S:s,s:rr(1.2,2.4)*s*z0,h:R()});
 for(let i=0;i<Math.round(FX.cap*.09);i++)add({t:'d',x,y,z,a:age,l:rr(4.5,6.5),th:R()*6.283,q:rr(.75,1.1),S:s,s:rr(1,2.1)*s*z0});
 if(age<.5){flash(1);ring(x,y+1,z,62*s,1.5,0,[1,.85,.6],1.2);ring(x,y+9*s,z,34*s,1.1,0,[1,.9,.75],.8);ring(x,y,z,30*s,.6,1,[1,.9,.7],1.2);FX.kick=15;add({t:'g',x,y:y+8*s,z,vx:0,vy:5,vz:0,d:0,g:0,l:1.5,s:95*s,c:[1,.8,.5]})}
 add({t:'g',x,y:y+17*s,z,vx:0,vy:1.2,vz:0,d:0,g:0,a:age,l:5,s:46*s,c:[1,.36,.1]});light(x,y+14*s,z,age<.5?6:2.2,3.4)}
export const flash=v=>{if(T-lastF<1.2)return;lastF=T;FX.flash=Math.max(FX.flash,v)};
const fire=(u,o)=>{const p=[[0,1.25,1.22,1.05],[.12,1.2,1.05,.55],[.32,1.12,.62,.16],[.55,.8,.26,.1],[.76,.27,.2,.2],[1,.2,.18,.2]];let i=0;while(i<4&&u>p[i+1][0])i++;const a=p[i],b=p[i+1],k=Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0])));o[0]=a[1]+(b[1]-a[1])*k;o[1]=a[2]+(b[2]-a[2])*k;o[2]=a[3]+(b[3]-a[3])*k};
const c3=[0,0,0];
export function update(dt,cam,day,solid){T+=dt;let n=0,m=0;const amb=.3+.7*day,keep=[],L=FX.list;
 if(L.length>FX.cap*1.25)L.splice(0,L.length-Math.floor(FX.cap*1.25));
 const born=[];
 for(const o of L){o.a+=dt;const u=o.a/o.l;if(u>=1)continue;keep.push(o);let s=o.s,x=o.x,y=o.y,z=o.z,rot=o.r0+o.rs*o.a;
  if(o.t==='c'||o.t==='p'||o.t==='d'){const A=o.a,H=27*o.S*(1-Math.exp(-A*1.05)),R0=(2.5+11*(1-Math.exp(-A*.85)))*o.S,tr=(2.2+4.6*(1-Math.exp(-A*1.1)))*o.S;let heat;
   if(o.t==='c'){const ph=o.ph-A*o.w,rad=R0+Math.cos(ph)*tr*o.q;x+=Math.cos(o.th)*rad;z+=Math.sin(o.th)*rad;y+=H+Math.sin(ph)*tr*o.q*.8+(1-rad/(R0+tr))*3*o.S;heat=A*.17+(Math.sin(ph)>0?.2:0)+(Math.cos(ph)>.2?.1:0)}
   else if(o.t==='p'){const f=(o.h+A*.16)%1,rad=(1.5+2.6*Math.pow(Math.abs(f-.35)*1.5,2)+o.q*1.7)*o.S;x+=Math.cos(o.th+A*.8)*rad;z+=Math.sin(o.th+A*.8)*rad;y+=H*f;heat=A*.2+(1-f)*.22}
   else{const rad=(4+30*(1-Math.exp(-A*.9)))*o.S*o.q;x+=Math.cos(o.th)*rad;z+=Math.sin(o.th)*rad;y+=1+Math.sin(o.th*7)*.8+A*.5;heat=.7}
   s*=Math.min(1,A*3.2+.15)*(u>.72?(1-u)/.28:1);rot=o.r0+A*.5;fire(Math.min(1,heat),c3);if(heat>.62){const g=(o.t==='d'?.62:.42)*amb+.06+Math.max(0,.9-heat)*.4;const w=Math.min(1,(heat-.62)*4);c3[0]=c3[0]*(1-w)+g*1.04*w;c3[1]=c3[1]*(1-w)+g*.97*w;c3[2]=c3[2]*(1-w)+g*w}}
  else{const k=Math.exp(-o.d*dt);o.vx*=k;o.vz*=k;o.vy=o.vy*k+o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;x=o.x;y=o.y;z=o.z;
   if(o.t==='f'){fire(u,c3);s*=Math.min(1,.35+u*4.5)*(u>.6?(1-u)/.4:1)}
   else if(o.t==='s'){const w=Math.max(0,1-u*3.5);c3[0]=o.c*amb+w*.75;c3[1]=o.c*amb*.96+w*.26;c3[2]=o.c*amb*1.04+w*.05;s*=Math.min(1,Math.max(0,(u-.03)*3.4))*(u>.55?(1-u)/.45:1)}
   else if(o.t==='b'){if(o.vy<0&&solid(Math.floor(x),Math.floor(y-.2),Math.floor(z))){if(o.vy<-7){o.vy*=-.32;o.vx*=.5;o.vz*=.5;o.rs*=.5}else{o.vy=0;o.vx=o.vz=0;o.rs*=.8;o.g=0}}const h=Math.max(0,1-u*2.6);c3[0]=o.c[0]*amb+h*.55;c3[1]=o.c[1]*amb+h*.2;c3[2]=o.c[2]*amb;s*=u>.8?(1-u)*5:1;if(u<.5&&R()<dt*22&&L.length+born.length<FX.cap)born.push({t:'s',x,y,z,vx:0,vy:.6,vz:0,d:1,g:.6,l:rr(.5,1),s:rr(.3,.7),c:.4,a:0,r0:0,rs:1})}
   else if(o.t==='w'){const w=.75+R()*.2;c3[0]=.62*amb*w;c3[1]=.92*amb*w;c3[2]=1.05*amb*w;s*=u>.6?(1-u)/.4:1}
   else if(o.t==='k'){c3[0]=1.2;c3[1]=1.05-u*.6;c3[2]=.55-u*.5}}
  if(o.t==='g'||o.t==='m'){if(m>=260)continue;const f=o.t==='g'?Math.pow(1-u,1.6):(.5+.5*Math.sin(o.a*13+o.r0))*(1-u);S.set(1,1,1).multiplyScalar(o.t==='g'?s*(.65+.5*Math.min(1,u*3)):s);M.compose(P.set(x,y,z),cam.quaternion,S);glow.setMatrixAt(m,M);const c=o.c||[1,.55,.15];glow.setColorAt(m++,C.setRGB(c[0]*f,c[1]*f,c[2]*f));continue}
  const cd=Math.hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z);if(cd<7)s*=Math.min(1,Math.max(0,(cd-1.6)/5.4));if(n>=FX.cap||s<.01)continue;
  if(o.t==='k'){P.set(o.vx,o.vy,o.vz);const v=P.length();Q.setFromUnitVectors(UP,P.divideScalar(v||1));S.set(s,s+v*.055,s)}else{Q.setFromEuler(E.set(rot,rot*.7,rot*.4));S.setScalar(s)}
  M.compose(P.set(x,y,z),Q,S);cube.setMatrixAt(n,M);cube.setColorAt(n++,C.setRGB(c3[0],c3[1],c3[2]))}
 FX.list=keep.concat(born);cube.count=n;glow.count=m;for(const g of[cube,glow]){g.instanceMatrix.needsUpdate=true;g.instanceColor.needsUpdate=true}
 for(const r of rings)if(r.visible){r.t+=dt;const u=r.t/r.l;if(u>=1){r.visible=false;continue}const e=1-Math.pow(1-u,2.6);r.scale.setScalar(.2+r.r*e);r.material.uniforms.a.value=r.k*Math.pow(1-u,1.4)}
 for(const l of lights)l.t+=dt;for(let i=lights.length;i--;)if(lights[i].t>=lights[i].l)lights.splice(i,1);
 const top=lights.map(l=>[l,l.i*Math.pow(1-l.t/l.l,1.5)]).sort((a,b)=>b[1]-a[1]);BO.forEach((v,i)=>{const t=top[i];t?v.set(t[0].x,t[0].y,t[0].z,t[1]):v.w=0});
 FX.kick*=Math.exp(-dt*5);FX.flash=Math.max(0,FX.flash-dt*2.6)}

export const slam=(x,y,z)=>{ring(x,y,z,14.5,1.05,0,[1,.6,.25],1.3);light(x,y+2,z,1.5,.6);FX.kick=Math.min(9,FX.kick+4)};
export const gate=(x,y,z)=>{flash(.5);ring(x,y,z,9,.7,1,[1,.6,.3],1.2);ring(x,y-1.2,z,14,.9,0,[1,.6,.3],1);light(x,y,z,3,1.6);for(let i=0;i<70;i++){const a=R()*6.283,e=rr(-.4,1.4),s=rr(4,17);add({t:'k',x,y,z,vx:Math.cos(a)*Math.cos(e)*s,vy:Math.sin(e)*s,vz:Math.sin(a)*Math.cos(e)*s,d:1.6,g:-6,l:rr(.5,1.3),s:rr(.07,.18)})}add({t:'g',x,y,z,vx:0,vy:0,vz:0,d:0,g:0,l:1.2,s:15,c:[1,.5,.2]})};
