// 動物・牧畜・魚・釣り
import * as THREE from 'three';
let C;const R=(a,b)=>a+(b-a)*Math.random(),GEO={};
export let list=[],fish=[];export const rod={b:null};
export const KIND={c:{n:'ウシ',hp:10,r:.45,h:1.3,rr:.95,cy:.75,sp:1.1,food:[171],drop:[[212,1,3],[214,0,2]],col:'moo',ly:.56},s:{n:'ヒツジ',hp:8,r:.42,h:1.2,rr:.85,cy:.7,sp:1.1,food:[171],drop:[[215,1,2]],col:'baa',ly:.5},p:{n:'ブタ',hp:10,r:.42,h:.9,rr:.75,cy:.5,sp:1.1,food:[173,174],drop:[[221,1,3]],col:'oink',ly:.34},h:{n:'ニワトリ',hp:4,r:.22,h:.7,rr:.5,cy:.4,sp:1,food:[170],drop:[[217,1,1],[219,0,2]],col:'cluck',ly:.26}};
const FC=[['アジ',226,'#7fb4d8','#e9f4fa','#39607f'],['サケ',227,'#ff8f6b','#ffd9c2','#a5483a'],['タイ',228,'#f0625a','#ffd0d0','#8f2f3a']];
const PINK=[[1,.45,.6],[1,.7,.8]];
export function init(ctx){C=ctx;const g=C.colG;
 GEO.cb=g([[-.42,.56,-.7,.84,.74,1.4,'#fff3e0'],[-.43,.9,-.55,.86,.41,.5,'#a9653f'],[-.43,.6,.15,.2,.5,.42,'#a9653f'],[.2,.8,.2,.24,.51,.5,'#a9653f'],[-.16,.48,-.5,.32,.1,.34,'#f7a9b4'],[-.04,.7,-.78,.08,.55,.08,'#a9653f'],[-.06,.62,-.8,.12,.14,.12,'#5d382b']]);
 GEO.ch=g([[-.26,-.2,-.05,.52,.5,.46,'#a9653f'],[-.1,-.02,-.06,.2,.33,.48,'#fff3e0'],[-.22,-.24,.36,.44,.24,.14,'#f7a9b4'],[-.14,-.16,.5,.08,.07,.01,'#8f4a56'],[.06,-.16,.5,.08,.07,.01,'#8f4a56'],[-.22,.08,.41,.1,.1,.02,'#1f2540'],[.12,.08,.41,.1,.1,.02,'#1f2540'],[-.4,.1,.02,.14,.1,.2,'#8a4d30'],[.26,.1,.02,.14,.1,.2,'#8a4d30'],[-.3,.3,.06,.1,.18,.1,'#f6e6c4'],[.2,.3,.06,.1,.18,.1,'#f6e6c4']]);
 GEO.cl=g([[-.4,-.56,.42,.24,.6,.24,'#fff3e0'],[-.4,-.56,.42,.25,.14,.25,'#5d382b'],[.16,-.56,-.66,.24,.6,.24,'#fff3e0'],[.16,-.56,-.66,.25,.14,.25,'#5d382b']]);GEO.cm=g([[.16,-.56,.42,.24,.6,.24,'#fff3e0'],[.16,-.56,.42,.25,.14,.25,'#5d382b'],[-.4,-.56,-.66,.24,.6,.24,'#fff3e0'],[-.4,-.56,-.66,.25,.14,.25,'#5d382b']]);
 GEO.sb=g([[-.46,.46,-.66,.92,.78,1.28,'#fffaf0'],[-.5,.56,-.5,1,.56,.96,'#f3eadb'],[-.36,1.2,-.54,.72,.1,1.02,'#fffaf0'],[-.12,.8,-.76,.24,.24,.12,'#f3eadb']]);GEO.sn=g([[-.32,.46,-.56,.64,.56,1.1,'#f2cdb4'],[-.33,.6,-.3,.66,.08,.3,'#fffaf0'],[-.06,.76,-.64,.12,.16,.1,'#f2cdb4']]);
 GEO.sh=g([[-.2,-.2,.02,.4,.42,.42,'#554a63'],[-.27,.1,-.08,.54,.26,.36,'#fffaf0'],[-.15,.0,.44,.09,.1,.02,'#fff6e6'],[.06,.0,.44,.09,.1,.02,'#fff6e6'],[-.12,.0,.455,.05,.08,.01,'#1f2540'],[.07,.0,.455,.05,.08,.01,'#1f2540'],[-.36,.02,.04,.16,.1,.16,'#554a63'],[.2,.02,.04,.16,.1,.16,'#554a63'],[-.06,-.12,.44,.12,.05,.02,'#ff9db5']]);
 GEO.sl=g([[-.32,-.5,.32,.18,.54,.18,'#554a63'],[.14,-.5,-.5,.18,.54,.18,'#554a63']]);GEO.sm=g([[.14,-.5,.32,.18,.54,.18,'#554a63'],[-.32,-.5,-.5,.18,.54,.18,'#554a63']]);
 GEO.pb=g([[-.38,.32,-.56,.76,.6,1.14,'#ffb3bd'],[-.39,.32,-.4,.78,.16,.8,'#f79aa8'],[-.04,.72,-.64,.08,.08,.1,'#f0808f'],[.02,.78,-.66,.08,.08,.06,'#f0808f']]);
 GEO.ph=g([[-.3,-.24,-.04,.6,.52,.44,'#ffb3bd'],[-.15,-.16,.4,.3,.2,.12,'#f0808f'],[-.1,-.1,.52,.06,.08,.01,'#a5485c'],[.04,-.1,.52,.06,.08,.01,'#a5485c'],[-.24,.06,.4,.1,.1,.02,'#1f2540'],[.14,.06,.4,.1,.1,.02,'#1f2540'],[-.3,.24,.12,.18,.14,.08,'#f0808f'],[.12,.24,.12,.18,.14,.08,'#f0808f']]);
 GEO.pl=g([[-.34,-.34,.3,.22,.4,.22,'#f79aa8'],[.12,-.34,-.5,.22,.4,.22,'#f79aa8']]);GEO.pm=g([[.12,-.34,.3,.22,.4,.22,'#f79aa8'],[-.34,-.34,-.5,.22,.4,.22,'#f79aa8']]);
 GEO.hb=g([[-.2,.24,-.26,.4,.36,.48,'#fffaf0'],[-.25,.3,-.2,.06,.24,.34,'#eadfcd'],[.19,.3,-.2,.06,.24,.34,'#eadfcd'],[-.12,.5,-.36,.24,.2,.14,'#fffaf0'],[-.08,.62,-.42,.16,.16,.1,'#eadfcd']]);
 GEO.hh=g([[-.13,-.06,-.04,.26,.36,.22,'#fffaf0'],[-.07,.08,.18,.14,.08,.12,'#ffb52e'],[-.04,-.02,.18,.08,.1,.06,'#e8433f'],[-.03,.3,-.06,.06,.12,.24,'#e8433f'],[-.14,.14,.06,.02,.07,.07,'#1f2540'],[.12,.14,.06,.02,.07,.07,'#1f2540']]);
 GEO.hl=g([[-.14,-.26,-.03,.06,.28,.06,'#ffb52e'],[-.17,-.26,-.02,.12,.04,.14,'#ffb52e']]);GEO.hm=g([[.08,-.26,-.03,.06,.28,.06,'#ffb52e'],[.05,-.26,-.02,.12,.04,.14,'#ffb52e']]);
 FC.forEach(([,,a,b,c],i)=>{const z=i===2?.42:.32;GEO['f'+i]=g([[-.07,-z/2,-.28,.14,z,.6,a],[-.075,-z/2,-.24,.15,z*.4,.52,b],[-.05,-z*.3,.32,.1,z*.6,.12,a],[-.02,z/2,-.12,.04,.12,.26,c],[-.09,.02,.26,.02,.06,.06,'#1f2540'],[.07,.02,.26,.02,.06,.06,'#1f2540']]);GEO['t'+i]=g([[-.025,-z*.2,-.12,.05,z*.4,.14,a],[-.025,-z*.55,-.28,.05,z*1.1,.17,c]])});
 GEO.bob=g([[-.09,-.02,-.09,.18,.12,.18,'#f0625a'],[-.09,-.12,-.09,.18,.1,.18,'#fff6e6'],[-.025,.1,-.025,.05,.12,.05,'#1f2540']]);
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(48),3));rod.line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:'#fff6e6'}));rod.line.frustumCulled=false;rod.line.visible=false;rod.m=new THREE.Mesh(GEO.bob,mat());rod.m.visible=false;C.scene.add(rod.line,rod.m)}
const mat=()=>new THREE.MeshBasicMaterial({vertexColors:true});
const puff=(p,n,c,s=2.5,z=.1,h=.6)=>{for(let i=0;i<n;i++)C.parts().push({p:[p.x+R(-.4,.4),p.y+R(0,h),p.z+R(-.4,.4)],v:[R(-s,s),R(s*.4,s*1.3),R(-s,s)],c:c[i%c.length],l:R(.4,.9),s:R(z*.6,z*1.4)})};
export function add(k,x,y,z,o={}){const g=new THREE.Group(),m=mat(),K=KIND[k],q=(n,X,Y,Z)=>{const e=new THREE.Mesh(GEO[k+n],m);e.position.set(X,Y,Z);g.add(e);return e},hd={c:[0,1.12,.7],s:[0,1,.56],p:[0,.66,.54],h:[0,.56,.2]}[k];
 const a={k,an:1,g,m,p:new THREE.Vector3(x,y,z),v:new THREE.Vector3(),yaw:R(0,6),hp:K.hp,fl:0,w:R(0,4),to:null,bob:0,age:0,cd:0,love:0,eat:0,egg:R(50,130),run:0,no:R(4,20),rr:K.rr,cy:K.cy,b:q('b',0,0,0),h:q('h',...hd),l1:q('l',0,K.ly,0),l2:q('m',0,K.ly,0),...o};if(k==='s'&&a.shorn)a.b.geometry=GEO.sn;C.scene.add(g);list.push(a);return a}
export const clear=()=>{list.forEach(a=>C.scene.remove(a.g));list=[];clearFish();unrod()};
export const clearFish=()=>{fish.forEach(f=>C.scene.remove(f.g));fish=[]};
export const show=v=>{list.forEach(a=>a.g.visible=v);if(!v)clearFish();unrod()};
// 群れ：草の上に置く
function herd(k,x,z,n,rn=Math.random){let c=0;for(let i=0;i<n*6&&c<n;i++){const X=Math.floor(x+rn()*9-4),Z=Math.floor(z+rn()*9-4),y=C.heightAt(X,Z);if(C.get(X,y,Z)!==1||C.solid(X,y+1,Z)||C.solid(X,y+2,Z)||C.get(X,y+1,Z)===5)continue;add(k,X+.5,y+1.01,Z+.5,rn()<.14?{age:-160}:{});c++}return c}
export function fill(seed){clear();let s=seed*7919%2147483647||77;const rn=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9;i++)rn();const K=['c','s','h','p'];let n=0;
 for(let i=0;i<4;i++)for(let t=0;t<30;t++){const a=i*1.57+rn()*1.2,d=13+rn()*16;if(herd(K[i],128+Math.sin(a)*d,140+Math.cos(a)*d,3,rn))break}
 for(let t=0;t<400&&n<13;t++){const x=20+rn()*216,z=20+rn()*216;if(Math.hypot(x-128,z-140)<34)continue;if(herd(K[n%4],x,z,2+Math.floor(rn()*3),rn))n++}}
export const dump=()=>list.map(a=>[a.k,+a.p.x.toFixed(1),+a.p.y.toFixed(1),+a.p.z.toFixed(1),Math.round(a.age),a.shorn?1:0,Math.round(Math.max(0,a.cd))]);
export function load(L){clear();for(const[k,x,y,z,age,sh,cd]of L)if(KIND[k])add(k,x,y+.05,z,{age,shorn:!!sh,cd,grow:sh?R(20,50):0})}
const near2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const waterC=(x,y,z)=>C.get(Math.floor(x),Math.floor(y),Math.floor(z))===5;
// さわる：えさ、毛刈り、ミルク。何もなければ false
export function touch(a){const it=C.held(),K=KIND[a.k],P=C.P,S=C.S();
 if(S>=32&&K.food.includes(it)){P.swing=1;if(a.age<0){a.age=Math.min(0,a.age+30);puff(a.p,8,[[.55,1,.6]],1.4,.08);C.snd('eat');if(C.limited())C.take(it);return true}if(a.cd>0||a.love>0){C.say(a.love>0?'相手を待っています。もう1匹にも、えさをあげよう':'今はお腹がいっぱいのようです');return true}a.love=25;a.fed=1;C.snd('love');puff({x:a.p.x,y:a.p.y+K.h,z:a.p.z},10,PINK,1.4,.13);if(C.limited())C.take(it);return true}
 if(it===223&&S>=33&&a.k==='s'){if(a.age<0||a.shorn){C.say(a.age<0?'まだ小さいので刈れません':'毛がのびるまで待とう');return true}P.swing=1;a.shorn=true;a.grow=R(50,80);a.b.geometry=GEO.sn;C.snd('shear');puff(a.p,20,[[1,.98,.94],[.95,.9,.84]],2.4,.13,1);const n=1+Math.floor(Math.random()*3);for(let i=0;i<n;i++)C.drop(a.p.x,a.p.y+1,a.p.z,67);C.wear(223);return true}
 if(it===108&&S>=33&&a.k==='c'){if(a.age<0){C.say('まだ小さいので、しぼれません');return true}P.swing=1;C.snd('splash');puff({x:a.p.x,y:a.p.y+.4,z:a.p.z},10,[[1,1,1]],1.2,.07);C.swap(108,224);return true}return false}
export function hurt(a,n,from){a.hp-=n;a.fl=.18;a.run=4;a.love=0;const d=a.p.clone().sub(from).setY(0).normalize();a.v.set(d.x*6,5,d.z*6);a.gr=false;a.to=null;a.away=[d.x,d.z];C.snd('hit');C.snd(KIND[a.k].col,.8)}
let respT=30,fT=0;
export function tick(dt){const P=C.P,S=C.S(),dim=C.dim();if(dim)return;const it=C.held();
 for(const a of[...list]){const K=KIND[a.k],PL=near2(a.p,P.p);a.g.visible=PL<(C.film?400:62);if(a.age<0)a.age=Math.min(0,a.age+dt);a.cd-=dt;if(PL>70&&!C.film)continue;a.fl-=dt;a.w-=dt;a.run-=dt;a.love-=dt;a.no-=dt;const s=a.age<0?.52:1;
  if(a.shorn&&(a.grow-=dt)<0){a.shorn=false;a.b.geometry=GEO.sb;puff(a.p,8,[[1,.98,.94]],1.2,.1,1)}
  if(a.k==='h'&&S>=33&&a.age>=0&&PL<40&&(a.egg-=dt)<0){a.egg=R(80,170);C.drop(a.p.x,a.p.y+.3,a.p.z,220);C.snd('pop',.6)}
  if(a.no<0){a.no=R(12,34);if(PL<15&&!C.film)C.snd(K.col,Math.max(.12,.6-PL*.035))}
  let tx=0,tz=0,sp=K.sp,follow=false;
  if(a.run>0&&a.away){tx=a.away[0];tz=a.away[1];sp=3.7;if(a.p.block&&a.w<0){a.w=.5;const q=R(-1.6,1.6),c=Math.cos(q),e=Math.sin(q);a.away=[tx*c-tz*e,tx*e+tz*c]}}
  else if(a.love>0){let b=null,bd=12;for(const o of list)if(o!==a&&o.k===a.k&&o.love>0){const d=near2(a.p,o.p);if(d<bd){bd=d;b=o}}if(Math.random()<dt*3)puff({x:a.p.x,y:a.p.y+K.h,z:a.p.z},1,PINK,.8,.13);
   if(b){tx=(b.p.x-a.p.x)/(bd||1);tz=(b.p.z-a.p.z)/(bd||1);sp=1.9;if(bd<K.r*2+.35){tx*=.05;tz*=.05;a.mate=(a.mate||0)+dt;if(a.mate>1.2){const c=add(a.k,(a.p.x+b.p.x)/2,Math.max(a.p.y,b.p.y)+.05,(a.p.z+b.p.z)/2,{age:-240});a.love=b.love=0;a.mate=b.mate=0;a.cd=b.cd=150;puff({x:c.p.x,y:c.p.y+.6,z:c.p.z},26,PINK,2.4,.15);C.snd('love');C.snd('pop');C.say(K.n+'の赤ちゃんが生まれました');C.save()}}}else a.love>0&&(follow=true)}
  if(!tx&&!tz&&a.run<0&&(K.food.includes(it)&&S>=32&&PL<9||follow&&PL<9)){a.to=null;const d=PL||1;a.yaw=turn(a.yaw,Math.atan2(P.p.x-a.p.x,P.p.z-a.p.z),dt*5);if(PL>2){tx=(P.p.x-a.p.x)/d;tz=(P.p.z-a.p.z)/d;sp=2.2}}
  else if(!tx&&!tz&&a.run<0){if(a.age<0&&a.w<0){let m=null,d=14;for(const o of list)if(o.k===a.k&&o.age>=0){const q=near2(a.p,o.p);if(q<d){d=q;m=o}}if(m&&d>2.5)a.to=[m.p.x+R(-1,1),m.p.z+R(-1,1)],a.w=2}
   if(a.w<0){a.w=R(2,7);a.eat=0;a.to=null;const q=Math.random();if(q<.55){const X=a.p.x+R(-7,7),Z=a.p.z+R(-7,7),y=C.heightAt(Math.floor(X),Math.floor(Z));if(C.get(Math.floor(X),y+1,Math.floor(Z))!==5&&Math.abs(y+1-a.p.y)<3.5)a.to=[X,Z]}else if(q<.8)a.eat=R(1.2,2.6)}
   if(a.to){const x=a.to[0]-a.p.x,z=a.to[1]-a.p.z,l=Math.hypot(x,z);if(l<.5)a.to=null;else{tx=x/l;tz=z/l}}}
  if(tx||tz)a.yaw=turn(a.yaw,Math.atan2(tx,tz),dt*7);a.eat-=dt;
  const wet=C.waterAt(a.p.x,a.p.y+.35*s,a.p.z),k=a.gr?1-Math.exp(-dt*9):wet?.06:.03;a.v.x+=(tx*sp-a.v.x)*k;a.v.z+=(tz*sp-a.v.z)*k;a.v.y-=(a.k==='h'&&a.v.y<0?7:22)*dt;if(wet)a.v.y=Math.min(3,a.v.y+34*dt);if(a.k==='h')a.v.y=Math.max(a.v.y,-2.6);a.gr=C.move(a.p,a.v,K.r*Math.max(.6,s),K.h*s,dt);
  if(a.p.block&&(a.gr||wet)&&(tx||tz)){const r=K.r*Math.max(.6,s);if(!C.hit(a.p.x+tx*.5,a.p.y+1.05,a.p.z+tz*.5,r,K.h*s))a.v.y=7.6;else if(a.to){a.to=null;a.w=Math.min(a.w,.6)}}
  const w=Math.hypot(a.v.x,a.v.z);a.bob+=dt*w*(a.k==='h'?9:4.4)/Math.sqrt(s);const q=Math.sin(a.bob)*.6*Math.min(1,w/1.1);a.g.position.copy(a.p);a.g.rotation.y=a.yaw;a.g.scale.setScalar(s);a.l1.rotation.x=q;a.l2.rotation.x=-q;a.h.scale.setScalar(a.age<0?1.35:1);const e=a.eat>0?1:0;a.hd=(a.hd||0)+(e-(a.hd||0))*Math.min(1,dt*6);a.h.rotation.x=a.k==='h'?a.hd*1+Math.sin(a.bob)*.12:a.hd*(.75+Math.sin(a.eat*11)*.12);if(a.k!=='h')a.h.position.y=({c:1.12,s:1,p:.66})[a.k]-a.hd*.3;
  const L=C.lightAt({x:a.p.x,y:a.p.y+.8,z:a.p.z})*.95+.06;a.m.color.setRGB(a.fl>0?2:L,a.fl>0?1.1:L,a.fl>0?1.1:L);
  if(a.hp<=0||a.p.y<0){if(a.hp<=0){C.snd('pop');puff(a.p,22,[[1,.97,.92],[.9,.85,.78]],2.6,.14,1);if(a.age>=0&&C.limited()){for(const[i,lo,hi]of K.drop){let n=lo+Math.floor(Math.random()*(hi-lo+1));while(n-->0)C.drop(a.p.x,a.p.y+.6,a.p.z,i)}if(a.k==='s'&&!a.shorn)C.drop(a.p.x,a.p.y+.6,a.p.z,67)}C.save()}C.scene.remove(a.g);list=list.filter(o=>o!==a)}}
 // いなくなった動物は、遠くの草原にまた現れる
 if(S>=31&&!C.film&&!C.creative()&&(respT-=dt)<0){respT=45;for(const k in KIND)if(list.filter(a=>a.k===k).length<4){for(let t=0;t<20;t++){const x=20+Math.random()*216,z=20+Math.random()*216;if(Math.hypot(x-P.p.x,z-P.p.z)>45&&herd(k,x,z,2))break}break}}
 fishTick(dt,S);rodTick(dt)}
const turn=(a,b,k)=>{const d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*Math.min(1,k)};
// ---- 魚
export function addFish(i,x,y,z){const g=new THREE.Group(),m=mat(),b=new THREE.Mesh(GEO['f'+i],m),t=new THREE.Mesh(GEO['t'+i],m);t.position.z=-.26;g.add(b,t);C.scene.add(g);const f={fi:i,an:1,g,m,t,p:new THREE.Vector3(x,y,z),v:new THREE.Vector3(R(-1,1),0,R(-1,1)),yaw:R(0,6),pit:0,hp:3,fl:0,w:0,a:R(0,6),rr:.42,cy:0,air:false,bob:R(0,6),j:R(4,16)};fish.push(f);return f}
export function hurtFish(f,n,from){f.hp-=n;f.fl=.15;f.w=1.5;f.fast=1.6;f.a=Math.atan2(f.p.x-from.x,f.p.z-from.z);C.snd('hit')}
function fishTick(dt,S){const P=C.P;if(S>=34&&!C.nofish()&&(fT-=dt)<0){fT=1.2;if(fish.length<12)for(let t=0;t<8;t++){const a=R(0,6.3),d=R(9,26),x=P.p.x+Math.sin(a)*d,z=P.p.z+Math.cos(a)*d,X=Math.floor(x),Z=Math.floor(z);if(X<1||Z<1||X>254||Z>254)continue;let y=20;if(C.get(X,y,Z)!==5||C.get(X,y-1,Z)!==5)continue;let lo=y-1;while(lo>y-5&&C.get(X,lo-1,Z)===5)lo--;const Y=R(lo+.4,y+.3),i=Math.floor(Math.random()*3);for(let n=0;n<2+Math.random()*2;n++)if(waterC(x+n*.6,Y,z))addFish(i,x+n*.6,Y,z);break}}
 for(const f of[...fish]){f.fl-=dt;f.w-=dt;f.j-=dt;f.fast=Math.max(0,(f.fast||0)-dt);const inW=waterC(f.p.x,f.p.y,f.p.z);
  if(!inW){f.v.y-=16*dt;const nx=f.p.x+f.v.x*dt,ny=f.p.y+f.v.y*dt,nz=f.p.z+f.v.z*dt;if(C.solid(Math.floor(nx),Math.floor(ny),Math.floor(nz))){f.v.set(R(-1.4,1.4),f.v.y<0?3.2:0,R(-1.4,1.4));f.dry=(f.dry||0)+.35}else f.p.set(nx,ny,nz);f.air=true;f.dry=(f.dry||0)+dt;if(f.dry>9)f.hp=0}
  else{if(f.air){f.air=false;f.dry=0;C.splash(f.p.x,20.9,f.p.z,8);if(near2(f.p,P.p)<20)C.snd('splash',.35);f.v.y*=.3}
   if(f.w<0){f.w=R(1,3.5);f.a+=R(-1.3,1.3);f.dy=R(-.35,.35)}const sp=(f.fast>0?4.2:1.15),tx=Math.sin(f.a)*sp,tz=Math.cos(f.a)*sp;if(f.p.y>20.5)f.dy=-.2;f.v.x+=(tx-f.v.x)*Math.min(1,dt*3);f.v.z+=(tz-f.v.z)*Math.min(1,dt*3);f.v.y+=((f.dy||0)-f.v.y)*Math.min(1,dt*3);
   if(!waterC(f.p.x+Math.sin(f.a)*.75,f.p.y,f.p.z+Math.cos(f.a)*.75)){f.a+=dt*7;f.v.x*=.86;f.v.z*=.86}if(f.v.y<0&&!waterC(f.p.x,f.p.y-.3,f.p.z))f.v.y=.2;
   if(f.j<0){f.j=R(9,26);if(f.p.y>19.7&&waterC(f.p.x+Math.sin(f.a)*2.4,20.5,f.p.z+Math.cos(f.a)*2.4)){f.v.set(Math.sin(f.a)*2.6,6.4,Math.cos(f.a)*2.6);f.p.y=Math.max(f.p.y,20.4);C.splash(f.p.x,20.9,f.p.z,6)}}
   const nx=f.p.x+f.v.x*dt,ny=f.p.y+f.v.y*dt,nz=f.p.z+f.v.z*dt;if(!C.solid(Math.floor(nx),Math.floor(ny),Math.floor(nz)))f.p.set(nx,ny,nz)}
  const h=Math.hypot(f.v.x,f.v.z);f.bob+=dt*(6+h*5);if(h>.1)f.yaw=turn(f.yaw,Math.atan2(f.v.x,f.v.z),dt*8);f.g.position.copy(f.p);f.g.rotation.set(-Math.atan2(f.v.y,h+.6)*.8,f.yaw+Math.sin(f.bob)*.12,0,'YXZ');f.t.rotation.y=Math.sin(f.bob)*.55;const L=(C.lightAt({x:f.p.x,y:Math.max(f.p.y,20),z:f.p.z})*.95+.1)*(C.under()?Math.max(.25,1.1-C.camD(f.p)*.055):1);f.m.color.setRGB(f.fl>0?2:L,f.fl>0?1.2:L*1.02,f.fl>0?1.2:L*1.06);
  const d=near2(f.p,P.p);if(f.hp<=0||d>44){if(f.hp<=0){if(C.limited())C.drop(f.p.x,f.p.y,f.p.z,FC[f.fi][1]);puff(f.p,8,[[.8,.95,1]],1.2,.08)}C.scene.remove(f.g);fish=fish.filter(o=>o!==f)}}}
// ---- 釣り：投げる → 待つ → 沈んだら引く
export function unrod(){rod.b=null;if(rod.m)rod.m.visible=rod.line.visible=false}
const LOOTF=()=>{const q=Math.random();if(q<.02)return'bomb';if(q<.8){const r=Math.random();return r<.5?226:r<.78?227:228}if(q<.9)return[104,176,182,214,205][Math.random()*5|0];return[180,180,105,103,183,190][Math.random()*6|0]};
export function cast(){const P=C.P;if(rod.b){reel();return}P.swing=1;const cp=Math.cos(P.pit),d=new THREE.Vector3(-Math.sin(P.yaw)*cp,Math.sin(P.pit),-Math.cos(P.yaw)*cp);rod.b={p:new THREE.Vector3(P.p.x,P.p.y+1.6,P.p.z).addScaledVector(d,.7),v:d.multiplyScalar(12.5).add(new THREE.Vector3(0,4,0)),st:'fly',t:0,it:C.held()};rod.m.visible=rod.line.visible=true;C.snd('cast')}
export function reel(){const P=C.P,b=rod.b;P.swing=1;C.snd('cast',.8);if(b.st==='bite'){const it=C.loot||LOOTF();C.loot=null;C.splash(b.p.x,b.p.y,b.p.z,26);C.snd('splash',1.2);const T=.95,vx=(P.p.x-b.p.x)/T*.94,vz=(P.p.z-b.p.z)/T*.94,vy=(P.p.y+1-b.p.y)/T+9*T;
  if(it==='bomb'){C.say('爆弾が釣れた！ 離れて！');C.lightB(Math.floor(b.p.x),Math.floor(b.p.y+1),Math.floor(b.p.z),2.4,3.4,13)}else{const o=C.drop(b.p.x,b.p.y+.3,b.p.z,it);o.v.set(vx,vy,vz);o.home=1;const n=C.name(it);C.say((FC.some(f=>f[1]===it)?n:n)+'が釣れました')}C.wear(225)}
 else if(b.st==='wait'&&!C.film)C.say('まだかかっていません。うきが沈んだら引こう');unrod()}
function rodTick(dt){const b=rod.b,P=C.P;if(!b)return;if(C.held()!==b.it||P.p.distanceTo(b.p)>26){unrod();return}b.t-=dt;
 if(b.st==='fly'){b.v.y-=15*dt;const n=b.p.clone().addScaledVector(b.v,dt);if(waterC(n.x,n.y,n.z)&&C.waterAt(n.x,n.y,n.z)){b.p.copy(n);const y=Math.floor(n.y);let Y=y;while(waterC(n.x,Y+1,n.z))Y++;b.y=Y+.86;b.p.y=b.y;b.st='wait';b.t=C.wait||R(4,12);C.splash(b.p.x,b.y,b.p.z,9);C.snd('splash',.6)}else if(C.solid(Math.floor(n.x),Math.floor(n.y),Math.floor(n.z))){b.v.set(0,0,0);b.st='land'}else b.p.copy(n)}
 else if(b.st==='land'){b.v.y-=15*dt;const y=b.p.y+b.v.y*dt;if(C.solid(Math.floor(b.p.x),Math.floor(y),Math.floor(b.p.z)))b.v.y=0;else b.p.y=y}
 else{b.k=(b.k||0)+dt;let dip=0;if(b.st==='wait'){if(b.t<1.5){const d=b.t*2.4,a=b.ang??=R(0,6.3);if(Math.random()<dt*34)C.parts().push({p:[b.p.x+Math.sin(a+Math.sin(b.t*5)*.2)*d,b.y+.03,b.p.z+Math.cos(a+Math.sin(b.t*5)*.2)*d],v:[0,1.2,0],c:[.85,.96,1],l:.35,s:.1})}if(b.t<0){b.st='bite';b.t=1.5;C.splash(b.p.x,b.y,b.p.z,16);C.snd('splash');if(!C.film)C.say('かかった！ もう一度押して引き上げよう')}}
  else{dip=.28+Math.sin(b.k*22)*.07;if(Math.random()<dt*20)C.splash(b.p.x,b.y,b.p.z,2);if(b.t<0){b.st='wait';b.t=C.wait||R(4,12);b.ang=null;if(!C.film)C.say('逃げられました')}}b.p.y=b.y+Math.sin(b.k*2.6)*.035-dip}
 rod.m.position.copy(b.p);rod.m.material.color.setScalar(C.lightAt({x:b.p.x,y:b.p.y+1,z:b.p.z})*.9+.1);const t=C.tip(),A=rod.line.geometry.attributes.position,sag=b.st==='bite'?.05:b.st==='fly'?.1:.5;for(let i=0;i<16;i++){const q=i/15;A.setXYZ(i,t.x+(b.p.x-t.x)*q,t.y+(b.p.y+.2-t.y)*q-Math.sin(q*Math.PI)*sag,t.z+(b.p.z-t.z)*q)}A.needsUpdate=true}
