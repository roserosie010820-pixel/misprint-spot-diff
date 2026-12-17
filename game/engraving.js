'use strict';
// Hand-drawn printing blocks. Coordinates are in the 720 by 530 plate, independent of screen size.
const W=720,H=530, ink='#172f32', ivory='#fff0c4', brass='#e7a538', coral='#c74d31', jade='#197b72';
let pen;
function draw(fill,edge,width=1,p){
 if(fill){pen.fillStyle=fill;p?pen.fill(p):pen.fill()}
 if(edge){pen.strokeStyle=edge;pen.lineWidth=width;p?pen.stroke(p):pen.stroke()}
}
function path(d,fill,edge=ink,w=1.6){draw(fill,edge,w,new Path2D(d))}
function line(d,c=ink,w=1.4){path(d,null,c,w)}
function oval(x,y,rx,ry,c,e,w=1,theta=0){pen.beginPath();pen.ellipse(x,y,rx,ry,theta,0,Math.PI*2);draw(c,e,w)}
function dot(x,y,r,c,e,w){oval(x,y,r,r,c,e,w)}
function at(x,y,s,a,fn,flip=1){pen.save();pen.translate(x,y);pen.rotate(a);pen.scale(s*flip,s);fn();pen.restore()}
function shade(x,y,u,v,...colors){const g=pen.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
function grainSeed(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function star(x,y,r,c,n=4){pen.beginPath();for(let i=0;i<n*2;i++){const a=Math.PI*i/n,R=i%2?r*.32:r;pen.lineTo(x+Math.sin(a)*R,y-Math.cos(a)*R)}pen.closePath();draw(c)}
function shadow(fn){pen.save();pen.shadowColor='#331a093a';pen.shadowOffsetY=6;pen.shadowOffsetX=2;pen.shadowBlur=9;fn();pen.restore()}
function leaf(x,y,s,a,colors=['#23493b','#628158','#c1b977'],flip=1){at(x,y,s,a,()=>{
 const shape='M0 0Q-28 -18 -7 -52L4 -72C3 -50 35 -34 0 0Z';path(shape,shade(-18,0,15,0,...colors),'#223c32',1.3);
 path('M0 0Q-5 -32 4 -72C3 -50 35 -34 0 0Z','#fff5bf22',null);line('M0 2Q-4 -27 3 -65','#eef4bd',1.1);
 for(let i=0;i<9;i++){const y=-7-i*5.8,w=4+10*Math.sin(i*.34);line(`M-1 ${y}l${w} -10 M-1 ${y}l${-w*.84} -9`,'#162b288c',.9)}
},flip)}
function sprig(x,y,s,a,type=0,flip=1){at(x,y,s,a,()=>{
 const tone=[['#16413a','#497568','#9aaf74'],['#424429','#a57c39','#f9cf69'],['#10394a','#286782','#6db3a1'],['#682f2a','#b54932','#f38b41']][type];
 line('M0 0 Q-10 -91 34 -178',tone[0],3.2);
 for(let j=0;j<7;j++){const t=j/7,u=34*t*t-18*t*(1-t);for(const k of [-1,1])leaf(u,-176*t-5,1.03-.065*j,k*(1.27-.1*j)+.12,tone,k)}leaf(27,-160,.73,.52,tone);
},flip)}
function flower(x,y,s,c=coral,n=8){at(x,y,s,.3,()=>{
 for(let j=0;j<n;j++)at(0,0,1,j*Math.PI*2/n,()=>{path('M0 1Q-21 -21 -12 -35Q-8 -42 0 -37Q9 -42 13 -30Q14 -14 0 1',shade(0,-36,0,-1,c,'#fcac52','#77251c'),'#713825',1.1);for(let i=-1;i<=1;i++)line(`M0 -7Q${i*6} -19 ${i*7} -32`,'#6f260d6b',.9)});
 dot(0,0,11,'#542a1d',ink,1);for(let j=0;j<21;j++)dot(Math.cos(j*2.4)*Math.sqrt(j)*2.1,Math.sin(j*2.4)*Math.sqrt(j)*2.1,1.4,j%2?ivory:brass)
})}
function berries(x,y,s,a){at(x,y,s,a,()=>{for(let i=0;i<5;i++){let l=(i-2)*12,m=-23-13*Math.sin(i*2.5);line(`M0 3L${l} ${m}`,ink,1.8);dot(l,m,8,shade(l,m-9,l,m+8,'#fea644','#bf3423','#641a20'),ink);dot(l-3,m-3,1.8,ivory);star(l,m+4,3,ink)}})}
function winged(x,y,s,a,palette=0){at(x,y,s,a,()=>{
 const [dark,mid,light,mark]=[['#07384d','#138e9c','#80dec4','#f89b38'],['#732722','#ed6631','#ffcc61','#fcebb8'],['#392645','#875574','#efaa86','#f6ce65'],['#154e3f','#5ba071','#e9df80','#e54f29']][palette];
 for(const k of [-1,1])at(0,0,1,0,()=>{
 const hind='M6 6 Q104 -59 156 19 Q161 46 146 53Q153 73 130 84Q127 103 111 101Q88 125 62 105Q43 112 31 91C31 124 35 157 12 155Q25 127 6 63Z';
 const fore='M4 -3 C37 -83 151 -158 211 -139Q220 -132 208 -113Q215 -94 199 -81Q203 -60 188 -53Q188 -31 168 -28Q168 -8 144 -6Q130 14 111 10Q57 19 5 32Z';
 shadow(()=>{path(hind,ink,ink,3);path(fore,ink,ink,3)});
 path('M6 9 Q88 -38 142 20 Q143 76 99 91 Q62 110 17 66Z',shade(10,10,116,86,light,mid,dark),ink,2);
 for(let i=0;i<8;i++){
  const t=.2+i*.178,dx=32+104*Math.cos(t),dy=4+88*Math.sin(t);
  line(`M12 17 Q46 22 ${dx} ${dy}`,ink,2.8);line(`M17 19 Q46 25 ${dx-2} ${dy-2}`,light,.9);
  oval(dx,dy,5.3,8.1,i%3?mark:light,ink,1.8,t);
 }
 for(let j=0;j<9;j++){const t=j*.235;dot(82+64*Math.cos(t),28+77*Math.sin(t),2.65,ivory)}
 for(let r=0;r<2;r++){const xx=50+54*r,yy=56-18*r;dot(xx,yy,17-r*5,ink,light,2);dot(xx,yy,12-r*4,mark);dot(xx,yy,7-r*2,dark);dot(xx-2,yy-2,2.4,ivory)}
 path(fore,shade(11,26,150,-110,light,mid,dark,ink),ink,4);
 path('M12 -5Q60 -86 185 -132Q166 -118 151 -95Q105 -30 114 -5Q73 10 10 25Z',shade(20,0,148,-110,dark,mid,light,mid),ink,1.6);
 line('M13 7Q43 -48 88 -54L108 -29L80 -10Z M88 -54 L140 -107 M80 -10 L105 1 M88 -54 Q108 -51 132 -80 M108 -29 L122 -51',ink,3.1);
 for(let j=0;j<8;j++){
  const u=198-6.9*j,v=-124+j*17.1;
  oval(u-15,v+2,4.8,10,j===1||j===4?mark:ivory,ink,1.5,1.06-j*.055);
  dot(u-1,v+1,3.1,light);line(`M16 14 Q${56+j*4} ${-79+j*12} ${u-28} ${v+3}`,'#152e3555',.85)
 }
 for(let i=0;i<16;i++)line(`M14 ${i*.9} Q${64+i*2} ${-50+i*3} ${82+i*2} ${-61+i*4}`,light+'77',.75);
 line('M1 -20 Q17 -83 38 -93',ink,2);oval(38,-93,2.4,6,ink,null,1,.84);
 },k);
 oval(0,33,7.5,59,ink);for(let i=0;i<12;i++)oval(0,25+5*i,6.4-i*.22,2,i%3?dark:brass);oval(0,1,12,24,ink);oval(-3,0,5,19,mid);dot(0,-24,8,ink);dot(-4,-26,2.5,ivory);
})}
function scarab(x,y,s,a,c=0){at(x,y,s,a,()=>{
 const paint=[['#984320','#ffaa37','#fff281'],['#0c4148','#1c9b79','#b5e85f'],['#742121','#dd3e21','#ff9a35'],['#263552','#5b6aa7','#ea91ac']][c];
 for(const k of [-1,1])at(0,0,1,0,()=>{line('M4 -20L19 -40L29 -46M19 -16L34 -38L31 -53M17 -1L36 -13L45 1M21 8L37 14L38 35L45 41',ink,3);dot(29,-46,3,ink);for(let n=0;n<4;n++)line(`M37 ${18+n*4}l6 4`,ink,1)},k);
 shadow(()=>{oval(0,2,28,40,ink);oval(0,-33,14,13,ink)});
 for(let k of [-1,1])at(0,0,1,0,()=>{path('M1 -14Q22 -19 25 -3Q31 24 6 38L1 37Z',shade(1,-15,29,29,...paint,paint[0]),ink,2);for(let j=0;j<4;j++)line(`M${4+j*4} -8Q${10+j*5} 5 ${4+j*3} ${32-j*3}`,'#1b292799',1);dot(11,-36,3,brass)},k);
 path('M-25 -14Q-16 -41 0 -33Q19 -39 25 -14Q0 -20 -25 -14',shade(-18,-24,24,-24,...paint,ink),ink,2);dot(0,-25,4,ink)
})}
