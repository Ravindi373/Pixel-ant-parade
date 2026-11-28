/* Game logic, rendering, input, overlays */
const W=360,H=640,dpr=Math.min(devicePixelRatio||1,2);
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
cv.width=W*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr);
const msg=document.getElementById('msg');
let S,conf=[];
const rr=(x,y,w,h,r,f,st)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(f){ctx.fillStyle=f;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=2;ctx.stroke()}};
function exposed(g,r,c){return[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const y=r+a,x=c+b;return y<0||x<0||y>=g.length||x>=g[0].length||g[y][x]===''})}
function start(i){
  const L=LV[i],g=L.r.map(r=>[...r].map(ch=>ch=='.'?'':ch));
  const rows=g.length,cols=g[0].length,t=g.map(r=>r.slice()),seq=[];let last='';
  for(;;){
    let ex=[];t.forEach((row,r)=>row.forEach((v,c)=>{if(v&&exposed(t,r,c))ex.push([r,c,v])}));
    if(!ex.length)break;
    const pref=ex.filter(e=>e[2]==last),pool=pref.length&&Math.random()<L.pf?pref:ex;
    const p=pool[Math.floor(Math.random()*pool.length)];
    seq.push({c:p[2],r:p[0],k:p[1]});last=p[2];t[p[0]][p[1]]='';
  }
  const boxes=[];seq.forEach(q=>{const b=boxes[boxes.length-1];if(b&&b.c==q.c&&b.n<L.m){b.n++;b.cells.push([q.r,q.k])}else boxes.push({c:q.c,n:1,cells:[[q.r,q.k]]})});
  const columns=Array.from({length:L.c},()=>[]);boxes.forEach((b,k)=>columns[k%L.c].push(b));
  const cs=Math.min(320/cols,250/rows);
  S={i,L,g,rows,cols,res:g.map(r=>r.map(()=>false)),columns,slots:Array(L.s).fill(null),ants:[],state:'play',cs,ox:(W-cs*cols)/2,oy:15+(250-cs*rows)/2,chk:0};
  conf=[];hideOv();msg.textContent='Tap a box to send ants!';
  chips.textContent='Level '+(i+1);
}
const slotX=k=>W/S.slots.length*(k+.5),SY=342;
function target(color,fx,fy){
  let best=null,bd=1e9;
  S.g.forEach((row,r)=>row.forEach((v,c)=>{
    if(v===color&&!S.res[r][c]&&exposed(S.g,r,c)){
      const d=Math.hypot(S.ox+c*S.cs-fx,S.oy+r*S.cs-fy);
      if(d<bd){bd=d;best=[r,c]}
    }}));
  return best;
}
/* each box owns specific blocks; an ant takes one as soon as it is on the outside edge */
function tgt(s){for(let q=0;q<s.cells.length;q++){const r=s.cells[q][0],c=s.cells[q][1];if(exposed(S.g,r,c)){s.cells.splice(q,1);return[r,c]}}return null}
function update(dt){
  if(S.state!='play')return;
  S.slots.forEach((s,k)=>{
    if(!s)return;
    s.t-=dt;
    if(s.left>0&&s.t<=0){
      const tg=tgt(s);
      if(tg){S.res[tg[0]][tg[1]]=true;s.left--;s.out++;s.t=.14;
        S.ants.push({x:slotX(k),y:SY,r:tg[0],c:tg[1],k,c0:s.c,ph:0})}
    }
  });
  S.ants.forEach(a=>{
    const tx=a.ph?slotX(a.k):S.ox+(a.c+.5)*S.cs,ty=a.ph?SY:S.oy+(a.r+.5)*S.cs;
    const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),st=260*dt;
    if(d<=st){
      a.x=tx;a.y=ty;
      if(!a.ph){S.g[a.r][a.c]='';a.ph=1}
      else{a.done=true;const s=S.slots[a.k];if(s)s.out--}
    }else{a.x+=dx/d*st;a.y+=dy/d*st}
  });
  S.ants=S.ants.filter(a=>!a.done);
  S.slots.forEach((s,k)=>{if(s&&s.left==0&&s.out<=0)S.slots[k]=null});
  const left=S.g.flat().filter(v=>v).length;
  if(!left&&!S.ants.length){S.state='win';msg.textContent='Level complete! 🎉';setTimeout(onWin,900);
    for(let i=0;i<60;i++)conf.push({x:W/2,y:200,vx:(Math.random()-.5)*400,vy:-Math.random()*400,c:Object.values(PAL)[i%10]})}
  S.chk+=dt;
  if(S.chk>.5&&S.state=='play'){
    S.chk=0;
    if(!S.ants.length){
      const canSpawn=S.slots.some(s=>s&&s.cells.some(q=>exposed(S.g,q[0],q[1])));
      const canTap=S.slots.some(s=>!s)&&S.columns.some(c=>c.length);
      if(!canSpawn&&!canTap){S.state='lose';msg.textContent='Stuck!';setTimeout(onLose,600)}
    }
  }
}
function draw(dt){
  ctx.clearRect(0,0,W,H);
  const fg=getComputedStyle(document.body).color;
  S.g.forEach((row,r)=>row.forEach((v,c)=>{
    const x=S.ox+c*S.cs,y=S.oy+r*S.cs;
    if(v)rr(x+1,y+1,S.cs-2,S.cs-2,4,PAL[v],'rgba(0,0,0,.25)');
    else if(S.L.r[r][c]!='.'){ctx.globalAlpha=.2;ctx.fillStyle=PAL[S.L.r[r][c]];ctx.fillRect(x+S.cs/2-2,y+S.cs/2-2,4,4);ctx.globalAlpha=1}
  }));
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 15px system-ui';
  S.slots.forEach((s,k)=>{
    const x=slotX(k);
    rr(x-34,SY-22,68,44,10,'rgba(128,128,128,.15)','rgba(128,128,128,.4)');
    if(s){rr(x-30,SY-18,60,36,8,PAL[s.c],'rgba(0,0,0,.3)');ctx.fillStyle=s.c=='Y'||s.c=='W'?'#222':'#fff';ctx.fillText('🐜×'+(s.left+s.out),x,SY)}
  });
  S.ants.forEach(a=>{
    ctx.beginPath();ctx.arc(a.x,a.y,5,0,7);ctx.fillStyle=PAL[a.c0];ctx.fill();ctx.strokeStyle='#222';ctx.lineWidth=1.5;ctx.stroke();
    if(a.ph)rr(a.x-5,a.y-12,10,9,2,PAL[a.c0],'#222');
  });
  const n=S.columns.length,cw=W/n;
  S.columns.forEach((col,j)=>{
    col.slice(0,5).forEach((b,k)=>{
      const w=Math.min(76,cw-10),x=cw*(j+.5)-w/2,y=395+k*44,hide=S.L.h&&k>0;
      rr(x,y,w,38,9,hide?'#8e8ea0':PAL[b.c],k==0?fg:'rgba(0,0,0,.3)');
      ctx.fillStyle=!hide&&(b.c=='Y'||b.c=='W')?'#222':'#fff';
      ctx.fillText(hide?'?':'🐜×'+b.n,x+w/2,y+19);
    });
    if(col.length>5){ctx.fillStyle=fg;ctx.fillText('+'+(col.length-5),cw*(j+.5),395+5*44)}
  });
  conf.forEach(p=>{p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,7,7)});
  conf=conf.filter(p=>p.y<H);
}
cv.addEventListener('pointerdown',e=>{
  if(S.state!='play')return;
  const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;
  if(y<385)return;
  const j=Math.floor(x/(W/S.columns.length)),col=S.columns[j],k=S.slots.indexOf(null);
  if(!col||!col.length||k<0){if(k<0)msg.textContent='All slots busy!';return}
  const bx=col.shift();S.slots[k]={c:bx.c,left:bx.n,out:0,t:0,cells:bx.cells.slice()};msg.textContent='Go, ants!';
});
const chips=document.getElementById('chips');
document.getElementById('rs').onclick=()=>start(S.i);
let t0=performance.now();
function loop(t){const dt=Math.min((t-t0)/1000,.05);t0=t;update(dt);draw(dt);requestAnimationFrame(loop)}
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
  setProg(S.i+1);
  if(S.i===LV.length-1)
    showOv('🏆','You finished the game!','All '+LV.length+' levels are complete. The colony is proud of you.','Road map',showMap,'Replay last level',()=>start(S.i));
  else
    showOv('🎉','Congratulations!','Level '+(S.i+1)+' complete.','Next level',()=>start(S.i+1),'Road map',showMap);
}
function onLose(){
  showOv('🐜','Level failed','The ants got stuck. Try a different tap order.','Retry',()=>start(S.i),'Road map',showMap);
}

/* ---------- road map: levels unlock one by one ---------- */
function getProg(){try{return Math.min(LV.length,+localStorage.getItem('antprog')||0)}catch(e){return 0}}
function setProg(n){try{if(n>getProg())localStorage.setItem('antprog',n)}catch(e){}}
function go(i){
  document.getElementById('map').hidden=true;
  document.getElementById('game').hidden=false;
  start(i);
}
function showMap(){
  hideOv();
  document.getElementById('game').hidden=true;
  const m=document.getElementById('map'),road=document.getElementById('road'),p=getProg(),N=LV.length,GAP=78;
  m.hidden=false;
  document.getElementById('prog2').textContent='Completed '+p+' of '+N;
  let pts=[],nodes='';
  const S0=Math.max(0,Math.min(p,N-1)-60),E0=Math.min(N,S0+120);
  for(let i=S0;i<E0;i++){
    const x=50+Math.sin(i*.9)*30,y=(E0-1-i)*GAP+44;
    pts.push(x.toFixed(1)+','+y);
    const st=i<p?'done':i==p?'cur':'lock';
    nodes+='<button class="node '+st+'" style="left:'+x.toFixed(1)+'%;top:'+y+'px" data-i="'+i+'"'+(st=='lock'?' disabled':'')+
      ' aria-label="Level '+(i+1)+(st=='done'?', completed':st=='lock'?', locked':'')+'">'+(i+1)+(st=='done'?'<b>✓</b>':st=='lock'?'<b>🔒</b>':'')+'</button>';
  }
  const H=(E0-S0)*GAP+60;
  road.style.height=H+'px';
  road.innerHTML='<svg viewBox="0 0 100 '+H+'" preserveAspectRatio="none"><polyline points="'+pts.join(' ')+'"/></svg>'+nodes;
  road.onclick=e=>{const b=e.target.closest('.node');if(b&&!b.disabled)go(+b.dataset.i)};
  const t=road.querySelector('.cur')||road.querySelector('.node');
  if(t&&t.scrollIntoView)t.scrollIntoView({block:'center'});
}
document.getElementById('mp').onclick=showMap;
