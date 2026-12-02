/* Road map: themed worlds (20 levels each), winding striped path, scenery, ribbons, glossy level nodes with stars */
(function(){
const NAMES=['Sunny Meadow','Mushroom Grove','Sugar Dunes','Frosty Peaks','Crystal Caves','Sunset Canyon','Ocean Shore','Starry Night'];
const THEMES=[
 {c1:'#c9f58a',c2:'#8fdcff',acc:'#ff6fa8',lm:['hill','#c98a4b'],d:[['tree','#34b95f'],['tree','#27a05a'],['flower','#ff6b9b'],['flower','#ffd23f'],['rock','#9aa7b4'],['cloud','#ffffff'],['hut','#ff8a5c']]},
 {c1:'#d6b4ff',c2:'#7a6bff',acc:'#ffd23f',lm:['hut','#ff6b9b'],d:[['mush','#ff5a7a'],['mush','#b36bff'],['mush','#ff9bd1'],['pine','#7e57c2'],['rock','#8b7bb8'],['star','#fff3b0']]},
 {c1:'#ffe7a8',c2:'#ffad66',acc:'#ff5d73',lm:['tent','#e4572e'],d:[['cactus','#3fae5a'],['cactus','#2e9a6a'],['rock','#d9a066'],['rock','#c98a4b'],['cloud','#ffffff'],['hill','#d9a066']]},
 {c1:'#e0f6ff',c2:'#86bfff',acc:'#3578ea',lm:['hut','#7fd6ff'],d:[['snow','#2f8f83'],['snow','#4aa3c7'],['rock','#c3d4e6'],['crystal','#9fe3ff'],['cloud','#ffffff']]},
 {c1:'#7a5fc9',c2:'#2d2466',acc:'#18dcff',lm:['crystal','#18dcff'],d:[['crystal','#18dcff'],['crystal','#ff6bcb'],['crystal','#a78bfa'],['mush','#18dcff'],['rock','#5b4f8a']]},
 {c1:'#ffc2a8',c2:'#ff6f91',acc:'#ffd23f',lm:['tent','#c0392b'],d:[['rock','#c0643c'],['rock','#a24a2e'],['cactus','#4caf6a'],['tree','#d98b3a'],['cloud','#fff3e0']]},
 {c1:'#b6f2e6',c2:'#4bb8e8',acc:'#ffffff',lm:['hut','#ffb27a'],d:[['shell','#ff9bb3'],['shell','#ffd166'],['tree','#2fb67a'],['rock','#8aa7b4'],['cloud','#ffffff']]},
 {c1:'#6a5ce0',c2:'#1b1550',acc:'#ffd96b',lm:['hill','#8c6bd0'],d:[['star','#ffd96b'],['star','#ffffff'],['moon','#fff3b0'],['pine','#3b3f9e'],['mush','#ff9bd1']]}
];
const SYM='<defs>'+
'<symbol id="s-tree" viewBox="0 0 60 60"><rect x="26" y="38" width="8" height="20" rx="3" fill="#8a5a33"/><circle cx="30" cy="26" r="21" fill="currentColor"/><circle cx="22" cy="19" r="7" fill="#fff" opacity=".22"/></symbol>'+
'<symbol id="s-pine" viewBox="0 0 60 60"><rect x="27" y="46" width="6" height="12" fill="#6b4423"/><polygon points="30,3 46,28 14,28" fill="currentColor"/><polygon points="30,16 53,47 7,47" fill="currentColor"/><polygon points="30,3 38,16 22,16" fill="#fff" opacity=".18"/></symbol>'+
'<symbol id="s-snow" viewBox="0 0 60 60"><rect x="27" y="46" width="6" height="12" fill="#6b4423"/><polygon points="30,3 46,28 14,28" fill="currentColor"/><polygon points="30,16 53,47 7,47" fill="currentColor"/><polygon points="30,3 37,14 23,14" fill="#fff"/><polygon points="30,17 40,30 20,30" fill="#fff"/><polygon points="30,32 43,47 17,47" fill="#fff" opacity=".9"/></symbol>'+
'<symbol id="s-mush" viewBox="0 0 60 60"><rect x="24" y="32" width="12" height="25" rx="5" fill="#fff3e0"/><path d="M5 36C5 10 55 10 55 36Z" fill="currentColor"/><circle cx="19" cy="27" r="4" fill="#fff"/><circle cx="35" cy="22" r="5" fill="#fff"/><circle cx="46" cy="31" r="3" fill="#fff"/></symbol>'+
'<symbol id="s-flower" viewBox="0 0 60 60"><rect x="28.5" y="28" width="3" height="30" fill="#3fa65a"/><ellipse cx="22" cy="46" rx="8" ry="4" fill="#3fa65a"/><g fill="currentColor"><circle cx="30" cy="11" r="8"/><circle cx="20" cy="19" r="8"/><circle cx="40" cy="19" r="8"/><circle cx="23" cy="30" r="8"/><circle cx="37" cy="30" r="8"/></g><circle cx="30" cy="21" r="7" fill="#ffd23f"/></symbol>'+
'<symbol id="s-cactus" viewBox="0 0 60 60"><rect x="22" y="8" width="16" height="50" rx="8" fill="currentColor"/><path d="M22 38H12V24M38 32H48V18" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="26" y="12" width="4" height="40" rx="2" fill="#fff" opacity=".2"/></symbol>'+
'<symbol id="s-crystal" viewBox="0 0 60 60"><polygon points="30,3 43,30 30,57 17,30" fill="currentColor"/><polygon points="30,3 43,30 30,30" fill="#fff" opacity=".35"/><polygon points="12,30 20,46 9,57 3,44" fill="currentColor" opacity=".8"/><polygon points="48,26 57,44 46,57 40,42" fill="currentColor" opacity=".8"/></symbol>'+
'<symbol id="s-rock" viewBox="0 0 60 60"><path d="M4 56L13 26L30 14L47 24L57 56Z" fill="currentColor"/><path d="M13 26L30 14V56H4Z" fill="#000" opacity=".14"/><path d="M30 14L47 24L40 30Z" fill="#fff" opacity=".25"/></symbol>'+
'<symbol id="s-tent" viewBox="0 0 60 60"><polygon points="30,5 57,56 3,56" fill="currentColor"/><polygon points="30,26 41,56 19,56" fill="#2b2147"/><polygon points="30,5 57,56 44,56" fill="#000" opacity=".14"/></symbol>'+
'<symbol id="s-hill" viewBox="0 0 60 60"><path d="M2 57C8 25 22 8 30 8S52 25 58 57Z" fill="currentColor"/><ellipse cx="30" cy="49" rx="10" ry="7" fill="#2b1a10"/><circle cx="18" cy="30" r="3" fill="#fff" opacity=".25"/><circle cx="40" cy="22" r="2.5" fill="#fff" opacity=".25"/></symbol>'+
'<symbol id="s-hut" viewBox="0 0 60 60"><rect x="10" y="28" width="40" height="28" rx="3" fill="#fff3e0"/><polygon points="4,31 30,6 56,31" fill="currentColor"/><rect x="25" y="38" width="11" height="18" rx="3" fill="#8a5a33"/><rect x="14" y="34" width="8" height="8" rx="2" fill="#8fd3ff"/><rect x="40" y="34" width="6" height="8" rx="2" fill="#8fd3ff"/></symbol>'+
'<symbol id="s-star" viewBox="0 0 60 60"><polygon points="30,4 37,22 56,23 41,35 46,54 30,43 14,54 19,35 4,23 23,22" fill="currentColor"/></symbol>'+
'<symbol id="s-moon" viewBox="0 0 60 60"><path d="M40 6A26 26 0 1 0 54 44A22 22 0 0 1 40 6Z" fill="currentColor"/></symbol>'+
'<symbol id="s-shell" viewBox="0 0 60 60"><path d="M30 56L5 26C12 6 48 6 55 26Z" fill="currentColor"/><path d="M30 56L18 14M30 56L30 10M30 56L42 14" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" fill="none"/></symbol>'+
'<symbol id="s-cloud" viewBox="0 0 60 60"><g fill="currentColor" opacity=".9"><ellipse cx="18" cy="38" rx="14" ry="11"/><ellipse cx="34" cy="30" rx="16" ry="14"/><ellipse cx="46" cy="40" rx="12" ry="9"/><rect x="12" y="38" width="38" height="11" rx="5"/></g></symbol>'+
'</defs>';
const hr=(n,k)=>{const x=Math.sin(n*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const zname=z=>NAMES[z%8]+(z>=8?' '+(Math.floor(z/8)+1):'');
window.showMap=function(){
  hideOv();
  document.getElementById('game').hidden=true;
  const m=document.getElementById('map'),road=document.getElementById('road');m.hidden=false;
  const p=getProg(),N=LV.length,stars=getStars(),GAP=84,ZS=20;
  document.getElementById('prog2').textContent='Completed '+p+' of '+N;
  const S0=Math.max(0,Math.min(p,N-1)-60),E0=Math.min(N,S0+120),H=(E0-S0)*GAP+170;
  const px=i=>200+Math.sin(i*.75)*86+Math.cos(i*.31)*18,py=i=>(E0-1-i)*GAP+95;
  const P=i=>{i=Math.min(E0-1,Math.max(S0,i));return[px(i),py(i)]};
  const seg=i=>{const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2);return'C'+(b[0]+(c[0]-a[0])/6).toFixed(1)+' '+(b[1]+(c[1]-a[1])/6).toFixed(1)+' '+(c[0]-(d[0]-b[0])/6).toFixed(1)+' '+(c[1]-(d[1]-b[1])/6).toFixed(1)+' '+c[0].toFixed(1)+' '+c[1].toFixed(1)};
  let defs='',bg='',strips='',ban='',dec='',paths='';
  const z0=Math.floor(S0/ZS),z1=Math.floor((E0-1)/ZS);
  for(let z=z0;z<=z1;z++){
    const th=THEMES[z%8],a=Math.max(S0,z*ZS),b=Math.min(E0-1,z*ZS+ZS-1);
    const top=b==E0-1?0:py(b)-GAP/2,bot=a==S0?H:py(a)+GAP/2;
    defs+='<linearGradient id="g'+z+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+th.c2+'"/><stop offset="1" stop-color="'+th.c1+'"/></linearGradient>';
    bg+='<rect x="0" y="'+top.toFixed(1)+'" width="400" height="'+(bot-top+1).toFixed(1)+'" fill="url(#g'+z+')"/>';
    if(z<z1){const nt=THEMES[(z+1)%8],yb=(py(z*ZS+ZS-1)+py(z*ZS+ZS))/2;
      defs+='<linearGradient id="b'+z+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+nt.c1+'"/><stop offset="1" stop-color="'+th.c2+'"/></linearGradient>';
      strips+='<rect x="0" y="'+(yb-70).toFixed(1)+'" width="400" height="140" fill="url(#b'+z+')"/>'}
    for(let i=a;i<=b;i++)for(let k=0;k<2;k++){
      const right=hr(i,k)<.5,x=right?348+hr(i,k+5)*38:16+hr(i,k+7)*38,sz=44+hr(i,k+3)*28,y=py(i)+(hr(i,k+4)-.5)*GAP*1.3,d=th.d[Math.floor(hr(i,k+2)*th.d.length)];
      dec+='<use href="#s-'+d[0]+'" x="'+(x-sz/2).toFixed(1)+'" y="'+(y-sz/2).toFixed(1)+'" width="'+sz.toFixed(1)+'" height="'+sz.toFixed(1)+'" style="color:'+d[1]+'"/>'}
    if(a==z*ZS){
      const left=px(a)<200,lx=left?338:62,ly=py(a)-20;
      dec+='<use href="#s-'+th.lm[0]+'" x="'+(lx-52)+'" y="'+(ly-52)+'" width="104" height="104" style="color:'+th.lm[1]+'"/>';
      const bx=left?212:12,by=py(a)+GAP*.6;
      ban+='<g transform="translate('+bx+' '+by.toFixed(1)+')"><path d="M0 4H172L186 20L172 36H0L14 20Z" fill="#b02a7a"/><path d="M0 4H172L186 20H14Z" fill="#fff" opacity=".18"/><text x="93" y="26" text-anchor="middle" font-family="ui-rounded,system-ui,sans-serif" font-size="15" font-weight="800" font-style="italic" fill="#fff">'+zname(z)+'</text></g>'}
    const i0=Math.max(S0,a-1),i1=Math.min(E0-1,b+1);let d='M'+P(i0)[0].toFixed(1)+' '+P(i0)[1].toFixed(1);
    for(let i=i0;i<i1;i++)d+=seg(i);
    paths+='<path d="'+d+'" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="28" stroke-linecap="round" transform="translate(0 5)"/>'+
      '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>'+
      '<path d="'+d+'" fill="none" stroke="'+th.acc+'" stroke-width="24" stroke-dasharray="9 13" opacity=".85"/>';
  }
  let nodes='';
  for(let i=S0;i<E0;i++){
    const st=i<p?'done':i==p?'cur':'lock',boss=(i+1)%10==0;
    nodes+='<button class="node '+st+(boss?' boss':'')+'" style="left:'+px(i).toFixed(1)+'px;top:'+py(i).toFixed(1)+'px" data-i="'+i+'"'+(st=='lock'?' disabled':'')+' aria-label="Level '+(i+1)+(st=='done'?', completed':st=='lock'?', locked':'')+'">'+(i+1)+
      (st=='done'?'<i class="st">'+'★'.repeat(stars[i]||3)+'<u>'+'★'.repeat(3-(stars[i]||3))+'</u></i>':st=='lock'?'<b>🔒</b>':'')+
      (boss&&st!='cur'?'<em>👑</em>':'')+(st=='cur'?'<span class="me">🐜</span>':'')+'</button>';
  }
  const svg='<svg width="400" height="'+H+'" viewBox="0 0 400 '+H+'" xmlns="http://www.w3.org/2000/svg">'+SYM+'<defs>'+defs+'</defs>'+bg+strips+ban+dec+paths+'</svg>';
  const k=Math.min(1,(m.clientWidth||innerWidth)/400);
  road.style.width=(400*k)+'px';road.style.height=(H*k)+'px';
  road.innerHTML='<div class="stage" style="width:400px;height:'+H+'px;transform:scale('+k+')">'+svg+nodes+'</div>';
  road.onclick=e=>{const b=e.target.closest('.node');if(b&&!b.disabled)go(+b.dataset.i)};
  const t=road.querySelector('.cur')||road.querySelector('.node');
  if(t&&t.scrollIntoView)t.scrollIntoView({block:'center'});
  window.__mapSvg=svg;
};
})();
