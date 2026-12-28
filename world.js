// 地形・光・メッシュ
import{pick,build,taken,ponds}from'./build.js';
import{genNether}from'./nether.js';
import{genVoid,altar}from'./void.js';
export const W=256,H=60,SEA=20,C=16,N=W/C;
export const B={AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,WATER:5,LOG:6,LEAF:7,PLANK:8,COAL:9,IRON:10,CRYS:11,TORCH:12,BOMB:13,BRICK:14,GLASS:15,BED:16,SNOW:17,FLOWER:18,TALL:19,LAMP:20,PINK:21,COBBLE:22,TABLE:23,FURN:24,GRAVEL:25,MEGA:26,FARM:27,FARMW:28,WHEAT:30,CARROT:34,POTATO:38,HAY:42,CHEST:43,ROOF:44,MOSSY:45,SPAWN:46,LAVA:47,OBS:48,CORE:49,PORTAL:50,ASH:51,SCORCH:52,GLOWC:53,EMBER:54,SHROOM:55,BREW:56,SMITH:57,KING:58,BEDF:59,BEDH:63,WOOL:67,FENCE:68,GATE:69,VROCK:73,SOCK:74,SOCKF:75,VGATE:76,STAR:77,TROPHY:78};
// tex: [上,横,下] / hard: 素手で壊す秒数 / k: 形
const def=(name,tex,hard,o={})=>({name,tex:Array.isArray(tex)?tex:[tex,tex,tex],hard,k:'cube',solid:true,op:16,glow:0,...o});
export const BL=[];
BL[0]={name:'',k:'air',solid:false,op:0,glow:0};
BL[1]=def('草',[0,1,2],.55,{drop:2,sh:1});BL[2]=def('土',2,.5,{sh:1});BL[3]=def('石',3,1.1,{pick:1,drop:22});BL[4]=def('砂',4,.45,{sh:1});
BL[5]=def('水',5,9,{k:'water',solid:false,op:2});BL[6]=def('丸太',[7,6,7],1.1,{ax:1});BL[7]=def('葉',8,.2,{op:1,k:'leaf',drop:0});
BL[8]=def('木材',9,.8,{ax:1});BL[9]=def('石炭の石',10,1.4,{pick:1,drop:101});BL[10]=def('鉄の石',11,1.7,{pick:2,drop:102});
BL[11]=def('クリスタルの石',12,2.2,{pick:3,drop:103,glow:5});BL[12]=def('たいまつ',13,.05,{k:'torch',solid:false,op:0,glow:14});
BL[13]=def('爆弾',[15,14,15],.3);BL[14]=def('石レンガ',16,1.2,{pick:1});BL[15]=def('ガラス',17,.3,{op:0,k:'glass'});
BL[16]=def('底の岩',18,1e9);BL[17]=def('雪',[19,20,3],.5,{sh:1});BL[18]=def('花',21,.02,{k:'cross',solid:false,op:0});
BL[19]=def('草むら',22,.02,{k:'cross',solid:false,op:0,drop:0});BL[20]=def('クリスタルランプ',23,.5,{glow:15});BL[22]=def('丸石',25,1.2,{pick:1});BL[23]=def('作業台',[26,27,9],.9,{ax:1});BL[24]=def('かまど',[3,28,3],1.4,{pick:1});BL[25]=def('砂利',29,.5,{sh:1});BL[26]=def('大爆弾',[31,30,31],.4);BL[27]=def('畑',[32,2,2],.5,{sh:1,drop:2});BL[28]=def('しめった畑',[33,2,2],.5,{sh:1,drop:2});BL[42]=def('干し草',[44,43,44],.4);BL[29]={...BL[0]};BL[47]=def('溶岩',50,9,{k:'water',solid:false,op:2,glow:15});BL[48]=def('黒曜石',51,7,{pick:4});BL[49]=def('灼熱のコア',52,1.5,{glow:13});BL[50]=def('灼熱の門',53,1e9,{k:'glass',solid:false,op:0,glow:12,drop:0});
BL[51]=def('灼岩',54,.7,{pick:1});BL[52]=def('焦げレンガ',55,1.6,{pick:1});BL[53]=def('灯晶',56,.5,{glow:15});BL[54]=def('炎鋼石',57,3.5,{pick:4});BL[55]=def('熱ダケ',58,.02,{k:'cross',solid:false,op:0,glow:4});BL[56]=def('醸造台',[60,59,51],1,{pick:1,glow:6});BL[57]=def('鍛冶台',[62,61,9],1,{ax:1});BL[58]=def('王の冠',[64,63,54],1.5,{glow:9});
BL[43]=def('宝箱',[46,45,9],.7,{ax:1});BL[44]=def('赤い瓦',47,.8,{pick:1});BL[45]=def('苔むした丸石',48,1.2,{pick:1});BL[46]=def('湧き出る檻',49,2.5,{pick:1,drop:0,op:1,k:'glass',glow:3});
for(let i=0;i<12;i++)BL[30+i]=def(['小麦','ニンジン','ジャガイモ'][i>>2],i<4?34+i:i<11?38+(i&3):42,.02,{k:'crop',solid:false,op:0,drop:0});
export const DIR=[[0,-1],[1,0],[0,1],[-1,0]],isBed=b=>b>=59&&b<67;for(let i=0;i<8;i++)BL[59+i]=def('ベッド',[i<4?65:66,65,9],.5,{k:'bed',op:0,drop:189});BL[67]=def('羊毛',66,.6);
BL[68]=def('柵',9,.9,{ax:1,k:'fence',op:0});for(let i=0;i<4;i++)BL[69+i]=def('柵の門',9,.9,{ax:1,k:'fence',op:0,drop:69,solid:i<2});
BL[73]=def('虚空岩',67,1,{pick:1});BL[74]=def('星の台座',[68,69,67],1e9,{drop:0});BL[75]=def('光る台座',[70,69,67],1e9,{drop:0,glow:9});BL[76]=def('虚空の門',71,1e9,{k:'glass',solid:false,op:0,glow:12,drop:0});BL[77]=def('星灯',72,.5,{glow:15});BL[78]=def('竜の星',73,1.5,{glow:11});
BL[21]=def('桃色の葉',24,.2,{op:1,k:'leaf',drop:0});

export const thin=b=>{const k=BL[b].k;return k==='cross'||k==='torch'||k==='crop'};
export const Wl=new Uint8Array(W*W*H),V=new Uint8Array(W*W*H),Ls=new Uint8Array(W*W*H),Lb=new Uint8Array(W*W*H);
export const id=(x,y,z)=>(y*W+z)*W+x;
export const inW=(x,y,z)=>x>=0&&z>=0&&y>=0&&x<W&&z<W&&y<H;
export const St={stage:9,seed:7,old:false,dim:0,gen:4};export const HM=new Int16Array(W*W);
export function get(x,y,z){if(inW(x,y,z))return V[id(x,y,z)];if(St.dim)return St.dim===1?B.ASH:0;return St.stage>1&&y<=SEA&&y>=0?B.WATER:0}
export const solid=(x,y,z)=>{if((x<0||z<0||x>=W||z>=W)&&St.stage>1)return true;return BL[get(x,y,z)].solid};

// ---- ノイズ
export const h3=(x,y,z)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177)^Math.imul(St.seed,1440662683);h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>16)>>>0)/4294967296};
const sm=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
export function n3(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=sm(x-X),v=sm(y-Y),w=sm(z-Z);
 const f=(j,k)=>mix(h3(X,Y+j,Z+k),h3(X+1,Y+j,Z+k),u);return mix(mix(f(0,0),f(1,0),v),mix(f(0,1),f(1,1),v),w)*2-1}
const n2=(x,z,s=0)=>n3(x,s+.5,z);
const fbm=(x,z,s)=>{let a=1,r=0,t=0;for(let i=0;i<4;i++){r+=a*n2(x,z,s+i*9);t+=a;a*=.5;x*=2.03;z*=2.03}return r/t};
export const heightAt=(x,z)=>x>=0&&z>=0&&x<W&&z<W?HM[z*W+x]:SEA-9;
// old: 前の版の小さい島（128×128）を中央にそのまま作る
function rawH(x,z){const o=St.old?64:0,R=St.old?64:W/2;x-=o;z-=o;
 if(St.stage<2)return x<0||z<0||x>127||z>127?-1:SEA;
 const d=Math.hypot(x-R,z-R)/R,e=d+n2(x*.05,z*.05,70)*.16;
 const mask=1-sm(Math.min(1,Math.max(0,(e-.5)/.45)));
 const ridge=1-Math.abs(fbm(x*.021,z*.021,3));
 const mt=Math.pow(Math.max(0,ridge-.42)/.58,2.1)*30*sm(Math.min(1,Math.max(0,fbm(x*.013,z*.013,40)*2.2+.75)));
 const cen=sm(Math.min(1,Math.max(0,(Math.hypot(x-R,z-R-12)-9)/18)));
 return Math.min(H-9,Math.round(SEA-9+mask*(13+fbm(x*.04,z*.04,11)*4.5+mt*cen)))}
export function generate(){
 if(St.dim){St.dim===2?genVoid():genNether();return}
 V.fill(0);Wl.fill(0);const s=St.stage,hs=HM,O=St.old?64:0,CZ=W/2+12;for(let z=0;z<W;z++)for(let x=0;x<W;x++)hs[z*W+x]=rawH(x,z);pick();
 for(let z=0;z<W;z++)for(let x=0;x<W;x++){
  const h=hs[z*W+x];if(h<0)continue;const ox=x-O,oz=z-O;
  for(let y=0;y<=Math.max(h,s>1?SEA:0);y++){let b;
   if(y>h)b=B.WATER;else if(y===0)b=B.BED;else if(y<h-3)b=B.STONE;
   else if(s>1&&h<=SEA+1)b=s>=3&&n2(ox*.09,oz*.09,200)>.3?B.GRAVEL:B.SAND;else if(s>1&&h>40)b=y===h?B.SNOW:B.STONE;else if(s>1&&h>35)b=B.STONE;else b=y===h?B.GRASS:B.DIRT;
   if(s>=3&&b!==B.WATER&&y>1){
    const open=h>SEA+3||y<h-4;
    if(open&&Math.abs(n3(ox*.06,y*.09,oz*.06))<.085&&Math.abs(n3(ox*.06+50,y*.09,oz*.06+50))<.1)b=0;
    else if(b===B.STONE){const q=h3(ox>>1,(y>>1)+500,oz>>1),r=h3(ox,y+900,oz);
     if(h3(ox>>2,(y>>2)+1500,oz>>2)<.018)b=B.GRAVEL;else if(q<.03&&r<.75)b=B.COAL;else if(q>.978&&y<32&&r<.7)b=B.IRON;else if(q>.03&&q<.043&&y<16&&r<.7)b=B.CRYS}}
   V[id(x,y,z)]=b}}
 build();if(!St.old)altar();if(s>=19&&!St.old&&St.gen>=3){for(let i=W*W;i<W*W*8;i++)if(!V[i])V[i]=B.LAVA;ponds()}
 if(s>=3)for(let z=O+3;z<W-O-3;z++)for(let x=O+3;x<W-O-3;x++){const h=hs[z*W+x];if(V[id(x,h,z)]!==B.GRASS)continue;
  const r=h3(x-O,7777,z-O),dens=.012+.03*Math.max(0,n2((x-O)*.05,(z-O)*.05,90)),mid=Math.hypot(x-W/2,z-CZ)<4||taken(x,z);
  if(!mid&&r<dens&&V[id(x-1,h+1,z)]!==B.LOG&&V[id(x,h+1,z-1)]!==B.LOG)tree(x,h+1,z,O);
  else if(!V[id(x,h+1,z)]){if(r>.985)V[id(x,h+1,z)]=B.FLOWER;else if(r>.9)V[id(x,h+1,z)]=B.TALL}}
}
function tree(x,y,z,O){const t=4+Math.floor(h3(x-O,31,z-O)*3),leaf=n2((x-O)*.03,(z-O)*.03,120)>.12?B.PINK:B.LEAF;
 for(let dy=t-2;dy<=t+2;dy++){const R=dy>=t+2?1:dy===t-2?2:dy>t?1.6:2.5;for(let i=-3;i<=3;i++)for(let k=-3;k<=3;k++){
  if(i*i+k*k>R*R+.3||(i*i+k*k>R*R-1&&h3(x-O+i,y+dy,z-O+k)<.25))continue;const p=id(x+i,y+dy,z+k);if(inW(x+i,y+dy,z+k)&&(!V[p]||V[p]===B.TALL))V[p]=leaf}}
 for(let i=0;i<=t;i++)V[id(x,y+i,z)]=B.LOG}

// ---- 光（空の光と、たいまつの光を別々に広げる）
const Q=new Int32Array(1<<21),QM=Q.length-1;
export function relight(x0=-1e9,x1=W-1,z0=0,z1=W-1){
 const full=x0===-1e9;x0=Math.max(0,x0);z0=Math.max(0,z0);x1=Math.min(W-1,x1);z1=Math.min(W-1,z1);
 const nx=x1-x0+1,old=new Uint8Array(nx*(z1-z0+1)*H);let o=0;
 for(let y=0;y<H;y++)for(let z=z0;z<=z1;z++)for(let p=id(x0,y,z),e=p+nx;p<e;p++){old[o++]=Ls[p]<<4|Lb[p];Ls[p]=0;Lb[p]=0}
 for(const L of[Ls,Lb]){let a=0,b=0;
  for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
   if(L===Ls){let l=15;for(let y=H-1;y>=0;y--){const p=id(x,y,z);l-=BL[V[p]].op;if(l<=0)break;L[p]=l}}
   else for(let y=0;y<H;y++){const p=id(x,y,z),g=BL[V[p]].glow;if(g){L[p]=g;Q[b++&QM]=p}}}
  if(L===Ls)for(let y=1;y<H;y++)for(let z=z0;z<=z1;z++)for(let x=x0,p=id(x0,y,z);x<=x1;x++,p++){const l=L[p]-1;if(l>0&&(x>x0&&L[p-1]<l&&BL[V[p-1]].op<16||x<x1&&L[p+1]<l&&BL[V[p+1]].op<16||z>z0&&L[p-W]<l&&BL[V[p-W]].op<16||z<z1&&L[p+W]<l&&BL[V[p+W]].op<16||L[p-W*W]<l&&BL[V[p-W*W]].op<16))Q[b++&QM]=p}
  const edge=(x,z)=>{if(x<0||z<0||x>=W||z>=W)return;for(let y=0;y<H;y++){const p=id(x,y,z);if(L[p]>1)Q[b++&QM]=p}};
  for(let x=x0;x<=x1;x++){edge(x,z0-1);edge(x,z1+1)}for(let z=z0;z<=z1;z++){edge(x0-1,z);edge(x1+1,z)}
  while(a<b){const p=Q[a++&QM],l=L[p];if(l<2)continue;const x=p%W,z=(p/W|0)%W,y=p/(W*W)|0;
   for(let d=0;d<6;d++){const X=x+(d===0)-(d===1),Z=z+(d===2)-(d===3),Y=y+(d===4)-(d===5);
    if(X<x0||X>x1||Z<z0||Z>z1||Y<0||Y>=H)continue;const q=id(X,Y,Z),m=l-1-BL[V[q]].op;if(m>L[q]){L[q]=m;Q[b++&QM]=q}}}}
 const dirty=new Set();if(full)return dirty;o=0;
 for(let y=0;y<H;y++)for(let z=z0;z<=z1;z++)for(let x=x0,p=id(x0,y,z);x<=x1;x++,p++)if(old[o++]!==(Ls[p]<<4|Lb[p]))touch(dirty,x,z);
 return dirty}
export function touch(s,x,z){for(const i of[-1,1])for(const k of[-1,1]){const a=(x+i)>>4,b=(z+k)>>4;if(a>=0&&b>=0&&a<N&&b<N)s.add(b*N+a)}}

// 水面の高さ：0=水源 1〜7=流れ 9=落ちている水
export const wh=(x,y,z,F=5)=>{const l=inW(x,y,z)?Wl[id(x,y,z)]:0;return get(x,y+1,z)===F?1:l===0||l===9?.86:.86*(8-l)/8+.03};
function wc(x,y,z,F){let s=0,n=0;for(let i=-1;i<1;i++)for(let k=-1;k<1;k++){const X=x+i,Z=z+k,b=get(X,y,Z);if(b===F){const h=wh(X,y,Z,F);if(h===1)return 1;const w=h>.85?10:1;s+=h*w;n+=w}else if(!BL[b].solid)n++}return n?s/n:.86}
// ---- メッシュ
const F=[[[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],.84],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],.74],
[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],1],[[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],.52],
[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],.92],[[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],.66]];
const UV=[[0,0],[1,0],[1,1],[0,1]];
class Buf{constructor(){this.p=[];this.u=[];this.d=[];this.i=[]}
 quad(c,uv,layer,sky,blk,sh,flip){const n=this.p.length/3;for(let k=0;k<4;k++){this.p.push(c[k][0],c[k][1],c[k][2]);this.u.push(uv[k][0],uv[k][1]);this.d.push(layer,sky[k]??sky,blk[k]??blk,sh[k]??sh)}
  flip?this.i.push(n+1,n+2,n+3,n+1,n+3,n):this.i.push(n,n+1,n+2,n,n+2,n+3)}}
const opaque=b=>BL[b].op>=16;
const lt=(L,x,y,z)=>y>=H?(L===Ls?15:0):y<0?0:x<0||z<0||x>=W||z>=W?(L===Ls?15:0):L[id(x,y,z)];
export function meshChunk(ci){const cx=ci%N*C,cz=(ci/N|0)*C,a=new Buf(),w=new Buf();
 for(let y=0;y<H;y++)for(let z=cz;z<cz+C;z++)for(let x=cx;x<cx+C;x++){const b=V[id(x,y,z)];if(!b)continue;const d=BL[b];
  if(d.k==='cross'||d.k==='torch'||d.k==='crop'){const s=lt(Ls,x,y,z),l=lt(Lb,x,y,z);
   if(d.k==='crop')for(const v of[.25,.75])for(const f of[0,1]){const A=f?[1,0]:[0,1],y0=y-.06;a.quad([[x+A[0],y0,z+v],[x+A[1],y0,z+v],[x+A[1],y0+1,z+v],[x+A[0],y0+1,z+v]],UV,d.tex[0],s,l,.96);a.quad([[x+v,y0,z+A[0]],[x+v,y0,z+A[1]],[x+v,y0+1,z+A[1]],[x+v,y0+1,z+A[0]]],UV,d.tex[0],s,l,.86)}
   else if(d.k==='cross'){const j=(h3(x,5,z)-.5)*.3,m=(h3(x,6,z)-.5)*.3;for(const[p,q]of[[[.1,.1],[.9,.9]],[[.9,.9],[.1,.1]],[[.1,.9],[.9,.1]],[[.9,.1],[.1,.9]]])
     a.quad([[x+p[0]+j,y,z+p[1]+m],[x+q[0]+j,y,z+q[1]+m],[x+q[0]+j,y+.9,z+q[1]+m],[x+p[0]+j,y+.9,z+p[1]+m]],UV,d.tex[0],s,l,1)}
   else boxAt(a,x+.43,y,z+.43,.14,.66,.14,d.tex[0],s,l,[[.43,0],[.57,0],[.57,.66],[.43,.66]],[[.43,.52],[.57,.52],[.57,.66],[.43,.66]]);
   continue}
  if(b===50){const g=q=>q===50||q===48,U=g(get(x,y+1,z))&&g(get(x,y-1,z)),ax=U&&g(get(x-1,y,z))&&g(get(x+1,y,z))?0:U&&g(get(x,y,z-1))&&g(get(x,y,z+1))?2:-1; // うすい膜
   if(ax>=0){for(const f of ax?[0,1]:[4,5])a.quad(F[f][1].map(c=>ax?[x+(c[0]?.62:.38),y+c[1],z+c[2]]:[x+c[0],y+c[1],z+(c[2]?.62:.38)]),UV,d.tex[0]??53,15,15,1);continue}}
  if(b===76){for(const f of[2,3])a.quad(F[f][1].map(c=>[x+c[0],y+.72,z+c[2]]),UV,71,15,15,1);continue}
  if(d.k==='bed'){const s=lt(Ls,x,y+1,z),l=lt(Lb,x,y+1,z),hd=b>=63,[dx,dz]=DIR[(b-59)&3],e=hd?1:-1,X=dx*e,Z=dz*e;boxAt(a,x,y+.16,z,1,.16,1,9,s,l,UV,UV);boxAt(a,x+.03,y+.32,z+.03,.94,.24,.94,hd?66:65,s,l,UV,UV);
   for(const k of[-1,1]){const lx=X?(X>0?.84:0):(k>0?.84:0),lz=Z?(Z>0?.84:0):(k>0?.84:0);boxAt(a,x+lx,y,z+lz,.16,.16,.16,6,s,l,UV,UV)}
   if(hd){boxAt(a,x+.5+X*.2-(X?.2:.36),y+.56,z+.5+Z*.2-(Z?.2:.36),X?.4:.72,.1,Z?.4:.72,66,s,l,UV,UV);boxAt(a,x+(X>0?.9:0),y+.16,z+(Z>0?.9:0),X?.1:1,.72,Z?.1:1,9,s,l,UV,UV)}continue}
  if(d.k==='fence'){const s=lt(Ls,x,y,z),l=lt(Lb,x,y,z),j=(X,Z)=>{const q=get(X,y,Z);return BL[q].k==='fence'||opaque(q)};for(const e of fenceB(b,[j(x+1,z),j(x-1,z),j(x,z+1),j(x,z-1)]))boxAt(a,x+e[0],y+e[1],z+e[2],e[3],e[4],e[5],9,s,l,[[0,0],[Math.max(e[3],e[5]),0],[Math.max(e[3],e[5]),e[4]],[0,e[4]]],[[0,0],[e[3],0],[e[3],e[5]],[0,e[5]]]);continue}
  if(d.k==='water'){const top=get(x,y+1,z)!==b,Bf=b===5?w:a,hc=top?[wc(x,y,z,b),wc(x+1,y,z,b),wc(x,y,z+1,b),wc(x+1,y,z+1,b)]:[1,1,1,1];
   for(let f=0;f<6;f++){const[n,cs]=F[f],o=get(x+n[0],y+n[1],z+n[2]);if(o===b||opaque(o)||(f===2&&!top))continue;
    if(f!==2&&(x+n[0]<0||z+n[2]<0||x+n[0]>=W||z+n[2]>=W))continue;
    Bf.quad(cs.map(c=>[x+c[0],y+(c[1]?hc[c[0]+c[2]*2]:0),z+c[2]]),UV,d.tex[0],lt(Ls,x,y+1,z),lt(Lb,x,y+1,z),f===2?1:.8)}continue}
  for(let f=0;f<6;f++){const[n,cs,sh]=F[f],X=x+n[0],Y=y+n[1],Z=z+n[2];if(Y<0)continue;const o=get(X,Y,Z);if(opaque(o)||(o===b&&d.k!=='cube'))continue;
   const S=[],L=[],A=[];const ax=n[0]?0:n[1]?1:2,t1=(ax+1)%3,t2=(ax+2)%3;
   for(const c of cs){const e1=[0,0,0],e2=[0,0,0];e1[t1]=c[t1]?1:-1;e2[t2]=c[t2]?1:-1;
    const o1=opaque(get(X+e1[0],Y+e1[1],Z+e1[2])),o2=opaque(get(X+e2[0],Y+e2[1],Z+e2[2])),ex=X+e1[0]+e2[0],ey=Y+e1[1]+e2[1],ez=Z+e1[2]+e2[2],o3=opaque(get(ex,ey,ez));
    let s=lt(Ls,X,Y,Z),l=lt(Lb,X,Y,Z),k=1;if(!o1){s+=lt(Ls,X+e1[0],Y+e1[1],Z+e1[2]);l+=lt(Lb,X+e1[0],Y+e1[1],Z+e1[2]);k++}
    if(!o2){s+=lt(Ls,X+e2[0],Y+e2[1],Z+e2[2]);l+=lt(Lb,X+e2[0],Y+e2[1],Z+e2[2]);k++}if(!o3&&!(o1&&o2)){s+=lt(Ls,ex,ey,ez);l+=lt(Lb,ex,ey,ez);k++}
    S.push(s/k);L.push(l/k);A.push(sh*[1,.8,.64,.5][o1&&o2?3:o1+o2+o3])}
   a.quad(cs.map(c=>[x+c[0],y+c[1],z+c[2]]),UV,d.tex[f===2?0:f===3?2:1],S,L,A,A[0]+A[2]<A[1]+A[3])}}
 return[a,w]}
// 柵の部品。68=柵 69/70=閉じた門（x向き/z向き） 71/72=開いた門
export function fenceB(b,n){if(b===68){const o=[[.375,0,.375,.25,1,.25]],[E,W2,S2,N2]=n;for(const y of[.38,.72]){if(E)o.push([.625,y,.44,.375,.15,.12]);if(W2)o.push([0,y,.44,.375,.15,.12]);if(S2)o.push([.44,y,.625,.12,.15,.375]);if(N2)o.push([.44,y,0,.12,.15,.375])}return o}
 const z=(b-69)&1,op=b>70,o=[[0,.3,.42,.14,.7,.16],[.86,.3,.42,.14,.7,.16]];if(!op)for(const y of[.4,.74])o.push([.14,y,.45,.72,.14,.1]);if(!op)o.push([.44,.5,.45,.12,.28,.1]);else for(const y of[.4,.74])for(const x of[.02,.88])o.push([x,y,.58,.1,.14,.42]);return z?o.map(([a,y,c,w,h,d])=>[c,y,a,d,h,w]):o}
function boxAt(a,x,y,z,w,h,d,layer,s,l,uvS,uvT){for(let f=0;f<6;f++){const[,cs,sh]=F[f];a.quad(cs.map(c=>[x+c[0]*w,y+c[1]*h,z+c[2]*d]),f===2||f===3?uvT:uvS,layer,s,l,sh)}}
export function cubeBuf(b,size=1){const a=new Buf(),t=BL[b].tex;if(BL[b].k==='cross')for(const r of[0,1])a.quad([[-size/2,-size/2,0],[size/2,-size/2,0],[size/2,size/2,0],[-size/2,size/2,0]].map(p=>r?[-p[0],p[1],0]:p),UV,t[0],15,0,1);
 else if(BL[b].k==='torch')boxAt(a,-.07*size,-.33*size,-.07*size,.14*size,.66*size,.14*size,t[0],15,0,[[.43,0],[.57,0],[.57,.66],[.43,.66]],[[.43,.52],[.57,.52],[.57,.66],[.43,.66]]);
 else if(BL[b].k==='fence')for(const e of fenceB(b,[1,1,0,0]))boxAt(a,(e[0]-.5)*size,(e[1]-.5)*size,(e[2]-.5)*size,e[3]*size,e[4]*size,e[5]*size,9,15,0,UV,UV);
 else for(let f=0;f<6;f++)a.quad(F[f][1].map(c=>c.map(v=>(v-.5)*size)),UV,t[f===2?0:f===3?2:1],15,0,F[f][2]);return a}
export {Buf,F};
