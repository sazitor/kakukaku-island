// 流れる水と作物。ルールは本家に合わせている
import{W,H,SEA,B,BL,V,Wl,Ls,Lb,St,id,inW,get,thin}from'./world.js';
let hk={};export const hooks=h=>{hk=h};
let A=5;export const lava=new Set(),water=new Set(),crops=new Set(),farms=new Set();
const N4=[[1,0],[-1,0],[0,1],[0,-1]],free=(x,y,z)=>{if(!inW(x,y,z))return false;const b=V[id(x,y,z)];return b===0||thin(b)},lv=(x,y,z)=>inW(x,y,z)?Wl[id(x,y,z)]:0,isW=(x,y,z)=>get(x,y,z)===A;
// 溶岩に水がふれると固まる：水源の溶岩→黒曜石、流れた溶岩→丸石
function react(x,y,z){if(!inW(x,y,z)||V[id(x,y,z)]!==47||St.stage<19)return false;for(const[a,b,c]of[[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1]])if(get(x+a,y+b,z+c)===5){const i=id(x,y,z);V[i]=Wl[i]===0?48:22;Wl[i]=0;hk.changed?.(i,x,y,z);hk.fizz?.(x,y,z,V[i]);return true}return false}
export function wake(x,y,z){if(St.stage<10)return;for(const[a,b,c]of[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])if(inW(x+a,y+b,z+c)){react(x+a,y+b,z+c);const i=id(x+a,y+b,z+c),v=V[i],me=!(a||b||c);if(v===5){if(Wl[i]>0||me)water.add(i)}else if(v===47){if(Wl[i]>0||me)lava.add(i)}else if(v===0||thin(v)){water.add(i);lava.add(i)}}}
// 下に落ちられる所までの近さ（4マス先まで見る）
const hole=(x,y,z)=>free(x,y-1,z)||isW(x,y-1,z)&&lv(x,y-1,z)>0;
function near(x,y,z,fx,fz,n){let m=9;for(const[a,b]of N4){if(a===-fx&&b===-fz)continue;const X=x+a,Z=z+b;if(!(free(X,y,Z)||isW(X,y,Z)&&lv(X,y,Z)>0))continue;const d=hole(X,y,Z)?n:n<4?near(X,y,Z,a,b,n+1):9;if(d<m)m=d}return m}
function gives(x,y,z,a,b){ // (x,y,z)の水は(a,b)方向へ流れるか
 const l=lv(x,y,z);if(l>0&&(free(x,y-1,z)||isW(x,y-1,z)))return 99;const e=l===9?0:l,ad=A===47&&!St.dim?2:1;if(e+ad>7)return 99;
 let best=9,mine=9;for(const[p,q]of N4){const X=x+p,Z=z+q;if(!(free(X,y,Z)||isW(X,y,Z)&&lv(X,y,Z)>0))continue;const d=hole(X,y,Z)?1:near(X,y,Z,p,q,2);if(d<best)best=d;if(p===a&&q===b)mine=d}return mine<=best?e+ad:99}
export const waterStep=m=>flow(5,water,m),lavaStep=m=>flow(47,lava,m);
function flow(F,set,max=320){A=F;const water=set;if(!water.size)return 0;const L=[];for(const i of water){L.push(i);if(L.length>=max)break}const ch=[];
 for(const i of L){water.delete(i);const x=i%W,z=(i/W|0)%W,y=i/(W*W)|0,b=V[i],w=b===F;if(w&&Wl[i]===0||!w&&b!==0&&!thin(b))continue;
  let n=99;if(isW(x,y+1,z))n=9;else{let s=0;for(const[p,q]of N4){const X=x+p,Z=z+q;if(!isW(X,y,Z))continue;if(lv(X,y,Z)===0)s++;n=Math.min(n,gives(X,y,Z,-p,-q))}const u=get(x,y-1,z);if(F===5&&s>=2&&(BL[u].solid||u===5&&lv(x,y-1,z)===0))n=0}
  if(n===99){if(w)ch.push([i,x,y,z,-1])}else if(!w||Wl[i]!==n)ch.push([i,x,y,z,n])}
 for(const[i,x,y,z,n]of ch){if(n<0){V[i]=0;Wl[i]=0}else{if(V[i]&&V[i]!==F)hk.wash?.(x,y,z,V[i]);V[i]=F;Wl[i]=n}hk.changed?.(i,x,y,z);wake(x,y,z)}return ch.length}
export const wet=(x,y,z)=>{for(let k=0;k<2;k++)for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(inW(x+i,y+k,z+j)&&V[id(x+i,y+k,z+j)]===5)return true;return false};
export const cropMax=b=>b>=30&&b<=41?30+((b-30)>>2)*4+3:0;
export function track(i,b){if(b>=30&&b<=41)crops.add(i);else crops.delete(i);if(b===27||b===28)farms.add(i);else farms.delete(i)}
export function rescan(){lava.clear();water.clear();crops.clear();farms.clear();for(let i=0;i<V.length;i++)if(V[i]>=27&&V[i]<=41)track(i,V[i]);else if(Wl[i]&&V[i]===5)water.add(i);else if(Wl[i]&&V[i]===47)lava.add(i)}
let ft=0;export function farmTick(dt,sp=1){const day=hk.day();for(const i of crops){const b=V[i],mx=cropMax(b);if(b>=mx)continue;const w=V[i-W*W]===28;if(Math.random()>dt*sp/(w?26:75))continue;if(Math.max(Ls[i]*(day>.35?1:.3),Lb[i])<8)continue;hk.set(i,b+1)}
 if((ft-=dt*Math.max(1,sp))<0){ft=.7;for(const i of farms){const x=i%W,z=(i/W|0)%W,y=i/(W*W)|0,w=wet(x,y,z),b=V[i];if(w!==(b===28))hk.set(i,w?28:27);else if(!w&&!V[i+W*W]&&Math.random()<.015)hk.set(i,2);else if(BL[V[i+W*W]].op>=16)hk.set(i,2)}}}
