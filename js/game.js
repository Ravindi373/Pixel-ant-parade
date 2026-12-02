/* Game logic, rendering, input, overlays */
const W=360,H=640,dpr=Math.min(devicePixelRatio||1,2);
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
cv.width=W*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr);
const msg=document.getElementById('msg');
let S,conf=[];const triesLv={};
const rr=(x,y,w,h,r,f,st)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(f){ctx.fillStyle=f;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=2;ctx.stroke()}};
/* a block is free when a clear line reaches it from outside the picture (empty pockets that are closed in do not count) */
const D4=[[1,0],[-1,0],[0,1],[0,-1]];
function exposed(op,r,c){const R=op.length,C=op[0].length;for(const d of D4){const y=r+d[0],x=c+d[1];if(y<0||x<0||y>=R||x>=C||op[y][x])return true}return false}
function floodOpen(g,op,q){while(q.length){const p=q.pop();for(const d of D4){const y=p[0]+d[0],x=p[1]+d[1];if(y>=0&&x>=0&&y<g.length&&x<g[0].length&&g[y][x]===''&&!op[y][x]){op[y][x]=true;q.push([y,x])}}}}
function openMap(g){const R=g.length,C=g[0].length,op=g.map(r=>r.map(()=>false)),q=[];const add=(y,x)=>{if(g[y][x]===''&&!op[y][x]){op[y][x]=true;q.push([y,x])}};
  for(let y=0;y<R;y++){add(y,0);add(y,C-1)}for(let x=0;x<C;x++){add(0,x);add(R-1,x)}floodOpen(g,op,q);return op}
function clearCell(g,op,r,c){g[r][c]='';const R=g.length,C=g[0].length;
  if(r==0||c==0||r==R-1||c==C-1||D4.some(d=>{const y=r+d[0],x=c+d[1];return y>=0&&x>=0&&y<R&&x<C&&op[y][x]})){op[r][c]=true;floodOpen(g,op,[[r,c]])}}
let SIM=false;
function make(i){
  const L=LV[i],g=L.r.map(r=>[...r].map(ch=>ch=='.'?'':ch));
  const rows=g.length,cols=g[0].length,t=g.map(r=>r.slice()),seq=[];let last='';const ot=openMap(t);
  for(;;){
    let ex=[];t.forEach((row,r)=>row.forEach((v,c)=>{if(v&&exposed(ot,r,c))ex.push([r,c,v])}));
    if(!ex.length)break;
    const pref=ex.filter(e=>e[2]==last);let pool=pref;
    if(!pref.length||Math.random()>L.pf){const cn={};ex.forEach(e=>cn[e[2]]=(cn[e[2]]||0)+1);const ks=Object.keys(cn).sort((a,b)=>cn[b]-cn[a]);const pk=Math.random()<.7?ks[0]:ks[Math.floor(Math.random()*ks.length)];pool=ex.filter(e=>e[2]==pk)}
    const p=pool[Math.floor(Math.random()*pool.length)];
    seq.push({c:p[2],r:p[0],k:p[1]});last=p[2];clearCell(t,ot,p[0],p[1]);
  }
  const boxes=[];seq.forEach(q=>{const b=boxes[boxes.length-1];if(b&&b.c==q.c&&b.n<L.m){b.n++;b.cells.push([q.r,q.k])}else boxes.push({c:q.c,n:1,cells:[[q.r,q.k]]})});
  const columns=Array.from({length:L.c},()=>[]);boxes.forEach((b,k)=>columns[k%L.c].push(b));
  const cs=Math.min(340/cols,318/rows);
  return {i,L,g,rows,cols,res:g.map(r=>r.map(()=>false)),columns,slots:Array(L.s).fill(null),ants:[],state:'play',cs,ox:(W-cs*cols)/2,oy:8+(318-cs*rows)/2,chk:0,ar:Math.max(2.5,cs*.42),dirty:true,bc:null,cnt:g.flat().filter(v=>v).length,op:openMap(g)};
}
/* Ants collect ANY free block of their box color. Before a level is shown, it is test-played
   (boxes tapped in the intended order) and re-shuffled until it can really be finished. */
function cloneS(a){return Object.assign({},a,{g:a.g.map(r=>r.slice()),res:a.res.map(r=>r.slice()),columns:a.columns.map(c=>c.map(b=>Object.assign({},b))),slots:a.slots.slice(),ants:[],op:a.op.map(r=>r.slice())})}
function solvable(st){
  const keep=S;S=cloneS(st);SIM=true;let ok=false;
  try{
    let ct=0,g=0;
    while(S.state==='play'&&g++<4000){
      if(!S.ants.length&&S.slots.every(x=>!x)){
        let j=-1;for(let a=0;a<S.columns.length;a++){const c=(ct+a)%S.columns.length;if(S.columns[c].length){j=c;break}}
        if(j>=0){ct=j+1;const bx=S.columns[j].shift();S.slots[0]={c:bx.c,left:bx.n,out:0,t:0,cells:bx.cells}}
        else break;
      }else if(S.slots.some(Boolean)&&blocked())break;
      update(.05);
    }
    ok=S.state==='win';
  }finally{S=keep;SIM=false}
  return ok;
}
function start(i){
  let st=null;
  for(let t=0;t<15;t++){st=make(i);if(solvable(st))break}
  S=st;conf=[];hideOv();msg.textContent='Tap a box to send ants!';
  chips.innerHTML='<span class="rib">LEVEL '+(i+1)+'</span><span class="tag '+(i<2?'easy':'hard')+'">'+(i<2?'EASY':'HARD')+'</span>';
}
const slotX=k=>W/S.slots.length*(k+.5),SY=368;
function target(color,fx,fy){
  let best=null,bd=1e9;
  S.g.forEach((row,r)=>row.forEach((v,c)=>{
    if(v===color&&!S.res[r][c]&&exposed(S.op,r,c)){
      const d=Math.hypot(S.ox+c*S.cs-fx,S.oy+r*S.cs-fy);
      if(d<bd){bd=d;best=[r,c]}
    }}));
  return best;
}
/* an ant takes any free block of its color; blocks this box was built around come first */
function pick(s,k){for(const q of s.cells){const r=q[0],c=q[1];if(S.g[r][c]===s.c&&!S.res[r][c]&&exposed(S.op,r,c))return[r,c]}return target(s.c,slotX(k),SY)}
/* ants that cannot reach a block yet walk up to the picture and wait at the blocker */
function nearestCell(color,fx,fy){let best=null,bd=1e9;S.g.forEach((row,r)=>row.forEach((v,c)=>{if(v===color){const d=Math.hypot(S.ox+(c+.5)*S.cs-fx,S.oy+(r+.5)*S.cs-fy);if(d<bd){bd=d;best=[r,c]}}}));return best}
function waitPos(a,s){
  const fx=a.x,fy=a.y,cell=nearestCell(s.c,fx,fy);
  if(!cell){a.wx=fx;a.wy=fy-60;a.wang=-1.57;return}
  const cx=S.ox+(cell[1]+.5)*S.cs,cy=S.oy+(cell[0]+.5)*S.cs,len=Math.hypot(cx-fx,cy-fy),n=Math.max(2,Math.ceil(len/(S.cs/3)));
  let bx=fx,by=fy;
  for(let i=1;i<=n;i++){const x=fx+(cx-fx)*i/n,y=fy+(cy-fy)*i/n,c=Math.floor((x-S.ox)/S.cs),r=Math.floor((y-S.oy)/S.cs);
    if(r>=0&&c>=0&&r<S.rows&&c<S.cols&&S.g[r][c]!=='')break;bx=x;by=y}
  const ux=(fx-cx)/len,uy=(fy-cy)/len,k=S.ants.filter(b=>b.ph===-1&&b.k===a.k).length,sd=(k%5-2)*S.ar*1.8,bk=(Math.floor(k/5)%4)*S.ar*2;
  a.wx=bx-uy*sd+ux*bk;a.wy=by+ux*sd+uy*bk;a.wang=Math.atan2(cy-by,cx-bx);
}
function blocked(){return !S.ants.some(a=>a.ph>=0)&&!S.slots.some(s=>s&&s.left>0)&&!S.ants.some(a=>{if(a.ph!==-1)return false;const s=S.slots[a.k];return s&&pick(s,a.k)})}
function update(dt){
  if(S.state!='play')return;
  S.ants.forEach(a=>{a.px=a.x;a.py=a.y});
  S.slots.forEach((s,k)=>{
    if(!s)return;
    s.t-=dt;
    while(s.left>0&&s.t<=0){
      const tg=pick(s,k);
      s.left--;s.out++;s.t+=.045;
      const a={x:slotX(k),y:SY,px:slotX(k),py:SY,k,c0:s.c};
      if(tg){S.res[tg[0]][tg[1]]=true;a.r=tg[0];a.c=tg[1];a.ph=0}else{a.ph=-1;waitPos(a,s)}
      S.ants.push(a)
    }
  });
  S.ants.forEach(a=>{if(a.ph===-1){const s=S.slots[a.k],tg=s&&pick(s,a.k);if(tg){S.res[tg[0]][tg[1]]=true;a.r=tg[0];a.c=tg[1];a.ph=0}}});
  S.ants.forEach(a=>{
    const w=a.ph===-1,tx=w?a.wx:a.ph?slotX(a.k):S.ox+(a.c+.5)*S.cs,ty=w?a.wy:a.ph?SY:S.oy+(a.r+.5)*S.cs;
    const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),st=330*dt;
    if(d<=st){
      a.x=tx;a.y=ty;
      if(w)a.ang=a.wang;
      else if(!a.ph){clearCell(S.g,S.op,a.r,a.c);S.cnt--;S.dirty=true;a.ph=1}
      else{a.done=true;const s=S.slots[a.k];if(s)s.out--}
    }else{a.ang=Math.atan2(dy,dx);a.x+=dx/d*st;a.y+=dy/d*st}
  });
  S.ants=S.ants.filter(a=>!a.done);
  S.slots.forEach((s,k)=>{if(s&&s.left==0&&s.out<=0)S.slots[k]=null});
  const left=S.cnt;
  if(!left&&!S.ants.length){S.state='win';if(!SIM){msg.textContent='Level complete! 🎉';setTimeout(onWin,900);
    for(let i=0;i<60;i++)conf.push({x:W/2,y:200,vx:(Math.random()-.5)*400,vy:-Math.random()*400,c:Object.values(PAL)[i%10]})}}
  S.chk+=dt;
  if(S.chk>.5&&S.state=='play'){
    S.chk=0;
    const canTap=S.slots.some(s=>!s)&&S.columns.some(c=>c.length);
    if(blocked()&&!canTap){S.state='lose';if(!SIM){msg.textContent='Stuck!';setTimeout(onLose,600)}}
  }
}
/* ---------- modern look: glossy 3D tiles, shaded blocks, real ant sprites ---------- */
function sh(hex,a){const n=parseInt(hex.slice(1),16),f=a>=0?255:0,k=Math.abs(a),ch=v=>Math.round(v+(f-v)*k);return'rgb('+ch(n>>16)+','+ch(n>>8&255)+','+ch(n&255)+')'}
function tile(x,y,w,h,col,r){
  ctx.fillStyle=sh(col,-.4);ctx.beginPath();ctx.roundRect(x,y+4,w,h,r);ctx.fill();
  const gr=ctx.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,sh(col,.3));gr.addColorStop(1,col);
  ctx.fillStyle=gr;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.24)';ctx.beginPath();ctx.roundRect(x+4,y+3,w-8,h*.32,r*.6);ctx.fill();
}
function ot(t,x,y){ctx.font='800 17px ui-rounded,"SF Pro Rounded",system-ui,sans-serif';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(20,20,50,.55)';ctx.strokeText(t,x,y);ctx.fillStyle='#fff';ctx.fillText(t,x,y)}
function drawBoard(q){
  q.clearRect(0,0,W,H);
  const bw=S.cs*S.cols,bh=S.cs*S.rows,p=10;
  q.save();q.shadowColor='rgba(10,10,60,.35)';q.shadowBlur=20;q.shadowOffsetY=7;
  q.beginPath();q.roundRect(S.ox-p,S.oy-p,bw+2*p,bh+2*p,18);q.fillStyle='#e6e9fb';q.fill();q.restore();
  const hs=Math.max(1,S.cs*.26),bs=Math.max(1,S.cs*.2),z=S.cs;
  for(let r=0;r<S.rows;r++)for(let c=0;c<S.cols;c++){
    const v=S.g[r][c],x=S.ox+c*z,y=S.oy+r*z;
    if(v){q.fillStyle=PAL[v];q.fillRect(x+.5,y+.5,z-1,z-1);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(x+.5,y+.5,z-1,hs);q.fillStyle='rgba(0,0,0,.17)';q.fillRect(x+.5,y+z-.5-bs,z-1,bs)}
    else if(S.L.r[r][c]!='.'){q.globalAlpha=.22;q.fillStyle=PAL[S.L.r[r][c]];q.fillRect(x+z*.35,y+z*.35,z*.3,z*.3);q.globalAlpha=1}
  }
}
function draw(dt){
  ctx.clearRect(0,0,W,H);
  if(!S.bc){S.bc=document.createElement('canvas');S.bc.width=W*dpr;S.bc.height=H*dpr;S.bx=S.bc.getContext('2d');S.bx.scale(dpr,dpr);S.dirty=true}
  if(S.dirty){drawBoard(S.bx);S.dirty=false}
  ctx.drawImage(S.bc,0,0,W,H);
  ctx.textAlign='center';ctx.textBaseline='middle';
  S.slots.forEach((s,k)=>{
    const x=slotX(k);
    rr(x-36,SY-24,72,48,15,'rgba(15,10,60,.28)');
    if(s){tile(x-32,SY-21,64,40,PAL[s.c],12);ot(s.left+s.out,x,SY-1)}
  });
  rr(8,404,W-16,218,22,'rgba(255,255,255,.2)');
  const n=S.columns.length,cw=W/n;
  S.columns.forEach((col,j)=>{
    col.slice(0,4).forEach((b,k)=>{
      const w=Math.min(64,cw-10),x=cw*(j+.5)-w/2,y=416+k*44,hide=S.L.h&&k>0;
      tile(x,y,w,38,hide?'#8d97b0':PAL[b.c],11);
      if(k==0){ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=2.5;ctx.beginPath();ctx.roundRect(x-2,y-2,w+4,42,13);ctx.stroke()}
      ot(hide?'?':b.n,x+w/2,y+19);
    });
    if(col.length>4){ctx.font='700 14px system-ui';ctx.fillStyle='#fff';ctx.fillText('+'+(col.length-4),cw*(j+.5),416+4*44+8)}
  });
  S.ants.forEach(a=>{
    const r=S.ar,dk='#2a1d14';
    const ax=a.px+(a.x-a.px)*alpha,ay=a.py+(a.y-a.py)*alpha;
    ctx.save();ctx.translate(ax,ay);ctx.rotate(a.ang||0);
    ctx.strokeStyle=dk;ctx.lineWidth=Math.max(.7,r*.28);ctx.beginPath();
    [-.5,0,.5].forEach(o=>{ctx.moveTo(o*r,0);ctx.lineTo(o*r-.4*r,r*1.35);ctx.moveTo(o*r,0);ctx.lineTo(o*r-.4*r,-r*1.35)});ctx.stroke();
    ctx.fillStyle=PAL[a.c0];ctx.strokeStyle=dk;ctx.lineWidth=Math.max(.6,r*.22);
    ctx.beginPath();ctx.ellipse(-r*1.15,0,r*.95,r*.75,0,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=dk;ctx.beginPath();ctx.arc(0,0,r*.6,0,7);ctx.fill();
    ctx.beginPath();ctx.arc(r*.95,0,r*.55,0,7);ctx.fill();ctx.restore();
    if(a.ph===1){const z=S.cs,bx=ax-z/2,by=ay-r-z;ctx.fillStyle=PAL[a.c0];ctx.fillRect(bx,by,z,z);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(bx,by,z,Math.max(1,z*.26));ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.strokeRect(bx,by,z,z)}
  });
  conf.forEach(p=>{p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,7,7)});
  conf=conf.filter(p=>p.y<H);
}
cv.addEventListener('pointerdown',e=>{
  if(S.state!='play')return;
  const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;
  if(y<398)return;
  const j=Math.floor(x/(W/S.columns.length)),col=S.columns[j],k=S.slots.indexOf(null);
  if(!col||!col.length||k<0){if(k<0)msg.textContent='All slots busy!';return}
  const bx=col.shift();S.slots[k]={c:bx.c,left:bx.n,out:0,t:0,cells:bx.cells.slice()};msg.textContent='Go, ants!';
});
const chips=document.getElementById('chips');
document.getElementById('rs').onclick=()=>{triesLv[S.i]=(triesLv[S.i]||0)+1;start(S.i)};
let t0=performance.now();
/* fixed logic step (the level self-test uses the same step), ants are smoothed between steps when drawn */
const STEP=.05;let acc=0,alpha=0;
function loop(t){const dt=Math.min((t-t0)/1000,.1);t0=t;acc+=dt;let n=0;while(acc>=STEP&&n++<3){update(STEP);acc-=STEP}if(acc>=STEP)acc=0;alpha=acc/STEP;draw(dt);requestAnimationFrame(loop)}
start(0);requestAnimationFrame(loop);

/* ---------- overlays: win / fail / finished ---------- */
function ovEl(){return document.getElementById('ov')}
function showOv(icon,title,text,b1,f1,b2,f2){
  document.getElementById('ovI').textContent=icon;
  document.getElementById('ovT').textContent=title;
  document.getElementById('ovP').textContent=text;
  const x=document.getElementById('ovB'),y=document.getElementById('ovB2');
  x.textContent=b1;x.onclick=f1;
  y.hidden=!b2;if(b2){y.textContent=b2;y.onclick=f2}
  ovEl().classList.remove('hidden');x.focus();
}
function hideOv(){ovEl().classList.add('hidden')}
function onWin(){
  setProg(S.i+1);const tr=triesLv[S.i]||0,stars=tr==0?3:tr<=2?2:1;delete triesLv[S.i];setStar(S.i,stars);const sx='⭐'.repeat(stars)+'☆'.repeat(3-stars);
  if(S.i===LV.length-1)
    showOv('🏆','You finished the game!','All '+LV.length+' levels are complete. The colony is proud of you.','Road map',showMap,'Replay last level',()=>start(S.i));
  else
    showOv('🎉','Congratulations!','Level '+(S.i+1)+' complete. '+sx,'Next level',()=>start(S.i+1),'Road map',showMap);
}
function onLose(){
  triesLv[S.i]=(triesLv[S.i]||0)+1;
  showOv('🐜','Level failed','The ants got stuck. Try a different tap order.','Retry',()=>start(S.i),'Road map',showMap);
}

/* ---------- road map: levels unlock one by one ---------- */
function getProg(){try{return Math.min(LV.length,+localStorage.getItem('antprog')||0)}catch(e){return 0}}
function setProg(n){try{if(n>getProg())localStorage.setItem('antprog',n)}catch(e){}}
function getStars(){try{return JSON.parse(localStorage.getItem('antstars')||'{}')}catch(e){return{}}}
function setStar(i,n){try{const o=getStars();if(!o[i]||n>o[i])o[i]=n;localStorage.setItem('antstars',JSON.stringify(o))}catch(e){}}
function go(i){
  document.getElementById('map').hidden=true;
  document.getElementById('game').hidden=false;
  start(i);
}
document.getElementById('mp').onclick=()=>showMap();
