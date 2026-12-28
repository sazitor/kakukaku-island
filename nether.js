// 灼熱の底：天井のある赤い世界と、焦げた砦
import{W,H,B,V,Wl,St,id,inW,h3,n3,HM}from'./world.js';
export const LS=12,NET={arena:null,fort:null,gate:null},NLOOT=new Map();
const lo=40,hi=216,put=(x,y,z,b,l)=>{if(!inW(x,y,z))return;const i=id(x,y,z);V[i]=b;Wl[i]=0;if(b===B.CHEST)NLOOT.set(i,l||'n0')};
export function genNether(){V.fill(B.ASH);Wl.fill(0);HM.fill(0);NLOOT.clear();
 for(let z=0;z<W;z++)for(let x=0;x<W;x++){V[id(x,0,z)]=B.BED;V[id(x,H-1,z)]=B.BED;if(x<lo||z<lo||x>=hi||z>=hi)continue;
  const e=Math.max(0,1-Math.min(x-lo,z-lo,hi-1-x,hi-1-z)/9),pil=Math.max(0,n3(x*.05,900,z*.05)-.38)*2.6;
  for(let y=1;y<H-1;y++){const v=n3(x*.043,y*.062,z*.043)+.45*n3(x*.1+30,y*.13,z*.1),g=y>30?Math.max(0,(y-43)/9):Math.max(0,(13-y)/8);if(v*.75-.12+g*1.15+e*1.6+pil>.2){const q=h3(x>>1,(y>>1)+700,z>>1),r=h3(x,y+50,z);if(q<.012&&y<24&&r<.6)V[id(x,y,z)]=B.EMBER}
   else V[id(x,y,z)]=y<=LS?B.LAVA:0}}
 // 天井の灯晶と、地面の熱ダケ
 for(let z=lo;z<hi;z++)for(let x=lo;x<hi;x++){for(let y=26;y<H-2;y++)if(!V[id(x,y,z)]&&V[id(x,y+1,z)]===B.ASH&&n3(x*.13,y*.13+400,z*.13)>.45&&h3(x,y,z)<.75){V[id(x,y,z)]=B.GLOWC;if(h3(x,y+9,z)<.4&&!V[id(x,y-1,z)])V[id(x,y-1,z)]=B.GLOWC;break}
  for(let y=LS+1;y<40;y++)if(!V[id(x,y,z)]&&V[id(x,y-1,z)]===B.ASH&&h3(x,y+3,z)<.012){V[id(x,y,z)]=B.SHROOM;break}}
 fort()}
const clear=(x0,x1,y0,y1,z0,z1)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)put(x,y,z,0)};
function fort(){const cx=128,s=h3(1,2,3)<.5?1:-1,gy=24,gz=128+s*34,az=128-s*42; // 門から橋を渡って闘技場へ
 NET.gate=[cx,gy+1,gz];NET.fort={x:cx,y:gy,z:128};NET.arena={x:cx,y:gy,z:az,r:15};
 const z0=Math.min(gz,az),z1=Math.max(gz,az);
 // 門の広場
 for(let i=-6;i<=6;i++)for(let k=-6;k<=6;k++){const r=Math.hypot(i,k);if(r>6.6)continue;clear(cx+i,cx+i,gy+1,gy+8,gz+k,gz+k);put(cx+i,gy,gz+k,r<5.4?B.SCORCH:B.ASH);put(cx+i,gy-1,gz+k,B.ASH)}
 // 橋
 for(let z=z0;z<=z1;z++){if(Math.abs(z-gz)<5||Math.abs(z-az)<14)continue;clear(cx-3,cx+3,gy+1,gy+7,z,z);for(let i=-2;i<=2;i++){put(cx+i,gy,z,B.SCORCH);put(cx+i,gy-1,z,B.SCORCH)}for(const i of[-3,3]){put(cx+i,gy,z,B.SCORCH);put(cx+i,gy+1,z,B.SCORCH);if((z&3)===0)put(cx+i,gy+2,z,B.SCORCH);if(z%12===0)put(cx+i,gy+2,z,B.GLOWC)}
  if(z%10===0)for(let y=gy-2;y>0;y--)for(let i=-2;i<=2;i++)for(const k of[0,1])if(V[id(cx+i,y,z+k)]!==B.BED)put(cx+i,y,z+k,B.SCORCH)}
 // 橋のとちゅうの部屋（左右）
 for(const q of[-1,1]){const x0=cx+q*9,zz=128;clear(Math.min(cx,x0)-0,Math.max(cx,x0),gy+1,gy+3,zz-1,zz+1);for(let i=-5;i<=5;i++)for(let k=-5;k<=5;k++){const e=Math.abs(i)===5||Math.abs(k)===5;for(let y=gy;y<=gy+6;y++)put(x0+i,y,zz+k,y===gy||y===gy+6||e?B.SCORCH:0);if(!e&&(Math.abs(i)===4&&Math.abs(k)===4))put(x0+i,gy+1,zz+k,B.GLOWC)}
  for(let k=-1;k<=1;k++)for(let y=gy+1;y<=gy+3;y++)for(const i of[4,5,6])put(x0-q*i,y,zz+k,0);for(let i=3;i<=6;i++)for(let k=-1;k<=1;k++)put(x0-q*i,gy,zz+k,B.SCORCH);
  put(x0+q*3,gy+1,zz,B.CHEST,q<0?'n0':'n1');for(let k=-3;k<=3;k++)for(const i of[1,2])if(q<0&&Math.abs(k)>0){put(x0-i+1,gy,zz+k,B.ASH);put(x0-i+1,gy+1,zz+k,B.SHROOM)}}
 // 闘技場
 for(let i=-18;i<=18;i++)for(let k=-18;k<=18;k++){const r=Math.hypot(i,k);if(r>17.6)continue;clear(cx+i,cx+i,gy+1,gy+19,az+k,az+k);if(r<16){for(let y=gy;y>gy-3;y--)put(cx+i,y,az+k,(r>14.6||Math.abs(r-7)<.6)?B.OBS:B.SCORCH)}else for(let y=gy;y>LS;y--)put(cx+i,y,az+k,0);if(r>=16)for(let y=LS;y>0;y--)put(cx+i,y,az+k,B.LAVA)}
 for(let a=0;a<8;a++){const t=a*Math.PI/4+Math.PI/8,x=Math.round(cx+Math.cos(t)*13),z=Math.round(az+Math.sin(t)*13);for(let y=1;y<=5+a%3;y++)for(const[p,q]of[[0,0],[1,0],[0,1],[1,1]])put(x+p,gy+y,z+q,y===5+a%3?B.GLOWC:B.SCORCH)}
 const ez=az+s*16;for(let z=Math.min(ez-3,ez+3);z<=Math.max(ez-3,ez+3);z++)for(let i=-2;i<=2;i++){clear(cx+i,cx+i,gy+1,gy+6,z,z);put(cx+i,gy,z,B.SCORCH);put(cx+i,gy-1,z,B.SCORCH)}
 for(let y=gy;y>0;y--)for(let i=-3;i<=3;i++)for(let k=-3;k<=3;k++)if(V[id(cx+i,y,az+k)]===B.LAVA)put(cx+i,y,az+k,B.SCORCH)}
