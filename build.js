// 村とダンジョンの建て方
import{W,H,SEA,B,V,Wl,St,id,inW,HM,h3}from'./world.js';
export const SITES={villages:[],dungeons:[]},LOOT=new Map();
const put=(x,y,z,b,l)=>{if(!inW(x,y,z))return;const i=id(x,y,z);V[i]=b;Wl[i]=0;if(b===B.CHEST)LOOT.set(i,l||'v')};
const hm=(x,z)=>HM[z*W+x],SX=128,SZ=140;
// 場所えらび（地面を作る前）
export function pick(){SITES.villages=[];SITES.dungeons=[];LOOT.clear();if(St.stage<14||St.old)return;
 const c=[];for(let i=0;i<900;i++){const x=34+Math.floor(h3(i,1,9)*(W-68)),z=34+Math.floor(h3(i,2,9)*(W-68)),d=Math.hypot(x-SX,z-SZ);if(d<36||d>108)continue;let a=99,b=0,s=0,n=0;for(let p=-16;p<=16;p+=4)for(let q=-16;q<=16;q+=4){const h=hm(x+p,z+q);a=Math.min(a,h);b=Math.max(b,h);s+=h;n++}if(a<=SEA+1||b-a>15)continue;c.push([(b-a)*5+Math.abs(d-50)*.35,x,z,Math.max(SEA+2,Math.round(s/n))])}
 c.sort((p,q)=>p[0]-q[0]);for(const[,x,z,y]of c)if(SITES.villages.length<3&&SITES.villages.every(v=>Math.hypot(v.x-x,v.z-z)>54))SITES.villages.push({x,z,y});
 for(const v of SITES.villages)for(let i=-26;i<=26;i++)for(let k=-26;k<=26;k++){const r=Math.hypot(i,k),j=(v.z+k)*W+v.x+i;if(r>25)continue;const t=r<=18?1:1-(r-18)/7;HM[j]=Math.round(HM[j]+(v.y-HM[j])*t)}
 if(St.stage<16)return;
 if(St.gen>=4&&St.stage>=27){pickMaze();return}
 const e=[];for(let i=0;i<900;i++){const x=20+Math.floor(h3(i,3,9)*(W-40)),z=20+Math.floor(h3(i,4,9)*(W-40)),s=x<SX?1:-1,y=hm(x,z),d=Math.hypot(x-SX,z-SZ);if(d<24||y<SEA+3||y>40)continue;const L=y-Math.max(5,y-15);let lo=99;for(let u=0;u<L+33;u+=3)lo=Math.min(lo,hm(x+s*u,z));let f=0;for(let p=-4;p<5;p+=4)for(let q=-4;q<5;q+=4)f=Math.max(f,Math.abs(hm(x+p,z+q)-y));if(lo<SEA-1||f>3)continue;
  if(SITES.villages.some(v=>{for(let u=0;u<L+33;u+=4)if(Math.hypot(v.x-x-s*u,v.z-z)<27)return true}))continue;e.push([Math.abs(d-46)+f*6,x,z,y,s,L])}
 e.sort((p,q)=>p[0]-q[0]);for(const[,x,z,y,s,L]of e)if(SITES.dungeons.length<4&&SITES.dungeons.every(v=>Math.hypot(v.x-x,v.z-z)>50))SITES.dungeons.push({x,z,y,s,L})}
// 迷路のダンジョンの場所：階段の先に 37×45 の広さがいる
const MN=9;
function pickMaze(){for(const slack of[0,1,2]){const e=[];for(let i=0;i<2600;i++){const x=16+Math.floor(h3(i,3,19)*(W-32)),z=24+Math.floor(h3(i,4,19)*(W-48)),s=h3(i,5,19)<.75===x<SX?1:-1,y=hm(x,z),d=Math.hypot(x-SX,z-SZ);if(d<24||y<SEA+3||y>40)continue;const L=y-Math.max(8,y-15),f=y-L,X1=x+s*(L+46);if(X1<6||X1>W-7||z<26||z>W-27)continue;
  let fl=0;for(let p=-4;p<5;p+=4)for(let q=-4;q<5;q+=4)fl=Math.max(fl,Math.abs(hm(x+p,z+q)-y));if(fl>3+slack)continue;let lo=99;for(let u=0;u<L+48;u+=4)for(let w=-20;w<=20;w+=4){if(u<=L&&Math.abs(w)>4)continue;lo=Math.min(lo,hm(x+s*u,z+w)-(u<=L?y-u+3:f+8))}if(lo<-slack*2)continue;
  if(SITES.villages.some(v=>{for(let u=0;u<L;u+=4)if(Math.hypot(v.x-x-s*u,v.z-z)<27)return true}))continue;e.push([Math.abs(d-46)+fl*6,x,z,y,s,L])}
 e.sort((p,q)=>p[0]-q[0]);const bx=o=>[Math.min(o.x,o.x+o.s*(o.L+48))-6,Math.max(o.x,o.x+o.s*(o.L+48))+6,o.z-24,o.z+24];
 for(const[,x,z,y,s,L]of e){const o={x,z,y,s,L},a=bx(o);if(SITES.dungeons.length<3&&SITES.dungeons.every(v=>{const b=bx(v);return a[0]>b[1]||b[0]>a[1]||a[2]>b[3]||b[2]>a[3]}))SITES.dungeons.push(o)}if(SITES.dungeons.length)break}}
// 地上の溶岩だまり（村・ダンジョン・最初の場所から離す）
export function ponds(){SITES.ponds=[];for(let i=0;i<2500&&SITES.ponds.length<5;i++){const x=24+Math.floor(h3(i,5,9)*(W-48)),z=24+Math.floor(h3(i,6,9)*(W-48)),y=hm(x,z);if(y<SEA+2||y>36||Math.hypot(x-SX,z-SZ)<18||Math.hypot(x-SX,z-SZ)>90)continue;let f=0;for(let p=-4;p<5;p++)for(let q=-4;q<5;q++)f=Math.max(f,Math.abs(hm(x+p,z+q)-y));if(f>2||SITES.villages.some(v=>Math.hypot(v.x-x,v.z-z)<27)||SITES.dungeons.some(v=>{if(St.gen>=4&&St.stage>=27&&(x-v.x)*v.s>-8&&(x-v.x)*v.s<v.L+54&&Math.abs(z-v.z)<25)return true;for(let u=-4;u<48;u+=4)if(Math.hypot(v.x+v.s*u-x,v.z-z)<13)return true})||SITES.ponds.some(v=>Math.hypot(v.x-x,v.z-z)<35))continue;
  for(let p=-4;p<5;p++)for(let q=-4;q<5;q++){const r=Math.hypot(p,q)+(h3(x+p,3,z+q)-.5);if(r>4.3)continue;for(let k=1;k<9;k++)put(x+p,y+k,z+q,0);put(x+p,y,z+q,r<3?B.LAVA:B.STONE);put(x+p,y-1,z+q,r<2.2?B.LAVA:B.STONE);put(x+p,y-2,z+q,B.STONE);if(hm(x+p,z+q)<y)put(x+p,y,z+q,r<3?B.LAVA:B.STONE)}SITES.ponds.push({x,z,y})}}
export const taken=(x,z)=>SITES.villages.some(v=>Math.hypot(v.x-x,v.z-z)<20)||SITES.dungeons.some(v=>Math.hypot(v.x-x,v.z-z)<8);
export function build(){for(const v of SITES.villages)village(v);for(const d of SITES.dungeons)dungeon(d)}
function house(x,z,w,d,y,s,k){ // s: 入口の向き（+1で手前、-1で奥）
 for(let i=-1;i<=w;i++)for(let j=-1;j<=d;j++)for(let q=y+1;q<y+11;q++)put(x+i,q,z+j,0);
 for(let i=0;i<w;i++)for(let j=0;j<d;j++){put(x+i,y,z+j,k===2?B.BRICK:B.PLANK);put(x+i,y-1,z+j,B.COBBLE);const ex=i===0||i===w-1,ez=j===0||j===d-1;if(!(ex||ez))continue;for(let q=1;q<4;q++)put(x+i,y+q,z+j,ex&&ez?B.LOG:q===1||k===2?B.COBBLE:B.PLANK);
  if(!(ex&&ez)&&((ez&&(i===1||i===w-2)&&w>6)||(ex&&j===(d>>1))))put(x+i,y+2,z+j,B.GLASS)}
 const m=w>>1,dz=s>0?d-1:0;put(x+m,y+1,z+dz,0);put(x+m,y+2,z+dz,0);
 for(let r=0;r<=(d+1)>>1;r++)for(let i=-1;i<=w;i++)for(const j of[r-1,d-r])if(r-1<=d-r){put(x+i,y+4+r,z+j,B.ROOF)}
 for(let r=0;r<(d>>1);r++)for(let j=r;j<d-r;j++)for(const i of[0,w-1])if(!V[id(x+i,y+4+r,z+j)])put(x+i,y+4+r,z+j,B.PLANK);
 const bz=s>0?1:d-2;put(x+1,y+1,z+bz,St.stage>=17?B.CHEST:B.HAY,'v'+k);put(x+w-2,y+1,z+bz,k===2?B.FURN:k===1?B.HAY:B.TABLE);if(k===2)put(x+w-3,y+1,z+bz,B.FURN);put(x+1,y+1,z+(s>0?d-2:1),B.TORCH);
 if(St.gen>=4&&St.stage>=30&&k!==2){const bx=x+w-2,b0=s>0?d-3:2;put(bx,y+1,z+b0,B.BEDF+(s>0?0:2));put(bx,y+1,z+b0+(s>0?-1:1),B.BEDH+(s>0?0:2))}
 if(k===2)for(let q=1;q<9;q++)put(x+w-2,y+q+(q>1?0:0),z+(s>0?0:d-1),B.BRICK);
 for(let q=1;q<5;q++)put(x+m,y,z+dz+s*q,B.GRAVEL)}
function village(v){const{x,z,y}=v;
 // 地面の下の洞窟が、村の道に穴を開けないように埋める
 for(let i=-18;i<=18;i++)for(let k=-15;k<=15;k++)for(let q=y-5;q<=y;q++)if(q<=hm(x+i,z+k)&&inW(x+i,q,z+k)&&!V[id(x+i,q,z+k)])put(x+i,q,z+k,q===hm(x+i,z+k)?B.GRASS:B.DIRT);
 for(let i=-17;i<=17;i++)for(let k=-1;k<=1;k++)if(h3(x+i,8,z+k)<.93)put(x+i,y,z+k,B.GRAVEL);for(let k=-6;k<=6;k++)for(let i=-1;i<=1;i++)put(x+i,y,z+k,B.GRAVEL);
 for(let i=-2;i<=2;i++)for(let k=-2;k<=2;k++){const e=Math.abs(i)===2||Math.abs(k)===2,c=Math.abs(i)===2&&Math.abs(k)===2;put(x+i,y,z+k,B.COBBLE);if(e)put(x+i,y+1,z+k,B.COBBLE);else{put(x+i,y,z+k,B.WATER);put(x+i,y-1,z+k,B.COBBLE)}if(c){put(x+i,y+2,z+k,B.LOG);put(x+i,y+3,z+k,B.LOG)}put(x+i,y+4,z+k,B.ROOF);if(!e)put(x+i,y+5,z+k,B.ROOF)}
 house(x-16,z-12,7,6,y,1,0);house(x-5,z-13,9,7,y,1,3);house(x+8,z-12,7,6,y,1,2);house(x-16,z+6,7,6,y,-1,1);house(x+8,z+6,7,6,y,-1,0);
 for(let i=-5;i<=5;i++)for(let k=6;k<=12;k++){const e=Math.abs(i)===5||k===6||k===12;for(let q=1;q<5;q++)put(x+i,y+q,z+k,0);if(e){put(x+i,y,z+k,B.LOG);continue}if(i===0){put(x+i,y,z+k,B.WATER);continue}put(x+i,y,z+k,B.FARMW);const t=i<-2?30:i<0?30:i<3?34:38;put(x+i,y+1,z+k,t+3-(h3(x+i,4,z+k)<.3?1:0))}
 for(const[i,k]of[[-8,3],[8,3],[-8,-3],[8,-3]]){put(x+i,y+1,z+k,B.LOG);put(x+i,y+2,z+k,B.LOG);put(x+i,y+3,z+k,B.LAMP)}
 for(const[i,q,k]of[[-7,1,7],[-7,1,8],[-7,2,7],[-8,1,8]])put(x+i,y+q,z+k,B.HAY)}
export const jobs=v=>[[0,-4,3],[1,-6,-3],[2,10,-4],[0,5,3],[1,3,-4]].map(([j,i,k])=>({j,x:v.x+i+.5,z:v.z+k+.5,y:v.y+1.01}));
const mix=(x,y,z)=>{const r=h3(x,y+40,z);return r<.34?B.MOSSY:r<.55?B.COBBLE:B.BRICK};
// 迷路：9×9マス。通路は幅3、真ん中に大部屋、いちばん奥に宝の間
function maze(o,P,X){const{z,f,L}=o,n=MN,u0=L+1,rnd=(a,b)=>h3(X(0)+a,71+b,z),cu=a=>u0+2+a*4,cw=b=>(b-4)*4,K=(a,b)=>b*n+a,op=new Set(),seen=new Uint8Array(n*n);let q=0;const D=[[1,0],[0,1],[-1,0],[0,-1]],ek=(a,b,c,d)=>K(a,b)<K(c,d)?K(a,b)*100+K(c,d):K(c,d)*100+K(a,b);
 const st=[[0,4]];seen[K(0,4)]=1;while(st.length){const[a,b]=st.at(-1),c=D.map(([i,j])=>[a+i,b+j]).filter(([i,j])=>i>=0&&j>=0&&i<n&&j<n&&!seen[K(i,j)]);if(!c.length){st.pop();continue}const t=c[Math.floor(rnd(q++,1)*c.length)];seen[K(...t)]=1;op.add(ek(a,b,...t));st.push(t)}
 for(let i=0;i<9;i++){const a=Math.floor(rnd(i,2)*(n-1)),b=Math.floor(rnd(i,3)*n);op.add(ek(a,b,a+1,b))}
 const hall=(a,b)=>a>2&&a<6&&b>2&&b<6;
 for(let u=u0;u<=u0+n*4;u++)for(let w=-19;w<=19;w++)for(let y=f;y<=f+6;y++)P(u,y,w,mix(X(u),y,z+w));
 const box=(a,b,c,d,h)=>{for(let u=a;u<=b;u++)for(let w=c;w<=d;w++)for(let y=f+1;y<=f+h;y++)P(u,y,w,0)};
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){box(cu(a)-1,cu(a)+1,cw(b)-1,cw(b)+1,4);if(a<n-1&&op.has(ek(a,b,a+1,b)))box(cu(a)+2,cu(a)+2,cw(b)-1,cw(b)+1,3);if(b<n-1&&op.has(ek(a,b,a,b+1)))box(cu(a)-1,cu(a)+1,cw(b)+2,cw(b)+2,3)}
 box(cu(3)-1,cu(5)+1,cw(3)-1,cw(5)+1,5);box(u0,u0,-1,1,3);
 // 道のり
 const dist=new Int16Array(n*n).fill(-1),Q=[[0,4]];dist[K(0,4)]=0;for(let i=0;i<Q.length;i++){const[a,b]=Q[i];for(const[p,r]of D){const c=a+p,d=b+r;if(c<0||d<0||c>=n||d>=n||dist[K(c,d)]>=0||!(op.has(ek(a,b,c,d))||hall(a,b)&&hall(c,d)))continue;dist[K(c,d)]=dist[K(a,b)]+1;Q.push([c,d])}}
 let g=1;for(let b=1;b<n-1;b++)if(dist[K(n-1,b)]>dist[K(n-1,g)])g=b;
 // 宝の間
 const v=u0+n*4+1,gw=cw(g);for(let u=v;u<=v+8;u++)for(let w=gw-4;w<=gw+4;w++)for(let y=f;y<=f+6;y++)P(u,y,w,mix(X(u),y,z+w));box(v+1,v+7,gw-3,gw+3,5);box(v-1,v,gw-1,gw+1,3);
 for(const[i,k]of[[1,-3],[1,3],[7,-3],[7,3]]){P(v+i,f+1,gw+k,B.BRICK);P(v+i,f+2,gw+k,B.LAMP)}for(let i=3;i<6;i++)for(let k=-1;k<2;k++)P(v+i,f+1,gw+k,B.BRICK);P(v+4,f+2,gw,B.CHEST,'d1');P(v+4,f+2,gw+1,B.CHEST,'d1');P(v+7,f+1,gw,B.BRICK);P(v+7,f+2,gw,B.CORE);o.core=[X(v+7),f+2,z+gw];
 // 大部屋の柱と檻
 const m=cu(4);for(const[i,k]of[[-3,-3],[-3,3],[3,-3],[3,3]])for(let y=1;y<6;y++)P(m+i,f+y,k,y<5?B.BRICK:B.MOSSY);P(m,f+1,0,B.SPAWN);o.rooms=[[X(m),f+1,z]];
 // 行き止まりに宝箱、遠い所に檻、分かれ道にたいまつ
 let ch=0,sp=0;const C=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(!hall(a,b)&&!(a===0&&b===4)&&!(a===n-1&&b===g))C.push([rnd(K(a,b),5),a,b,D.filter(([p,r])=>{const c=a+p,d=b+r;return c>=0&&d>=0&&c<n&&d<n&&op.has(ek(a,b,c,d))}).length]);C.sort((p,r)=>p[0]-r[0]);
 for(const[,a,b,k]of C){const u=cu(a),w=cw(b);if(k===1&&ch<6){P(u,f+1,w,B.CHEST,'d0');ch++;P(u+1,f+1,w+1,B.TORCH)}else if(k>1&&sp<3&&dist[K(a,b)]>5&&Math.abs(a-4)+Math.abs(b-4)>3){P(u+1,f+1,w+1,B.SPAWN);o.rooms.push([X(u+1),f+1,z+w+1]);sp++}else if(k>1&&rnd(K(a,b),6)<.42)P(u-1,f+1,w-1,B.TORCH)}
 o.room=o.rooms[0];o.maze={n,cu,cw,g,op,dist,u0,v,gw,X};o.gold=[X(v+4),f+2,z+gw];o.a=u0;o.d=v}
function dungeon(o){const{x,z,y,s,L}=o,f=y-L,X=u=>x+s*u,box=[],P=(u,q,w,b,l)=>put(X(u),q,z+w,b,l);
 for(let i=-4;i<=4;i++)for(let k=-4;k<=4;k++){for(let q=y+1;q<y+7;q++)P(i,q,k,0);for(let q=y-3;q<y;q++)if(inW(X(i),q,z+k)&&!V[id(X(i),q,z+k)])P(i,q,k,B.DIRT);if(Math.hypot(i,k)<5.2)P(i,y,k,mix(X(i),y,z+k))}
 for(const[i,k]of[[-4,-4],[-4,4],[4,-4],[4,4],[-4,0]]){const t=2+Math.floor(h3(X(i),2,z+k)*3);for(let q=1;q<=t;q++)P(i,y+q,k,q===t?B.MOSSY:B.BRICK)}P(-3,y+1,-3,B.TORCH);P(-3,y+1,3,B.TORCH);
 if(St.gen>=4&&St.stage>=27){for(let u=0;u<=L;u++){const g=y-u;for(let w=-2;w<=2;w++)for(let q=g;q<=g+5;q++)if(q<y||q===y&&Math.abs(w)===2)P(u,q,w,mix(X(u),q,z+w))}o.f=f;maze(o,P,X);for(let u=0;u<=L;u++)for(let w=-1;w<=1;w++)for(let q=y-u+1;q<=y-u+4;q++)P(u,q,w,0);P(Math.round(L*.45),y-Math.round(L*.45)+1,1,B.TORCH);return}
 const a=L+1,b=a+7,c=b+11,d=c+4;box.push([a,b-1,-1,1,f+1,f+3],[b,c-1,-5,5,f+1,f+5],[c,d-1,-1,1,f+1,f+3],[d,d+6,-3,3,f+1,f+4]);
 for(let u=0;u<=L;u++){const g=y-u;for(let w=-2;w<=2;w++)for(let q=g;q<=g+5;q++)if(q<y||q===y&&Math.abs(w)===2)P(u,q,w,mix(X(u),q,z+w))}
 for(const[u0,u1,w0,w1,y0,y1]of box)for(let u=u0-1;u<=u1+1;u++)for(let w=w0-1;w<=w1+1;w++)for(let q=y0-1;q<=y1+1;q++)P(u,q,w,mix(X(u),q,z+w));
 for(let u=0;u<=L;u++)for(let w=-1;w<=1;w++)for(let q=y-u+1;q<=y-u+4;q++)P(u,q,w,0);
 for(const[u0,u1,w0,w1,y0,y1]of box)for(let u=u0;u<=u1;u++)for(let w=w0;w<=w1;w++)for(let q=y0;q<=y1;q++)P(u,q,w,0);
 for(const u of[Math.round(L*.45)])P(u,y-u+1,1,B.TORCH);P(a+1,f+1,-1,B.TORCH);P(a+5,f+1,1,B.TORCH);
 const m=b+5;P(m,f+1,0,B.SPAWN);for(const[i,k]of[[-3,-3],[-3,3],[3,-3],[3,3]])for(let q=1;q<6;q++)P(m+i,f+q,k,q<5?B.BRICK:B.MOSSY);
 const ch=St.stage>=17;if(ch){P(m,f+1,-5,B.CHEST,'d0');P(m,f+1,5,B.CHEST,'d0')}
 for(const[i,k]of[[0,-3],[0,3],[6,-3],[6,3]]){P(d+i,f+1,k,B.BRICK);P(d+i,f+2,k,B.LAMP)}for(let i=2;i<5;i++)for(let k=-1;k<2;k++)P(d+i,f+1,k,B.BRICK);if(ch)P(d+3,f+2,0,B.CHEST,'d1');if(St.stage>=20&&St.gen>=2){P(d+6,f+1,0,B.BRICK);P(d+6,f+2,0,B.CORE);o.core=[X(d+6),f+2,z]}
 o.f=f;o.room=[X(m),f+1,z];o.gold=[X(d+3),f+2,z];o.a=a;o.d=d}
