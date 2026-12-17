'use strict';
function shell(x,y,s,a){at(x,y,s,a,()=>{
 const palette=['#fff0be','#e99562','#b75533','#fff7da'];
 shadow(()=>dot(0,0,58,ivory,ink,2));
 for(let i=0;i<100;i++){
  const angle=.211*i,r=60*Math.exp(-i*.032),v=r*.833;
  at(0,0,1,angle,()=>{path(`M${r} 0 Q${r*.96} ${r*.16} ${v} ${r*.21}L0 0Z`,palette[i%4],'#622b28',.9)})
 }
 line('M56 0C54 -22 33 -25 0 1','#964323',2);dot(0,0,4,ink)
})}
function fish(x,y,s,a,warm=true,flip=1){at(x,y,s,a,()=>{
 const scales=warm?['#812d2d','#ea5732','#ffb747','#fff3b3']:['#133950','#127185','#61c7b6',ivory];
 const fin=shade(-5,-40,0,35,scales[2],scales[1],scales[0]);
 path('M-39 -31 Q-11 -94 49 -57L77 -69L49 -22Z M-34 38Q4 73 64 48L51 24Z',fin,ink,2);
 for(let j=0;j<14;j++)line(`M${j*6-31} -30l${j*.8} ${-14-Math.sin(j*.22)*16}`,scales[0]);
 path('M65 1Q103 -22 117 -48L114 -13L103 3Q106 29 117 44Q95 34 65 1Z',fin,ink,2);
 for(let j=-4;j<=4;j++)line(`M76 0l32 ${j*7}`,scales[0],1);
 let body='M-90 0C-48 -67 24 -64 86 0Q2 98 -90 0Z';shadow(()=>path(body,shade(0,-49,0,46,...scales),ink,2.5));
 pen.save();pen.clip(new Path2D(body));
 for(let j=-4;j<=4;j++)for(let i=0;i<10;i++)line(`M${i*13-38+6*(j%2)} ${j*11-6} q14 4 0 13`,j<1?'#fff4bcaa':'#53212788',1.2);
 for(let i=0;i<3;i++)path(`M${i*31-29} -48q15 22 -2 76q27 -18 16 -75`,scales[0]+'98',null);pen.restore();
 line('M-46 -35Q-25 -4 -47 30M-86 3L-73 6',ink,2);dot(-63,-6,10,ivory,ink,1.5);dot(-62,-6,6,ink);dot(-65,-8,2,'white');
 path('M-28 5 Q-4 2 15 27Q-19 32 -28 5',fin,ink);for(let i=0;i<4;i++)line(`M-25 9l${10+8*i} 15`,scales[0],1)
},flip)}
function jelly(x,y,s,a,tone=0){at(x,y,s,a,()=>{
 const hue=tone?'#43dbc9':'#ff9c69',pale=tone?'#bcfff2':'#fff2c0';
 for(let k=0;k<19;k++){
  const X=(k-9)*9,j=Math.sin(k*2.43)*20,dy=89+Math.sin(k*1.56)*34+61*(1-Math.abs(X)/90);
  const d=`M${X} -10 q${j+24} 29 ${j} 53t${-j} ${dy*.45}t${j-20} ${dy*.5}`;
  line(d,k%3===0?hue+'cd':pale+'cd',k%3?1.4:5.5);if(k%3===0)line(d,'#b73537',1)
 }
 const top='M-112 5C-109 -137 107 -145 112 4Q89 28 64 10Q44 34 20 11Q3 37 -24 12Q-39 26 -63 7Q-85 28 -112 5Z';
 shadow(()=>path(top,shade(0,-105,0,27,pale,hue,'#a6314a','#571d47'),pale,2));
 for(let k=-5;k<=5;k++){let x=k*20;line(`M0 -91Q${x} -74 ${x} 7`,pale,1.5);for(let j=0;j<6;j++)dot(x*.89+j-3,4-j*6,1.3,pale)}
 for(let i=0;i<40;i++){const x=Math.sin(i*3.782)*77,y=-73+Math.cos(i*38)*14+Math.abs(x)*.39;dot(x,y,1.3+i%3*.5,pale+'bb')}
 line('M-110 3 Q0 -21 110 3',pale,3)
})}
function mushroom(x,y,s,a,tone=0){at(x,y,s,a,()=>{
 const c=[['#651b1b','#cc3325','#ff9950'],['#5c3023','#a45c31','#efbb73'],['#0f423f','#158577','#8ed1ae']][tone];
 path('M-23 -138Q-8 -68 -33 -14Q-27 11 12 0Q47 -5 26 -45L10 -139Z',shade(-34,0,31,0,'#bb9056',ivory,'#ad7545','#664123'),ink,2);
 for(let i=0;i<10;i++)line(`M${i*3-19} -110q${i*2} 56 ${i-13} 97`,'#633d286f',1);
 path('M-25 -101Q-11 -88 22 -103L34 -78L12 -84L2 -76L-9 -87L-36 -81Z',ivory,ink);
 shadow(()=>oval(0,-129,105,24,'#d0a664',ink,2));
 for(let i=0;i<68;i++){const t=i*.092;line(`M4 -137L${100*Math.sin(t)} ${-129+Math.cos(t)*22}`,'#774321',1)}
 const cap='M-110 -128 C-87 -169 -59 -231 -4 -222Q59 -229 110 -136Q119 -119 74 -129Q12 -142 -80 -120Q-112 -114 -110 -128';
 path(cap,shade(-54,-224,6,-113,c[2],c[1],c[0]),ink,2.5);
 pen.save();pen.clip(new Path2D(cap));const rand=grainSeed(725);for(let i=0;i<65;i++){const u=rand()*191-95,v=-129-rand()*89;oval(u,v,1+rand()*7,1+rand()*4,'#ffe9b6d9','#713727aa',.84,u*.006)}pen.restore();
 line('M-93 -140 Q-68 -148 -48 -183','#ffeaae99',2)
})}
function bird(x,y,s,a,flip=1){at(x,y,s,a,()=>{
 for(let j=0;j<4;j++)at(62,21,1,j*.09,()=>{path('M-18 -6L173 45L149 52L172 70L-16 29Z',shade(0,0,150,55,ink,jade,ink),ink,2);line('M0 6L149 49','#dfb967')});
 const body='M-104 -43 Q-124 -105 -55 -104C5 -101 62 -9 123 20Q114 53 -5 78Q-94 80 -104 -43Z';
 shadow(()=>path(body,shade(16,-68,-19,62,'#104655','#6bb5a3','#e0953e','#cd4926','#fcbe63'),ink,3));
 path('M-98 -65L-158 -52L-98 -45Z',brass,ink,2.5);line('M-155 -52L-99 -56',ink,1.8);
 path('M-104 -60Q-80 -87 -47 -77L-3 -58L-65 -50L-104 -25Z',ink);line('M-101 -70Q-60 -103 -22 -69',ivory,4);
 dot(-73,-65,12,brass);dot(-73,-65,9,ink);dot(-75,-69,3,ivory);
 for(let j=0;j<7;j++){for(let i=0;i<7;i++)line(`M${-89+i*10+j*5} ${-25+j*11}q3 10 7 2`,i%3?ivory+'99':ink+'88',1.4)}
 for(let j=0;j<10;j++)at(-3+j*5,2+j*3,1,-.21+j*.075,()=>{const s=1-j*.043;path(`M-31 0Q-21 -61 ${140*s} -12Q${66*s} 23 -31 0`,shade(18,-30,20,1,'#153241','#236a76','#49b79d','#155866'),ink,1.4);line(`M-18 -5L${115*s} -11`,'#efc769',1)});
 for(let j=0;j<12;j++)oval(3+j%4*10,-24+Math.floor(j/4)*11,4,3,ivory);
 for(let j=0;j<2;j++){let u=-29+j*50;line(`M${u} 71l-10 27q-17 -2 -19 7 M${u-10} 98l12 6`,ink,4)}
},flip)}
