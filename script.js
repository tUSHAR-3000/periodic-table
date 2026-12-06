const S="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const N="Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson".split(" ");
const M=[1.008,4.003,6.94,9.012,10.81,12.011,14.007,15.999,18.998,20.18,22.99,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.63,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.6,126.9,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.5,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,290,293,294,294];
const CATS={alkali:"Alkali metal",alkaline:"Alkaline earth metal",transition:"Transition metal",post:"Post-transition metal",metalloid:"Metalloid",nonmetal:"Nonmetal",halogen:"Halogen",noble:"Noble gas",lanthanide:"Lanthanide",actinide:"Actinide"};
const inn=(z,a)=>a.includes(z);
function cat(z){
  if(inn(z,[3,11,19,37,55,87]))return"alkali";
  if(inn(z,[4,12,20,38,56,88]))return"alkaline";
  if(inn(z,[2,10,18,36,54,86,118]))return"noble";
  if(inn(z,[9,17,35,53,85,117]))return"halogen";
  if(inn(z,[5,14,32,33,51,52]))return"metalloid";
  if(inn(z,[1,6,7,8,15,16,34]))return"nonmetal";
  if(z>=57&&z<=71)return"lanthanide";
  if(z>=89&&z<=103)return"actinide";
  if(inn(z,[13,31,49,50,81,82,83,84,113,114,115,116]))return"post";
  return"transition";
}
function pos(z){
  if(z==1)return[1,1];if(z==2)return[1,18];
  if(z<=4)return[2,z-2];if(z<=10)return[2,z+8];
  if(z<=12)return[3,z-10];if(z<=18)return[3,z];
  if(z<=36)return[4,z-18];if(z<=54)return[5,z-36];
  if(z<=56)return[6,z-54];if(z<=71)return[9,z-54];
  if(z<=86)return[6,z-68];if(z<=88)return[7,z-86];
  if(z<=103)return[10,z-86];return[7,z-100];
}
const ORD=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1],[6,0],[4,3],[5,2],[6,1],[7,0],[5,3],[6,2],[7,1]];
function config(z){let left=z,out=[],sh={};
  for(const[n,l]of ORD){if(!left)break;const e=Math.min(left,2*(2*l+1));left-=e;out.push(n+"spdf"[l]+"<sup>"+e+"</sup>");sh[n]=(sh[n]||0)+e}
  return{html:out.join(" "),shells:Object.keys(sh).map(k=>sh[k])}}
const E=S.map((s,i)=>({z:i+1,s,n:N[i],m:M[i],c:cat(i+1)}));
const $=(q,r=document)=>r.querySelector(q);
let favs=[];try{favs=JSON.parse(localStorage.getItem("ptfav")||"[]")}catch(e){}
const saveFav=()=>{try{localStorage.setItem("ptfav",JSON.stringify(favs))}catch(e){}};

/* ---------- Table ---------- */
let sel=E[0],filter=null,favOnly=false,raf;
const grid=$("#grid");
E.forEach(e=>{const[r,c]=pos(e.z);const b=document.createElement("button");b.className="t";b.dataset.z=e.z;
  b.style.cssText=`grid-row:${r};grid-column:${c};--c:var(--${e.c})`;
  b.innerHTML=`<small>${e.z}</small><strong>${e.s}</strong><span>${e.n}</span>`;
  b.setAttribute("aria-label",`${e.n}, atomic number ${e.z}`);grid.append(b)});
grid.onclick=ev=>{const t=ev.target.closest(".t");if(t)show(E[t.dataset.z-1])};
function refresh(){
  const q=$("#q").value.trim().toLowerCase();
  grid.querySelectorAll(".t").forEach(t=>{const e=E[t.dataset.z-1];
    const ok=(!q||e.n.toLowerCase().includes(q)||e.s.toLowerCase()==q||String(e.z)==q)&&(!filter||e.c==filter)&&(!favOnly||favs.includes(e.z));
    t.classList.toggle("dim",!ok);t.classList.toggle("fav",favs.includes(e.z));t.classList.toggle("sel",e===sel)})}
$("#q").oninput=refresh;
const chips=$("#chips");
Object.entries(CATS).forEach(([k,v])=>{const b=document.createElement("button");b.className="chip";b.style.setProperty("--c",`var(--${k})`);
  b.innerHTML=`<i></i>${v}`;b.setAttribute("aria-pressed","false");
  b.onclick=()=>{filter=filter==k?null:k;chips.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b&&filter?"true":"false"));refresh()};chips.append(b)});
const fb=document.createElement("button");fb.className="chip";fb.style.setProperty("--c","#fbbf24");fb.innerHTML="<i></i>Favourites";fb.setAttribute("aria-pressed","false");
fb.onclick=()=>{favOnly=!favOnly;fb.setAttribute("aria-pressed",favOnly);refresh()};chips.append(fb);

function show(e){sel=e;const cf=config(e.z);
  $("#side").innerHTML=`<canvas id="atom" width="520" height="520" role="img" aria-label="Animated model of a ${e.n} atom"></canvas>
  <h2>${e.n} <span style="color:var(--${e.c})">${e.s}</span></h2>
  <dl><dt>Atomic number</dt><dd>${e.z}</dd><dt>Atomic mass</dt><dd>${e.m}</dd><dt>Category</dt><dd>${CATS[e.c]}</dd>
  <dt>Electrons per shell</dt><dd>${cf.shells.join(", ")}</dd><dt>Configuration</dt><dd>${cf.html}</dd></dl>
  <div class="lab" style="margin-bottom:10px">Configurations follow the standard filling order, so a few elements differ in practice.</div>
  <button class="btn ${favs.includes(e.z)?"":"ghost"}" id="fav">${favs.includes(e.z)?"Saved to favourites":"Save to favourites"}</button>
  <button class="btn ghost" id="v3" style="margin-left:6px">View in 3D</button>`;
  $("#v3").onclick=()=>{ei=e.z-1;mode3="el";go("mol")};
  $("#fav").onclick=()=>{favs=favs.includes(e.z)?favs.filter(x=>x!=e.z):[...favs,e.z];saveFav();show(e)};
  refresh();atom(cf.shells,e.z)}
function atom(shells,z){cancelAnimationFrame(raf);const cv=$("#atom"),x=cv.getContext("2d"),C=260;
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches;let t=0;
  (function f(){x.clearRect(0,0,520,520);
    const g=x.createRadialGradient(C,C,2,C,C,26);g.addColorStop(0,"#fde68a");g.addColorStop(1,"#f59e0b");
    x.fillStyle=g;x.beginPath();x.arc(C,C,22,0,7);x.fill();
    x.fillStyle="#04121f";x.font="bold 18px sans-serif";x.textAlign="center";x.fillText(z,C,C+6);
    shells.forEach((n,i)=>{const r=55+i*(190/Math.max(shells.length,3.2));
      x.strokeStyle=(dk()?"#3b4a7a":"#9fb3d6");x.lineWidth=1;x.beginPath();x.arc(C,C,r,0,7);x.stroke();
      for(let k=0;k<n;k++){const a=t*(1.1/(i+1))+k*6.2832/n;
        x.fillStyle="#38bdf8";x.beginPath();x.arc(C+r*Math.cos(a),C+r*Math.sin(a),5,0,7);x.fill()}});
    t+=.02;if(!still)raf=requestAnimationFrame(f)})()}
const dz=Math.floor(Date.now()/864e5)%118,d=E[dz];
$("#daily").innerHTML=`<b style="color:var(--${d.c})">${d.s}</b><div><div>Element of the day: <b style="font:600 1rem inherit">${d.n}</b></div><div class="lab">Atomic number ${d.z}, ${CATS[d.c].toLowerCase()}</div></div><button class="btn ghost" style="margin-left:auto" id="dbtn">Open</button>`;
$("#dbtn").onclick=()=>{show(d);$("#side").scrollIntoView({behavior:"smooth",block:"nearest"})};
show(E[0]);

/* ---------- Tabs ---------- */
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-selected",x==b));
  ["table","quiz","cards","mol"].forEach(v=>$("#"+v).hidden=v!=b.dataset.v);
  clearInterval(timer);cancelAnimationFrame(raf2);if(b.dataset.v=="quiz")quizHome();if(b.dataset.v=="cards")cardsInit();if(b.dataset.v=="mol")molHome()});

/* ---------- Quiz ---------- */
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(p=>p[1]);
let timer,qs,qi,score,streak,mode,left;const TIME=15;
const getBoard=()=>{try{return JSON.parse(localStorage.getItem("ptboard")||"[]")}catch(e){return[]}};
function quizHome(){const bd=getBoard();
  $("#quiz").innerHTML=`<div class="card"><h2 style="margin-top:0">Test your chemistry</h2><p class="lab">10 questions, 15 seconds each. Faster answers score more.</p>
  <label>Question type <select id="mode" style="background:var(--panel);color:var(--tx);border:1px solid var(--line);border-radius:6px;padding:4px 8px"><option value="sym">Symbol to name</option><option value="name">Name to symbol</option><option value="num">Atomic number to name</option></select></label>
  <p><button class="btn" id="go">Start quiz</button></p><h3>Leaderboard</h3>
  ${bd.length?"<ol>"+bd.map(r=>`<li>${r.name}: ${r.score} points</li>`).join("")+"</ol>":'<p class="lab">No scores yet. Be the first on the board.</p>'}</div>`;
  $("#go").onclick=()=>{mode=$("#mode").value;qs=shuffle(E).slice(0,10);qi=0;score=0;streak=0;ask()}}
function ask(){clearInterval(timer);if(qi>=10)return end();const e=qs[qi];
  const names=mode=="name"?"s":"n";const wrong=shuffle(E.filter(x=>x!==e)).slice(0,3);const op=shuffle([e,...wrong]);
  const prompt=mode=="sym"?e.s:mode=="name"?e.n:e.z;left=TIME;
  $("#quiz").innerHTML=`<div class="card"><div class="row"><span>Question ${qi+1} of 10</span><span>Score ${score}${streak>1?" · streak "+streak:""}</span></div>
  <div class="meter"><div id="mt"></div></div><div class="q" style="${mode=="name"?"font-size:2rem":""}">${prompt}</div>
  <div class="row" style="justify-content:center;margin-bottom:10px">${mode=="name"?"Which symbol belongs to this element?":"Which element is this?"}</div>
  <div class="opts">${op.map(o=>`<button data-z="${o.z}">${mode=="name"?o.s:o.n}</button>`).join("")}</div></div>`;
  const opts=[...document.querySelectorAll(".opts button")];
  const done=(z)=>{clearInterval(timer);opts.forEach(b=>{b.disabled=true;if(b.dataset.z==e.z)b.classList.add("good");else if(b.dataset.z==z)b.classList.add("bad")});
    if(z==e.z){score+=10+Math.ceil(left);streak++}else streak=0;setTimeout(()=>{qi++;ask()},1000)};
  opts.forEach(b=>b.onclick=()=>done(b.dataset.z));
  timer=setInterval(()=>{left-=.1;$("#mt").style.width=Math.max(left/TIME*100,0)+"%";if(left<=0)done(0)},100)}
function end(){$("#quiz").innerHTML=`<div class="card"><h2 style="margin-top:0">Quiz finished</h2><p style="font-size:1.4rem">You scored <b>${score}</b> points.</p>
  <p><label>Your name <input id="nm" maxlength="14" style="background:var(--panel);color:var(--tx);border:1px solid var(--line);border-radius:6px;padding:6px 10px"></label></p>
  <div class="ctr"><button class="btn" id="sv">Save to leaderboard</button><button class="btn ghost" id="ag">Play again</button></div></div>`;
  $("#sv").onclick=()=>{const bd=[...getBoard(),{name:$("#nm").value.trim()||"Player",score}].sort((a,b)=>b.score-a.score).slice(0,5);
    try{localStorage.setItem("ptboard",JSON.stringify(bd))}catch(e){}quizHome()};
  $("#ag").onclick=quizHome}

/* ---------- Flashcards ---------- */
let deck=[],ci=0,known=0;
function cardsInit(){deck=shuffle(E);ci=0;known=0;card()}
function card(){const e=deck[ci];
  $("#cards").innerHTML=`<div class="card"><div class="row"><span>Card ${ci+1} of 118</span><span>Got it: ${known}</span></div>
  <button class="flip" id="fl" aria-label="Flip card"><div><p><span style="font:700 5rem Georgia,serif;color:var(--${e.c})">${e.s}</span><span class="lab">Tap to flip</span></p>
  <p class="bk"><b style="font:700 1.8rem Georgia,serif">${e.n}</b><span>Atomic number ${e.z}</span><span>Mass ${e.m}</span><span class="lab">${CATS[e.c]}</span></p></div></button>
  <div class="ctr"><button class="btn ghost" id="again">Review later</button><button class="btn" id="gotit">Got it</button><button class="btn ghost" id="shuf">Shuffle</button></div></div>`;
  $("#fl").onclick=()=>$("#fl").classList.toggle("on");
  const next=()=>{ci=(ci+1)%118;card()};
  $("#gotit").onclick=()=>{known++;next()};
  $("#again").onclick=()=>{deck.push(deck.splice(ci,1)[0]);card()};
  $("#shuf").onclick=cardsInit}

/* ---------- 3D Molecules ---------- */
const CP={H:["#f1f5f9",.3],C:["#64748b",.5],N:["#3b82f6",.46],O:["#ef4444",.44]};
const hh=.63,ring=(()=>{const a=[],b=[];for(let k=0;k<6;k++){const t=k*Math.PI/3;a.push(["C",1.4*Math.cos(t),1.4*Math.sin(t),0])}
  for(let k=0;k<6;k++){const t=k*Math.PI/3;a.push(["H",2.48*Math.cos(t),2.48*Math.sin(t),0]);b.push([k,(k+1)%6,k%2?1:2],[k,k+6,1])}return{a,b}})();
const MOL=[
 {n:"Water",f:"H₂O",shape:"Bent",ang:"104.5°",a:[["O",0,0,0],["H",.76,.59,0],["H",-.76,.59,0]],b:[[0,1,1],[0,2,1]]},
 {n:"Carbon dioxide",f:"CO₂",shape:"Linear",ang:"180°",a:[["C",0,0,0],["O",1.16,0,0],["O",-1.16,0,0]],b:[[0,1,2],[0,2,2]]},
 {n:"Methane",f:"CH₄",shape:"Tetrahedral",ang:"109.5°",a:[["C",0,0,0],["H",hh,hh,hh],["H",hh,-hh,-hh],["H",-hh,hh,-hh],["H",-hh,-hh,hh]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},
 {n:"Ammonia",f:"NH₃",shape:"Trigonal pyramidal",ang:"107°",a:[["N",0,0,0],...[0,120,240].map(d=>["H",.94*Math.cos(d*Math.PI/180),-.38,.94*Math.sin(d*Math.PI/180)])],b:[[0,1,1],[0,2,1],[0,3,1]]},
 {n:"Oxygen",f:"O₂",shape:"Linear diatomic",ang:"Double bond",a:[["O",.6,0,0],["O",-.6,0,0]],b:[[0,1,2]]},
 {n:"Nitrogen",f:"N₂",shape:"Linear diatomic",ang:"Triple bond",a:[["N",.55,0,0],["N",-.55,0,0]],b:[[0,1,3]]},
 {n:"Ethene",f:"C₂H₄",shape:"Planar",ang:"About 120°",a:[["C",.67,0,0],["C",-.67,0,0],["H",1.24,.93,0],["H",1.24,-.93,0],["H",-1.24,.93,0],["H",-1.24,-.93,0]],b:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]},
 {n:"Benzene",f:"C₆H₆",shape:"Planar hexagonal ring",ang:"120°",big:1,a:ring.a,b:ring.b}
];
let mi=0,ei=7,mode3="mol",yaw=.6,pit=.35,auto=true,zoom=1,raf2,drag,moved,hits=[],t3=0,st=[0,0];
const go=v=>document.querySelector(`nav button[data-v="${v}"]`).click();
const STATE=e=>[1,2,7,8,9,10,17,18,36,54,86].includes(e.z)?"gas":[35,80].includes(e.z)?"liquid":e.z>=104?"unknown (synthetic)":"solid";
const CD={alkali:"Soft, shiny and very reactive metals that react vigorously with water.",alkaline:"Reactive metals that form basic compounds, like calcium and magnesium.",transition:"Hard, dense metals that conduct well and often form coloured compounds.",post:"Soft metals with lower melting points than transition metals.",metalloid:"Elements between metals and nonmetals, important in electronics.",nonmetal:"Poor conductors that form the basis of life and many compounds.",halogen:"Highly reactive nonmetals that readily form salts.",noble:"Very stable gases that rarely react with other elements.",lanthanide:"Rare-earth metals used in magnets, lasers and phosphors.",actinide:"Heavy radioactive metals, several used in nuclear energy."};
const USE={1:"rocket fuel and water.",2:"balloons and cooling MRI magnets.",3:"rechargeable batteries.",6:"diamond, graphite and all organic compounds.",7:"fertilisers; makes up 78% of air.",8:"breathing and combustion.",10:"neon signs.",11:"common salt (NaCl).",13:"aircraft, cans and cookware.",14:"computer chips and solar cells.",16:"sulfuric acid and matches.",17:"water purification.",19:"plant nutrients.",20:"bones, teeth and cement.",26:"steel for buildings and machines.",29:"electrical wires.",30:"galvanising iron against rust.",47:"jewellery and electronics.",79:"jewellery and electronics.",80:"old thermometers.",82:"car batteries.",92:"nuclear power."};
function info(e,extra){const c=config(e.z),n=Math.round(e.m)-e.z;
  $("#ci").innerHTML=`<h3 style="margin:4px 0"><span style="color:var(--${e.c})">${e.s}</span> ${e.n}</h3>
  <p style="margin:4px 0">${CD[e.c]}${USE[e.z]?" Uses: "+USE[e.z]:""}</p>${extra?`<p style="margin:4px 0;color:var(--ac)">${extra}</p>`:""}
  <p class="lab" style="margin:4px 0">Atomic number ${e.z}, atomic mass ${e.m}, ${CATS[e.c].toLowerCase()}, ${STATE(e)} at room temperature. It has ${e.z} protons, about ${n} neutrons and ${e.z} electrons in shells ${c.shells.join(", ")}. Configuration: ${c.html}</p>
  <button class="btn ghost" id="otb">Open in table</button>`;
  $("#otb").onclick=()=>{go("table");show(e)}}
function molInfo(){const m=MOL[mi],cnt={};let mm=0;m.a.forEach(a=>{cnt[a[0]]=(cnt[a[0]]||0)+1;mm+=E.find(e=>e.s==a[0]).m});
  $("#ci").innerHTML=`<h3 style="margin:4px 0">${m.n} <span style="color:var(--ac)">${m.f}</span></h3><p style="margin:4px 0">Shape: ${m.shape}. Bond angle: ${m.ang}. Atoms: ${m.a.length} (${Object.entries(cnt).map(([k,v])=>k+" "+v).join(", ")}). Molar mass: ${mm.toFixed(2)} g/mol.</p><p class="lab" style="margin:4px 0">Click any atom to learn about that element.</p>`}
function molHome(){const el=mode3=="el";
  $("#mol").innerHTML=`<div class="card" style="max-width:760px"><div class="ctr" style="margin-bottom:10px"><button class="chip" id="m1" style="--c:var(--ac)" aria-pressed="${!el}">Molecules</button><button class="chip" id="m2" style="--c:var(--ac)" aria-pressed="${el}">All 118 elements</button></div>
  <div class="bar ctr" id="mb"></div>
  <canvas id="mc" width="640" height="420" style="width:100%;height:auto;aspect-ratio:640/420;background:#fff;border-radius:10px;touch-action:none;cursor:grab" role="img" aria-label="3D model, drag to rotate"></canvas>
  <div class="ctr" style="margin:10px 0"><button class="btn ghost" id="ar"></button><button class="btn ghost" id="zo">Zoom out</button><button class="btn ghost" id="zi">Zoom in</button></div>
  <div id="ci" aria-live="polite"></div><p class="lab" style="margin-bottom:0">Drag to rotate, scroll to zoom, click ${el?"the nucleus or an electron":"an atom"} for information.${el?" Orange is the nucleus, blue are electrons.":" H is white, C grey, N blue, O red."}</p></div>`;
  $("#m1").onclick=()=>{mode3="mol";molHome()};$("#m2").onclick=()=>{mode3="el";molHome()};
  if(el){$("#mb").innerHTML=`<button class="btn ghost" id="ep">Previous</button><select id="es" aria-label="Choose element" style="background:var(--panel);color:var(--tx);border:1px solid var(--line);border-radius:8px;padding:8px">${E.map((e,i)=>`<option value="${i}" ${i==ei?"selected":""}>${e.z} ${e.n} (${e.s})</option>`).join("")}</select><button class="btn ghost" id="en">Next</button>`;
    $("#es").onchange=()=>{ei=+$("#es").value;molHome()};$("#ep").onclick=()=>{ei=(ei+117)%118;molHome()};$("#en").onclick=()=>{ei=(ei+1)%118;molHome()};info(E[ei])}
  else{MOL.forEach((m,i)=>{const b=document.createElement("button");b.className="chip";b.style.setProperty("--c","var(--ac)");b.textContent=m.f+" "+m.n;b.setAttribute("aria-pressed",i==mi);b.onclick=()=>{mi=i;zoom=1;molHome()};$("#mb").append(b)});molInfo()}
  const ar=$("#ar");ar.textContent=auto?"Pause rotation":"Start rotation";ar.onclick=()=>{auto=!auto;ar.textContent=auto?"Pause rotation":"Start rotation"};
  $("#zi").onclick=()=>zoom=Math.min(zoom*1.2,2.5);$("#zo").onclick=()=>zoom=Math.max(zoom/1.2,.5);
  const cv=$("#mc");
  cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];st=[e.clientX,e.clientY];moved=false;cv.setPointerCapture(e.pointerId);cv.style.cursor="grabbing"};
  cv.onpointermove=e=>{if(!drag)return;if(Math.hypot(e.clientX-st[0],e.clientY-st[1])>5)moved=true;yaw+=(e.clientX-drag[0])*.01;pit=Math.max(-1.4,Math.min(1.4,pit+(e.clientY-drag[1])*.01));drag=[e.clientX,e.clientY]};
  cv.onpointercancel=()=>{drag=null};
  cv.onpointerup=e=>{drag=null;cv.style.cursor="grab";if(moved)return;const R=cv.getBoundingClientRect(),k=cv.width/R.width,px=(e.clientX-R.left)*k,py=(e.clientY-R.top)*k;
    pickHit(hits.filter(h=>Math.hypot(h.x-px,h.y-py)<=h.r).sort((a,b)=>a.z-b.z)[0])};
  cv.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(.5,Math.min(2.5,zoom*(e.deltaY<0?1.1:.9)))},{passive:false});
  cancelAnimationFrame(raf2);loop()}
function pickHit(h){
  if(mode3=="mol"){const m=MOL[mi];if(!h)return molInfo();const deg=m.b.filter(b=>b[0]==h.i||b[1]==h.i).length;
    info(E.find(e=>e.s==m.a[h.i][0]),`In ${m.f} this atom is bonded to ${deg} other atom${deg>1?"s":""}.`)}
  else{const e=E[ei],n=Math.round(e.m)-e.z;
    if(h&&h.k=="n")info(e,`Nucleus: ${e.z} protons and about ${n} neutrons, mass number ${Math.round(e.m)}.`);
    else if(h)info(e,`This electron is in shell ${h.i+1}, which holds ${h.n} electron${h.n>1?"s":""}.`);else info(e)}}
function loop(){if(!$("#mc"))return;if(auto&&!drag&&!matchMedia("(prefers-reduced-motion:reduce)").matches){yaw+=.006;t3+=.02}draw();raf2=requestAnimationFrame(loop)}
function sphere(x,p,col,lab){x.fillStyle=col;x.beginPath();x.arc(p.sx,p.sy,p.r,0,7);x.fill();
  const g=x.createRadialGradient(p.sx-p.r*.35,p.sy-p.r*.35,p.r*.1,p.sx,p.sy,p.r);
  g.addColorStop(0,"rgba(255,255,255,.75)");g.addColorStop(.35,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(0,0,0,.5)");
  x.fillStyle=g;x.beginPath();x.arc(p.sx,p.sy,p.r,0,7);x.fill();
  if(lab&&p.r>11){x.fillStyle=col=="#f1f5f9"?"#1e293b":"#fff";x.font=`bold ${p.r*.8}px sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillText(lab,p.sx,p.sy+1)}}
function draw(){
  const cv=$("#mc"),x=cv.getContext("2d"),W=cv.width,Hh=cv.height;x.clearRect(0,0,W,Hh);hits=[];
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
  const pr=(X,Y,Z,u)=>{const x1=X*cy+Z*sy,z1=-X*sy+Z*cy,y1=Y*cp-z1*sp,z2=Y*sp+z1*cp,f=8/(8+z2);return{sx:W/2+x1*u*f,sy:Hh/2-y1*u*f,z:z2,f}};
  if(mode3=="mol"){const m=MOL[mi],u=Math.min(W,Hh)/(m.big?7:5)*zoom;
    const P=m.a.map(([s,X,Y,Z],i)=>{const p=pr(X,Y,Z,u);p.s=s;p.i=i;p.r=CP[s][1]*u*p.f;p.c=CP[s][0];return p});
    const items=[...m.b.map(b=>({t:"b",b,z:(P[b[0]].z+P[b[1]].z)/2})),...P.map(p=>({t:"a",p,z:p.z}))].sort((a,b)=>b.z-a.z);
    for(const it of items){
      if(it.t=="b"){const[i,j,o]=it.b,A=P[i],B=P[j],dx=B.sx-A.sx,dy=B.sy-A.sy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,f=(A.f+B.f)/2,gap=.14*u*f;
        x.strokeStyle=(dk()?"#b6c0e0":"#7d8cb5");x.lineCap="round";x.lineWidth=Math.max(.06*u*f/(o>1?1.6:1),2);
        (o==1?[0]:o==2?[-.5,.5]:[-1,0,1]).forEach(k=>{x.beginPath();x.moveTo(A.sx+nx*k*gap,A.sy+ny*k*gap);x.lineTo(B.sx+nx*k*gap,B.sy+ny*k*gap);x.stroke()})}
      else{sphere(x,it.p,it.p.c,it.p.s);hits.push({x:it.p.sx,y:it.p.sy,r:Math.max(it.p.r,10),z:it.p.z,k:"a",i:it.p.i})}}}
  else{const e=E[ei],sh=config(e.z).shells,u=Hh/(2*(1+(sh.length-1)*.55+.5))*zoom*.95,items=[];
    sh.forEach((n,i)=>{const r=1+i*.55,tx=i*.8,ty=i*1.3;
      const rp=th=>{const X=r*Math.cos(th),Z=r*Math.sin(th),y1=-Z*Math.sin(tx),z1=Z*Math.cos(tx);return[X*Math.cos(ty)+z1*Math.sin(ty),y1,-X*Math.sin(ty)+z1*Math.cos(ty)]};
      x.strokeStyle=(dk()?"rgba(160,185,240,.4)":"rgba(60,90,150,.45)");x.lineWidth=1;x.beginPath();
      for(let k=0;k<=72;k++){const q=rp(k*Math.PI/36),p=pr(q[0],q[1],q[2],u);k?x.lineTo(p.sx,p.sy):x.moveTo(p.sx,p.sy)}x.stroke();
      for(let k=0;k<n;k++){const q=rp(t3/Math.pow(i+1,.7)+k*6.2832/n),p=pr(q[0],q[1],q[2],u);p.r=.11*u*p.f;items.push({t:"e",p,z:p.z,i,n})}});
    const np=pr(0,0,0,u);np.r=(.3+Math.cbrt(e.z)*.07)*u*np.f;items.push({t:"n",p:np,z:np.z});
    items.sort((a,b)=>b.z-a.z).forEach(it=>{sphere(x,it.p,it.t=="n"?"#f59e0b":"#38bdf8",it.t=="n"?e.z:"");hits.push({x:it.p.sx,y:it.p.sy,r:Math.max(it.p.r,9),z:it.p.z,k:it.t,i:it.i,n:it.n})})}}

/* ---------- Landing screen and interactivity ---------- */
const hero=$("#hero"),appEls=document.querySelectorAll("header,main");appEls.forEach(a=>a.inert=true);
["H","He","C","N","O","Na","Fe","Au","Cl","Ca","Si","Ne","Cu","Ag","K","Zn","Li","S","Al","Hg"].forEach((s,i)=>{
  const e=E.find(x=>x.s==s),b=document.createElement("span"),z=46+Math.random()*38;b.className="bub";b.textContent=s;b.dataset.k=(.3+Math.random()*1.2).toFixed(2);
  b.style.cssText=`left:${i%2?3+Math.random()*20:76+Math.random()*18}%;top:${4+(i*47)%86}%;width:${z}px;height:${z}px;--c:var(--${e.c});--d:${3+Math.random()*3}s;animation-delay:-${Math.random()*3}s`;
  b.title=e.n;hero.prepend(b)});
hero.onpointermove=e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;
  hero.querySelectorAll(".bub").forEach(b=>b.style.transform=`translate(${dx*b.dataset.k*70}px,${dy*b.dataset.k*70}px)`);
  const a=$(".atom3d");a.style.setProperty("--ay",dx*50+"deg");a.style.setProperty("--ax",-dy*40+"deg")};
$("#start").onclick=()=>{hero.classList.add("out");appEls.forEach(a=>a.inert=false);setTimeout(()=>hero.remove(),800)};
$("#start").focus();
grid.addEventListener("pointermove",e=>{const t=e.target.closest(".t");if(!t||e.pointerType!="mouse")return;const r=t.getBoundingClientRect();
  t.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*26+"deg");t.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*26+"deg")});
grid.addEventListener("pointerout",e=>{const t=e.target.closest(".t");if(t){t.style.removeProperty("--rx");t.style.removeProperty("--ry")}});
const oldShow=show;show=e=>{oldShow(e);const s=$("#side");s.classList.remove("pop");void s.offsetWidth;s.classList.add("pop")};

/* ---------- Theme toggle ---------- */
function dk(){return document.documentElement.dataset.theme=="dark"}
function setTheme(t){document.documentElement.dataset.theme=t;document.querySelectorAll(".themebtn").forEach(b=>b.textContent=t=="dark"?"Light mode":"Dark mode");try{localStorage.setItem("pttheme",t)}catch(e){}}
setTheme(dk()?"dark":"light");
document.querySelectorAll(".themebtn").forEach(b=>b.onclick=()=>setTheme(dk()?"light":"dark"));
