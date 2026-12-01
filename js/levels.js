/* Level generator: 2000 seeded levels of creative pixel art (19 drawn subjects x color schemes x sizes x decorations).
   Levels 1-2 are small and simple; every level after that is a big, hard picture. */
const PAL={R:'#ff4757',O:'#ff9f1a',Y:'#ffd60a',G:'#2ed573',B:'#3b82f6',P:'#a55eea',K:'#ff6bcb',C:'#18dcff',W:'#f4f6fb',N:'#a0642d',D:'#2b2d42',L:'#b8c0cc',T:'#ffcba4',M:'#9b1d20',S:'#8fd3ff',A:'#9be15d'};
const LV=[];
(function(){
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let g,N;
/* drawing primitives work in a 32x32 design space and are sampled at the real grid size N */
function fill(f,c){for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(f((x+.5)*32/N,(y+.5)*32/N))g[y][x]=c}
const R=(a,b,c,d,col)=>fill((u,v)=>u>=a&&u<c+1&&v>=b&&v<d+1,col);
const P=(x,y,col)=>R(x,y,x,y,col);
const E=(cx,cy,rx,ry,col)=>fill((u,v)=>((u-cx-.5)/(rx+.5))**2+((v-cy-.5)/(ry+.5))**2<=1,col);
function poly(pts,col){fill((u,v)=>{let ins=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const xi=pts[i][0]+.5,yi=pts[i][1]+.5,xj=pts[j][0]+.5,yj=pts[j][1]+.5;if((yi>v)!=(yj>v)&&u<(xj-xi)*(v-yi)/(yj-yi)+xi)ins=!ins}return ins},col)}
/* roles: M main, S light, A accent, X dark outline/features, E eye white, H extra */
const ART=[
/*0 fox*/s=>{poly([[4,2],[13,9],[5,16]],s.M);poly([[27,2],[19,9],[26,16]],s.M);poly([[6,5],[10,9],[6,12]],s.A);poly([[25,5],[21,9],[25,12]],s.A);E(16,18,11,9,s.M);E(16,24,8,5,s.S);R(7,22,10,24,s.S);R(21,22,24,24,s.S);R(15,22,16,23,s.X);R(10,16,12,17,s.X);R(19,16,21,17,s.X);P(10,16,s.E);P(19,16,s.E)},
/*1 cat*/s=>{poly([[5,3],[13,9],[5,16]],s.M);poly([[26,3],[18,9],[26,16]],s.M);poly([[7,6],[10,9],[7,12]],s.A);poly([[24,6],[21,9],[24,12]],s.A);E(16,18,11,9,s.M);E(11,17,2,2,s.E);E(21,17,2,2,s.E);R(11,16,11,18,s.X);R(21,16,21,18,s.X);R(15,20,16,21,s.A);P(14,22,s.X);P(17,22,s.X);R(1,19,8,19,s.X);R(23,19,30,19,s.X);R(1,22,8,22,s.X);R(23,22,30,22,s.X);R(15,10,16,12,s.S);R(11,10,12,11,s.S);R(19,10,20,11,s.S)},
/*2 panda*/s=>{E(7,7,4,4,s.X);E(25,7,4,4,s.X);E(7,7,2,2,s.S);E(25,7,2,2,s.S);E(16,17,11,10,s.M);E(11,16,3,4,s.X);E(21,16,3,4,s.X);P(11,15,s.E);P(21,15,s.E);R(15,21,16,22,s.X);R(14,24,17,24,s.A);R(15,25,16,25,s.A)},
/*3 owl*/s=>{poly([[6,3],[13,8],[6,12]],s.M);poly([[25,3],[18,8],[25,12]],s.M);E(16,17,11,12,s.M);E(16,22,7,7,s.S);E(11,13,4,4,s.E);E(21,13,4,4,s.E);E(11,13,2,2,s.X);E(21,13,2,2,s.X);poly([[14,16],[18,16],[16,20]],s.A);E(5,20,3,7,s.A);E(27,20,3,7,s.A);R(11,29,13,30,s.A);R(19,29,21,30,s.A)},
/*4 heart*/s=>{E(10,11,7,7,s.M);E(21,11,7,7,s.M);poly([[3,13],[28,13],[16,29]],s.M);E(8,9,2,2,s.S);R(11,7,11,8,s.S);poly([[12,13],[19,13],[16,20]],s.A)},
/*5 flower*/s=>{R(15,17,16,30,s.H);E(10,25,4,2,s.H);E(22,23,4,2,s.H);[[16,5],[16,19],[9,12],[23,12],[11,7],[21,7],[11,17],[21,17]].forEach(p=>E(p[0],p[1],4,4,s.M));E(16,12,4,4,s.A);E(15,11,1,1,s.S)},
/*6 butterfly*/s=>{E(9,11,7,7,s.M);E(23,11,7,7,s.M);E(10,21,5,5,s.S);E(22,21,5,5,s.S);E(8,10,3,3,s.A);E(24,10,3,3,s.A);E(9,21,2,2,s.A);E(23,21,2,2,s.A);R(15,7,16,26,s.X);P(14,5,s.X);P(17,5,s.X);P(13,4,s.X);P(18,4,s.X);P(8,10,s.E);P(24,10,s.E)},
/*7 mushroom*/s=>{E(16,15,13,11,s.M);R(0,16,31,31,'.');R(11,16,21,28,s.S);R(4,29,27,30,s.H);R(11,16,21,17,s.A);E(9,10,3,3,s.E);E(18,7,3,3,s.E);E(23,12,2,2,s.E)},
/*8 rocket*/s=>{poly([[10,18],[3,28],[10,26]],s.A);poly([[22,18],[29,28],[22,26]],s.A);E(16,15,6,11,s.M);poly([[10,9],[22,9],[16,1]],s.A);E(16,14,3,3,s.E);E(16,14,1,1,s.X);poly([[12,26],[20,26],[16,31]],s.H);R(10,21,22,21,s.S)},
/*9 ice cream*/s=>{poly([[9,16],[23,16],[16,31]],s.A);poly([[12,19],[14,19],[13,23]],s.X);poly([[18,19],[20,19],[19,23]],s.X);E(16,13,8,6,s.M);E(16,7,5,4,s.S);E(16,3,2,2,s.H);P(12,12,s.E);P(19,13,s.E);P(15,8,s.E);P(18,6,s.E)},
/*10 penguin*/s=>{E(16,17,10,12,s.X);E(16,20,6,8,s.S);E(12,12,2,2,s.E);E(20,12,2,2,s.E);P(12,12,s.X);P(20,12,s.X);poly([[14,14],[18,14],[16,17]],s.A);E(5,19,2,6,s.X);E(27,19,2,6,s.X);R(10,29,14,30,s.A);R(18,29,22,30,s.A)},
/*11 robot*/s=>{R(15,2,16,5,s.X);E(15,2,1,1,s.A);R(7,6,24,20,s.M);R(4,10,6,16,s.A);R(25,10,27,16,s.A);R(10,9,13,13,s.E);R(18,9,21,13,s.E);R(11,10,12,12,s.X);R(19,10,20,12,s.X);R(10,16,21,17,s.X);R(9,22,22,30,s.S);E(13,26,2,2,s.A);E(19,26,2,2,s.H)},
/*12 house*/s=>{R(21,5,24,11,s.S);R(6,14,25,28,s.M);poly([[3,15],[28,15],[16,3]],s.A);R(14,20,18,28,s.X);R(8,17,12,21,s.E);R(19,17,23,21,s.E);R(0,29,31,30,s.H)},
/*13 tree*/s=>{R(14,19,17,29,s.A);E(16,10,10,8,s.M);E(8,15,6,5,s.M);E(24,15,6,5,s.M);E(16,16,8,5,s.M);E(12,8,2,2,s.S);E(20,12,2,2,s.S);E(9,15,1,1,s.H);E(22,16,1,1,s.H);E(15,12,1,1,s.H);R(3,30,28,30,s.S)},
/*14 fish*/s=>{poly([[22,16],[30,7],[30,25]],s.A);poly([[10,10],[18,10],[14,4]],s.A);E(14,16,11,7,s.M);E(13,20,8,3,s.S);E(7,14,2,2,s.E);P(7,14,s.X);R(11,12,11,20,s.A);R(16,11,16,21,s.A)},
/*15 star*/s=>{const p=[];for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?6:14;p.push([16+Math.cos(a)*r,17+Math.sin(a)*r])}poly(p,s.M);E(13,12,1,2,s.S);R(13,16,14,17,s.X);R(18,16,19,17,s.X);E(11,19,1,1,s.A);E(21,19,1,1,s.A);R(15,20,16,20,s.X);R(14,19,14,19,s.X);R(17,19,17,19,s.X)},
/*16 car*/s=>{R(3,16,28,24,s.M);poly([[7,16],[11,9],[21,9],[25,16]],s.M);poly([[10,16],[12,11],[15,11],[15,16]],s.E);poly([[17,16],[17,11],[20,11],[22,16]],s.E);R(3,19,28,19,s.A);R(27,17,28,18,s.H);E(9,25,4,4,s.X);E(23,25,4,4,s.X);E(9,25,2,2,s.S);E(23,25,2,2,s.S)},
/*17 sun*/s=>{for(let i=0;i<12;i++){const a=i*Math.PI/6,q=(d,r)=>[16+Math.cos(a+d)*r,16+Math.sin(a+d)*r];poly([q(-.24,10),q(.24,10),q(0,15)],s.A)}E(16,16,8,8,s.M);E(13,14,1,1,s.X);E(19,14,1,1,s.X);R(13,19,19,19,s.X);E(11,18,2,1,s.S);E(21,18,2,1,s.S)},
/*18 rainbow*/s=>{[[13,15.5,s.M],[10.5,13,s.S],[8,10.5,s.A],[5.5,8,s.H]].forEach(b=>fill((u,v)=>v<=28.5&&Math.hypot(u-16,v-28)<=b[1]&&Math.hypot(u-16,v-28)>b[0],b[2]));E(5,27,4,3,s.E);E(9,29,4,2,s.E);E(27,27,4,3,s.E);E(23,29,4,2,s.E)}
];
const NAT=['ODNWDY','LWKDYG','WLKDWG','NTODWY','RKMDWK','KWYDWG','BCPDWY','RTNDWG','WLRDSO','KTODWR','BWODWY','LBRDWG','TLRDSG','GANDWR','OYRDWB','YWKDWO','RLYDSO','YKODWR','ROGDWB'].map(t=>({M:t[0],S:t[1],A:t[2],X:t[3],E:t[4],H:t[5]}));
const POOL='ROYGBPKCASTL'.split('');
function build(n){
  const rnd=rng(n*7919+13);let res=null;
  for(let tr=0;tr<40&&!res;tr++){
    const sub=n==1?4:n==2?5:(n-3+Math.floor(tr/10))%19;
    N=n<=2?10+n*2+tr*2:[32,36,40][Math.floor(rnd()*3)];
    let sch=NAT[sub];
    if(n>2&&rnd()<.7){const p=POOL.slice().sort(()=>rnd()-.5);sch={M:p[0],S:p[1],A:p[2],H:p[3],X:['D','D','D','M','P'][Math.floor(rnd()*5)],E:'W'}}
    g=Array.from({length:N},()=>Array(N).fill('.'));
    ART[sub](sch);
    const o=g.map(r=>r.slice());
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y][x]=='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(d=>{const yy=y+d[0],xx=x+d[1];return yy>=0&&xx>=0&&yy<N&&xx<N&&g[yy][xx]!='.'&&!(o[yy][xx]=='.')}))o[y][x]=sch.X;
    g=o;
    if(n>2&&rnd()<.25){const bg=['S','T','L','A','C','B'].filter(c=>c!=sch.M&&c!=sch.S)[Math.floor(rnd()*4)];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y][x]=='.')g[y][x]=bg}
    else if(n>2)for(let k=0;k<5;k++){const x=1+Math.floor(rnd()*(N-2)),y=1+Math.floor(rnd()*(N-2)),c=[sch.H,'Y','W',sch.A][Math.floor(rnd()*4)];
      if([[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(d=>g[y+d[0]]&&g[y+d[0]][x+d[1]]=='.'))[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>g[y+d[0]][x+d[1]]=c)}
    if(rnd()<.5)g=g.map(r=>r.reverse());
    const rows=g.map(r=>r.join('')),flat=rows.join('').replace(/\./g,''),cnt=flat.length;
    if(new Set(flat).size>=4&&cnt>=40)res={s:n<=2?4:3,c:n<=2?3:5,m:n<=2?Math.max(4,Math.ceil(cnt/8)):Math.min(80,Math.max(14,Math.ceil(cnt/9))),h:n>2,pf:n<=2?.85:.97,r:rows};
  }
  return res;
}
/* levels are built on first use so the game starts instantly */
LV.length=2000;
for(let n=1;n<=2000;n++)(function(n){Object.defineProperty(LV,n-1,{configurable:true,get(){const v=build(n);Object.defineProperty(LV,n-1,{value:v});return v}})})(n);
})();
