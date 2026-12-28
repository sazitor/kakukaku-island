// 灼熱の底の敵とボス。飛び道具もここ
import * as THREE from 'three';
let C;export const shots=[];export const BOSS={m:null,dead:false,wait:0};
const R=(a,b)=>a+(b-a)*Math.random();const GEO={};let M;
export function init(ctx){C=ctx;M=()=>new THREE.MeshBasicMaterial({vertexColors:true});const g=C.colG;
 GEO.m=g([[-.5,.0,-.5,1,.34,1,'#5a1f22'],[-.5,.34,-.5,1,.12,1,'#ff9a3d'],[-.5,.46,-.5,1,.54,1,'#7a2a28'],[-.44,1,-.44,.3,.1,.3,'#ffb04a'],[.12,1,-.1,.32,.08,.32,'#ff8a3d'],[-.34,.56,.5,.22,.18,.04,'#ffe27a'],[.12,.56,.5,.22,.18,.04,'#ffe27a'],[-.2,.1,.5,.4,.12,.03,'#2a0f14']]);
 GEO.h=g([[-.28,.1,-.28,.56,.56,.56,'#ffb04a'],[-.3,.5,-.3,.6,.2,.6,'#ff7a2d'],[-.12,.7,-.12,.24,.22,.24,'#ffe27a'],[-.2,.32,.28,.13,.14,.04,'#3a1420'],[.07,.32,.28,.13,.14,.04,'#3a1420'],[-.12,.17,.28,.24,.06,.04,'#a5301c']]);
 GEO.hr=g([[-.08,-.34,-.08,.16,.68,.16,'#ffd45e'],[-.09,-.36,-.09,.18,.14,.18,'#e0601f']]);
 GEO.f=g([[-1.1,0,-1.1,2.2,1.7,2.2,'#e9d3d8'],[-.95,1.7,-.95,1.9,.25,1.9,'#f6e6ea'],[-1.12,.0,-1.12,2.24,.22,2.24,'#c99aa8'],[-.62,.75,1.1,.4,.16,.05,'#5b2a3b'],[.22,.75,1.1,.4,.16,.05,'#5b2a3b'],[-.25,.36,1.1,.5,.2,.05,'#8a2f45'],[-.62,.5,1.1,.12,.25,.04,'#ff8a5c'],[.5,.5,1.1,.12,.25,.04,'#ff8a5c']]);
 GEO.ft=g([[-.12,-.9,-.12,.24,.95,.24,'#d8b4bf']]);
 GEO.s=g([[-.22,-.22,-.22,.44,.44,.44,'#ffd45e'],[-.3,-.12,-.12,.6,.24,.24,'#ff7a2d'],[-.12,-.3,-.12,.24,.6,.24,'#ff7a2d']]);
 GEO.v=g([[-.22,-.22,-.22,.44,.44,.44,'#7af3ff'],[-.3,-.12,-.12,.6,.24,.24,'#b79bff'],[-.12,-.3,-.12,.24,.6,.24,'#b79bff']]);
 GEO.a=g([[-.03,-.03,-.35,.06,.06,.6,'#a9713f'],[-.06,-.06,.25,.12,.12,.12,'#c3cad8'],[-.08,-.01,-.42,.16,.02,.14,'#fff6e6'],[-.01,-.08,-.42,.02,.16,.14,'#fff6e6']]);
 // 骨の射手「ホネユミ」
 GEO.kb=g([[-.05,.72,-.05,.1,.62,.1,'#d9ccb2'],[-.24,1.16,-.1,.48,.1,.2,'#efe6d2'],[-.21,1,-.1,.42,.07,.2,'#efe6d2'],[-.18,.86,-.09,.36,.07,.18,'#efe6d2'],[-.18,.68,-.1,.36,.1,.2,'#cfc3a8'],[-.3,1.24,-.16,.6,.12,.3,'#2f6f7d'],[-.24,.8,-.2,.12,.5,.1,'#7a4d3b']]);
 GEO.kd=g([[-.23,0,-.22,.46,.42,.44,'#efe6d2'],[-.27,.26,-.26,.54,.22,.5,'#2f6f7d'],[-.27,.02,-.26,.54,.26,.14,'#2f6f7d'],[-.16,.16,.21,.12,.1,.03,'#1f2540'],[.04,.16,.21,.12,.1,.03,'#1f2540'],[-.12,.19,.23,.05,.05,.02,'#8ff5f8'],[.08,.19,.23,.05,.05,.02,'#8ff5f8'],[-.12,.04,.21,.24,.04,.03,'#9c8f74']]);
 GEO.kl=g([[-.06,-.66,-.06,.12,.66,.12,'#e2d7bf'],[-.08,-.7,-.08,.16,.08,.22,'#cfc3a8']]);
 GEO.ka=g([[-.055,-.06,-.055,.11,.12,.62,'#e2d7bf']]);
 GEO.kw=g([[-.03,-.42,-.02,.06,.24,.06,'#a9713f'],[-.03,-.2,.05,.06,.4,.07,'#8a5a45'],[-.03,.18,-.02,.06,.24,.06,'#a9713f'],[-.01,-.4,-.04,.02,.8,.02,'#fff6e6']]);
 GEO.B=g([[-1.7,.7,-1.4,3.4,2.7,2.8,'#3a2c5e'],[-1.75,.7,-1.45,3.5,.45,2.9,'#ff7a2d'],[-1.6,3.4,-1.3,3.2,.35,2.6,'#ffc044'],[-1.6,3.75,-1.3,.5,.8,.5,'#ffd45e'],[1.1,3.75,-1.3,.5,.8,.5,'#ffd45e'],[-1.6,3.75,.8,.5,1,.5,'#ffd45e'],[1.1,3.75,.8,.5,1,.5,'#ffd45e'],[-.3,3.75,.8,.6,1.4,.5,'#ff8a3d'],
  [-1.15,2.1,1.4,.75,.7,.08,'#ffd84d'],[.4,2.1,1.4,.75,.7,.08,'#ffd84d'],[-.8,2.25,1.46,.3,.4,.06,'#a5301c'],[.5,2.25,1.46,.3,.4,.06,'#a5301c'],[-1.2,2.85,1.42,.9,.16,.1,'#1a1433'],[.3,2.85,1.42,.9,.16,.1,'#1a1433'],[-1,1.25,1.4,2,.45,.08,'#1a1020'],[-.8,1.5,1.46,.25,.22,.05,'#fff6e6'],[.55,1.5,1.46,.25,.22,.05,'#fff6e6'],[-.15,1.25,1.46,.3,.2,.05,'#fff6e6'],
  [-1.3,0,-1,.9,.75,.9,'#241c3c'],[.4,0,-1,.9,.75,.9,'#241c3c'],[-1.3,0,.2,.9,.75,.9,'#241c3c'],[.4,0,.2,.9,.75,.9,'#241c3c']]);
 GEO.Bh=g([[-.5,-.5,-.5,1,1,1,'#1f1830'],[-.52,-.15,-.52,1.04,.3,1.04,'#ff8424']])}
const mesh=k=>new THREE.Mesh(GEO[k],M());
export const KIND={k:{n:'ホネユミ',hp:8,rr:.75,cy:.95,d:1.5,r:.3,h:1.7},m:{n:'マグマル',hp:12,rr:.95,cy:.7,d:3,r:.6,h:1.3},n:{hp:4,rr:.6,cy:.35,d:2,r:.3,h:.6},h:{n:'ヒノコ',hp:10,rr:.9,cy:.5,d:2,r:.35,h:1},f:{n:'フワボウ',hp:8,rr:1.7,cy:.9,d:0,r:1,h:1.8},B:{hp:240,rr:2.5,cy:2,d:4,r:1.6,h:4}};
export function make(k,x,y,z){const K=KIND[k],g=new THREE.Group(),m={k,g,p:new THREE.Vector3(x,y,z),v:new THREE.Vector3(),hp:K.hp,mx:K.hp,fl:0,rr:K.rr,cy:K.cy,j:R(.3,1.2),t:R(0,6),cd:R(2,3.5),sq:0,ground:false,parts:[],lit:1};
 m.a=mesh(k==='n'?'m':k==='k'?'kb':k);g.add(m.a);if(k==='n')m.a.scale.setScalar(.55);if(k==='m')m.a.scale.setScalar(1.35);
 if(k==='h')for(let i=0;i<6;i++){const r=mesh('hr');g.add(r);m.parts.push(r)}if(k==='f')for(let i=0;i<7;i++){const r=mesh('ft');r.position.set((i%3-1)*.7+(i>5?.3:0),0,((i/3|0)-1)*.7);g.add(r);m.parts.push(r)}
 if(k==='k'){m.a.geometry=GEO.kb;const at=(q,x,y,z)=>{const r=mesh(q);r.position.set(x,y,z);g.add(r);m.parts.push(r)};at('kd',0,1.36,0);at('kl',-.11,.7,0);at('kl',.11,.7,0);at('ka',-.28,1.18,0);at('ka',.28,1.18,0);at('kw',-.28,1.18,.6)}
 if(k==='B')for(let i=0;i<4;i++){const r=mesh('Bh');g.add(r);m.parts.push(r)}C.scene.add(g);g.position.copy(m.p);return m}
export function shoot(p,v,o={}){const m=mesh(o.arrow?'a':o.g||'s');if(o.big)m.scale.setScalar(o.big);C.scene.add(m);shots.push({m,p:p.clone(),v,l:o.l||6,...o});m.position.copy(p)}
export const clearShots=()=>{shots.forEach(s=>C.scene.remove(s.m));shots.length=0};
const puff=(p,n,c,s=3,z=.1)=>{for(let i=0;i<n;i++)C.parts().push({p:[p.x+R(-.3,.3),p.y+R(-.3,.3),p.z+R(-.3,.3)],v:[R(-s,s),R(-s*.3,s*1.2),R(-s,s)],c:c[i%c.length],l:R(.3,.8),s:R(z*.6,z*1.5)})};
const FIRE=[[1,.95,.6],[1,.6,.2],[.9,.25,.12]];
export function shotTick(dt,mobs){for(let i=shots.length;i--;){const s=shots[i],P=C.P;if(!s)continue;s.l-=dt;if(s.arrow)s.v.y-=13*dt;const n=Math.ceil(s.v.length()*dt/.35)||1;let end=s.l<0,hitP=false;
  for(let q=0;q<n&&!end;q++){s.p.addScaledVector(s.v,dt/n);if(C.solid(Math.floor(s.p.x),Math.floor(s.p.y),Math.floor(s.p.z)))end='b';
   else if(s.own){for(const m of mobs){const d=Math.hypot(m.p.x-s.p.x,m.p.y+(m.cy||.55)-s.p.y,m.p.z-s.p.z);if(d<(m.rr||.75)+.1){m.hp-=s.dmg;m.fl=.15;if(m.k!=='B'&&m.k!=='D'){m.v.x+=s.v.x*.12;m.v.z+=s.v.z*.12}C.snd('hit');end='m';break}}}
   else if(Math.hypot(P.p.x-s.p.x,P.p.z-s.p.z)<.55+(s.big||1)*.15&&s.p.y>P.p.y-.2&&s.p.y<P.p.y+1.95){end='p';hitP=true}
   else{for(const f of C.folk())if(Math.hypot(f.p.x-s.p.x,f.p.z-s.p.z)<.5&&s.p.y>f.p.y-.1&&s.p.y<f.p.y+1.85){end='f';C.hurtFolk(f,s.dmg,s.p);break}}}
  s.m.position.copy(s.p);s.m.lookAt(s.p.x+s.v.x,s.p.y+s.v.y,s.p.z+s.v.z);if(!s.arrow){s.m.rotation.z=s.l*9;if(Math.random()<dt*30)puff(s.p,1,s.c||FIRE,.6,.09*(s.big||1))}
  if(end){C.scene.remove(s.m);shots.splice(i,1);if(s.boom&&end!==true)C.boom(Math.floor(s.p.x),Math.floor(s.p.y),Math.floor(s.p.z),2.3);else if(!s.arrow)puff(s.p,14,s.c||FIRE,3.4,.13);if(hitP)C.hurt(s.dmg,s.p,1)}}}
const aim=(m,h,sp)=>{const P=C.P,a=new THREE.Vector3(m.p.x,m.p.y+h,m.p.z),d=new THREE.Vector3(P.p.x,P.p.y+1,P.p.z).sub(a);const l=d.length();return[a.addScaledVector(d,.9/l*(m.rr||1)),d.multiplyScalar(sp/l)]};
export function tick(m,dt){const P=C.P,K=KIND[m.k],dx=P.p.x-m.p.x,dz=P.p.z-m.p.z,L=Math.hypot(dx,dz),dy=P.p.y-m.p.y,yaw=Math.atan2(dx,dz);m.fl-=dt;m.t+=dt;m.cd-=dt;
 if(m.k==='B')return boss(m,dt,L,yaw,dy);if(m.k==='k')return archer(m,dt,L);
 if(m.k==='m'||m.k==='n'){m.j-=dt;const was=m.ground;if(m.ground){m.v.x*=.78;m.v.z*=.78;if(m.j<0){m.j=R(.5,1);const a=L<28?yaw:R(0,6.3),s=m.k==='m'?5:5.6;m.v.set(Math.sin(a)*s,m.k==='m'?8.6:7.4,Math.cos(a)*s);m.g.rotation.y=a}}m.v.y-=21*dt;
  if(C.lavaAt(m.p.x,m.p.y+.2,m.p.z))m.v.y=Math.max(m.v.y,4);m.ground=C.move(m.p,m.v,K.r,K.h,dt);if(m.ground&&!was){m.sq=1;puff(m.p,5,FIRE,1.5,.09)}m.sq*=Math.exp(-dt*8);const s=m.ground?1-m.sq*.45:1.15;m.g.scale.set(2-s,s,2-s);if(L<K.r+.75&&Math.abs(dy)<1.7)C.hurt(K.d,m.p)}
 else if(m.k==='h'){m.n??=0;m.g.rotation.y=yaw;const ty=P.p.y+1.6+Math.sin(m.t*1.3)*.7,f=L>9?1:L<6?-1:0;m.v.x+=(Math.sin(yaw)*f*3.2+Math.cos(yaw)*Math.sin(m.t*.6)*1.6-m.v.x)*dt*2;m.v.z+=(Math.cos(yaw)*f*3.2-Math.sin(yaw)*Math.sin(m.t*.6)*1.6-m.v.z)*dt*2;m.v.y+=((ty-m.p.y)*1.6-m.v.y)*dt*3;C.move(m.p,m.v,K.r,K.h,dt);
  m.parts.forEach((r,i)=>{const a=m.t*2.6+i*Math.PI/3;r.position.set(Math.cos(a)*.72,.28+Math.sin(m.t*3+i*1.3)*.22,Math.sin(a)*.72);r.rotation.y=-a});if(Math.random()<dt*14)puff({x:m.p.x,y:m.p.y+.6,z:m.p.z},1,FIRE,.7,.09);
  if(m.fl>0)m.cd=Math.max(m.cd,1.2);if(m.cd<0&&L<18){if(!(m.n%3)&&!clear(new THREE.Vector3(m.p.x,m.p.y+.6,m.p.z),new THREE.Vector3(P.p.x,P.p.y+1,P.p.z)))m.cd=.5;else{m.n=(m.n||0)+1;const[p,v]=aim(m,1,9);shoot(p,v,{dmg:K.d});C.snd('fire');m.cd=m.n%3?.5:4.4}}}
 else{m.g.rotation.y+=Math.atan2(Math.sin(yaw-m.g.rotation.y),Math.cos(yaw-m.g.rotation.y))*dt*2;const ty=P.p.y+6+Math.sin(m.t*.5)*2,f=L>17?1:L<11?-1:0;m.v.x+=(Math.sin(yaw+.5)*f*2+Math.sin(m.t*.31)*1.2-m.v.x)*dt;m.v.z+=(Math.cos(yaw+.5)*f*2+Math.cos(m.t*.27)*1.2-m.v.z)*dt;m.v.y+=((ty-m.p.y)*.5-m.v.y)*dt;C.move(m.p,m.v,K.r,K.h,dt);
  m.parts.forEach((r,i)=>{r.rotation.x=Math.sin(m.t*1.6+i)*.28});const ch=m.cd<.7&&L<34;m.g.scale.setScalar(ch?1+(.7-m.cd)*.18:1);if(m.cd<0&&L<34){const[p,v]=aim(m,.6,8.5);shoot(p,v,{dmg:4,big:2,boom:1,l:7});C.snd('fire');m.cd=R(4,6)}}
 paint(m,K);if(m.hp<=0||m.p.y<1||L>64){if(m.hp<=0)die(m);C.scene.remove(m.g);return false}return true}
const clear=(a,b)=>{const d=b.clone().sub(a),n=Math.ceil(d.length()/.4);for(let i=1;i<n;i++){const q=i/n;if(C.solid(Math.floor(a.x+d.x*q),Math.floor(a.y+d.y*q),Math.floor(a.z+d.z*q)))return false}return true};
function archer(m,dt,PL){const f=C.tgt(m.p),T=f?f.p:C.P.p,dx=T.x-m.p.x,dz=T.z-m.p.z,L=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz);m.g.rotation.y+=Math.atan2(Math.sin(yaw-m.g.rotation.y),Math.cos(yaw-m.g.rotation.y))*Math.min(1,dt*7);
 const eye=new THREE.Vector3(m.p.x,m.p.y+1.25,m.p.z),to=new THREE.Vector3(T.x,T.y+1.05,T.z);if((m.lk=(m.lk||0)-dt)<0){m.lk=.25;const w=m.see;m.see=L<16&&clear(eye,to);if(m.see&&!w)m.cd=Math.max(m.cd,1.3)}if(m.fl>0)m.cd=Math.max(m.cd,1.1);
 const near=L<26,fw=!near?0:!m.see||L>11?1:L<5?-1:0,sd=m.see&&L<14?Math.sin(m.t*.7)*.8:0,sp=2.1,wx=(Math.sin(yaw)*fw+Math.cos(yaw)*sd)*sp,wz=(Math.cos(yaw)*fw-Math.sin(yaw)*sd)*sp,k=m.ground?1-Math.exp(-dt*9):.03;m.v.x+=(wx-m.v.x)*k;m.v.z+=(wz-m.v.z)*k;m.v.y-=22*dt;const jx=wx,jz=wz;m.ground=C.move(m.p,m.v,.3,1.7,dt);if(m.p.block&&m.ground&&fw)m.v.y=7.6;
 const w=Math.hypot(m.v.x,m.v.z);m.bob=(m.bob||0)+w*dt*3.4;const a=Math.sin(m.bob)*.6*Math.min(1,w/2),[hd,l1,l2,a1,a2,bw]=m.parts;l1.rotation.x=a;l2.rotation.x=-a;const dr=m.see&&m.cd<.8;a1.rotation.x=dr?0:.7;a2.rotation.x=dr?-.1:.9+a*.3;a1.rotation.y=dr?.25:0;a2.rotation.y=dr?-.55:0;bw.position.set(-.28+(dr?.15:0),dr?1.2:.78,dr?.6:.48);bw.rotation.x=dr?0:.7;hd.rotation.x=Math.max(-.6,Math.min(.6,-(T.y-m.p.y)*.08));
 if(m.cd<0){if(m.see){const d=to.sub(eye),t=d.length()/15,j=.5+L*.09;const v=d.multiplyScalar(1/t);v.y+=6.5*t;v.x+=R(-j,j);v.z+=R(-j,j);shoot(eye.addScaledVector(v,.03),v,{arrow:1,dmg:KIND.k.d,l:4});C.snd('bow');m.cd=R(3,4.2)}else m.cd=.5}
 if(C.sun(m.p)){m.hp-=dt*4;if(Math.random()<dt*14)puff({x:m.p.x,y:m.p.y+1,z:m.p.z},1,[[.9,.9,.85]],1,.1)}
 m.g.position.copy(m.p);const b=C.lightAt({x:m.p.x,y:m.p.y+1,z:m.p.z})*.95+.1;for(const c of m.g.children)c.material.color.setRGB(m.fl>0?2:b,m.fl>0?1.3:b,m.fl>0?1.3:b);
 if(m.hp<=0||m.p.y<1||PL>60){if(m.hp<=0){C.snd('die');puff({x:m.p.x,y:m.p.y+1,z:m.p.z},30,[[.94,.9,.82],[.8,.75,.65],[.3,.7,.78]],4,.13);const at=(i,n)=>{while(n-->0)C.drop(m.p.x,m.p.y+.6,m.p.z,i)};if(C.limited()){at(176,1+(Math.random()<.5));at(184,1+(Math.random()*3|0));if(Math.random()<.1)at(183,1)}}C.scene.remove(m.g);return false}return true}
function paint(m){m.g.position.copy(m.p);const k=m.fl>0?1.9:m.k==='f'?.9:1.06;for(const c of m.g.children)c.material.color.setRGB(k,m.fl>0?1.3:k,m.fl>0?1.3:k)}
function die(m){C.snd('die');puff({x:m.p.x,y:m.p.y+m.cy,z:m.p.z},34,m.k==='f'?[[.95,.85,.88],[1,.6,.4]]:FIRE,4.5,.16);const at=(i,n=1)=>{while(n-->0)C.drop(m.p.x,m.p.y+.5,m.p.z,i)};
 if(m.k==='m'){for(let i=0;i<3;i++){const q=make('n',m.p.x+R(-.5,.5),m.p.y+.3,m.p.z+R(-.5,.5));q.v.set(R(-3,3),5,R(-3,3));C.add(q)}at(202,1+(Math.random()<.5))}else if(m.k==='h')at(203,1+(Math.random()<.5));else if(m.k==='f'){at(204);at(106,1)}else if(Math.random()<.3)at(202)}
// ---- 大ボス「獄炎カゲオウ」
export function wakeBoss(A){if(BOSS.m||BOSS.dead)return;const m=make('B',A.x+.5,A.y-6,A.z+.5);m.A=A;m.st='rise';m.s=0;BOSS.m=m;C.add(m);C.snd('roar');C.shake(1)}
function boss(m,dt,L,yaw,dy){const A=m.A,P=C.P;m.s+=dt;const hp=m.hp/m.mx,ph=hp>.62?1:hp>.3?2:3,go=s=>{m.st=s;m.s=0;m.f=0};let tw=0;
 if(m.st==='rise'){m.p.y=Math.min(A.y+1.01,A.y-6+m.s*2.9);m.hp=m.mx;m.g.rotation.y=yaw;C.shake(.25);if(Math.random()<dt*50)puff({x:m.p.x+R(-2.5,2.5),y:A.y+1,z:m.p.z+R(-2.5,2.5)},2,FIRE,4,.18);if(m.s>3.2){C.snd('roar');go('idle')}}
 else{m.g.rotation.y+=Math.atan2(Math.sin(yaw-m.g.rotation.y),Math.cos(yaw-m.g.rotation.y))*Math.min(1,dt*3.5);
  if(m.st==='idle'){m.v.x=Math.sin(yaw)*1.7;m.v.z=Math.cos(yaw)*1.7;if(m.s>(ph===3?.7:1.25)){m.q=(m.q||0)+1;go(ph===1?(m.q%2?'jump':'fire'):ph===2?['jump','fire','rain'][m.q%3]:['jump','rain','fire','call'][m.q%4])}}
  else if(m.st==='jump'){if(!m.f){m.v.x=m.v.z=0;tw=Math.min(1,m.s/.55);if(m.s>.55){m.f=1;const d=Math.min(L,11);m.v.set(Math.sin(yaw)*d*.95,13,Math.cos(yaw)*d*.95);m.ground=false}}else if(m.ground&&m.s>.75){m.v.x=m.v.z=0;C.snd('slam');C.shake(1.1);C.ring(m.p.x,m.p.y+.2,m.p.z);m.wv={r:1.5};puff({x:m.p.x,y:m.p.y+.3,z:m.p.z},40,[...FIRE,[.4,.3,.35]],8,.2);m.sq=1;if(ph===3&&(m.jn=(m.jn||0)+1)%3)go('jump');else go('rest')}}
  else if(m.st==='fire'){m.v.x*=.9;m.v.z*=.9;const n=ph===1?3:5;if(m.s>.6+(m.f||0)*.42){m.f=(m.f||0)+1;for(let i=-(ph>1?1:0);i<=(ph>1?1:0);i++){const[p,v]=aim(m,2.3,13);v.applyAxisAngle(new THREE.Vector3(0,1,0),i*.24);shoot(p,v,{dmg:3,big:1.5})}C.snd('fire');if(m.f>=n)go('rest')}}
  else if(m.st==='rain'){m.v.x=m.v.z=0;tw=.5;if(m.s>.5&&(m.f||0)<16&&m.s>.5+(m.f||0)*.14){m.f=(m.f||0)+1;const a=R(0,6.3),r=Math.random()<.35?0:R(1,8);shoot(new THREE.Vector3(P.p.x+Math.cos(a)*r,A.y+17,P.p.z+Math.sin(a)*r),new THREE.Vector3(0,-13,0),{dmg:3,big:1.7});if(m.f%4===0)C.snd('fire')}if(m.s>3.4)go('rest')}
  else if(m.st==='call'){m.v.x=m.v.z=0;tw=.6;if(!m.f&&m.s>.8){m.f=1;C.snd('roar');for(const s of[-1,1])C.add(make('h',m.p.x+s*4,m.p.y+3,m.p.z))}if(m.s>1.6)go('rest')}
  else if(m.st==='rest'){m.v.x*=.8;m.v.z*=.8;if(m.s>(ph===3?.8:1.4))go('idle')}
  m.v.y-=24*dt;m.ground=C.move(m.p,m.v,1.6,3.6,dt);const ax=m.p.x-A.x-.5,az=m.p.z-A.z-.5,ar=Math.hypot(ax,az);if(ar>11.5){m.p.x=A.x+.5+ax/ar*11.5;m.p.z=A.z+.5+az/ar*11.5}if(m.p.y<A.y-2)m.p.y=A.y+1.01;if(L<2.5&&Math.abs(dy)<3.5)C.hurt(4,m.p)}
 if(m.wv){m.wv.r+=dt*13;const d=Math.hypot(P.p.x-m.p.x,P.p.z-m.p.z);if(Math.abs(d-m.wv.r)<.9&&P.p.y<A.y+1.65)C.hurt(3,m.p);if(m.wv.r>14)m.wv=null}
 m.sq*=Math.exp(-dt*7);const s=1-m.sq*.3-tw*.22+Math.sin(m.t*3)*.012;m.g.scale.set(2-s,s,2-s);m.parts.forEach((r,i)=>{const a=m.t*(1+ph*.35)+i*Math.PI/2;r.position.set(Math.cos(a)*3.3,2+Math.sin(m.t*2+i)*.6,Math.sin(a)*3.3);r.rotation.set(m.t,m.t*1.3,0)});paint(m);if(ph>1&&Math.random()<dt*24*ph)puff({x:m.p.x+R(-1.6,1.6),y:m.p.y+3.8,z:m.p.z+R(-1.3,1.3)},1,FIRE,1.5,.2);
 if(m.hp<=0&&m.st!=='rise'){BOSS.dead=true;BOSS.m=null;C.scene.remove(m.g);clearShots();C.bossDead(m);return false}
 if(L>46||Math.abs(dy)>30){BOSS.m=null;C.scene.remove(m.g);return false}return true}
