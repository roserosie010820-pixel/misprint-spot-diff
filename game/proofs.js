'use strict';
const marks=['wing jewel','pair of spots','eye stripe','cluster','flower centre','starburst','needle','leaf tip'];
function impression([x,y,r,id],off){at(x,y,r/16,0,()=>{
 switch(id){
 case 0:if(!off){oval(0,0,15,10,ink,brass,2,-.54);oval(0,0,9,5,ivory,null,0,-.54);dot(4,-2,4,coral)}break;
 case 1:for(let k of [-1,1]){if(off&&k===1)continue;dot(k*8,k*3,6.6,ink,ivory,1.8);dot(k*8-2,k*3-2,1.4,ivory)}break;
 case 2:dot(0,0,14,off?jade:brass,ink,2);dot(0,0,9,ink);oval(-2,-1,3,7,ivory,null,0,off?.94:-.7);break;
 case 3:if(!off)for(let i=0;i<3;i++)dot(i*10-10,i===1?-5:4,5.6,ivory,'#793d28');break;
 case 4:if(off){dot(0,0,13,ink,brass,1.6);for(let i=0;i<7;i++)dot(Math.cos(i*6.28/7)*8,Math.sin(i*6.28/7)*8,2.2,ivory)}break;
 case 5:if(!off){star(0,0,16,ink,7);star(0,0,13,ivory,7);dot(0,0,3,coral)}break;
 case 6:at(0,0,1,off?.86:-.86,()=>{path('M0 -16L6 0L0 16L-6 0Z',ivory,ink,1.7);path('M0 -16L6 0L-6 0Z',coral,ink,1)});break;
 case 7:if(!off){path('M-14 11Q-21 -5 13 -14Q12 14 -14 11Z','#63944f',ink,1.6);line('M-14 11L9 -10',ivory,1.3)}break;
 }
})}
function edition(index){
 const plate=plates[index],base=document.createElement('canvas');base.width=W*2;base.height=H*2;
 pen=base.getContext('2d');pen.scale(2,2);pen.lineCap='round';pen.lineJoin='round';paper(index,plate.night);plate.paint();
 return (canvas,errors)=>{
  const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.drawImage(base,0,0);c.scale(2,2);pen=c;
  plate.blocks.forEach((item,i)=>impression(item,errors.has(i)));
 };
}
