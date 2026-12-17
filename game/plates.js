'use strict';
// Each plate has its own composition and editable blocks. There are no painted-on hit circles.
function paper(n,night){
 const rand=grainSeed(133+n);pen.fillStyle=night?shade(0,0,480,500,'#16455a','#082d41','#0f3846'):shade(0,0,310,530,'#ead29f','#fff3cf','#f7e5bd','#e0be81');pen.fillRect(0,0,W,H);
 const tint=night?'#ffe4a537':'#74402a49';
 for(let i=0;i<14000;i++){pen.fillStyle=rand()>.5?'#fff8c731':'#40281d15';pen.fillRect(rand()*W,rand()*H,rand()*3+.5,1)}
 for(let i=0;i<5;i++)dot(360,256,140+35*i,null,tint,i===3?2:.6);
 pen.strokeStyle=tint;pen.lineWidth=2;pen.strokeRect(11,11,W-22,H-22);pen.lineWidth=.8;pen.strokeRect(16,16,W-32,H-32);
 for(const x of [23,W-23])for(const y of [23,H-23]){star(x,y,10,night?brass:'#88512c');dot(x,y,13,null,tint)}
 for(let j=0;j<85;j++){
  const x=rand()*694+15,y=rand()*503+13;
  if(night){dot(x,y,rand()*3+.8,null,'#e7f3bc77');if(j%5===1)star(x,y,5,ivory)}
  else if(j%4===0){dot(x,y,2,'#79452855');line(`M${x-11} ${y}h22m-11 -11v22`,tint,.7)}
 }
}
function fringe(sea=false){
 for(const k of [1,-1]){
  let x=k===1?0:720;
  sprig(x+54*k,558,1.43,.33*k,sea?2:0,k);sprig(x-17*k,394,1.17,.05*k,sea?0:1,k);
  sprig(x+214*k,564,1.03,.21*k,sea?3:0,k);sprig(x+91*k,-14,1.24,2.62*k,sea?0:2,k);
 }
}
function compass(x,y,r){dot(x,y,r,'#133947','#edbe63',3);dot(x,y,r*.87,null,ivory);for(let j=0;j<32;j++)at(x,y,1,j*Math.PI/16,()=>line(`M0 ${-r*.85}v${j%4?5:11}`,brass));star(x,y,r*.62,brass,8);star(x,y,r*.47,ivory)}
function stick(x,y,a,s){at(x,y,s,a,()=>{path('M-430 0L-201 -5L-173 -18L-148 -6L202 -9L480 -23L410 -3L206 12L-416 24Z',shade(0,-9,0,20,'#c0814b','#7c442f','#342626'),ink,3);for(let j=0;j<23;j++)line(`M${j*32-302} ${-4+j%5*3}l${j*4} -2`,'#321f29bb',1.4)})}
const plates=[
 {name:'A cabinet of wings',folio:'Lepidoptera',count:5,seconds:110,paint(){
  fringe();sprig(76,538,1.64,.91,0);sprig(641,529,1.38,-1.15,2,-1);sprig(235,-11,.88,1.9,1);sprig(522,-23,.91,4.19,0);
  flower(107,421,1.13);flower(623,397,1.23,'#eb8b25');flower(565,456,.77);berries(125,215,1,.12);
  scarab(115,281,1.16,-.38,0);scarab(603,246,1.23,.49,2);winged(365,269,1.09,-.105);winged(108,99,.32,.26,1);winged(590,93,.37,-.18,2);
  compass(361,466,32);berries(215,478,.83,.3);berries(491,462,.75,-.4)
 },blocks:[[267,191,16,0],[602,247,18,1],[422,55,19,3],[107,421,23,4],[455,345,15,2],[114,281,16,1],[623,397,19,5],[353,467,14,6],[579,98,14,0],[225,347,14,2]]},
 {name:'Current collectors',folio:'Coral sea',count:6,seconds:108,night:true,paint(){
  fringe(true);sprig(139,565,1.6,.38,3);sprig(561,544,1.69,.08,0);sprig(466,558,1.15,-.62,1);sprig(42,8,.84,2,3);sprig(606,6,1.12,4.53,1);
  fish(314,234,1.88,-.08);fish(520,105,.78,.13,false,-1);fish(534,362,.73,.13,false);shell(255,435,1.06,.15);shell(627,457,.61,-.59);
  jelly(107,162,.48,.13,1);jelly(615,225,.56,-.25);compass(336,66,29)
 },blocks:[[327,205,16,1],[620,215,16,3],[563,351,16,2],[248,438,17,6],[411,445,19,7],[224,287,14,0],[475,109,12,1],[150,392,17,3],[337,65,12,6],[105,151,15,4]]},
 {name:'After the rain',folio:'Mycology',count:6,seconds:101,paint(){
  sprig(140,476,1.95,-.23,0);sprig(142,242,1.24,.27,1);sprig(673,380,1.96,-.74,2,-1);sprig(337,221,1.56,.79,0);sprig(119,521,1.13,.72,3);
  mushroom(315,452,1.43,-.14);mushroom(468,455,1.04,.2,1);mushroom(577,472,.72,.4,2);mushroom(183,481,.65,-.5,1);
  sprig(406,551,.94,-1.68,0);sprig(583,555,1.01,.27,1);flower(115,435,.89,'#ecc066');berries(447,486,.8,.37);scarab(375,343,.79,-.25,1);winged(555,130,.53,.16,1);scarab(68,93,.95,-.54,2)
 },blocks:[[219,198,14,3],[502,88,14,0],[377,342,13,1],[450,268,17,7],[572,478,13,2],[114,433,15,4],[68,94,14,2],[313,180,14,3],[476,160,12,6],[244,383,13,1]]},
 {name:'The blue hour',folio:'Songbirds',count:7,seconds:99,night:true,paint(){
  sprig(47,44,.95,2.51,1);sprig(633,-25,1.32,3.02,0);sprig(620,271,1.25,-.81,3);sprig(60,441,1.25,.05,0);sprig(333,525,1.34,-1.34,1);sprig(500,577,1.21,.71,2);stick(350,358,-.09,1.02);
  bird(315,241,1.19,-.04);bird(573,421,.68,.08,-1);berries(149,347,1.23,.36);flower(107,361,1.1,'#e55e38');flower(603,301,.99);winged(351,70,.32,.17,3);compass(146,114,44)
 },blocks:[[334,222,14,2],[152,314,17,7],[619,180,15,3],[133,109,11,6],[506,420,13,1],[100,364,17,4],[345,70,13,1],[443,279,13,0],[273,290,12,5],[544,64,16,7]]},
 {name:'The velvet garden',folio:'Pollinators',count:7,seconds:96,paint(){
  for(let i=0;i<5;i++){sprig(90+139*i,573,1.83,.28*Math.cos(i*4),i%3);sprig(98+132*i,-26,1.1,3.14+.22*i,i%2)}
  for(const [x,y,s,c] of [[110,204,1.78,coral],[349,130,1.41,'#f6ae30'],[590,305,1.85,coral],[340,424,1.76,'#de632e'],[600,116,1.03,'#eee2ac'],[132,427,1.02,'#f3bf48']])flower(x,y,s,c,11);
  winged(349,260,.72,-.48,2);scarab(164,331,.84,.39,0);scarab(520,162,1.13,.43,1);berries(533,441,1,.3)
 },blocks:[[281,234,13,2],[347,131,15,5],[590,304,17,4],[385,393,12,3],[162,331,12,1],[521,163,14,0],[117,166,12,7],[606,110,13,5],[209,84,14,3],[341,282,12,1]]},
 {name:'Drifting lights',folio:'Noctiluca',count:8,seconds:91,night:true,paint(){
  sprig(52,570,1.7,.2,3);sprig(657,535,1.52,-.23,2,-1);sprig(480,577,.88,-1.34,0);sprig(62,-40,.91,2.2,1);sprig(432,-53,.99,1.55,0);
  jelly(277,190,1.48,.1);jelly(551,210,.95,-.27,1);jelly(85,152,.42,-.1,1);fish(511,402,.87,-.19,false,-1);fish(387,460,.55,.1);shell(179,449,.85,-.31);fish(588,80,.61,-.07);shell(640,467,.55,.32)
 },blocks:[[226,132,15,3],[553,201,13,0],[502,392,12,2],[310,259,12,6],[598,79,12,1],[179,451,12,5],[87,154,12,7],[306,96,14,4],[569,340,12,3],[405,458,12,1]]},
 {name:'Songs of autumn',folio:'The understory',count:8,seconds:88,paint(){
  fringe();sprig(224,239,1.4,.26,1);sprig(620,378,1.48,-.8,3,-1);stick(319,236,.11,.96);bird(408,150,.95,.09,-1);mushroom(256,487,.96,-.17,2);mushroom(374,494,.71,.37);sprig(576,511,.8,-.57,0);berries(117,205,1.4,-.46);berries(524,333,1.18,.33);winged(159,117,.43,-.37,1);scarab(549,398,1.11,.62,3);flower(103,423,1.04);flower(440,389,.68,brass)
 },blocks:[[160,130,13,1],[221,307,13,3],[545,391,12,0],[413,357,12,2],[317,163,12,5],[97,422,14,4],[443,185,11,1],[242,91,13,7],[603,138,13,3],[513,300,12,6]]},
 {name:'Midnight census',folio:'The last collection',count:9,seconds:85,night:true,paint(){
  for(let i=0;i<4;i++){sprig(65+194*i,538,1.41,.42-i*.27,[1,0,3,2][i]);sprig(98+165*i,-34,1.1,2.64+i*.33,i%3)}
  compass(358,251,167);winged(357,251,.86,.27,3);winged(148,128,.39,-.35,0);winged(568,370,.43,.32,1);scarab(574,146,1.13,-.13,0);scarab(161,337,1.24,.18,3);flower(365,462,.94);berries(166,440,.78,.7);flower(95,233,.86,brass);flower(623,237,.76,'#edb258');shell(461,437,.65,.3)
 },blocks:[[287,174,12,6],[135,112,12,5],[581,147,12,1],[507,368,11,0],[372,276,12,1],[167,340,12,4],[453,442,11,3],[624,235,12,2],[416,206,11,3],[334,82,12,7],[364,459,13,5]]}
];
