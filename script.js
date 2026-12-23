"use strict";
const projects=[
{id:"debt",category:"data",field:"Economic modeling",name:"Global Debt Sustainability & Forecasting Platform",description:"Analyzing sovereign debt trajectories, fiscal policy, and uncertainty through quantitative software.",tags:["Python","FastAPI","NumPy","Pandas","React"],overview:"An independent financial analytics platform for exploring government debt sustainability and the consequences of economic policy decisions.",details:["Economic data integration and country-level profiles.","Forecasting and fiscal scenario analysis, including ARIMA and exponential smoothing.","Monte Carlo risk analysis, sensitivity analysis, and walk-forward backtesting."],status:"Personal project",demo:"https://18.191.177.137/?v=2",repo:"https://github.com/veronica-foltz/gdsfp"},
{id:"pantry",category:"software",field:"AI-enabled applications",name:"PantryPal AI",description:"An application combining pantry inventory management with AI-assisted recipe recommendations.",tags:["Python","React","OpenAI API","Docker","PostgreSQL"],overview:"An AI-enabled full-stack application that helps turn available ingredients into useful recipe ideas while managing pantry inventory.",details:["Inventory workflows, search, filtering, and guest access.","OpenAI API integration for recipe generation and JWT authentication.","User feedback informed interface and recipe generation improvements."],status:"Personal project",demo:"https://main.dyyad06ps29td.amplifyapp.com/",repo:"https://github.com/veronica-foltz/pantrypal-ai"},
{id:"radar",category:"simulation",field:"Computational simulation",name:"AeroTrack",description:"An interactive civilian radar simulator with synthetic aircraft trajectories and Kalman filter state estimation.",tags:["C++17","CMake","SFML","Eigen","WebAssembly"],overview:"A civilian radar tracking simulator with a C++ estimation engine and an interactive browser-based demonstration.",details:["Simulates synthetic aircraft trajectories with a constant-velocity Kalman filter.","Visualizes aircraft tracks, history, and projected movement with interactive radar controls.","Compiles the C++ tracking engine to WebAssembly for browser access; includes automated tracking tests."],status:"Personal project",demo:"https://veronica-foltz.github.io/AeroTrack/",repo:"https://github.com/veronica-foltz/AeroTrack"},
{id:"career",category:"software",field:"Intelligent automation",name:"CareerRadar",description:"A Python system that discovers, filters, and organizes new technical job opportunities from fragmented sources.",tags:["Python","REST APIs","SQLite","Concurrency"],overview:"An automated job discovery system designed to find relevant early-career opportunities directly from employer recruiting systems.",details:["Ingests postings from multiple applicant tracking system APIs.","Applies configurable filtering rules, parallel processing, and duplicate detection.","Stores results and supports exports and automated notifications."],status:"Personal project",repo:"https://github.com/veronica-foltz/CareerRadar"},
{id:"stable",category:"software",field:"Operational systems",name:"Stable Ops",description:"A full-stack stable management application that brings daily operational workflows into one system.",tags:["React","FastAPI","PostgreSQL","JWT","AWS"],overview:"A web application for stable operations, designed to connect practical business needs with secure and maintainable software.",details:["Relational data models and REST APIs for operational records.","JWT authentication, role-based authorization, and protected data access.","Responsive dashboards, sorting, filtering, and pagination; deployed on AWS."],status:"Personal project",demo:"https://stable-ops-api.vercel.app/",repo:"https://github.com/veronica-foltz/stable-ops"},
{id:"market",category:"data",field:"Probability & analytics",name:"Prediction Market Intelligence",description:"Turning prediction-market data into historical insights, quantitative forecasts, and risk analysis.",tags:["Python","FastAPI","React","REST APIs"],overview:"A full-stack intelligence and forecasting platform designed around external prediction-market data.",details:["Integrates Polymarket and Kalshi market data through provider APIs.","Captures historical snapshots and analyzes market probabilities.","Implements exponential forecasting, drawdown analysis, and walk-forward backtesting."],status:"Personal project",demo:"https://prediction-market-intelligence.vercel.app/",repo:"https://github.com/veronica-foltz/prediction-market-intelligence"}
];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const projectLinks=(p,modal=false)=>{
 const link=(url,label,unavailable,kind)=>url
  ? `<a class="${modal?"button "+kind:"project-link"}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)} — ${esc(p.name)}">${label} <span aria-hidden="true">↗</span></a>`
  : `<span class="project-unavailable" title="${unavailable}">${unavailable}</span>`;
 return link(p.demo,"Live demo","No live demo","primary")+link(p.repo,"GitHub code","Code not published","secondary");
};
const grid=$("#projects");
grid.innerHTML=projects.map(p=>`<article class="project-card" data-category="${p.category}"><div class="card-art"><canvas data-art="${p.id}" aria-hidden="true"></canvas></div><div class="card-body"><div class="card-kicker"><span>${esc(p.field)}</span><span class="project-status">${esc(p.status)}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div><div class="card-footer"><button class="view-project" data-project="${p.id}">Project details</button><div class="project-links">${projectLinks(p)}</div></div></div></article>`).join("");
const gold="#d0b480",teal="#8eb9b7",white="#e8e3d6",line="#42616a";
function sizeCanvas(canvas,aspect=false){
 const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 if(!rect.width||!rect.height)return null;
 const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const c=canvas.getContext("2d");c.setTransform(w/600,0,0,h/260,0,0);
 return c
}
function path(c,pts,color,width=1,dash=[]){c.save();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore()}
function circ(c,x,y,r,color,fill=false,width=1){c.beginPath();c.arc(x,y,r,0,2*Math.PI);if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=width;c.stroke()}}
function mono(c,text,x,y,color="#91a5aa",size=10,align="left"){c.fillStyle=color;c.font=size+"px monospace";c.textAlign=align;c.fillText(text,x,y)}
function rect(c,x,y,w,h,stroke,fill){if(fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.strokeRect(x,y,w,h)}}
function dots(c,x,y,r,col){circ(c,x,y,r,col,true);circ(c,x,y,r+3,col,false,.4)}
function base(c,id){let g=c.createLinearGradient(0,0,600,260);g.addColorStop(0,"#172d37");g.addColorStop(1,"#0d1c25");c.fillStyle=g;c.fillRect(0,0,600,260);for(let x=20;x<600;x+=30)path(c,[[x,0],[x,260]],"#27424b66",.5);for(let y=20;y<260;y+=30)path(c,[[0,y],[600,y]],"#27424b66",.5);rect(c,16,16,568,228,"#48636a66"); const labels={debt:"SOVEREIGN DEBT / SCENARIO MODEL",market:"MARKET PROBABILITIES / TIME SERIES",radar:"CIVILIAN TRACKING / SIMULATED SIGNAL",career:"DATA INGESTION / PROCESS FLOW",stable:"OPERATIONS / RELATIONAL DATA MODEL",pantry:"AI RECOMMENDATIONS / APPLICATION FLOW",caelum:"EARTH–MOON–SUN / ORBITAL CONCEPT"};mono(c,labels[id],29,32,gold,10);mono(c,"ILLUSTRATIVE",570,231,"#7e9aa0",9,"right")}
function plot(c,id){
 let X=66,Y=53,W=475,H=154;for(let i=0;i<=4;i++){let y=Y+H*i/4;path(c,[[X,y],[X+W,y]],"#54727a66",.7);mono(c,id==="debt"?String(140-i*25):String(100-i*25)+"%",X-9,y+4,"#829ca1",10,"right")}for(let i=0;i<=8;i++)path(c,[[X+W*i/8,Y],[X+W*i/8,Y+H]],"#36505a80",.5);
 path(c,[[X,Y],[X,Y+H],[X+W,Y+H]],"#799296",.8);
 const series=(values,col,width=1.4,dash=[])=>path(c,values.map((v,i)=>[X+W*i/(values.length-1),Y+H*(1-v)]),col,width,dash);
 if(id==="debt"){
 const mid=[.27,.29,.35,.32,.41,.46,.58,.58,.70,.77,.82,.88],upper=mid.map((v,i)=>Math.min(.99,v+.06+i*.012)),lower=mid.map((v,i)=>Math.max(.01,v-.05-i*.014));
 c.beginPath();upper.forEach((v,i)=>{let p=[X+W*i/(upper.length-1),Y+H*(1-v)];i?c.lineTo(...p):c.moveTo(...p)});lower.slice().reverse().forEach((v,i)=>c.lineTo(X+W*(lower.length-1-i)/(lower.length-1),Y+H*(1-v)));c.closePath();c.fillStyle="#d0b48020";c.fill();
 series(upper,"#b59d78",.8,[4,5]);series(lower,"#b59d78",.8,[4,5]);series(mid,gold,2.2);
 for(let i=0;i<4;i++)series(mid.map((v,j)=>Math.max(.02,Math.min(.99,v+Math.sin(j*.8+i*2)*.055+j*(i-1.5)*.006))),"#93b6b36e",.8);
 mono(c,"BASELINE",X+W-5,59,gold,10,"right");mono(c,"UNCERTAINTY BAND",X+W-5,72,"#b79065",8,"right");
 }else{series([.22,.31,.30,.42,.34,.54,.50,.67,.61,.72,.70,.83,.70,.77,.86,.91],teal,2);series([.80,.77,.81,.73,.75,.66,.68,.54,.55,.49,.40,.36,.42,.32,.29,.24],gold,1.6);for(let k=0;k<3;k++)series(Array.from({length:16},(_,i)=>.1+k*.12+Math.sin(i*.6+k)*.045+i*.012),"#6b949a70",.8);mono(c,"MARKET A",X+W-5,61,teal,10,"right");mono(c,"MARKET B",X+W-5,74,gold,10,"right")}
 for(let i=0;i<=4;i++)mono(c,String(i+1).padStart(2,"0"),X+W*i/4,Y+H+15,"#829ca1",9,"center")
}
function radar(c){
 const x=300,y=136,r=97;for(let j=1;j<=4;j++)circ(c,x,y,r*j/4,"#6f9b9c95",false,.8);for(let a=0;a<Math.PI*2;a+=Math.PI/6)path(c,[[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],"#688e9260",.65);
 c.beginPath();c.moveTo(x,y);c.arc(x,y,r,-1.44,-.30);c.closePath();c.fillStyle="#9cbfad1a";c.fill();path(c,[[x,y],[x+Math.cos(-.30)*r,y+Math.sin(-.30)*r]],"#a9cead",1.4);
 [[250,81],[356,117],[288,182],[385,163],[207,142]].forEach((p,i)=>{path(c,[[p[0]-15,p[1]+9],[p[0]-7,p[1]+4],p],i%2?teal:gold,1.2,[2,3]);dots(c,...p,3,i%2?teal:gold);mono(c,"T"+(i+1),p[0]+7,p[1]-5,white,9)});
 mono(c,"TRACKS",46,68,gold,10);for(let i=0;i<4;i++){mono(c,"T0"+(i+1),46,89+i*21,teal,10);path(c,[[78,86+i*21],[115+i*7,86+i*21]],"#759995",1.5)}mono(c,"N",300,39,white,9,"center");mono(c,"E",407,138,white,9);
}
function node(c,x,y,w,h,label,sub,col){rect(c,x,y,w,h,col,"#17333e");mono(c,label,x+w/2,y+h/2-3,white,11,"center");if(sub)mono(c,sub,x+w/2,y+h/2+12,col,9,"center")}
function flow(c,id){
 const col=id==="stable"?gold:teal;const lx=46,mid=230,rx=420;
 if(id==="career"){["ATS APIs","Career pages","Job feeds"].forEach((s,i)=>{node(c,lx,61+i*51,110,36,s,"",teal);path(c,[[156,79+i*51],[186,79+i*51],[186,130],[mid,130]],"#7ca6aa",1)});node(c,mid,103,130,54,"PROCESS","FILTER · DEDUP",gold);path(c,[[360,130],[389,130],[389,89],[rx,89]],gold,1);path(c,[[360,130],[389,130],[389,176],[rx,176]],gold,1);node(c,rx,65,133,48,"SQLite","STORE",teal);node(c,rx,152,133,48,"Notifications","DELIVER",teal)}
 else if(id==="stable"){node(c,65,102,120,53,"React","DASHBOARD",teal);node(c,241,102,119,53,"FastAPI","AUTH · CRUD",gold);node(c,410,102,125,53,"PostgreSQL","DATA",teal);path(c,[[185,128],[241,128]],gold,1.4);path(c,[[360,128],[410,128]],gold,1.4);node(c,241,48,119,37,"JWT / RBAC","",teal);path(c,[[300,85],[300,102]],teal,1);node(c,241,178,119,37,"Operational records","",teal);path(c,[[300,155],[300,178]],teal,1);}
 else {node(c,53,104,116,55,"Inventory","INGREDIENTS",teal);node(c,242,104,121,55,"FastAPI","APP LOGIC",gold);node(c,434,104,112,55,"Recipes","SUGGESTIONS",teal);path(c,[[169,130],[242,130]],teal,1.5);path(c,[[363,130],[434,130]],teal,1.5);node(c,241,53,123,35,"OpenAI API","",gold);node(c,241,177,123,35,"PostgreSQL","",teal);path(c,[[302,88],[302,104]],gold,1);path(c,[[302,159],[302,177]],teal,1);}
}
function celestial(c){let ox=300,oy=136;for(let j=1;j<=4;j++){c.beginPath();c.ellipse(ox,oy,j*52,j*22,-.14,0,Math.PI*2);c.strokeStyle="#618a8e";c.lineWidth=.6;c.stroke()}let sun=c.createRadialGradient(205,130,0,205,130,38);sun.addColorStop(0,"#f4e1a4");sun.addColorStop(.27,"#d8b773");sun.addColorStop(1,"#d8b77300");circ(c,205,130,38,sun,true);circ(c,205,130,17,gold,true);circ(c,410,104,29,"#497b8c",true);circ(c,410,104,30,teal,false,1);for(let i=0;i<3;i++){c.beginPath();c.ellipse(410,104,29,10+i*5,-.4,0,Math.PI*2);c.strokeStyle="#b9d1c486";c.stroke()}c.beginPath();c.ellipse(410,104,58,33,.2,0,Math.PI*2);c.strokeStyle="#d0b480";c.setLineDash([3,3]);c.stroke();c.setLineDash([]);circ(c,463,129,9,"#c4c7bf",true);mono(c,"SUN",205,181,gold,11,"center");mono(c,"EARTH",410,61,teal,11,"center");mono(c,"MOON",482,150,white,11);}
function renderArt(cv,id){const c=sizeCanvas(cv);if(!c)return;base(c,id);if(id==="debt"||id==="market")plot(c,id);else if(id==="radar")radar(c);else if(id==="caelum")celestial(c);else flow(c,id)}
function allArt(){document.querySelectorAll("canvas[data-art]").forEach(c=>renderArt(c,c.dataset.art))}
allArt();new ResizeObserver(allArt).observe(grid);
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});document.querySelectorAll(".project-card").forEach(card=>card.hidden=btn.dataset.filter!=="all"&&card.dataset.category!==btn.dataset.filter);requestAnimationFrame(allArt)}));
const dialog=$("#project-dialog");let lastFocus;
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-project]");if(!btn)return;const p=projects.find(p=>p.id===btn.dataset.project);lastFocus=btn;$("#detail-content").innerHTML=`<div class="card-kicker">${esc(p.field)} · ${esc(p.status)}</div><h2 id="detail-title">${esc(p.name)}</h2><p>${esc(p.overview)}</p><h3>${p.status.includes("development")?"Project direction":"Engineering work"}</h3><ul>${p.details.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3>Technology</h3><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div><div class="dialog-links">${projectLinks(p,true)}</div><p class="dialog-note">Technical illustration is conceptual, not a live data feed.</p>`;dialog.showModal();requestAnimationFrame(()=>renderArt($("#detail-canvas"),p.id));document.body.style.overflow="hidden"});
$(".close-dialog").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener("close",()=>{document.body.style.overflow="";if(lastFocus)lastFocus.focus()});
const orbit=$("#orrery"),oc=orbit.getContext("2d");
let paused=matchMedia("(prefers-reduced-motion: reduce)").matches,t=0,last=0,raf=0;
const toggle=$("#pause-motion");function toggleLabel(){toggle.textContent=paused?"▶":"Ⅱ";toggle.setAttribute("aria-label",paused?"Play orbital animation":"Pause orbital animation");toggle.title=toggle.getAttribute("aria-label")}
function drawOrbit(ts=0){
 if(!paused&&last)t+=Math.min(40,ts-last)*.0001;last=ts;
 const bounds=orbit.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),w=Math.round(bounds.width*dpr),h=Math.round(bounds.height*dpr);if(!w||!h)return;
 if(orbit.width!==w||orbit.height!==h){orbit.width=w;orbit.height=h}
 oc.setTransform(w/600,0,0,h/600,0,0);oc.clearRect(0,0,600,600);
 const cx=300,cy=287;
 let grad=oc.createRadialGradient(cx,cy,0,cx,cy,255);grad.addColorStop(0,"#45616444");grad.addColorStop(1,"#233e4500");oc.fillStyle=grad;oc.fillRect(0,0,600,600);
 for(let i=0;i<80;i++){const x=30+((i*143.71)%540),y=35+((i*89.13)%500);circ(oc,x,y,i%9===0?1.25:.65,i%9===0?"#d5c49eaa":"#86a6a76b",true)}
 for(let r of [62,103,145,188,230])circ(oc,cx,cy,r,"#5f82877c",false,.8);
 for(let j=0;j<24;j++){let a=j*Math.PI/12;path(oc,[[cx+Math.cos(a)*213,cy+Math.sin(a)*213],[cx+Math.cos(a)*230,cy+Math.sin(a)*230]],"#79959789",.7)}
 path(oc,[[48,cy],[552,cy]],"#5e898b5c",.7,[3,6]);path(oc,[[cx,34],[cx,540]],"#5e898b5c",.7,[3,6]);
 const orb=[{rx:221,ry:79,a:-.58,col:gold,s:1.1,phase:.20},{rx:194,ry:96,a:.73,col:teal,s:-.72,phase:2.3},{rx:151,ry:65,a:-1.31,col:"#9eaead",s:1.5,phase:4.8},{rx:119,ry:41,a:.21,col:"#bfa56f",s:-1.2,phase:3.4}];
 orb.forEach((o,i)=>{oc.beginPath();oc.ellipse(cx,cy,o.rx,o.ry,o.a,0,Math.PI*2);oc.strokeStyle=o.col;oc.lineWidth=i===0?1.25:.9;oc.globalAlpha=.78;oc.stroke();oc.globalAlpha=1;let phi=o.phase+t*o.s,x=o.rx*Math.cos(phi),y=o.ry*Math.sin(phi),px=cx+x*Math.cos(o.a)-y*Math.sin(o.a),py=cy+x*Math.sin(o.a)+y*Math.cos(o.a);circ(oc,px,py,11,o.col+"18",true);dots(oc,px,py,i===0?5:4,o.col)});
 let centerGlow=oc.createRadialGradient(cx,cy,0,cx,cy,31);centerGlow.addColorStop(0,"#f5d696a0");centerGlow.addColorStop(1,"#c4a56600");circ(oc,cx,cy,31,centerGlow,true);circ(oc,cx,cy,8,gold,true);circ(oc,cx,cy,14,"#dfc48d94",false,.8);
 // Fine technical marks and simple labels.
 const annotations=[{x:94,y:82,side:1,txt:"01 / DATA",target:[181,138]},{x:510,y:115,side:-1,txt:"02 / MODEL",target:[454,192]},{x:90,y:465,side:1,txt:"03 / SIMULATE",target:[145,371]},{x:514,y:476,side:-1,txt:"04 / AUTOMATE",target:[440,405]}];
 annotations.forEach(a=>{mono(oc,a.txt,a.x,a.y-9,"#b9c8c7",11,a.side===1?"left":"right");path(oc,[[a.x,a.y],[a.x+46*a.side,a.y],a.target],"#86a6a493",.8);circ(oc,a.target[0],a.target[1],2,gold,true)});
 mono(oc,"N",cx,45,gold,10,"center");mono(oc,"S",cx,541,gold,10,"center");mono(oc,"W",55,cy-9,gold,10);mono(oc,"E",545,cy-9,gold,10,"right");
 if(!paused)raf=requestAnimationFrame(drawOrbit);
}
toggle.addEventListener("click",()=>{paused=!paused;cancelAnimationFrame(raf);last=0;toggleLabel();drawOrbit(performance.now())});toggleLabel();drawOrbit(performance.now());new ResizeObserver(()=>{if(paused)drawOrbit(performance.now())}).observe(orbit);
