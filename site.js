{
const pages=[['index.html','Home'],['people.html','People'],['research.html','Research'],['projects.html','Projects'],['get-involved.html','Get involved']];
const here=(location.pathname.split('/').pop()||'index.html');
const h=document.getElementById('site-h'),f=document.getElementById('site-f');
if(h)h.innerHTML=`<div class="bar"><a class="brand" href="index.html"><img src="logo.png" alt="">Better Lab</a><nav class="nav" aria-label="Main">${pages.map(([u,t])=>`<a href="${u}"${u==here?' aria-current="page"':''}>${t}</a>`).join('')}<a class="give" href="get-involved.html#donate">Donate</a></nav></div>`;
if(f)f.innerHTML=`<div class="wrap"><div><a class="brand" href="index.html"><img src="logo.png" alt="">Better Lab</a><p>Neuropsychology research at Your University.<br>Room 000, Psychology Building, City.</p><p>betterlab@university.edu</p></div><div><h3>Explore</h3>${pages.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div><div><h3>Take part</h3><a href="get-involved.html#participate">Join a study</a><a href="get-involved.html#join">Work with us</a><a href="get-involved.html#donate">Donate</a></div><p class="fine">© 2026 Better Lab. Placeholder details shown until the real ones are added.</p></div>`;
/* layered mountain scene in the logo's palette */
const scene=()=>`<svg class="scene" viewBox="0 0 1200 560" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03455f"/><stop offset=".7" stop-color="#0d6e96"/><stop offset="1" stop-color="#3ba2bc"/></linearGradient>
<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8fb0"/><stop offset="1" stop-color="#11648a"/></linearGradient>
<linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a3e"/><stop offset="1" stop-color="#7b461a"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#sky)"/>
<g class="drift" fill="#fff" opacity=".12"><ellipse cx="820" cy="110" rx="140" ry="18"/><ellipse cx="1010" cy="160" rx="90" ry="12"/><ellipse cx="700" cy="180" rx="70" ry="10"/></g>
<path d="M380 560 L560 400 L760 210 L860 300 L960 170 L1200 380 L1200 560 L560 560Z" fill="url(#far)"/>
<path d="M760 210 L720 252 L748 246 L770 262 L792 240 L812 252Z M960 170 L915 210 L945 204 L962 222 L985 200 L1010 212Z" fill="#f4f7f8"/>
<path d="M440 560 L600 430 L840 250 L940 330 L1040 260 L1200 360 L1200 560 L600 560Z" fill="#0b5a7e"/>
<path d="M840 250 L800 282 L826 278 L846 296 L866 276 L884 286Z M1040 260 L1010 284 L1034 282 L1050 296 L1068 280Z" fill="#e7eef0"/>
<path d="M480 560 C620 430 760 400 880 430 C990 455 1080 400 1200 420 L1200 560Z" fill="url(#hill)"/>
<path d="M650 560 C760 490 880 480 980 500 C1070 515 1140 480 1200 490 L1200 560Z" fill="#7b461a"/>
<path d="M880 430 C990 455 1080 400 1200 420 L1200 432 C1080 414 990 468 880 444Z" fill="#e8a05a" opacity=".55"/>
</svg>`;
document.querySelectorAll('[data-scene]').forEach(el=>el.insertAdjacentHTML('afterbegin',scene()));
}
