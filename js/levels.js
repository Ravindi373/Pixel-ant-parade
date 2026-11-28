/* Level generator: 2000 seeded levels (2 easy, then all hard), 13 patterns, 6 shapes, 4-8 colors each */

const PAL={R:'#ff4757',O:'#ff9f1a',Y:'#ffd60a',G:'#2ed573',B:'#3b82f6',P:'#a55eea',K:'#ff6bcb',C:'#18dcff',W:'#f1f2f6',N:'#a0642d'};
const LV=[];
(function(){
const LET='ROYGBPKCWN';
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ang=(r,c,d)=>Math.atan2(r-d.cy,c-d.cx)/6.2832+.5;
const PAT=[
(r,c,d)=>r/d.w,
(r,c,d)=>c/d.w,
(r,c,d)=>(r+c)/d.w,
(r,c,d)=>(r-c+d.C)/d.w,
(r,c,d)=>Math.floor(r/d.w)+2*Math.floor(c/d.w),
(r,c,d)=>Math.max(Math.abs(r-d.cy),Math.abs(c-d.cx))/d.w,
(r,c,d)=>(Math.abs(r-d.cy)+Math.abs(c-d.cx))/d.w,
(r,c,d)=>Math.hypot(r-d.cy,c-d.cx)/d.w,
(r,c,d)=>ang(r,c,d)*d.k,
(r,c,d)=>(c+Math.abs(r%6-3))/d.w,
(r,c,d)=>Math.hypot(r-d.cy,c-d.cx)/d.w+ang(r,c,d)*d.k,
(r,c,d)=>d.h[Math.floor(r/2)*50+Math.floor(c/2)]*d.k,
(r,c,d)=>Math.min(Math.abs(r-d.cy),Math.abs(c-d.cx))/d.w
];
const MASK=[()=>true,(x,y)=>x*x+y*y<=1.15,(x,y)=>Math.abs(x)+Math.abs(y)<=1.2,(x,y)=>Math.abs(x)+Math.abs(y)<1.75,
(x,y)=>{const a=x*1.25,b=-y*1.25+.25,q=a*a+b*b-1;return q*q*q-a*a*b*b*b<=0},(x,y)=>Math.abs(x)<.5||Math.abs(y)<.5];
for(let n=1;n<=2000;n++){
 const rnd=rng(n*7919+13);let out=null;
 for(let tr=0;tr<25&&!out;tr++){
  const fb=tr>=20,sz=()=>n<=2?5:10+Math.floor(rnd()*4);
  const R=sz(),C=sz(),k=n<=2?4:6+Math.floor(rnd()*3);
  const p=fb?2:(n*7+Math.floor(rnd()*3))%PAT.length,mk=fb||n<=2||tr>10?0:Math.floor(rnd()*MASK.length);
  const w=fb?1:1+Math.floor(rnd()*3),pal=LET.split('').sort(()=>rnd()-.5).slice(0,k);
  const h=[];if(p===11)for(let i=0;i<2500;i++)h.push(rnd());
  const d={w,C,k,h,cy:(R-1)/2,cx:(C-1)/2};
  const rows=[],seen=new Set();let cnt=0;
  for(let r=0;r<R;r++){let s='';for(let c=0;c<C;c++){
   if(!MASK[mk]((c+.5-C/2)/(C/2),(r+.5-R/2)/(R/2))){s+='.';continue}
   const ch=pal[((Math.floor(PAT[p](r,c,d))%k)+k)%k];s+=ch;seen.add(ch);cnt++}rows.push(s)}
  if(seen.size>=4&&cnt>=16)out={s:n<=2?4:2,c:n<=2?2:5+Math.floor(rnd()*2),m:n<=2?3:3+Math.floor(rnd()*2),h:n>2,pf:n<=2?.85:.25,r:rows};
 }
 LV.push(out);
}
})();
