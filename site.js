{
const pages=[['index.html','Home'],['people.html','People'],['research.html','Research'],['projects.html','Projects'],['get-involved.html','Get involved']];
const here=(location.pathname.split('/').pop()||'index.html');
const h=document.getElementById('site-h'),f=document.getElementById('site-f');
if(h)h.innerHTML=`<div class="bar"><a class="brand" href="index.html"><img src="img/logo-large.png" alt="">Better Lab</a><nav class="nav" aria-label="Main">${pages.map(([u,t])=>`<a href="${u}"${u==here?' aria-current="page"':''}>${t}</a>`).join('')}<a class="give" href="get-involved.html#donate">Donate</a></nav></div>`;
if(f)f.innerHTML=`<div class="wrap"><div><a class="brand" href="index.html"><img src="img/logo-large.png" alt="">Better Lab</a><p>Neuropsychology<br>Department of Psychiatry<br>Dartmouth-Hitchcock Medical Center<br>One Medical Center Drive<br>Lebanon, NH 03756</p><p><a href="mailto:SportsNeuropsychology@Hitchcock.org" style="display:inline">SportsNeuropsychology@Hitchcock.org</a></p></div><div><h3>Explore</h3>${pages.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div><div><h3>Get involved</h3><a href="get-involved.html#join">Work with us</a><a href="get-involved.html#donate">Donate</a></div><p class="fine">© 2026 Better Lab, Department of Psychiatry, Dartmouth-Hitchcock Medical Center.</p></div>`;
/* mountain ridge drawn as a neural network: nodes fill the range, linked to their nearest neighbours */
const NS='http://www.w3.org/2000/svg';
const scene=()=>`<svg class="scene net" aria-hidden="true"></svg>`;
const mk=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;
const peaks=[[.26,.48,.30],[.56,.82,.36],[.86,.62,.30],[1.05,.45,.25]];
const ridge=u=>Math.max(...peaks.map(([c,h,w])=>h*(1-Math.abs(u-c)/w)),.14)+.012*Math.sin(u*61)+.008*Math.sin(u*137);
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const C=[[232,160,90],[59,162,188],[159,214,227],[244,247,248]];
const col=t=>{t=Math.max(0,Math.min(1,t))*3;const i=Math.min(2,Math.floor(t));return `rgb(${mix(C[i],C[i+1],t-i)})`};
const draw=svg=>{
 const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
 const wide=innerWidth>860,x0=wide?W*.40:0,SW=W-x0,top=H*(wide?.12:.08);
 const R=mk(20261202),P=[];
 const N=Math.min(560,Math.round(SW*(H-top)/750));
 const Y=u=>H-(H-top)*ridge(u);
 for(let i=0;i<N;i++){const u=R(),ry=Y(u),v=Math.pow(R(),1.5);P.push([x0+u*SW,ry+(H-ry)*v,u])}
 for(let u=0;u<=1;u+=14/SW)P.push([x0+u*SW,Y(u)+R()*4,u]);
 const lvl=y=>1-(y-top)/(H-top);
 const E=new Set();let lines='';
 P.forEach((a,i)=>{
  const d=P.map((b,j)=>[(a[0]-b[0])**2+(a[1]-b[1])**2,j]).sort((p,q)=>p[0]-q[0]).slice(1,5);
  d.forEach(([dd,j])=>{const k=i<j?i+'-'+j:j+'-'+i;if(E.has(k)||dd>(SW*.07)**2)return;E.add(k);const b=P[j];
   const t=lvl((a[1]+b[1])/2),hot=E.size%23==0;
   lines+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col(t)}" stroke-opacity="${hot?.9:(.3+t*.28).toFixed(2)}"${hot?` class="sig" style="animation-delay:${(E.size%7)*.9}s"`:''}/>`});
 });
 const dots=P.map(([x,y],i)=>{const t=lvl(y),r=(.8+t*1.6+(i%11==0?1.4:0)).toFixed(1);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col(t)}" fill-opacity="${(.6+t*.4).toFixed(2)}"/>`}).join('');
 const glow=!wide?"":peaks.slice(0,3).map(([c,h])=>`<circle cx="${x0+c*SW}" cy="${H-(H-top)*h}" r="${SW*.3}" fill="url(#gl)"/>`).join('');
 svg.innerHTML=`<defs><radialGradient id="gl"><stop offset="0" stop-color="#9fd6e3" stop-opacity=".09"/><stop offset="1" stop-color="#9fd6e3" stop-opacity="0"/></radialGradient><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".7" stop-color="#022f42" stop-opacity="0"/><stop offset="1" stop-color="#022f42" stop-opacity=".35"/></linearGradient></defs>${glow}<g stroke-width=".8">${lines}</g>${dots}<rect width="${W}" height="${H}" fill="url(#fade)"/>`;
};
document.querySelectorAll('[data-scene]').forEach(el=>{el.insertAdjacentHTML('afterbegin',scene());el.querySelector('.wrap').insertAdjacentHTML('beforeend','<img class="hero-logo" src="img/logo-large.png" alt="Better Lab logo" width="896" height="1104">');const svg=el.querySelector('svg.net');new ResizeObserver(()=>draw(svg)).observe(svg)});
}
