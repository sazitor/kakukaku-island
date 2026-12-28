import * as THREE from 'three';
import{W,H,SEA,N,B,BL,V,Wl,wh,thin,Ls,Lb,St,id,inW,get,solid,generate,relight,touch,meshChunk,cubeBuf,Buf,F,heightAt}from'./world.js';
import{hooks,wake,waterStep,farmTick,track,rescan,cropMax,water,crops}from'./life.js';
import*as fx from'./fx.js';
import{SITES,LOOT,jobs}from'./build.js';
import{arrayData,tiles,T,icon,artPix}from'./tex.js';
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),film=location.hash==='#film';
export const STAGES=['壊す・置く','山と海','木と洞窟','もちもの','つくる','夜','たいまつ','化け物','爆弾','流れる水','畑と作物','お腹とパン','広い島','村','交易','ダンジョン','宝箱','道具が壊れる'];
const LAST=18,CX=W/2,CZ=W/2+12;if(!document.createElement('canvas').getContext('webgl2')){$('load').textContent='このブラウザでは3D表示が使えません。ChromeかSafariの最新版で開いてください。';throw new Error('no webgl2')}
const TOOL={},MAT=[['木','0',8],['石','1',22],['鉄','3',105],['クリスタル','2',103]];
MAT.forEach(([m,k],i)=>{TOOL['11'+k]={n:m+'のツルハシ',p:i+1};TOOL['12'+k]={n:m+'の剣',a:i+2};TOOL['13'+k]={n:m+'の斧',x:i+1,a:i+1};TOOL['14'+k]={n:m+'のシャベル',s:i+1};TOOL['16'+k]={n:m+'のクワ',h:i+1};for(const q of['11','12','13','14','16'])TOOL[q+k].d=[59,131,250,1561][i]});
TOOL[150]={n:'火打ち石と鉄',f:1,d:64};
const NAME=i=>i>100?(TOOL[i]?.n||{101:'石炭',102:'鉄の原石',103:'クリスタル',104:'棒',105:'鉄インゴット',106:'火薬',107:'火打ち石',108:'バケツ',109:'水入りバケツ',170:'種',171:'小麦',172:'パン',173:'ニンジン',174:'ジャガイモ',175:'ベイクドポテト',176:'骨',177:'骨粉',180:'エメラルド'}[i]):BL[i].name;
// レシピ: [できる物,個数,並べ方,使える段階]  並べ方は本家と同じ形
const RC=[[8,4,['L']],[104,4,['P','P']],[23,1,['PP','PP']],[12,4,['c','/'],7],[24,1,['OOO','O O','OOO']],[14,4,['SS','SS']],[13,1,['gsg','sgs','gsg'],9],[26,1,['BBB','BBB','BBB'],9],[43,1,['PPP','P P','PPP'],17],[108,1,['2 2',' 2 '],10],[172,1,['www'],11],[177,3,['b'],11],[42,1,['www','www','www'],11],[171,9,['h'],11],[150,1,['2 ',' f'],9],[150,1,[' f','2 '],9,1],[150,1,['2f'],9,1],[150,1,['2','f'],9,1],[150,1,['f','2'],9,1],[20,1,['DD','DD']]];
const KY={L:6,P:8,'/':104,c:101,O:22,S:3,g:106,s:4,D:103,B:13,f:107,w:171,h:42,b:176};
MAT.forEach(([,k,it],i)=>{KY[i]=it;RC.push([+('11'+k),1,[`${i}${i}${i}`,' / ',' / ']],[+('12'+k),1,[`${i}`,`${i}`,'/']],[+('13'+k),1,[`${i}${i}`,`${i}/`,' /']],[+('14'+k),1,[`${i}`,'/','/']],[+('16'+k),1,[`${i}${i}`,' /',' /'],11])});
const pat=r=>r[2].map(l=>[...l].map(c=>KY[c]||0)),key=p=>p.map(l=>l.join()).join('|'),RM={};
for(const r of RC){const p=pat(r);RM[key(p)]=r;RM[key(p.map(l=>[...l].reverse()))]??=r}
const SMELT={102:105,4:15,22:3,6:101,174:175},FUEL={101:8,6:1.5,8:1.5,104:.5};
// ---- 描画
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:film});
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(72,1,.05,900);cam.rotation.order='YXZ';scene.add(cam);
const tex=new THREE.DataArrayTexture(arrayData(),T,T,tiles.length);tex.format=THREE.RGBAFormat;tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestMipmapLinearFilter;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.generateMipmaps=true;tex.needsUpdate=true;
const U={uT:{value:tex},uDay:{value:1},uTime:{value:0},uSun:{value:new THREE.Vector3(0,1,0)},uCam:{value:new THREE.Vector3()},uRise:{value:1},uUnder:{value:0},uFlow:{value:1},uBo:{value:fx.BO},uFog:{value:95}};
const SKY=`uniform float uDay;uniform vec3 uSun;
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 day=mix(vec3(.80,.93,.97),vec3(.27,.62,.90),pow(h,.55)),ni=mix(vec3(.17,.21,.42),vec3(.05,.07,.20),pow(h,.5));
vec3 c=mix(ni,day,uDay);float low=1.-smoothstep(0.,.38,abs(uSun.y));float to=max(dot(normalize(d.xz+1e-4),normalize(uSun.xz+1e-4)),0.);
return mix(c,mix(vec3(.98,.55,.45),vec3(1.,.77,.42),to),low*(1.-smoothstep(0.,.55,h))*(.28+.62*to));}`;
const VS=`in vec4 aD;out vec2 vU;out vec3 vP;flat out float vLay;out vec3 vL;uniform float uTime,uRise;uniform vec3 uCam;
void main(){vU=uv;vLay=aD.x;vL=aD.yzw;vec4 w=modelMatrix*vec4(position,1.);
#ifdef WORLD
float dd=distance(w.xz,uCam.xz);float k=uRise>.999?1.:clamp(uRise*5.-dd*.016,0.,1.);k=1.-pow(1.-k,3.);w.y=mix(min(w.y,20.9),w.y,k);
if((aD.x>20.5&&aD.x<22.5||aD.x>33.5&&aD.x<42.5)&&fract(uv.y)>.5||uv.y>.99&&(aD.x>20.5&&aD.x<22.5||aD.x>33.5&&aD.x<42.5))w.x+=sin(uTime*1.7+w.x+w.z)*.07;
#endif
#ifdef WATER
w.y+=sin(uTime*1.3+w.x*.7+w.z*.5)*.035-.02;
#endif
vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;precision highp sampler2DArray;in vec2 vU;in vec3 vP;flat in float vLay;in vec3 vL;out vec4 o;uniform sampler2DArray uT;uniform vec3 uCam;uniform float uTime,uUnder,uFog,uFlash,uFlow;uniform vec4 uBo[4];uniform vec2 uL;${SKY}
void main(){vec4 t=texture(uT,vec3(vU,vLay));
#ifndef WATER
if(t.a<.45)discard;
#endif
vec2 l=vL.xy;
#ifdef ITEM
l=uL;
#endif
float s=pow(l.x/15.,1.7),b=pow(l.y/15.,1.5);float low=1.-smoothstep(0.,.35,abs(uSun.y));
vec3 sc=mix(vec3(.30,.37,.66),mix(vec3(1.03,1.02,.98),vec3(1.05,.84,.72),low),uDay);
vec3 li=max(sc*s,vec3(1.42,1.02,.62)*b)+vec3(.04,.042,.06);vec3 c=t.rgb;
for(int i=0;i<4;i++)if(uBo[i].w>.01){vec3 q=uBo[i].xyz-vP;li+=vec3(1.45,.66,.22)*uBo[i].w/(1.+dot(q,q)*.011);}
if(vLay>12.5&&vLay<13.5&&vU.y>.5)li=vec3(1.3);if(vLay>22.5&&vLay<23.5)li=max(li,vec3(1.05));
c*=li*vL.z;float d=distance(vP,uCam);float a=1.;
#ifdef WATER
vec3 e=normalize(vP-uCam);float fr=pow(1.-abs(e.y),3.);vec2 g=floor(vP.xz*4.)/4.;float sp=step(.93,fract(sin(dot(g,vec2(12.99,78.2)))*43758.5+uTime*.12));
c=mix(vec3(.17,.56,.70)*li,sky(vec3(e.x,abs(e.y),e.z)),.2+.55*fr)+sp*.10*s*(uDay+.15);a=.74+.24*fr;vec3 nn=normalize(cross(dFdx(vP),dFdy(vP)));if(abs(nn.y)<.93&&uFlow>.5){vec2 q=floor(vec2(vP.x+vP.z,vP.y)*vec2(5.,5.)+vec2(0.,uTime*(abs(nn.y)<.3?9.:4.)));float k=fract(sin(dot(q,vec2(12.99,78.2)))*43758.5);c=mix(c,vec3(.80,.95,1.)*li,step(.80,k)*.55+step(.93,k)*.3);a=.80;}
#endif
c=mix(c,vec3(1.),uFlash);
if(uUnder>.5){c=mix(c,vec3(.10,.38,.52)*(.25+.75*uDay),1.-exp(-d*.09));}else{float f=smoothstep(uFog*.45,uFog,d);c=mix(c,sky(normalize(vec3(vP.x-uCam.x,max(vP.y-uCam.y,0.)*.3,vP.z-uCam.z))),f);}
o=vec4(c,a);}`;
const mk=(defs,o={},u={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:VS,fragmentShader:FS,defines:defs,uniforms:{...U,uL:{value:new THREE.Vector2(15,0)},uFlash:{value:0},...u},...o});
const mW=mk({WORLD:1}),mWa=mk({WATER:1},{transparent:true,depthWrite:false,side:THREE.DoubleSide}),mI=mk({ITEM:1},{side:THREE.DoubleSide});
const geo=b=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));g.setAttribute('aD',new THREE.Float32BufferAttribute(b.d,4));g.setIndex(b.i);return g};
const skyM=new THREE.Mesh(new THREE.SphereGeometry(500,24,16),new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,side:THREE.BackSide,depthWrite:false,uniforms:U,vertexShader:'out vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`precision highp float;in vec3 d;out vec4 o;uniform float uTime,uUnder;${SKY}
void main(){vec3 n=normalize(d);vec3 c=sky(n);vec3 X=normalize(cross(uSun,vec3(0.,0.,1.))),Y=cross(X,uSun);float z=dot(n,uSun);vec2 q=vec2(dot(n,X),dot(n,Y));float m=max(abs(q.x),abs(q.y));
if(z>0.){c+=vec3(1.,.72,.4)*pow(max(z,0.),60.)*.45;if(m<.085)c=vec3(1.,.95,.76);}else{if(m<.06){vec2 f=floor((q+.06)*66.);c=mix(vec3(.93,.95,1.),vec3(.74,.79,.93),step(.72,fract(sin(dot(f,vec2(3.1,7.7)))*91.7)));}
else{vec3 a=floor(n*70.);float r=fract(sin(dot(a,vec3(12.9,78.2,37.7)))*43758.5);c+=step(.9965,r)*(1.-uDay)*smoothstep(.02,.2,n.y)*(.6+.4*sin(uTime*2.+r*900.));}}
if(uUnder>.5)c=vec3(.10,.38,.52)*(.25+.75*uDay);o=vec4(c,1.);}`}));skyM.renderOrder=-1;skyM.frustumCulled=false;scene.add(skyM);
const clM=new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.82,fog:false}),clouds=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),clM,90);
{const m=new THREE.Matrix4();let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<30;i++){const x=r()*440-220,z=r()*440-220;for(let j=0;j<3;j++){m.makeScale(12+r()*20,2.5,8+r()*12);m.setPosition(x+r()*18-9,70+j*.01,z+r()*14-7);clouds.setMatrixAt(i*3+j,m)}}}clouds.frustumCulled=false;scene.add(clouds);
let sea;{const b=new Buf(),y=SEA+.86,L=420,q=(x0,z0,x1,z1)=>b.quad([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],[[0,0],[1,0],[1,1],[0,1]],5,15,0,1);q(-L,-L,W+L,0);q(-L,W,W+L,W+L);q(-L,0,0,W);q(W,0,W+L,W);const y2=SEA-9;b.quad([[-L,y2,W+L],[W+L,y2,W+L],[W+L,y2,-L],[-L,y2,-L]],[[0,0],[500,0],[500,500],[0,500]],4,8,0,1);sea=new THREE.Mesh(geo(b),mWa);sea.frustumCulled=false;scene.add(sea)}
fx.init(scene,!film&&matchMedia('(pointer:coarse)').matches);
const chunks=[];for(let i=0;i<N*N;i++){const a=new THREE.Mesh(new THREE.BufferGeometry(),mW),w=new THREE.Mesh(new THREE.BufferGeometry(),mWa);a.frustumCulled=w.frustumCulled=false;w.renderOrder=2;scene.add(a,w);chunks.push([a,w])}
const dirty=new Set();
function build(i){dirty.delete(i);const b=meshChunk(i);b.forEach((q,k)=>{const m=chunks[i][k];m.geometry.dispose();m.geometry=geo(q);m.visible=q.i.length>0;m.geometry.computeBoundingSphere();m.geometry.boundingSphere.radius+=k?2:12;m.frustumCulled=true})}
const VD=()=>film?1e9:play?119:172;const near=()=>[...dirty].filter(i=>cd(i)<VD()).sort((a,b)=>cd(a)-cd(b)),cd=i=>Math.hypot(i%N*16+8-P.p.x,(i/N|0)*16+8-P.p.z);
const flush=n=>{for(const i of near().slice(0,n>=99?9999:n))build(i)};
let vT=0;const cull=dt=>{if(film||(vT-=dt)>0)return;vT=.4;const v=VD();for(let i=0;i<N*N;i++){const d=cd(i),c=chunks[i];for(const m of c){const n=m.geometry.index?.count>0;if(d>v+64&&n){m.geometry.dispose();m.geometry=new THREE.BufferGeometry();m.visible=false;dirty.add(i)}else m.visible=n&&d<v+12}}};
// 物の部品
const cubeG={};const cubeOf=(b,s)=>cubeG[b+'_'+s]??=geo(cubeBuf(b,s));
function lit(m,at,flash=()=>0){m.onBeforeRender=()=>{const p=at(),x=p.x|0,y=p.y|0,z=p.z|0,o=inW(x,y,z);const u=m.material.uniforms;u.uL.value.set(o?Ls[id(x,y,z)]:15,o?Lb[id(x,y,z)]:0);u.uFlash.value=flash();m.material.uniformsNeedUpdate=true}}
const colG=(boxes)=>{const p=[],c=[],ix=[];for(const[x,y,z,w,h,d,col]of boxes){const k=new THREE.Color(col).convertLinearToSRGB();for(const[,cs,sh]of F){const n=p.length/3;for(const q of cs){p.push(x+q[0]*w,y+q[1]*h,z+q[2]*d);c.push(k.r*sh,k.g*sh,k.b*sh)}ix.push(n,n+1,n+2,n,n+2,n+3)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);return g};
R.outputColorSpace=THREE.LinearSRGBColorSpace;
const artG={};const itemMesh=i=>{if(i<100){const m=new THREE.Mesh(cubeOf(i,1),mI);return m}artG[i]??=colG(artPix(i).map(([x,y,c])=>[x/12-.5,y/12-.5,-.04,1/12,1/12,.08,c]));return new THREE.Mesh(artG[i],new THREE.MeshBasicMaterial({vertexColors:true}))};
const lightAt=p=>{const x=p.x|0,y=p.y|0,z=p.z|0;if(!inW(x,y,z))return U.uDay.value*.85+.15;const i=id(x,y,z);return clamp(Math.max(Math.pow(Ls[i]/15,1.6)*(U.uDay.value*.62+.38),Math.pow(Lb[i]/15,1.4))+.05,0,1)};
// ---- 状態
const P={p:new THREE.Vector3(CX,30,CZ),v:new THREE.Vector3(),yaw:0,pit:0,ground:false,hp:10,chest:{},dur:{},inv:{},sel:0,bar:[0,0,0,0,0,0,0],cd:0,reg:0,bob:0,swing:0};
let mode='title',creative=false,play=false,t=.12,edits=new Map(),drops=[],mobs=[],bombs=[],parts=[],shake=0,spawn=new THREE.Vector3(CX+.5,30,CZ+.5),panel=false,spawnT=0;
const keys={},joy={x:0,y:0};let jumpH=false;
const S=()=>St.stage,limited=()=>S()>=4&&!creative;
// ---- 音
let ac,nb;const au=()=>{if(film)return;try{ac??=new(self.AudioContext||self.webkitAudioContext)();ac.state==='suspended'&&ac.resume();if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch{}};
const log=[];const snd=(k,v=1)=>{if(film)log.push([G.now||0,k,v]);if(!ac||!nb)return;const n=ac.currentTime,g=ac.createGain();g.connect(ac.destination);
 const nz=(f,d,a,q=1,ty='bandpass')=>{const s=ac.createBufferSource();s.buffer=nb;const fl=ac.createBiquadFilter();fl.type=ty;fl.frequency.setValueAtTime(f,n);fl.frequency.exponentialRampToValueAtTime(Math.max(40,f*.4),n+d);fl.Q.value=q;const e=ac.createGain();e.gain.setValueAtTime(a*v,n);e.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(fl).connect(e).connect(g);s.start(n,Math.random()*.5,d)};
 const tn=(a,b,d,am,ty='triangle')=>{const o=ac.createOscillator();o.type=ty;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+d);const e=ac.createGain();e.gain.setValueAtTime(am*v,n);e.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(e).connect(g);o.start(n);o.stop(n+d)};
 ({dig:()=>nz(900,.07,.25),brk:()=>{nz(700,.16,.55);tn(180,70,.12,.25)},put:()=>{nz(420,.09,.5);tn(150,90,.09,.4)},pop:()=>tn(500,1100,.09,.18,'sine'),craft:()=>{tn(520,530,.12,.2);setTimeout(()=>tn(780,790,.2,.2),90)},hurt:()=>tn(300,110,.2,.35,'square'),hit:()=>{nz(1500,.08,.4);tn(240,120,.1,.3)},boom:()=>{nz(700,1.6,1.7,.4,'lowpass');nz(2400,.16,.7);tn(110,26,1,1.2,'sine')},nuke:()=>{nz(520,4.5,2.4,.3,'lowpass');nz(180,5,1.6,.5,'lowpass');tn(70,18,2.6,1.4,'sine')},fuse:()=>nz(5000,.5,.12,2),open:()=>{tn(180,320,.22,.18,'sawtooth');nz(500,.2,.2)},hm:()=>{tn(210,170,.16,.22,'triangle');setTimeout(()=>tn(180,235,.2,.2,'triangle'),130)},snap:()=>{nz(2600,.12,.8);tn(700,120,.18,.3,'square')},flow:()=>nz(620,.7,.32,.6),splash:()=>{nz(900,.35,.7,.7);tn(320,140,.2,.15,'sine')},eat:()=>{for(const i of[0,130,260])setTimeout(()=>snd('dig',1.4),i)},grow:()=>{tn(620,1240,.25,.16,'sine');tn(930,1860,.3,.08,'sine')},die:()=>tn(420,60,.4,.3,'sawtooth')})[k]?.()};
// ---- 世界を変える
function setB(x,y,z,b,q){if(!inW(x,y,z))return;const I=id(x,y,z);clean=false;if(V[I]===43&&b!==43){delete P.chest[I];LOOT.delete(I)}V[I]=b;Wl[I]=0;track(I,b);wake(x,y,z);if(play&&!film)edits.set(I,b);if(!q)upd(x-15,x+15,z-15,z+15,[[x,z]])}
function upd(x0,x1,z0,z1,cells,q){for(const i of relight(x0,x1,z0,z1))dirty.add(i);for(const[x,z]of cells)touch(dirty,x,z);if(film||!q)flush(film?99:5);saveSoon()}
function burst(x,y,z,b,n=14){const c=tiles[BL[b].tex[1]].getContext('2d').getImageData(0,0,16,16).data;for(let i=0;i<n&&parts.length<500;i++){const k=(Math.random()*256|0)*4;if(!c[k+3])continue;parts.push({p:[x+Math.random(),y+Math.random(),z+Math.random()],v:[Math.random()*3-1.5,Math.random()*3.5+1,Math.random()*3-1.5],c:[c[k]/255,c[k+1]/255,c[k+2]/255],l:.5+Math.random()*.5,s:.05+Math.random()*.08})}}
const pG=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial(),500);pG.frustumCulled=false;pG.setColorAt(0,new THREE.Color());scene.add(pG);
function breakB(x,y,z){const b=get(x,y,z),d=BL[b];if(!b||b===5||b===16)return;const wat=S()<10&&[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]].some(n=>S()>1&&get(x+n[0],y+n[1],z+n[2])===5&&y<=SEA);
 const up=get(x,y+1,z);if(b===43&&!creative){const c=chestOf(id(x,y,z));for(const k in c)for(let i=0;i<Math.min(8,c[k]);i++)drop(x+.5,y+.5,z+.5,+k)}setB(x,y,z,wat?5:0);if(thin(up))breakB(x,y+1,z);burst(x,y,z,b);snd('brk');
 if(limited()&&(b===19||d.k==='crop')){const D=(i,n)=>{while(n-->0)drop(x+.5,y+.3,z+.5,i)},q=Math.random();if(b===19){if(S()>=11&&q<.4)D(170,1)}else{const k=(b-30)>>2,ok=b===cropMax(b);if(!k){if(ok)D(171,1);D(170,ok?1+(q*2.6|0):1)}else D(172+k,ok?2+(q*3|0):1)}}
 else if(limited()){const it=b===25&&Math.random()<.25?107:d.drop??b,ok=S()<5||!d.pick||(TOOL[held()]?.p||0)>=d.pick;if(it&&ok)drop(x+.5,y+.4,z+.5,it);else if(!ok)say(['','ツルハシが必要です','石のツルハシが必要です','鉄のツルハシが必要です'][d.pick])}}
function drop(x,y,z,it){const m=itemMesh(it);m.scale.setScalar(.28);const o={it,m,p:new THREE.Vector3(x,y,z),v:new THREE.Vector3(Math.random()*2-1,3,Math.random()*2-1),a:0};if(it<100)lit(m,()=>o.p);drops.push(o);scene.add(m)}
const held=()=>P.bar[P.sel]||0;
function give(it,n=1){P.inv[it]=(P.inv[it]||0)+n;if(!P.bar.includes(it)){const i=P.bar.indexOf(0);if(i>=0)P.bar[i]=it}ui()}
function take(it,n=1){P.inv[it]-=n;if(P.inv[it]<=0){delete P.inv[it];P.bar=P.bar.map(b=>b===it?0:b)}ui()}
let chN=0,chT=0,chP=[0,0,0],chM=0;const avgC={};const colOf=b=>avgC[b]??=(()=>{const c=tiles[BL[b].tex[0]].getContext('2d').getImageData(0,0,16,16).data;let q=[0,0,0],n=0;for(let i=0;i<c.length;i+=4)if(c[i+3]){q[0]+=c[i];q[1]+=c[i+1];q[2]+=c[i+2];n++}return q.map(v=>v/n/255)})();
function boom(x,y,z,r=4){const cells=[],cols=[];snd('boom');shake=Math.min(1.6,shake+(r>5?1.1:.9));if(r>5&&!chN){fx.flash(.75);fx.FX.slow=.22}chN++;chT=.9;if(r>5)chM++;chP=[chP[0]+x,chP[1]+y,chP[2]+z];const e=Math.ceil(r);for(let i=-e;i<=e;i++)for(let j=-e;j<=e;j++)for(let k=-e;k<=e;k++){const X=x+i,Y=y+j,Z=z+k,d=Math.hypot(i,j*1.1,k);if(d>r-.2+(Math.random()-.5)*1.1||!inW(X,Y,Z))continue;const b=V[id(X,Y,Z)];if(!b||b===16||b===5)continue;if(cols.length<24&&Math.random()<.2&&b<29)cols.push(colOf(b));
  if(b===13||b===26){setB(X,Y,Z,0,1);lightB(X,Y,Z,.15+Math.random()*.35,b===26?6.4:4,b);cells.push([X,Z]);continue}if(Math.random()<.16)burst(X,Y,Z,b,4);if(limited()&&Math.random()<.12&&BL[b].drop!==0&&drops.length<60)drop(X+.5,Y+.5,Z+.5,BL[b].drop??b);setB(X,Y,Z,0,1);cells.push([X,Z])}
 if(r>5){for(let i=-10;i<=10;i++)for(let j=-9;j<=9;j++)for(let k=-10;k<=10;k++){const X=x+i,Y=y+j,Z=z+k;if(inW(X,Y,Z)&&V[id(X,Y,Z)]===26){setB(X,Y,Z,0,1);cells.push([X,Z]);lightB(X,Y,Z,.32+Math.random()*.16,6.4,26)}}}
 if(r>5)for(let i=-e;i<=e;i++)for(let k=-e;k<=e;k++)if(i*i+k*k<=r*r)for(let j=0;j<16;j++){const X=x+i,Y=y+j,Z=z+k;if(inW(X,Y,Z)&&[6,7,21].includes(V[id(X,Y,Z)])){if(Math.random()<.08)burst(X,Y,Z,V[id(X,Y,Z)],3);setB(X,Y,Z,0,1);cells.push([X,Z])}}
 for(const[X,Z]of cells)for(let Y=y+e+1;Y>y-e;Y--){const q=get(X,Y,Z);if(thin(q)&&!get(X,Y-1,Z))setB(X,Y,Z,0,1)}
 upd(x-20,x+20,z-20,z+20,cells,1);
 {let wt=0;for(let i=-3;i<4;i++)for(let k=-3;k<4;k++)wt+=get(x+i,y-1,z+k)===5;fx.boom(x+.5,y+.5,z+.5,r,cols,wt>5)}
 if(parts.length>700)parts.splice(0,parts.length-700);const c=new THREE.Vector3(x+.5,y+.5,z+.5);for(const m of mobs){const d=m.p.distanceTo(c);if(d<7){m.hp-=(7-d)*2;m.fl=.2;m.v.add(m.p.clone().sub(c).normalize().multiplyScalar(12)).y+=5}}
 for(const f of folk){const d=f.p.distanceTo(c);if(d<r*2.2){f.v3.add(f.p.clone().sub(c).normalize().multiplyScalar((r*2.2-d)*3.2));f.v3.y+=9;f.gr=false;f.to=null}}
 const d=P.p.distanceTo(c);if(d<7&&P.inv0<5){P.v.add(P.p.clone().sub(c).normalize().multiplyScalar((7-d)*2.2));P.v.y+=4;if(d<5)hurt(Math.ceil((5-d)*1.6))}}
function lightB(x,y,z,f=2,r=4,b=13){const m=new THREE.Mesh(cubeOf(b,1),mk({ITEM:1}));const o={x,y,z,f,m,r,p:new THREE.Vector3(x+.5,y+.5,z+.5),vy:0};lit(m,()=>o.p,()=>Math.sin(o.f*o.f*9)>0?.65:0);scene.add(m);bombs.push(o);snd('fuse')}
// ---- 水と畑の更新
let wT=0,wBox=null,wAge=0;hooks({day:()=>U.uDay.value,
 set:(i,b)=>{clean=false;const x=i%W,z=(i/W|0)%W,y=i/(W*W)|0;V[i]=b;track(i,b);if(!film)edits.set(i,b);touch(dirty,x,z);saveSoon()},
 wash:(x,y,z,b)=>{track(id(x,y,z),0);if(limited()&&drops.length<60&&b!==19){const k=b-30;drop(x+.5,y+.5,z+.5,k<0?b:k<4?170:172+(k>>2))}},
 changed:(i,x,y,z)=>{clean=false;if(!film)edits.set(i,V[i]|Wl[i]<<8);touch(dirty,x,z);if(!wBox)wBox=[x,x,z,z];else{if(x<wBox[0])wBox[0]=x;if(x>wBox[1])wBox[1]=x;if(z<wBox[2])wBox[2]=z;if(z>wBox[3])wBox[3]=z}}});
function life(dt){if(S()>=10&&(wT-=dt)<0){wT=.2;const n=waterStep(film?4000:320);if(n>3&&Math.random()<.5)snd('flow',Math.min(1,.3+n/60));wAge+=.2;if(wBox&&(film||!water.size||wAge>1.4)){wAge=0;for(const i of relight(wBox[0]-8,wBox[1]+8,wBox[2]-8,wBox[3]+8))dirty.add(i);wBox=null;saveSoon()}}
 if(S()>=11)farmTick(dt,G.grow||1);
 if(S()>=12&&!creative&&play){P.fd=(P.fd||0)+dt*(Math.hypot(P.v.x,P.v.z)>1?1.5:.7);if(P.fd>38){P.fd=0;if(P.food>0){P.food--;ui();if(P.food===3)say('お腹がすいてきました')}}if(P.food<=0&&P.hp>1&&(P.st=(P.st||0)+dt)>4){P.st=0;P.hp--;snd('hurt');$('hurt').style.opacity=.6;ui()}}}
const waterAt=(x,y,z)=>{const Y=Math.floor(y),X=Math.floor(x),Z=Math.floor(z);return get(X,Y,Z)===5&&y-Y<wh(X,Y,Z)};
const FOOD={172:5,173:3,174:1,175:5};
function useItem(r){const it=held(),T0=TOOL[it]||{};if(S()<10&&!creative)return false;
 if(it===108){if(r?.b!==5)return false;P.swing=1;setB(r.x,r.y,r.z,0);snd('splash');if(limited()){take(108);const i=P.sel;if(!P.bar[i]&&!P.inv[109])P.bar[i]=109;give(109)}return true}
 if(!r||r.mob)return eat(it);
 const cr=thin(r.b),x=r.x+(cr?0:r.n[0]),y=r.y+(cr?0:r.n[1]),z=r.z+(cr?0:r.n[2]);
 if(it===109){if(BL[get(x,y,z)].solid||!inW(x,y,z))return true;P.swing=1;if(cr)breakB(x,y,z);setB(x,y,z,5);snd('splash');if(limited()){take(109);const i=P.sel;if(!P.bar[i]&&!P.inv[108])P.bar[i]=108;give(108)}return true}
 if(T0.h){let b=r.b,Y=r.y;if(cr){Y--;b=get(r.x,Y,r.z)}if((b===1||b===2)&&S()>=11){const u=get(r.x,Y+1,r.z);if(u&&!thin(u))return true;P.swing=1;if(u)breakB(r.x,Y+1,r.z);setB(r.x,Y,r.z,27);wear(it);burst(r.x,Y+.6,r.z,2,8);snd('dig')}return true}
 const sd={170:30,173:34,174:38}[it];if(sd&&(r.b===27||r.b===28)&&!get(r.x,r.y+1,r.z)){P.swing=1;setB(r.x,r.y+1,r.z,sd);snd('put',.6);if(limited())take(it);return true}
 if(it===177){if(bone(r.x,r.y,r.z)&&limited())take(177);return true}
 return eat(it)||it===170||it===171||it===176}
function bone(x,y,z){const b=get(x,y,z),m=cropMax(b);if(m&&b<m){setB(x,y,z,Math.min(m,b+1+(Math.random()*2|0)))}else if(b===1){for(let i=0;i<14;i++){const X=x+(Math.random()*5|0)-2,Z=z+(Math.random()*5|0)-2;for(let Y=y+2;Y>y-3;Y--)if(get(X,Y,Z)===1){if(!get(X,Y+1,Z))setB(X,Y+1,Z,Math.random()<.2?18:19,1),touch(dirty,X,Z);break}}flush(film?99:5)}else return false;
 P.swing=1;snd('grow');for(let i=0;i<16;i++)parts.push({p:[x+Math.random(),y+Math.random()+.2,z+Math.random()],v:[0,2+Math.random()*2,0],c:i%2?[.55,1,.6]:[1,1,.85],l:.5+Math.random()*.3,s:.09});return true}
function eat(it){const f=FOOD[it];if(!f||creative)return !!f;if(S()<12||P.food>=10){if(S()>=12)say('お腹はいっぱいです');return true}P.food=Math.min(10,P.food+f);P.fd=0;P.swing=1;snd('eat');const d=new THREE.Vector3(-Math.sin(P.yaw),0,-Math.cos(P.yaw));for(let i=0;i<12;i++)parts.push({p:[P.p.x+d.x*.45,P.p.y+1.5,P.p.z+d.z*.45],v:[Math.random()*2-1,Math.random()*2,Math.random()*2-1],c:[.85,.6,.35],l:.5,s:.06});take(it);ui();return true}
function hurt(n,from){if(creative||S()<8||P.hp<=0||P.inv0>0)return;P.hp-=n;P.inv0=.6;P.reg=0;snd('hurt');$('hurt').style.opacity=.8;if(from){const d=P.p.clone().sub(from).setY(0).normalize();P.v.x+=d.x*7;P.v.z+=d.z*7;P.v.y=5}
 if(P.hp<=0){P.hp=10;P.food=10;P.p.copy(spawn);P.v.set(0,0,0);clearMobs();say('やられました。最初の場所に戻ります')}ui()}
const clearMobs=()=>{mobs.forEach(m=>scene.remove(m.g));mobs=[]};
// ---- 夜の化け物「カゲマル」
const mobG=colG([[-.45,.16,-.4,.9,.8,.8,'#4a3a72'],[-.36,.96,-.3,.2,.26,.2,'#4a3a72'],[.16,.96,-.3,.2,.26,.2,'#4a3a72'],[-.38,0,-.3,.24,.16,.24,'#2d2350'],[.14,0,-.3,.24,.16,.24,'#2d2350'],[-.38,0,.1,.24,.16,.24,'#2d2350'],[.14,0,.1,.24,.16,.24,'#2d2350'],[-.3,.26,.4,.6,.1,.03,'#1a1433']]),eyeG=colG([[-.3,.52,.4,.2,.22,.04,'#ffd84d'],[.1,.52,.4,.2,.22,.04,'#ffd84d'],[-.2,.26,.42,.08,.1,.03,'#fff6e6'],[.12,.26,.42,.08,.1,.03,'#fff6e6']]);
function mob(x,y,z){const g=new THREE.Group(),a=new THREE.Mesh(mobG,new THREE.MeshBasicMaterial({vertexColors:true})),e=new THREE.Mesh(eyeG,new THREE.MeshBasicMaterial({vertexColors:true}));g.add(a,e);scene.add(g);const m={g,a,p:new THREE.Vector3(x,y,z),v:new THREE.Vector3(),hp:6,fl:0,j:Math.random(),ground:false,sq:0};mobs.push(m);return m}
function mobTick(m,dt){m.j-=dt;m.fl-=dt;const d=P.p.clone().sub(m.p),L=Math.hypot(d.x,d.z),was=m.ground,see=L<26;if(m.ground){m.v.x*=.8;m.v.z*=.8;if(m.j<0){m.j=see?.35+Math.random()*.3:1.5;const a=see?Math.atan2(d.x,d.z):Math.random()*6.3;m.v.set(Math.sin(a)*4.4,6.6,Math.cos(a)*4.4);m.g.rotation.y=a}}
 m.v.y-=22*dt;m.ground=move(m.p,m.v,.42,1.1,dt);if(m.ground&&!was)m.sq=1;m.sq*=Math.exp(-dt*9);const s=m.ground?1-m.sq*.35:1.1;m.g.scale.set(2-s,s,2-s);m.g.position.copy(m.p);
 const k=lightAt(m.p)*.85+.15;m.a.material.color.setRGB(m.fl>0?3:k,m.fl>0?1.6:k,m.fl>0?1.6:k);if(L<1.05&&Math.abs(d.y)<1.5)hurt(2,m.p);if(U.uDay.value>.55&&Ls[id(clamp(m.p.x|0,0,W-1),clamp(m.p.y|0,0,H-1),clamp(m.p.z|0,0,W-1))]>12)m.hp-=dt*4;
 if(m.hp<=0||m.p.y<0||L>60){if(m.hp<=0){snd('die');for(let i=0;i<26;i++)parts.push({p:[m.p.x+Math.random()-.5,m.p.y+Math.random(),m.p.z+Math.random()-.5],v:[Math.random()*5-2.5,Math.random()*5,Math.random()*5-2.5],c:i%5?[.29,.23,.45]:[1,.85,.3],l:.8,s:.12});if(limited()&&Math.random()<.85)for(let q=S()>=9&&Math.random()<.6?2:1;q--;){drop(m.p.x,m.p.y+.5,m.p.z,106);if(S()>=11){if(Math.random()<.5)drop(m.p.x,m.p.y+.5,m.p.z,176);if(Math.random()<.25)drop(m.p.x,m.p.y+.5,m.p.z,Math.random()<.5?173:174)}}}scene.remove(m.g);return false}return true}
// ---- 当たり判定
const hit=(x,y,z,r,h)=>{for(let i=Math.floor(x-r);i<=Math.floor(x+r);i++)for(let j=Math.floor(y);j<=Math.floor(y+h);j++)for(let k=Math.floor(z-r);k<=Math.floor(z+r);k++)if(solid(i,j,k))return true;return false};
function move(p,v,r,h,dt){const n=Math.ceil(Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z))*dt/.3)||1,q=dt/n;let g=false;p.block=false;for(let i=0;i<n;i++){
 if(!hit(p.x+v.x*q,p.y,p.z,r,h))p.x+=v.x*q;else{v.x=0;p.block=true}if(!hit(p.x,p.y,p.z+v.z*q,r,h))p.z+=v.z*q;else{v.z=0;p.block=true}
 if(!hit(p.x,p.y+v.y*q,p.z,r,h))p.y+=v.y*q;else{if(v.y<0){g=true;p.y=Math.floor(p.y+v.y*q)+1.001;if(hit(p.x,p.y,p.z,r,h))p.y=Math.ceil(p.y)+.001}v.y=0}}return g}
// ---- 狙う
function ray(nx=0,ny=0,max=5.5,wa=held()===108&&!dig.on){cam.updateMatrixWorld();const d=new THREE.Vector3(nx,ny,.5).unproject(cam).sub(cam.position).normalize(),o=cam.position.clone().addScaledVector(d,third?tpD:0);let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z);const s=[Math.sign(d.x),Math.sign(d.y),Math.sign(d.z)],dt=[Math.abs(1/d.x),Math.abs(1/d.y),Math.abs(1/d.z)];
 let tx=(s[0]>0?x+1-o.x:o.x-x)*dt[0],ty=(s[1]>0?y+1-o.y:o.y-y)*dt[1],tz=(s[2]>0?z+1-o.z:o.z-z)*dt[2],n=[0,0,0],T0=0,res=null;
 while(T0<max){const b=get(x,y,z);if(b&&(b!==5||wa&&inW(x,y,z)&&!Wl[id(x,y,z)])&&inW(x,y,z)){res={x,y,z,n,b,t:T0};break}if(tx<ty&&tx<tz){T0=tx;tx+=dt[0];x+=s[0];n=[-s[0],0,0]}else if(ty<tz){T0=ty;ty+=dt[1];y+=s[1];n=[0,-s[1],0]}else{T0=tz;tz+=dt[2];z+=s[2];n=[0,0,-s[2]]}}
 for(const m of mobs){const c=m.p.clone();c.y+=.55;c.sub(o);const k=c.dot(d);if(k>0&&k<4&&k<(res?.t??9)+.5&&c.addScaledVector(d,-k).length()<.75)return{mob:m,t:k}}
 for(const m of folk){const c=m.p.clone();c.y+=.95;c.sub(o);const k=c.dot(d);if(k>0&&k<4.5&&k<(res?.t??9)+.3){c.addScaledVector(d,-k);if(Math.hypot(c.x,c.z)<.55&&Math.abs(c.y)<1.05)return{npc:m,t:k}}}return res}
function wear(it,n=1){const T=TOOL[it];if(!T?.d||creative||S()<18||!P.inv[it])return;P.dur[it]=(P.dur[it]||0)+n;if(P.dur[it]>=T.d){delete P.dur[it];P.swing=1;snd('snap');say(T.n+'が壊れました');const e=new THREE.Vector3(-Math.sin(P.yaw),0,-Math.cos(P.yaw)),c=artPix(it);for(let i=0;i<34;i++){const k=new THREE.Color(c[Math.random()*c.length|0][2]).convertLinearToSRGB();parts.push({p:[P.p.x+e.x*.8+Math.random()*.4-.2,P.p.y+1.3+Math.random()*.4,P.p.z+e.z*.8+Math.random()*.4-.2],v:[Math.random()*5-2.5,Math.random()*5,Math.random()*5-2.5],c:[k.r,k.g,k.b],l:.9,s:.09})}take(it)}else ui();saveSoon()}
const duEl=it=>{const T=TOOL[it],d=P.dur?.[it];if(!T?.d||!d)return null;const e=document.createElement('div'),b=document.createElement('i'),k=1-d/T.d;e.className='du';b.style.width=Math.max(6,k*100)+'%';b.style.background=k>.5?'#7bd096':k>.22?'#ffc44d':'#f0625a';e.append(b);return e};
function use(r){if(r?.npc){P.swing=1;talk(r.npc);return}if(!r?.mob&&!(r&&(r.b===23||r.b===24||r.b===13||r.b===26||r.b===43))&&useItem(r)||!r||r.b===5)return;P.swing=1;if(r.mob){const m=r.mob;m.hp-=S()<8?1:TOOL[held()]?.a+.5||1;m.fl=.15;wear(held(),TOOL[held()]?.a&&!TOOL[held()].x?1:2);const d=m.p.clone().sub(P.p).setY(0).normalize();m.v.set(d.x*8,4.5,d.z*8);m.ground=false;snd('hit');return}
 if((r.b===13||r.b===26)&&S()>=9){if(TOOL[held()]?.f){ignite(r.x,r.y,r.z);wear(held());return}if(!held()||held()>100){say('火打ち石と鉄を持って押すと着火');return}}
 if(r.b===43&&!creative){openChest(id(r.x,r.y,r.z));return}
 if((r.b===23||r.b===24)&&S()>=5&&!creative){open(true,r.b===23?'table':'furnace');return}
 const it=held();if(!it||it>100)return;const cr=thin(r.b)&&BL[r.b].k!=='torch',x=r.x+(cr?0:r.n[0]),y=r.y+(cr?0:r.n[1]),z=r.z+(cr?0:r.n[2]);if(!inW(x,y,z)||y>H-2)return;const c=get(x,y,z);if(c&&c!==5&&(!thin(c)||BL[c].k==='torch'))return;
 if(['cross','torch'].includes(BL[it].k)&&(!solid(x,y-1,z)||c===5))return;if(BL[it].solid&&x+1>P.p.x-.3&&x<P.p.x+.3&&z+1>P.p.z-.3&&z<P.p.z+.3&&y+1>P.p.y&&y<P.p.y+1.75)return;
 setB(x,y,z,it);if(it===43)P.chest[id(x,y,z)]={};snd('put');if(limited())take(it)}
function ignite(x,y,z){const b=get(x,y,z);setB(x,y,z,0);if(b===26&&laid)P.inv0=30;lightB(x,y,z,b===26?3:2.2,b===26?6.4:4,b);for(let i=0;i<14;i++)parts.push({p:[x+.5,y+1,z+.5],v:[Math.random()*3-1.5,Math.random()*4,Math.random()*3-1.5],c:i%2?[1,.95,.6]:[1,.6,.25],l:.5,s:.2*Math.random()+.05})}
const dig={on:false,nx:0,ny:0,k:'',p:0,s:0,wait:0};
function digTick(dt){const rg=$('ring');dig.wait-=dt;if(!dig.on){rg.hidden=true;dig.p=0;dig.k='';return}const r=ray(dig.nx,dig.ny);if(!r||r.npc){rg.hidden=true;dig.p=0;return}if(r.mob){if(dig.wait<0){use(r);dig.wait=.35}return}
 const k=r.x+','+r.y+','+r.z;if(k!==dig.k){dig.k=k;dig.p=0}const d=BL[r.b],T2=TOOL[held()]||{},pw=(d.pick?T2.p:d.ax?T2.x:d.sh?T2.s:0)||0;let h=d.hard;if(creative||S()<4)h=Math.min(h,.22);else if(pw)h*=[1,.6,.36,.22,.14][pw];else if(d.pick&&S()>=5)h*=2.4;if(d.hard>100)h=1e9;
 dig.p+=dt/h;P.swing=Math.max(P.swing,.01);dig.s-=dt;if(dig.s<0){dig.s=.2;P.swing=1;if(h<1e8)snd('dig');burst(r.x+r.n[0]*.6,r.y+r.n[1]*.6,r.z+r.n[2]*.6,r.b,2)}
 rg.hidden=!(h>.25);rg.style.left=(dig.nx+1)*50+'%';rg.style.top=(1-dig.ny)*50+'%';rg.style.setProperty('--p',Math.min(100,dig.p*100));if(dig.p>=1){dig.p=0;dig.k='';breakB(r.x,r.y,r.z);if(d.hard>.05)wear(held(),TOOL[held()]?.a&&!TOOL[held()].x?2:1);dig.wait=.12}}
// ---- 手と枠
const hand=new THREE.Group();cam.add(hand);let handI=-1;const armG=colG([[-.09,-.09,0,.18,.18,.62,'#f2b48c'],[-.11,-.11,.3,.22,.22,.5,'#f0625a']]);
function handSet(){const i=held();if(i===handI)return;handI=i;hand.clear();let m;if(!i){m=new THREE.Mesh(armG,new THREE.MeshBasicMaterial({vertexColors:true}));m.rotation.set(.35,.25,0);m.position.z=-.3}else{m=itemMesh(i);if(i<100){m.scale.setScalar(BL[i].k==='cube'||BL[i].k==='leaf'||BL[i].k==='glass'?.24:.5);m.rotation.set(.12,.75,0);lit(m,()=>cam.position)}else{m.scale.setScalar(.46);m.rotation.set(.1,-.85,.12);m.position.y=.14}}m.userData.t=i>100||!i;hand.add(m);m.frustumCulled=false;m.renderOrder=5}
// ---- 主人公：全部四角
const hero=new THREE.Group(),hM=new THREE.MeshBasicMaterial({vertexColors:true}),part=(b,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);g.add(new THREE.Mesh(colG(b),hM));hero.add(g);return g};
const SK='#f2b48c',JK='#f0625a',JD='#c94a48',HR='#2b6777',PT='#39406a',BT='#fff3e0';
const legB=[[-.125,-.68,-.125,.25,.5,.25,PT],[-.135,-.7,-.16,.27,.2,.3,BT]],armB=[[-.11,-.5,-.12,.22,.58,.24,JK],[-.115,-.54,-.125,.23,.08,.25,JD],[-.1,-.68,-.11,.2,.14,.22,SK]];
const hp={lL:part(legB,-.135,.7,0),lR:part(legB,.135,.7,0),body:part([[-.27,0,-.15,.54,.62,.3,JK],[-.275,0,-.155,.55,.08,.31,JD],[-.03,.08,-.165,.06,.5,.02,BT],[-.2,.52,-.2,.4,.14,.4,'#ffc44d'],[-.2,.08,.15,.4,.46,.2,'#8a5a45'],[-.13,.14,.35,.26,.2,.06,'#b27d5a'],[-.2,.44,.15,.4,.1,.23,'#6c4233']],0,.7,0),
 aL:part(armB,-.385,1.24,0),aR:part(armB,.385,1.24,0),head:part([[-.25,0,-.25,.5,.48,.5,SK],[-.27,.34,-.27,.54,.2,.54,HR],[-.27,.08,.02,.54,.3,.25,HR],[-.27,.26,-.275,.2,.1,.06,HR],[.13,.28,-.275,.14,.08,.06,HR],[-.06,.53,-.1,.12,.12,.12,HR],[-.17,.12,-.262,.09,.13,.02,'#1f2540'],[.08,.12,-.262,.09,.13,.02,'#1f2540'],[-.15,.2,-.27,.035,.04,.01,'#ffffff'],[.1,.2,-.27,.035,.04,.01,'#ffffff'],[-.22,.06,-.258,.06,.04,.01,'#ff9d92'],[.16,.06,-.258,.06,.04,.01,'#ff9d92']],0,1.34,0)};
hero.traverse(o=>{o.frustumCulled=false});const hItem=new THREE.Group();hItem.position.set(0,-.66,-.16);hp.aR.add(hItem);let hI=-1,hW=0;scene.add(hero);
function poseHero(dt){hero.visible=play&&(G.fly||third&&tpD>1.1)&&!G.nohero;if(!hero.visible)return;const v=Math.hypot(P.v.x,P.v.z),i=held();hW+=(Math.min(1,v/4.5)-hW)*Math.min(1,dt*12);const a=Math.sin(P.bob*1.55)*.95*hW,w=Math.sin(P.swing*Math.PI);
 hero.position.set(P.p.x,P.p.y+(G.hy||0),P.p.z);hero.rotation.y=G.hyaw??P.yaw;const air=P.ground?0:.35;hp.lL.rotation.x=a+air;hp.lR.rotation.x=-a-air*.6;hp.aL.rotation.x=-a*.9-air;hp.aR.rotation.x=(i?.32:0)+a*.7+w*1.7;hp.aL.rotation.z=-.04-air*.5;hp.aR.rotation.z=.04+air*.2;if(G.wave){hp.aL.rotation.x=0;hp.aL.rotation.z=-2.5+Math.sin(U.uTime.value*11)*.32}
 hp.head.rotation.x=clamp(G.hpit??P.pit,-.8,.8);hp.head.rotation.y=G.look||0;hM.color.setScalar(P.inv0>.35&&P.inv0<1?1.8:lightAt({x:P.p.x,y:P.p.y+1,z:P.p.z})*.95+.06);
 if(i!==hI){hI=i;hItem.clear();if(i){const m=itemMesh(i);m.frustumCulled=false;if(i<100){m.scale.setScalar(BL[i].k==='cross'||BL[i].k==='torch'?.55:.27);if(BL[i].k==='torch')m.position.y=.12;lit(m,()=>({x:P.p.x,y:P.p.y+1,z:P.p.z}))}else{m.scale.setScalar(.72);m.rotation.set(-.35,Math.PI/2,0);m.position.set(0,.12,-.26);m.onBeforeRender=()=>m.material.color.copy(hM.color)}hItem.add(m)}}}
let third=false,tpD=0;const view=v=>{third=v;$('viewB').textContent=v?'一人称':'三人称';try{localStorage.setItem('kakukaku-view',v?1:0)}catch{}};
$('viewB').onclick=()=>view(!third);try{third=localStorage.getItem('kakukaku-view')==='1'}catch{}
const box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004,1.004,1.004)),new THREE.LineBasicMaterial({color:'#1f2540',transparent:true,opacity:.75}));scene.add(box);
// ---- 画面
const ic={};const icv=i=>{ic[i]??=icon(i,BL);const c=document.createElement('canvas');c.width=c.height=48;c.getContext('2d').drawImage(ic[i],0,0);return c};
let msgT;const say=s=>{$('msg').textContent=s;$('msg').style.opacity=1;clearTimeout(msgT);msgT=setTimeout(()=>$('msg').style.opacity=0,2200)};
function ui(){const b=$('bar');b.replaceChildren(...P.bar.map((it,i)=>{const e=document.createElement('button');e.className=i===P.sel?'on':'';e.setAttribute('aria-label',it?NAME(it):'空の枠');if(it){e.append(icv(it));if(limited()&&!TOOL[it]){const n=document.createElement('b');n.textContent=P.inv[it]||0;e.append(n)}const q=duEl(it);if(q)e.append(q)}e.onpointerdown=ev=>{ev.stopPropagation();sel(i)};return e}));
 $('hp').hidden=S()<8||creative;$('hp').innerHTML=[0,1,2,3,4].map(i=>`<i class="${P.hp>=i*2+2?'':P.hp===i*2+1?'h':'e'}"></i>`).join('');const fd=S()>=12&&!creative;document.body.classList.toggle('fd',fd);$('food').hidden=!fd;$('food').innerHTML=[0,1,2,3,4].map(i=>`<i class="${P.food>=i*2+2?'':P.food===i*2+1?'h':'e'}"></i>`).join('');$('bagB').hidden=S()<4&&!creative;handSet();if(panel)sheet()}
const sel=i=>{P.sel=i;if(P.bar[i]&&!film)say(NAME(P.bar[i]));ui()};
// ---- 並べて作る
let kind='bag',gw=2,grid=Array(9).fill(0),pickI=0,drag=false,sig='';const fu={in:0,fuel:0,burn:0,pr:0};
const avail=i=>(P.inv[i]||0)-grid.filter(g=>g===i).length;
function match(){const c=[];for(let y=0;y<gw;y++)c.push(grid.slice(y*gw,y*gw+gw));while(c.length&&c[0].every(v=>!v))c.shift();while(c.length&&c.at(-1).every(v=>!v))c.pop();if(!c.length)return null;while(c.every(l=>!l[0]))c.forEach(l=>l.shift());while(c.every(l=>!l.at(-1)))c.forEach(l=>l.pop());const r=RM[key(c)];return r&&S()>=(r[3]||5)?r:null}
const el=(c,it,n)=>{const e=document.createElement(c==='it'?'button':'div');e.className=c;if(it)fill(e,it,n);return e};
function fill(e,it,n){const g=it+'/'+n;if(e.dataset.g===g)return;e.dataset.g=g;e.replaceChildren();if(!it){e.removeAttribute('aria-label');return}e.append(icv(it));e.setAttribute('aria-label',NAME(it));if(n>1||n===0){const b=document.createElement('b');b.textContent=n;e.append(b)}}
function sheet(){const all=creative?[1,2,3,22,4,6,8,14,15,7,21,17,12,20,13,26,18,19,23,24,25,42,43,44,45,150,108,109,160,170,173,174,177]:Object.keys(P.inv).map(Number),sp=['chest','trade','map'].includes(kind),fr=kind==='furnace',cr=!sp&&!creative&&S()>=5;$('sp').hidden=!sp;for(const i of['bag','bagT','slots','slT'])$(i).hidden=kind==='map'||kind==='trade'&&i[0]==='s';if(sp)special();if(pickI&&!creative&&!P.inv[pickI])pickI=0;
 for(let i=0;i<9;i++)while(grid[i]&&avail(grid[i])<0)grid[i]=0;
 $('ttl').textContent=sp?{chest:'宝箱',trade:JOB[npc?.j||0].n+'と交易',map:'地図'}[kind]:creative?'ブロック':{bag:S()>=5?'並べてつくる（2×2）':'もちもの',table:'作業台（3×3）',furnace:'かまど'}[kind];$('craft').hidden=!cr;$('grid').hidden=fr;$('fur').hidden=!fr;$('book').hidden=fr;if(fr)$('rcs').hidden=true;
 const s=kind+all.join()+creative;if(s!==sig){sig=s;$('grid').style.gridTemplateColumns=`repeat(${gw},58px)`;$('grid').replaceChildren(...Array.from({length:gw*gw},(_,i)=>{const e=el('ce');e.dataset.c=i;return e}));
  $('fur').innerHTML='<small>焼く物</small><div class="ce" data-f="in"></div><div id="pr"><i></i></div><small>燃料</small><div class="ce" data-f="fuel"></div>';
  $('slots').replaceChildren(...P.bar.map((_,i)=>{const e=el('ce');e.dataset.s=i;return e}));$('bag').replaceChildren(...all.map(it=>{const e=el('it');e.dataset.i=it;return e}));if(!all.length)$('bag').textContent='まだ何も持っていません'}
 for(const e of $('bag').querySelectorAll('.it')){const it=+e.dataset.i;fill(e,it,creative||TOOL[it]?1:cr&&!fr?avail(it):P.inv[it]);e.classList.toggle('on',it===pickI)}
 for(const e of $('grid').children)fill(e,grid[+e.dataset.c],1);for(const e of $('slots').children)fill(e,P.bar[+e.dataset.s],1);for(const e of $('fur').querySelectorAll('.ce')){const i=fu[e.dataset.f];fill(e,i,i?P.inv[i]||0:1)}
 const m=fr?(SMELT[fu.in]?[SMELT[fu.in],1]:null):match(),o=$('out');fill(o,m?.[0]||0,m?.[1]||1);o.disabled=!m||fr;
 $('on').textContent=fr?(fu.in&&!fu.fuel?'燃料に、石炭や木材を入れてください':m?NAME(m[0])+'になります（もちものに入ります）':'焼く物と燃料を入れてください'):m?NAME(m[0])+(m[1]>1?' ×'+m[1]:'')+'　右の枠を押すと完成':pickI?NAME(pickI)+'をマスに置いてください':'もちものを選んで、マスに置いてください'}
function place(e,paint){const q=e?.closest?.('.ce');if(!q||!$('sheet').contains(q))return;const{c,s,f}=q.dataset;
 if(s!=null){if(!pickI)return;const o=P.bar.indexOf(pickI);if(o>=0)P.bar[o]=P.bar[+s];P.bar[+s]=pickI;ui();return}
 if(f){if(pickI&&(f==='in'?SMELT:FUEL)[pickI])fu[f]=pickI;else if(!paint)fu[f]=0;fu.pr=0;sheet();return}
 if(c!=null){const i=+c;if(paint){if(grid[i]||!pickI||avail(pickI)<1)return;grid[i]=pickI}else if(grid[i]&&(!pickI||grid[i]===pickI))grid[i]=0;else if(pickI&&avail(pickI)>0)grid[i]=pickI;else return;snd('put',.5);sheet()}}
let lastE=null;const gh=e=>{$('ghost').style.left=e.clientX+'px';$('ghost').style.top=e.clientY+'px'};
$('sheet').addEventListener('pointerdown',e=>{if(e.target.closest('.tr'))return;const si=e.target.closest('.sit');if(si){sit(+si.dataset.i);return}const b=e.target.closest('.it'),c=e.target.closest('.ce');if(kind==='chest'&&b){put1(+b.dataset.i);return}if(b){const it=+b.dataset.i;if(creative){const o=P.bar.indexOf(it);if(o>=0)P.bar[o]=P.bar[P.sel];P.bar[P.sel]=it;ui();return}pickI=it;drag=true;$('ghost').replaceChildren(icv(it));gh(e);sheet()}else if(c){place(c);drag=c.dataset.c!=null&&!!grid[+c.dataset.c]}else return;lastE=c;e.target.releasePointerCapture?.(e.pointerId)});
addEventListener('pointermove',e=>{if(!drag||!panel)return;gh(e);const t=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.ce')||null;$('ghost').hidden=false;if(t!==lastE){lastE=t;place(t,true)}});
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{drag=false;$('ghost').hidden=true});
function craft(){const m=match();if(!m)return false;for(const i of grid.filter(Boolean)){take(i)}give(m[0],m[1]);snd('craft');P.made=m[0];return true}
$('out').onclick=()=>craft();$('clr').onclick=()=>{grid.fill(0);fu.in=fu.fuel=0;fu.pr=0;pickI=0;sheet()};
$('book').onclick=()=>{const b=$('rcs');b.hidden=!b.hidden;$('book').textContent=b.hidden?'レシピを見る':'レシピを閉じる';if(b.hidden)return;b.replaceChildren(...RC.filter(r=>S()>=(r[3]||5)&&!r[4]).map(r=>{const p=pat(r),d=el('rc'),g=el('mg');g.style.gridTemplateColumns=`repeat(${p[0].length},22px)`;p.flat().forEach(i=>g.append(i?el('mc',i,1):el('mc')));const s=document.createElement('span');s.textContent=NAME(r[0])+(r[1]>1?' ×'+r[1]:'');if(p.length>2||p[0].length>2){const m=document.createElement('small');m.textContent='作業台で作る';s.append(m)}d.append(g,s,icv(r[0]));return d}))};
function furn(dt){const i=fu.in;if(!i||!P.inv[i]){if(i){fu.in=0;if(panel)sheet()}return}while(fu.burn<1){const f=fu.fuel;if(!f||(P.inv[f]||0)<(f===i?2:1)){if(f&&!P.inv[f]){fu.fuel=0;if(panel)sheet()}return}fu.burn+=FUEL[f];take(f)}
 fu.pr+=dt/2;if(fu.pr>=1){fu.pr=0;fu.burn--;take(i);give(SMELT[i]);snd('pop');saveSoon()}const b=$('pr')?.firstElementChild;if(b)b.style.width=fu.pr*100+'%'}
const open=(v,k='bag')=>{panel=v;$('panel').hidden=!v;dig.on=false;drag=false;$('ghost').hidden=true;if(v){kind=k;gw=k==='table'?3:2;grid.fill(0);pickI=0;sig='';$('rcs').hidden=true;$('book').textContent='レシピを見る';for(const c in keys)keys[c]=0;document.exitPointerLock?.();sheet()}else if(play)saveSoon()};
// ---- 宝箱・村人・交易・地図
let folk=[],spwn=[],spT=2,cur=null,npc=null;
const LT={v:[[172,1,3,.9],[171,2,6,.7],[173,1,4,.6],[174,1,4,.6],[180,1,3,.7],[105,1,3,.35],[101,1,5,.5]],d0:[[105,1,4,.8],[106,1,4,.7],[101,2,8,.7],[172,1,2,.6],[180,1,3,.6],[176,1,3,.5],[103,1,1,.3]],d1:[[103,2,4,1],[105,3,7,1],[180,4,9,1],[26,1,2,.8],[172,2,4,.7],[122,1,1,.35],[112,1,1,.35],[20,2,4,.6]]};
function chestOf(i){if(P.chest[i])return P.chest[i];const L=LOOT.get(i),c={};if(L)for(const[it,a,b,p]of LT[L]||LT.v)if(Math.random()<p)c[it]=a+Math.floor(Math.random()*(b-a+1));if(L==='v2')c[105]=(c[105]||0)+2;return P.chest[i]=c}
function openChest(i){cur=i;chestOf(i);snd('open');open(true,'chest')}
const SHO=c=>[[-.2,-.52,-.13,.18,.46,.26,c.pt],[-.21,-.56,-.17,.2,.12,.32,'#4e2f22'],[.02,-.52,-.13,.18,.46,.26,c.pt],[.01,-.56,-.17,.2,.12,.32,'#4e2f22']];
const JOB=[{n:'農家',ct:'#6b8f4e',tr:'#e9d9ba',h:'#ecd39f',hb:'#c9483f',pt:'#7a4d3b',hat:'straw'},{n:'鍛冶屋',ct:'#4a5168',tr:'#2f3550',h:'#8a3b32',pt:'#39406a',hat:'band'},{n:'石工',ct:'#7a4a8c',tr:'#ffd45e',h:'#5d6679',pt:'#4c5269',hat:'cap'}];
const TRADE=[[[171,20,180,1],[173,22,180,1],[174,26,180,1],[180,1,172,6]],[[101,15,180,1],[105,4,180,1],[180,1,111,1],[180,5,113,1],[180,13,112,1],[180,8,122,1]],[[3,20,180,1],[103,1,180,1],[180,1,14,4],[180,1,44,4],[180,2,20,1]]];
const jG=JOB.map(c=>({b:colG([...SHO(c).map(b=>[b[0],b[1]+.56,b[2],b[3],b[4],b[5],b[6]]),[-.27,.42,-.17,.54,.86,.34,c.ct],[-.275,.42,-.175,.55,.1,.35,c.tr],[-.05,.5,-.18,.1,.78,.02,c.tr],[-.38,.84,-.32,.76,.17,.2,c.ct],[-.15,.83,-.34,.3,.19,.08,'#e3a27c']]),
 h:colG([[-.24,0,-.24,.48,.46,.48,'#e3a27c'],[-.16,.13,-.252,.08,.11,.02,'#1f2540'],[.08,.13,-.252,.08,.11,.02,'#1f2540'],[-.19,.27,-.255,.13,.04,.02,'#5d382b'],[.06,.27,-.255,.13,.04,.02,'#5d382b'],[-.06,.03,-.29,.12,.08,.06,'#cf8a66'],
 ...(c.hat==='straw'?[[-.44,.4,-.44,.88,.06,.88,c.h],[-.25,.46,-.25,.5,.16,.5,c.h],[-.26,.46,-.26,.52,.05,.52,c.hb]]:c.hat==='band'?[[-.255,.3,-.255,.51,.18,.51,c.h],[-.2,.48,-.2,.4,.05,.4,'#4e2f22'],[-.25,-.02,-.2,.5,.14,.06,'#8a3b32']]:[[-.27,.38,-.27,.54,.16,.54,c.h],[-.27,.38,-.42,.54,.05,.16,c.h]])])}));
function person(j,x,y,z,v){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({vertexColors:true}),b=new THREE.Mesh(jG[j].b,m),h=new THREE.Mesh(jG[j].h,m);h.position.y=1.28;g.add(b,h);scene.add(g);const f={g,m,h,j,v,p:new THREE.Vector3(x,y,z),v3:new THREE.Vector3(),yaw:Math.random()*6,to:null,w:Math.random()*4,bob:0,hap:0};folk.push(f);return f}
function folkTick(dt){if(S()>=14)for(const v of SITES.villages)if(!v.on&&Math.hypot(v.x-P.p.x,v.z-P.p.z)<90){v.on=1;for(const q of jobs(v))person(q.j,q.x,q.y,q.z,v)}
 for(const f of folk){const d=Math.hypot(P.p.x-f.p.x,P.p.z-f.p.z);if(d>120)continue;f.w-=dt;f.hap-=dt;const near=d<4.2&&!f.busy;let tx=0,tz=0;
  if(near)f.yaw=turn(f.yaw,Math.atan2(f.p.x-P.p.x,f.p.z-P.p.z),dt*6);else{if(f.w<0){f.w=2+Math.random()*5;f.to=Math.random()<.6?[f.v.x+Math.random()*24-12,f.v.z+Math.random()*9-4]:null}if(f.to){const a=f.to[0]-f.p.x,b=f.to[1]-f.p.z,l=Math.hypot(a,b);if(l<.6)f.to=null;else{tx=a/l*1.5;tz=b/l*1.5;f.yaw=turn(f.yaw,Math.atan2(-a,-b),dt*6)}}}
  const k=f.gr?1-Math.exp(-dt*10):.02;f.v3.x+=(tx-f.v3.x)*k;f.v3.z+=(tz-f.v3.z)*k;f.v3.y-=22*dt;if(waterAt(f.p.x,f.p.y+.5,f.p.z))f.v3.y=2.5;f.gr=move(f.p,f.v3,.28,1.7,dt);if(f.p.block&&f.gr&&tx){const X=f.p.x+tx*.4,Z=f.p.z+tz*.4;if(!hit(X,f.p.y+1.05,Z,.28,1.6))f.v3.y=7.6;else f.to=null}
  const sp=Math.hypot(f.v3.x,f.v3.z);f.bob+=dt*sp*5;f.g.position.copy(f.p);if(f.hap>0)f.g.position.y+=Math.abs(Math.sin(f.hap*12))*.22;f.g.rotation.set(0,f.yaw,Math.sin(f.bob)*.05*Math.min(1,sp));f.h.rotation.x=near?clamp((P.p.y-f.p.y)*.3,-.5,.5):Math.sin(f.bob*2)*.04;f.m.color.setScalar(lightAt({x:f.p.x,y:f.p.y+1,z:f.p.z})*.95+.06)}
 folk=folk.filter(f=>f.p.y>0||(scene.remove(f.g),false));
 if(S()>=16&&!creative&&!G.nospawn&&(spT-=dt)<0){spT=3.2;for(const[x,y,z]of spwn){if(V[id(x,y,z)]!==46||Math.hypot(x-P.p.x,y-P.p.y,z-P.p.z)>13||mobs.length>8)continue;for(let k=0;k<8;k++){const X=x+(Math.random()*9|0)-4,Z=z+(Math.random()*9|0)-4;if(!get(X,y,Z)&&!get(X,y+1,Z)&&Lb[id(X,y,Z)]<8){mob(X+.5,y+.01,Z+.5);for(let i=0;i<14;i++)parts.push({p:[x+Math.random(),y+Math.random(),z+Math.random()],v:[Math.random()*4-2,Math.random()*3,Math.random()*4-2],c:[.6,.4,1],l:.6,s:.1});break}}}}}
const turn=(a,b,k)=>{const d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*Math.min(1,k)};
function talk(f){f.hap=.5;snd('hm');if(S()<15||creative){say(JOB[f.j].n+'「やあ、こんにちは」');return}npc=f;open(true,'trade')}
function trade(q){const[a,n,b,m]=q;if((P.inv[a]||0)<n)return;take(a,n);give(b,m);snd('craft');if(npc)npc.hap=.6;saveSoon()}
let mapC=null;function drawMap(){const c=mapC??=document.createElement('canvas');c.className='mp';c.width=c.height=W;const g=c.getContext('2d'),d=g.createImageData(W,W);for(let z=0;z<W;z++)for(let x=0;x<W;x++){let y=H-1,b=0;while(y>0&&!(b=V[id(x,y,z)]))y--;const k=b===5?[.25,.6,.8]:b?colOf(b):[.25,.6,.8],s=b===5?1:.62+y*.012,o=(z*W+x)*4;for(let i=0;i<3;i++)d.data[o+i]=Math.min(255,k[i]*255*s);d.data[o+3]=255}g.putImageData(d,0,0);
 const mk=(x,z,t,col)=>{g.fillStyle='#1f2540';g.fillRect(x-6,z-6,13,13);g.fillStyle=col;g.fillRect(x-5,z-5,11,11);g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText(t,x+.5,z+4)};for(const v of SITES.villages)mk(v.x,v.z,'村','#cf5149');for(const v of SITES.dungeons)mk(v.x,v.z,'迷','#5b2a6b');
 g.save();g.translate(P.p.x,P.p.z);g.rotate(-P.yaw);g.fillStyle='#fff';g.strokeStyle='#1f2540';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-8);g.lineTo(5,6);g.lineTo(-5,6);g.closePath();g.fill();g.stroke();g.restore();return c}
$('mapB').onclick=()=>panel&&kind==='map'?open(false):open(true,'map');
function special(){const s=$('sp');s.replaceChildren();const p=t=>{const e=document.createElement('p');e.textContent=t;s.append(e)};
 if(kind==='map'){p(SITES.villages.length?'村＝村、迷＝ダンジョン。白い矢印が今いる場所':'白い矢印が今いる場所');s.append(drawMap());return}
 if(kind==='chest'){const c=chestOf(cur),k=Object.keys(c).map(Number),g=document.createElement('div');g.className='cg';for(const it of k){const e=el('it',it,c[it]);e.classList.add('sit');e.dataset.i=it;g.append(e)}s.append(g);p(k.length?'押すと取り出し。もちものを押すとしまえます':'からっぽです。もちものを押すとしまえます');if(k.length){const b=document.createElement('button');b.className='all';b.textContent='全部取る';b.onclick=()=>{for(const i of k){const n=c[i];delete c[i];give(i,n)}snd('pop');sheet();saveSoon()};s.append(b)}return}
 p(`エメラルドを ${P.inv[180]||0} 個持っています`);for(const q of TRADE[npc.j]){const d=document.createElement('div');d.className='tr';const a=document.createElement('span');a.textContent='→';const t=document.createElement('small');t.textContent=`${NAME(q[0])} → ${NAME(q[2])}`;const b=document.createElement('button');b.className='go';b.textContent='交換';b.disabled=(P.inv[q[0]]||0)<q[1];b.onclick=()=>trade(q);d.append(el('it',q[0],q[1]),a,el('it',q[2],q[3]),t,b);s.append(d)}}
const sit=it=>{const c=chestOf(cur),n=c[it];delete c[it];give(it,n);snd('pop');sheet();saveSoon()},put1=it=>{const c=chestOf(cur);c[it]=(c[it]||0)+(P.inv[it]||0);take(it,P.inv[it]);snd('put',.6);sheet();saveSoon()};
// ---- 島に大爆弾をしきつめる（火をつけるのは自分）
let laid=false;
function spots(){const a=[];for(let z=2;z<W-2;z+=6)for(let x=2;x<W-2;x+=6){const X=x+(Math.random()*3|0),Z=z+(Math.random()*3|0),d=Math.hypot(X-P.p.x,Z-P.p.z),y=heightAt(X,Z)+1;if(d<5||d>60||y<=SEA)continue;const c=get(X,y,Z);if(!c||BL[c].k==='cross')a.push([X,y,Z,d])}return a.sort((p,q)=>p[3]-q[3])}
function lay(){const a=spots();for(const[x,y,z]of a){setB(x,y,z,26,1);touch(dirty,x,z)}laid=true;return a.length}
$('allB').onclick=()=>{if(bombs.length)return;lay();snd('put');P.bar[P.sel]=150;if(limited()&&!P.inv[150])give(150);ui();say('火打ち石で、どれか1つに着火しよう')};
// ---- はじめる
const KEY='kakukaku-v1';let svT;const saveSoon=()=>{if(mode!=='survival'||!play||film)return;clearTimeout(svT);svT=setTimeout(save,1500)};
function save(){if(mode!=='survival')return;try{localStorage.setItem(KEY,JSON.stringify({v:2,old:St.old,chest:P.chest,dur:P.dur,seed:St.seed,e:[...edits],p:P.p.toArray(),y:P.yaw,inv:P.inv,bar:P.bar,hp:P.hp,food:P.food,t}))}catch{}}
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
let gKey='',clean=false;
function world(stage,seed=7,old=stage<13){laid=false;St.old=old;St.stage=stage;const k=[stage<3?stage:stage<13||old?3:stage,seed,old].join();St.seed=seed;const same=clean&&k===gKey&&!film;if(!same){generate();gKey=k;fresh1=true}clean=true;rescan();folk.forEach(f=>scene.remove(f.g));folk=[];SITES.villages.forEach(v=>v.on=0);spwn=SITES.dungeons.map(d=>d.room);P.chest={};P.dur={};spT=2;wBox=null;edits=new Map();for(const d of drops)scene.remove(d.m);for(const b of bombs)scene.remove(b.m);drops=[];bombs=[];parts=[];fx.clear();chN=chM=0;chP=[0,0,0];clearMobs();sea.visible=stage>1;const h=heightAt(CX,CZ);spawn.set(CX+.5,Math.max(h,SEA)+1.01,CZ+.5)}
let fresh1=true;const all=()=>{if(!fresh1)return;fresh1=false;relight();for(let i=0;i<N*N;i++)dirty.add(i)};
function stageTo(n,keep,sd=7){const p=P.p.clone();world(n,sd);all();U.uRise.value=n===2?0:1;P.p.copy(keep?p:spawn);while(hit(P.p.x,P.p.y,P.p.z,.3,1.75))P.p.y++;P.v.set(0,0,0);P.hp=10;P.food=10;P.fd=0;P.inv={};P.bar=[0,0,0,0,0,0,0];P.sel=0;if(!keep){P.yaw=0;P.pit=-.12}
 if(creative)P.bar=[8,12,109,160,170,26,150];else if(n<4)P.bar=n<3?[1,2,3,8,0,0,0]:[1,2,3,8,6,7,18];else if(n<9||mode==='stage'){const k={5:[[6,8],[22,12]],6:[[110,1],[8,20],[22,20]],7:[[110,1],[12,12],[101,8],[104,8]],8:[[121,1],[12,16],[22,20]],9:[[13,20],[150,1],[26,4],[106,10],[4,8],[23,1],[121,1]],10:[[105,9],[23,1],[109,1],[108,1],[3,20]],11:[[160,1],[170,12],[109,1],[177,8],[171,9],[173,3],[174,3]],13:[[150,1],[26,2],[172,3]],14:[[172,3],[12,8]],15:[[171,40],[101,30],[105,8],[180,6],[172,2]],16:[[123,1],[12,24],[172,5],[113,1]],17:[[123,1],[12,24],[172,5],[113,1]],18:[[110,1],[120,1],[8,20],[104,8],[12,8]],12:[[172,3],[160,1],[170,8],[109,1],[177,8],[171,12],[23,1]]}[n]||[];if(mode==='stage')for(const[a,b]of k)give(a,b)}
 t=n<6?.17:n>=9?.2:mode==='stage'?.47:.1;flush(film?99:12);ui()}
function start(m,n=LAST,fresh){au();mode=m;creative=m==='creative';play=true;$('title').hidden=true;$('hud').hidden=false;$('allB').hidden=!(m==='creative'||m==='stage'&&n>=9);$('badge').hidden=m!=='stage';$('badge').textContent=`${n}段階目：${STAGES[n-1]}`;handI=-1;
 const s=m==='survival'&&!fresh&&load();if(s){if(!s.v){s.e=s.e.map(([i,b])=>[id(i%128+64,i/16384|0,((i>>7)&127)+64),b]);s.p[0]+=64;s.p[2]+=64;s.old=true}
  world(LAST,s.seed,!!s.old);for(const[i,b]of s.e){V[i]=b&255;Wl[i]=b>>8;edits.set(i,b);if((b&255)!==43)LOOT.delete(i)}if(s.e.length){clean=false;fresh1=true}rescan();all();P.chest=s.chest||{};P.dur=s.dur||{};P.food=s.food??10;P.p.fromArray(s.p);P.yaw=s.y;P.inv=s.inv;P.bar=s.bar;P.hp=s.hp;t=s.t;U.uRise.value=1;flush(12);ui()}else{if(fresh)St.seed=1+Math.random()*1e6|0;const sd=fresh?St.seed:7;stageTo(n,false,sd)}
 if(!film)say(m==='survival'&&!s?'まず木を長押しで壊して、丸太を集めよう':document.body.classList.contains('touch')?'タップで置く、長押しで壊す':'左長押しで壊す、右クリックで置く')}
function quit(){save();play=false;mode='title';document.exitPointerLock?.();$('hud').hidden=true;$('title').hidden=false;menu();creative=false;stageTo(LAST)}
function menu(){$('load').hidden=true;for(const i of['p1','p2','p3'])$(i).hidden=false;const s=load();$('p1').textContent=s?'つづきからあそぶ':'あそぶ';$('p4').hidden=!s}
let sure=0;$('p1').onclick=()=>start('survival');$('p2').onclick=()=>start('creative');$('p4').onclick=()=>{if(!sure){sure=1;$('p4').textContent='今の島は消えます。もう一度押して開始';setTimeout(()=>{sure=0;$('p4').textContent='新しい島ではじめる'},3500);return}start('survival',LAST,true)};$('p3').onclick=()=>$('sts').hidden=!$('sts').hidden;
STAGES.forEach((s,i)=>{const b=document.createElement('button');b.textContent=`${i+1} ${s}`;b.onclick=()=>start('stage',i+1);$('sts').append(b)});
$('home').onclick=quit;$('bagB').onclick=()=>panel&&kind!=='bag'?open(true):open(!panel);$('x').onclick=()=>open(false);$('panel').onclick=e=>{if(e.target===$('panel'))open(false)};
// ---- 操作
const cv=$('c');let tp=null;const nd=e=>[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
cv.addEventListener('pointerdown',e=>{if(!play||panel)return;au();if(e.pointerType==='mouse'){document.body.classList.remove('touch');if(document.pointerLockElement===cv){if(e.button===0){const r=ray();if(r?.mob)use(r);else{dig.on=true;dig.nx=dig.ny=0}}else if(e.button===2)use(ray());return}try{const q=cv.requestPointerLock?.();q?.catch?.(()=>{})}catch{}}else document.body.classList.add('touch');
 if(tp)return;const[x,y]=nd(e);tp={i:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),mv:0,m:e.pointerType==='mouse',b:e.button};dig.nx=x;dig.ny=y;cv.setPointerCapture?.(e.pointerId);tp.h=setTimeout(()=>{if(tp&&tp.mv<12)dig.on=true},260)});
cv.addEventListener('pointermove',e=>{if(document.pointerLockElement===cv){look(e.movementX*.0024,e.movementY*.0024);return}if(!tp||e.pointerId!==tp.i)return;const dx=e.clientX-tp.x,dy=e.clientY-tp.y;tp.x=e.clientX;tp.y=e.clientY;tp.mv+=Math.abs(dx)+Math.abs(dy);if(dig.on){[dig.nx,dig.ny]=nd(e)}if(tp.mv>6)look(dx*.0058*(dig.on?.5:1),dy*.0058*(dig.on?.5:1))});
const up=e=>{if(document.pointerLockElement===cv){dig.on=false;return}if(!tp||e.pointerId!==tp.i)return;clearTimeout(tp.h);if(e.type==='pointerup'&&!dig.on&&tp.mv<12){const[x,y]=nd(e);use(ray(x,y))}dig.on=false;tp=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
const look=(x,y)=>{P.yaw-=x;P.pit=clamp(P.pit-y,-1.55,1.55)};
{const j=$('joy'),k=j.firstElementChild;let jid=null;const f=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/46,y=(e.clientY-r.top-r.height/2)/46;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;k.style.transform=`translate(${x*40}px,${y*40}px)`};j.onpointerdown=e=>{jid=e.pointerId;j.setPointerCapture(jid);au();f(e)};j.onpointermove=e=>e.pointerId===jid&&f(e);j.onpointerup=j.onpointercancel=()=>{jid=null;joy.x=joy.y=0;k.style.transform=''}
 const b=$('jump');b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);jumpH=true};b.onpointerup=b.onpointercancel=()=>jumpH=false}
addEventListener('keydown',e=>{if(!play)return;if(e.code==='KeyE'&&!e.repeat){if(S()>=4||creative)open(!panel);return}if(e.code==='KeyM'&&!e.repeat){$('mapB').onclick();return}if(e.code==='KeyV'&&!e.repeat)view(!third);if(e.code==='Escape'&&panel)open(false);keys[e.code]=1;const n=+e.key;if(n>0&&n<8)sel(n-1);if(e.code==='Space')e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0;dig.on=false});
addEventListener('wheel',e=>{if(play&&!panel)sel((P.sel+(e.deltaY>0?1:6))%7)},{passive:true});
// ---- 毎フレーム
const flash=()=>{};
function player(dt){let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;if(panel)f=s=0;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}
 const sn=Math.sin(P.yaw),cs=Math.cos(P.yaw),sp=keys.ShiftLeft?6.6:4.9,wx=(-sn*f+cs*s)*sp,wz=(-cs*f-sn*s)*sp,wet=waterAt(P.p.x,P.p.y+.6,P.p.z),k=1-Math.exp(-dt*(P.ground?14:wet?5:4));P.v.x+=((wet?wx*.6:wx)-P.v.x)*k;P.v.z+=((wet?wz*.6:wz)-P.v.z)*k;
 const j=(keys.Space||jumpH)&&!panel;if(wet){const X=Math.floor(P.p.x),Y=Math.floor(P.p.y+.6),Z=Math.floor(P.p.z);if(inW(X,Y,Z)&&Wl[id(X,Y,Z)]){const h=wh(X,Y,Z);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(get(X+a,Y,Z+b)===5||!get(X+a,Y,Z+b)){const q=get(X+a,Y,Z+b)===5?wh(X+a,Y,Z+b):0;P.v.x+=a*(h-q)*dt*9;P.v.z+=b*(h-q)*dt*9}}P.v.y+=((j?3.6:-1.6)-P.v.y)*(1-Math.exp(-dt*4))}else{P.v.y-=25*dt;if(j&&P.ground){P.v.y=8.4}}P.v.y=Math.max(P.v.y,-45);const vy=P.v.y,wx0=P.v.x,wz0=P.v.z;P.ground=move(P.p,P.v,.3,1.75,dt);
 if(P.p.block&&l>.3&&(P.ground||wet)){const a=Math.hypot(wx,wz)||1,x=P.p.x+wx/a*.5,z=P.p.z+wz/a*.5;if(hit(x,P.p.y,z,.3,.9)&&!hit(x,P.p.y+1.05,z,.3,1.7)&&!hit(P.p.x,P.p.y+1.05,P.p.z,.3,1.7)){P.v.y=wet?6.5:8.2;P.v.x=wx0;P.v.z=wz0}}
 if(P.ground&&vy<-15)hurt(Math.floor((-vy-13)/2.2));if(P.p.y<-12){P.p.copy(spawn);P.v.set(0,0,0)}P.p.x=clamp(P.p.x,S()>1?.4:-20,S()>1?W-.4:W+20);P.p.z=clamp(P.p.z,S()>1?.4:-20,S()>1?W-.4:W+20);
 P.inv0=Math.max(0,(P.inv0||0)-dt);P.reg+=dt;if(P.reg>5&&P.hp<10&&(S()<12||P.food>=5)){P.reg=3;P.hp++;ui()}if(P.ground&&l>.1)P.bob+=dt*Math.hypot(P.v.x,P.v.z)*1.9}
const m4=new THREE.Matrix4(),col=new THREE.Color();
function tick(dt){const F=fx.FX;F.slow=Math.min(1,F.slow+dt*(F.slow<.4?.35:1.6));dt*=F.slow;U.uTime.value+=dt;U.uRise.value=Math.min(1,U.uRise.value+dt*.42);
 if(play&&S()>=6||creative)t=(t+dt/(U.uDay.value>.3?300:150))%1;const a=t*Math.PI*2;U.uSun.value.set(Math.cos(a),Math.sin(a),.32).normalize();const q=clamp((Math.sin(a)+.16)/.4,0,1);U.uDay.value=q*q*(3-2*q);
 if(play){if(!G.fly||G.drive)player(dt);digTick(dt);if(S()>=8&&!creative&&!G.nospawn&&U.uDay.value<.3&&(spawnT-=dt)<0&&mobs.length<7){spawnT=2.2;const an=Math.random()*6.3,r=11+Math.random()*12,x=Math.floor(P.p.x+Math.sin(an)*r),z=Math.floor(P.p.z+Math.cos(an)*r);for(let y=Math.min(H-3,Math.floor(P.p.y)+8);y>1;y--)if(inW(x,y,z)&&solid(x,y-1,z)&&!get(x,y,z)&&!solid(x,y+1,z)){if(Lb[id(x,y,z)]<4)mob(x+.5,y+.01,z+.5);break}}}
 mobs=mobs.filter(m=>mobTick(m,dt));if(play)folkTick(dt);
 drops=drops.filter(o=>{o.a+=dt;const c=P.p.clone();c.y+=.7;const d=c.sub(o.p),L=d.length();if(o.a>.45&&L<(G.mag||2.6)){o.v.copy(d).multiplyScalar(11/L);o.p.addScaledVector(o.v,dt);if(L<.55){scene.remove(o.m);give(o.it);snd('pop');saveSoon();return false}}else{o.v.y-=18*dt;const g=move(o.p,o.v,.12,.24,dt);if(g){o.v.x*=.7;o.v.z*=.7}}o.m.position.copy(o.p);o.m.position.y+=.2+Math.sin(o.a*3)*.05;o.m.rotation.y=o.a*2;if(o.a>180||o.p.y<-5){scene.remove(o.m);return false}return true});
 if(chN){chT-=dt;if(!bombs.length&&chT<.72||chT<=0){if(chM>=5){const n=chN;fx.mushroom(chP[0]/n+.5,Math.max(SEA-2,chP[1]/n-3),chP[2]/n+.5,G.ms||(chM>40?1.25:.8));shake=2.2;snd('nuke')}chN=chM=0;chP=[0,0,0]}}
 if(play){furn(dt);life(dt)}let bn=0;for(const o of[...bombs]){o.f-=dt;o.vy-=20*dt;const y=o.p.y-.5+o.vy*dt;if(solid(o.x,Math.floor(y),o.z)){o.vy=0;o.p.y=Math.floor(y)+1.5}else o.p.y=y+.5;o.m.position.copy(o.p);o.m.scale.setScalar(1+Math.max(0,.3-o.f)*.7);if(o.f<=0&&(film||bn++<2)){scene.remove(o.m);o.m.material.dispose();bombs.splice(bombs.indexOf(o),1);boom(o.x,Math.floor(o.p.y),o.z,o.r)}}
 let n=0;parts=parts.filter(p=>{p.l-=dt;p.v[1]-=14*dt;for(let i=0;i<3;i++)p.p[i]+=p.v[i]*dt;if(p.l<=0||n>=500)return false;const s=p.s*Math.min(1,p.l*3);m4.makeScale(s,s,s);m4.setPosition(...p.p);pG.setMatrixAt(n,m4);pG.setColorAt(n,col.setRGB(...p.c).multiplyScalar(p.s>.19?1:.35+.65*U.uDay.value));n++;return true});pG.count=n;pG.instanceMatrix.needsUpdate=true;pG.instanceColor.needsUpdate=true;
 if(!G.fly){cam.position.set(P.p.x,P.p.y+1.58+(P.ground?Math.abs(Math.sin(P.bob))*.05:0),P.p.z);cam.rotation.set(P.pit,P.yaw,0);tpD=0;if(third){const b=new THREE.Vector3(0,0,1).applyEuler(cam.rotation);while(tpD<3.7&&!solid(Math.floor(cam.position.x+b.x*(tpD+.35)),Math.floor(cam.position.y+.25+b.y*(tpD+.35)),Math.floor(cam.position.z+b.z*(tpD+.35))))tpD+=.1;cam.position.addScaledVector(b,tpD);cam.position.y+=.25*tpD/3.7}}poseHero(dt);if(!play&&!G.fly){const r=U.uTime.value*.05+.6;cam.position.set(CX+Math.sin(r)*46,42,CX+Math.cos(r)*46);cam.lookAt(CX,24,CX)}
 fx.update(dt,cam,U.uDay.value,solid);{const f=(cam.aspect<1?78:70)+F.kick;if(Math.abs(cam.fov-f)>.05&&!G.lockFov){cam.fov=f;cam.updateProjectionMatrix()}}$('fl').style.opacity=F.flash;
 shake*=Math.exp(-dt*3.6);if(shake>.01){cam.rotation.x+=(Math.random()-.5)*shake*.09;cam.rotation.z+=(Math.random()-.5)*shake*.09}
 U.uCam.value.copy(cam.position);U.uFlow.value=S()>=10?1:0;U.uUnder.value=S()>1&&waterAt(cam.position.x,cam.position.y+.03,cam.position.z)?1:0;U.uFog.value=G.fog||(play?95:150);skyM.position.copy(cam.position);clouds.position.set(P.p.x+Math.sin(U.uTime.value*.004)*60,0,P.p.z);clM.color.setScalar(.22+.78*U.uDay.value);
 P.swing=Math.max(0,P.swing-dt*4.5);const w=Math.sin(P.swing*Math.PI),ar=Math.min(1,cam.aspect);hand.position.set(.08+.34*ar+Math.sin(P.bob)*.012-w*.12,-.44+Math.abs(Math.cos(P.bob))*.012-w*.05,-.85-w*.12);hand.rotation.set(-w*.7,w*.25,0);hand.visible=play&&!G.nohand&&!third;const hm=hand.children[0];if(hm?.userData.t)hm.material.color.setScalar(lightAt(cam.position));
 const r=play&&!panel&&!G.nohand?(tp&&!tp.m||dig.on?ray(dig.nx,dig.ny):document.body.classList.contains('touch')?null:ray()):null;box.visible=!!r&&!r.mob&&!r.npc;if(box.visible)box.position.set(r.x+.5,r.y+.5,r.z+.5);
 $('hurt').style.opacity=Math.max(0,+$('hurt').style.opacity-dt*1.6);cull(dt);if(dirty.size)flush(film?99:3)}
let low=1,acc=0,fr=0;const size=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(film?devicePixelRatio:Math.min(devicePixelRatio,2)*low);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?78:70;cam.updateProjectionMatrix()};addEventListener('resize',size);
let last=0;function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000||0);acc+=n-last;last=n;tick(dt);R.render(scene,cam);if(++fr>=90){const f=acc/90;fr=acc=0;if(f>27&&low>.55){low*=.82;size()}}}
document.addEventListener('visibilitychange',()=>document.hidden&&play&&save());
const G=self.G={P,sea,U,cam,St,V,B,keys,joy,dig,Ls,Lb,tick,render:()=>R.render(scene,cam),start,stageTo,ray,use,breakB,setB,get,solid,heightAt,mob,lightB,boom,give,take,craft,lay,spots,ignite,fx,SITES,LOOT,person,folk:()=>folk,talk,trade,openChest,chestOf,wear,setNpc:f=>npc=f,world,sheetK:()=>kind,wake,waterStep,water,Wl,crops,bone,eat,useItem,rescan,snd,touch,hero,poseHero,relightAll:()=>{fresh1=true;all()},relightBox:(a,b,c,d)=>{for(const i of relight(a,b,c,d))dirty.add(i)},clouds,flush,burst,parts:()=>parts,drop,setHurt:hurt,grid,match,RC,pat,fu,sheet,open,ui,sel,move,hit,log,say,time:v=>{if(v!=null)t=v;return t},mobs:()=>mobs,drops:()=>drops,bombs:()=>bombs,fly:false,nohand:false,nospawn:film,dirty,view,setMode:(m,c)=>{mode=m;creative=!!c},quit,save};
size();setTimeout(()=>{stageTo(LAST);t=.13;menu();view(third);if(film){document.body.classList.add('film');flush(99);G.ready=1}else requestAnimationFrame(n=>{last=n;loop(n)})},30);
