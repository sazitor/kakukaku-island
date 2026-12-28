// 絵はすべてここでドットから描いている
export const T=16;let sd=1;const R=()=>{sd=Math.imul(sd^sd>>>15,2246822519)+1013904223|0;return((sd^sd>>>13)>>>0)/4294967296};
const cv=()=>{const c=document.createElement('canvas');c.width=c.height=T;return c};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function tile(seed,fn){sd=seed*7919+3;const c=cv(),g=c.getContext('2d'),px=(x,y,col,a=1)=>{if(x<0||y<0||x>15||y>15)return;g.globalAlpha=a;g.fillStyle=col;g.fillRect(x,y,1,1);g.globalAlpha=1};fn(px,g);return c}
const noise=(px,pal,y0=0,y1=16)=>{for(let y=y0;y<y1;y++)for(let x=0;x<16;x++)px(x,y,pal[Math.floor(R()*R()*pal.length*1.25)%pal.length])};
const G=['#6cc48a','#5fb880','#7bd096','#52a874'],D=['#a5704f','#976445','#b27d5a','#875839'],S=['#9aa3b5','#8e97aa','#a7afc0','#7f889c'];
const blobs=(px,cols,n)=>{for(let i=0;i<n;i++){const x=1+Math.floor(R()*13),y=1+Math.floor(R()*13);for(const[a,b,c]of[[0,0,1],[1,0,0],[0,1,0],[1,1,2],[2,1,2],[1,-1,1]])px(x+a,y+b,cols[c])}};
const stone=px=>{noise(px,S);for(let i=0;i<5;i++){const x=Math.floor(R()*12),y=Math.floor(R()*15),l=2+Math.floor(R()*4);for(let k=0;k<l;k++){px(x+k,y,'#6f788d');px(x+k,y+1,'#b4bccb')}}};
const leaf=(a,b,c,d)=>px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const r=R();if(r>.13)px(x,y,r<.42?a:r<.75?b:r<.93?c:d)}};
const side=(top,edge)=>px=>{noise(px,D);for(let x=0;x<16;x++){const h=3+Math.floor(R()*3);for(let y=0;y<h;y++)px(x,y,top[Math.floor(R()*top.length)]);px(x,h,edge)}};
const farm=(c,l)=>px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,y%4===0?l:y%4===1?c[1]:c[Math.floor(R()*3)])};
const wheat=(h,c,ear)=>px=>{for(let i=0;i<7;i++){const x=1+i*2+(i>3?1:0),t=h-Math.floor(R()*3);for(let y=0;y<t;y++)px(x,15-y,c[(y+i)%2]);if(ear)for(let y=0;y<6;y++){px(x,15-t+y,'#ffd96b');px(x+(y%2?1:-1),15-t+y,'#c98f2c')}}};
const root=(h,a,b)=>px=>{for(const x of[3,8,12]){for(let y=0;y<h;y++){px(x,15-y,'#3f9a72');if(y>1){px(x-1-(y%3===0),15-y,'#6cc48a');px(x+1+(y%3===1),15-y,'#52a874')}}if(a)for(let y=0;y<4;y++)for(let i=-1;i<2;i++)px(x+i,15-y,y<1&&i?'#0000':i>0?b:a)}};
export const tiles=[
px=>{noise(px,G);for(let i=0;i<9;i++){const x=Math.floor(R()*16),y=Math.floor(R()*15);px(x,y,'#93e0a5');px(x,y+1,'#4a9c6b')}},
side(G,'#74492f'),px=>{noise(px,D);for(let i=0;i<6;i++)px(Math.floor(R()*16),Math.floor(R()*16),'#c99a77')},
stone,px=>{noise(px,['#f2dcae','#ecd39f','#f8e6bf','#e2c68e'])},px=>noise(px,['#3f9fd0','#4aa9d8','#3896c8']),
px=>{for(let x=0;x<16;x++){const c=['#8a5a45','#7a4d3b','#9a6950','#6c4233'][Math.floor(R()*4)];for(let y=0;y<16;y++)px(x,y,R()<.12?'#5d382b':c)}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));px(x,y,d>7?'#7a4d3b':Math.floor(d)%2?'#dba878':'#c8925f')}},
leaf('#3f9a72','#4cab7f','#368a65','#7fd39c'),
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,y%4===3?'#a9713f':['#dba56b','#d59c60','#e2b07a'][Math.floor(R()*3)]);for(let r=0;r<4;r++)for(let y=0;y<3;y++)px(r%2?4:11,r*4+y,'#a9713f')},
px=>{stone(px);blobs(px,['#3a3f50','#4d5469','#282c3a'],4)},px=>{stone(px);blobs(px,['#e9b48e','#ffd9b8','#c98d66'],4)},
px=>{stone(px);blobs(px,['#5ce1e6','#c8fbff','#2fb1c9'],4)},
px=>{for(let y=5;y<16;y++)for(let x=6;x<10;x++)px(x,y,y<8?(y===5?'#fff6c4':'#ffc44d'):(x===6?'#7a4d3b':'#a9713f'))},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=x<1||y<1||x>14||y>14,d=Math.hypot(x-7.5,y-7.5);px(x,y,e?'#1a1e33':d<3.2?(d<1.6?'#fff0b0':'#ff8a3d'):d<4.6?'#1a1e33':(x+y)%8<4?'#ffc44d':'#2f3550')}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=x<1||y<1||x>14||y>14,d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));px(x,y,e?'#1a1e33':d<2?'#ff8a3d':d<3?'#1a1e33':['#2f3550','#394060'][Math.floor(R()*2)])}},
px=>{noise(px,S);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const o=(y>>3)%2?4:12;if(y%8===7||x===o)px(x,y,'#66708a');else if(y%8===0)px(x,y,'#bcc4d2')}},
px=>{for(let i=0;i<16;i++){for(const[x,y]of[[i,0],[i,15],[0,i],[15,i]])px(x,y,'#d8f4fb')}for(let i=0;i<5;i++){px(3+i,8-i,'#ffffff');px(9+i,13-i,'#ffffff')}},
px=>noise(px,['#3b4054','#4c5269','#2b2f40']),px=>noise(px,['#f7fbff','#ecf4fb','#ffffff']),px=>{stone(px);for(let x=0;x<16;x++){const h=5+Math.floor(R()*4);for(let y=0;y<h;y++)px(x,y,y===h-1?'#c7d6e4':'#f7fbff')}},
px=>{for(let y=8;y<16;y++)px(7,y,'#3f9a72');px(8,12,'#4cab7f');px(9,11,'#4cab7f');for(const[x,y]of[[6,5],[8,5],[7,4],[7,6],[5,4],[9,4],[6,3],[8,3],[6,7],[8,7],[5,6],[9,6]])px(x,y,'#ff9d7a');px(7,5,'#fff0b0')},
px=>{for(const[x,h,l]of[[2,7,-1],[5,10,0],[7,12,1],[10,9,0],[13,7,1]])for(let y=0;y<h;y++)px(x+(y>h*.6?l:0),15-y,y>h-3?'#93e0a5':'#52a874')},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));px(x,y,d>7?'#5d382b':d>6?'#a9713f':R()<.4?'#c8fbff':'#8ff2f4')}},
leaf('#f5a9c0','#fbbccd','#ea93b0','#ffe0ea'),
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,'#6b748a');for(const[a,b,w,h]of[[0,0,5,4],[6,0,6,5],[13,1,3,5],[1,5,4,5],[6,6,5,4],[12,7,4,4],[0,11,6,4],[7,11,4,5],[12,12,4,3]])for(let y=0;y<h;y++)for(let x=0;x<w;x++)px(a+x,b+y,y===0?'#b4bccb':S[Math.floor(R()*4)])},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=x<1||y<1||x>14||y>14;px(x,y,e?'#6c4233':(x===5||x===10||y===5||y===10)?'#a9713f':['#dba56b','#e2b07a'][Math.floor(R()*2)])}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,y<3?'#6c4233':x<2||x>13?'#8a5a45':y%4===3?'#a9713f':'#d59c60');for(let i=0;i<6;i++){px(4,5+i,'#7a4d3b');px(10+i%2,6+i,'#c3cad8')}for(let i=3;i<7;i++)px(i,5,'#8e97aa')},
px=>{stone(px);for(let y=0;y<16;y++)for(const x of[0,15]){px(x,y,'#66708a');px(y,x,'#66708a')}for(let y=7;y<14;y++)for(let x=3;x<13;x++)px(x,y,y<8?'#66708a':y>11?(R()<.5?'#ff8a3d':'#ffc44d'):'#282c3a');for(let x=4;x<12;x++)px(x,4,'#4d5469')},
px=>{noise(px,['#8f8a95','#a19ca6','#7d7884','#b5b0b8']);for(let i=0;i<9;i++){const x=Math.floor(R()*14),y=Math.floor(R()*14);px(x,y,'#c9c4cc');px(x+1,y,'#c9c4cc');px(x,y+1,'#6a6572');px(x+1,y+1,'#6a6572')}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=x<1||y<1||x>14||y>14,a=Math.abs(x-7.5),b=Math.abs(y-7.5),st=(a<1&&b<6)||(b<1&&a<6)||Math.abs(a-b)<.6&&a<4.6;px(x,y,e?'#ffc44d':a+b<3?'#fff6c4':st?'#ff8a3d':(x+y)%5?'#5b2a6b':'#6d3580')}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=x<1||y<1||x>14||y>14,d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));px(x,y,e?'#ffc44d':d<2?'#fff6c4':d<3?'#ff8a3d':(x+y)%5?'#5b2a6b':'#6d3580')}},
farm(['#a5704f','#976445','#b27d5a'],'#7d5036'),farm(['#6b4632','#5f3d2b','#75503a'],'#452a1d'),
wheat(5,['#6cc48a','#52a874']),wheat(9,['#7bc98a','#5fb06a']),wheat(13,['#b5cf6a','#8fbf62']),wheat(15,['#f0c552','#dba53a'],1),
root(4),root(7),root(9),root(10,'#ff8a3d','#e06f28'),root(10,'#e0b978','#c39a58'),
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,(y===4||y===11)?'#c9483f':['#e9bf52','#dba53a','#f3d06e'][Math.floor(R()*3)])},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5);px(x,y,Math.floor(d+R()*.8)%2?'#e9bf52':'#cf9833')}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,x<1||x>14||y<1||y>14||y===6?'#4e2f22':y<6?'#b8743f':['#a4642f','#965a2a'][x%5===0?1:0]);for(let y=5;y<10;y++)for(let x=6;x<10;x++)px(x,y,x===6||x===9||y===9?'#b8892c':'#ffd45e')},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,x<1||x>14||y<1||y>14?'#4e2f22':(x===3||x===12)?'#ffc44d':y%5===4?'#965a2a':'#b8743f')},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const o=(y>>2)%2?4:0,e=(x+o)%8;px(x,y,y%4===3?'#8f3230':e===0?'#a53d38':e<3?'#e0685c':['#cf5149','#d95c52'][Math.floor(R()*2)])}},
px=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,'#5d6679');for(const[a,b,w,h]of[[0,0,5,4],[6,0,6,5],[13,1,3,5],[1,5,4,5],[6,6,5,4],[12,7,4,4],[0,11,6,4],[7,11,4,5],[12,12,4,3]])for(let y=0;y<h;y++)for(let x=0;x<w;x++)px(a+x,b+y,R()<.38?['#4f8a5f','#5f9d6b','#437a55'][Math.floor(R()*3)]:S[Math.floor(R()*4)])},
px=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++)if(i%5===0||j%5===0)px(i,j,(i+j)%3?'#2a3048':'#4b5476');for(let y=6;y<10;y++)for(let x=6;x<10;x++)px(x,y,(x+y)%2?'#b07cff':'#7a4ad6')}].map((f,i)=>tile(i+1,f));
export function arrayData(){const d=new Uint8Array(T*T*4*tiles.length);tiles.forEach((c,i)=>{const s=c.getContext('2d').getImageData(0,0,T,T).data;
 const o=i*T*T*4;let r=0,g=0,b=0,n=0;for(let p=0;p<s.length;p+=4)if(s[p+3]){r+=s[p];g+=s[p+1];b+=s[p+2];n++}
 for(let y=0;y<T;y++)for(let x=0;x<T;x++){const a=(y*T+x)*4,q=o+((T-1-y)*T+x)*4,v=s[a+3];d[q]=v?s[a]:r/n;d[q+1]=v?s[a+1]:g/n;d[q+2]=v?s[a+2]:b/n;d[q+3]=v}});return d}
// ---- 道具のドット絵（1文字=1ドット）
const P={h:'#8a5a45',H:'#b27d5a',w:'#dba56b',W:'#f0c894',s:'#8e97aa',S:'#c3cad8',c:'#2fb1c9',C:'#a8f6fa',k:'#3a3f50',K:'#626a82',i:'#c98d66',I:'#ffd9b8',g:'#e9b44c',Z:'#f4f8ff',G:'#8ff5b0',n:'#2fbf71',m:'#1c8a52',v:'#3f9a72',V:'#7bd096',y:'#dba53a',Y:'#ffd96b',b:'#8a5a3a',N:'#d9985a',o:'#e06f28',O:'#ffa35c',d:'#c39a58',D:'#e0b978',F:'#fff6e6',e:'#d5cdbf'};
const pick=(a,b)=>['....'+b+b+b+b+b+'...','..'+b+a+a+a+a+a+a+b+'..','.........'+a+a+b,'.......Hh.'+a+b,'......Hh..'+a+b,'.....Hh...'+a+b,'....Hh....'+a+'.','...Hh.......','..Hh........','.Hh.........','Hh..........','h...........'];
const sword=(a,b)=>['..........'+b+b,'.........'+b+a+b,'........'+b+a+b+'.','.......'+b+a+b+'..','......'+b+a+b+'...','.....'+b+a+b+'....','.g..'+b+a+b+'.....','.gg'+b+a+b+'......','..gga.......'.replace('a',a),'..hgg.......','.Hh.gg......','Hh..........'];
const axe=(a,b)=>['.....'+b+b+b+'....','....'+b+a+a+a+'h...','...'+b+a+a+a+'Hh...','...'+a+a+a+'Hh....','....'+a+a+'Hha...','.....Hh.....','....Hh......','...Hh.......','..Hh........','.Hh.........','Hh..........','h...........'];
const shov=(a,b)=>['.........'+b+b+b,'........'+b+a+a+b,'.......'+b+a+a+a+b,'.......'+a+a+a+a+'.','......Hh'+a+a+'..','.....Hh.....','....Hh......','...Hh.......','..Hh........','.Hh.........','Hh..........','h...........'];
const hoe=(a,b)=>['....'+b+b+b+b+'....','...'+a+a+a+a+a+'Hh..','...'+a+a+'.HHh...','.......Hh...','......Hh....','.....Hh.....','....Hh......','...Hh.......','..Hh........','.Hh.........','Hh..........','h...........'];
const lump=(a,b)=>['............','............','....'+b+b+a+'.....','...'+b+b+a+a+a+'....','..'+b+b+a+a+a+a+a+'...','..'+b+a+a+b+a+a+a+'...','.'+a+a+a+b+b+a+a+a+a+'..','.'+a+a+a+a+a+a+b+a+a+'..','..'+a+a+a+a+a+a+a+a+'..','...'+a+a+a+a+a+a+'...','............','............'];
export const art={101:lump('k','K'),102:lump('i','I'),103:lump('c','C'),107:['............','............','......kk....','.....kKkk...','....kKKkkk..','...kkKkkkk..','...kkkkkkk..','....kkkkk...','.....kkk....','............','............','............'],150:['............','..SSSS......','.SS..SS.....','.S....S..kk.','.S......kKkk','.S.....kKKkk','.S....kkKkkk','.S....Skkkk.','.SS..SS.kk..','..SSSS......','............','............'],108:['............','............','..SSSSSSSS..','.S........S.','.sSSSSSSSSs.','.sSZSSSSSss.','..sZSSSSss..','..sZSSSSss..','..sSSSSSss..','...sSSSss...','....ssss....','............'],109:['............','............','..SSSSSSSS..','.SCCcCCCccS.','.sSSSSSSSSs.','.sSZSSSSSss.','..sZSSSSss..','..sZSSSSss..','..sSSSSSss..','...sSSSss...','....ssss....','............'],
170:['............','............','....v.......','...vV...v...','........Vv..','..v.........','..Vv...v....','.......vV...','....v.......','....Vv......','............','............'],171:['.......yy...','.....y.yYy..','....yY.yy...','...yYyyY....','....yYyy.y..','.....yYyyY..','....y.yyY...','...y..yy....','..y..y......','.y..y.......','y..y........','............'],
172:['............','............','............','.....bbbbb..','...bbNNNNNb.','..bNNbNNbNNb','.bNNNNbNNbNb','.bNNbNNNNNbb','.bNNNbNNNbb.','..bbbbbbbb..','............','............'],173:['.........VV.','.......V.Vv.','.......VvV..','......oov...','.....oOov...','....oOoo....','...oOoo.....','..oOoo......','.oOoo.......','.ooo........','oo..........','............'],
174:['............','............','.....ddd....','...ddDDDd...','..dDDDdDDd..','..dDdDDDDDd.','.dDDDDDdDDd.','.dDDdDDDDdd.','..dDDDDDdd..','...dddddd...','............','............'],175:['............','............','.....bbb....','...bbddDb...','..bddYYddb..','..bdYYYYddb.','.bddYYYdddb.','.bdddddddbb.','..bbdddbbb..','...bbbbbb...','............','............'],
176:['............','.........FF.','.........FFF','........FFF.','.......FF...','......FF....','.....FF.....','....FF......','..FFF.......','.FFF........','..FF........','............'],177:['............','............','............','............','.....F......','....FFF.....','...FeFFF....','..FFFFeFF...','.FFeFFFFFe..','............','............','............'],
160:hoe('w','W'),161:hoe('s','S'),162:hoe('c','C'),163:hoe('S','Z'),180:['............','.....Gn.....','....GGnn....','...GgGnnm...','...GgGnnm...','...GgGnnm...','...GgGnnm...','...GgGnnm...','....GGnm....','.....nm.....','............','............'],104:['............','.........Hh.','........Hh..','.......Hh...','......Hh....','.....Hh.....','....Hh......','...Hh.......','..Hh........','.Hh.........','............','............'],105:['............','............','............','....SSSSSSS.','...SSSSSSSs.','..SSSSSSSss.','.sssssssss..','.sssssssss..','.ssssssss...','............','............','............'],106:['............','............','............','.....K......','....KkK.....','...KkkkK....','..KkKkkkK...','..kkkkKkkk..','.KkkKkkkkkk.','............','............','............'],113:pick('S','Z'),123:sword('S','Z'),130:axe('w','W'),131:axe('s','S'),132:axe('c','C'),133:axe('S','Z'),140:shov('w','W'),141:shov('s','S'),142:shov('c','C'),143:shov('S','Z'),
110:pick('w','W'),111:pick('s','S'),112:pick('c','C'),120:sword('w','W'),121:sword('s','S'),122:sword('c','C')};
export const artPix=i=>{const o=[];art[i].forEach((r,y)=>[...r].forEach((c,x)=>P[c]&&o.push([x,11-y,P[c]])));return o};
export function icon(it,BL){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 if(it>100){for(const[x,y,k]of artPix(it)){g.fillStyle=k;g.fillRect(x*4,(11-y)*4,4,4)}return c}
 const b=BL[it];if(b.k==='cross'||b.k==='torch'){g.drawImage(tiles[b.tex[0]],b.k==='torch'?-12:0,b.k==='torch'?-22:0,b.k==='torch'?72:48,b.k==='torch'?72:48);return c}
 const f=(t,m,s)=>{g.setTransform(...m);g.drawImage(tiles[t],0,0,16,16);g.globalAlpha=s;g.fillStyle='#1b2036';if(b.k!=='glass')g.fillRect(0,0,16,16);g.globalAlpha=1};
 f(b.tex[0],[1.3,.65,-1.3,.65,24,2.5],0);f(b.tex[1],[1.3,.65,0,1.42,3.2,12.9],.14);f(b.tex[1],[1.3,-.65,0,1.42,24,23.3],.34);return c}
