const RAW="H Hydrogen 1.008|He Helium 4.0026|Li Lithium 6.94|Be Beryllium 9.0122|B Boron 10.81|C Carbon 12.011|N Nitrogen 14.007|O Oxygen 15.999|F Fluorine 18.998|Ne Neon 20.180|Na Sodium 22.990|Mg Magnesium 24.305|Al Aluminium 26.982|Si Silicon 28.085|P Phosphorus 30.974|S Sulfur 32.06|Cl Chlorine 35.45|Ar Argon 39.95|K Potassium 39.098|Ca Calcium 40.078|Sc Scandium 44.956|Ti Titanium 47.867|V Vanadium 50.942|Cr Chromium 51.996|Mn Manganese 54.938|Fe Iron 55.845|Co Cobalt 58.933|Ni Nickel 58.693|Cu Copper 63.546|Zn Zinc 65.38|Ga Gallium 69.723|Ge Germanium 72.630|As Arsenic 74.922|Se Selenium 78.971|Br Bromine 79.904|Kr Krypton 83.798|Rb Rubidium 85.468|Sr Strontium 87.62|Y Yttrium 88.906|Zr Zirconium 91.224|Nb Niobium 92.906|Mo Molybdenum 95.95|Tc Technetium 98|Ru Ruthenium 101.07|Rh Rhodium 102.91|Pd Palladium 106.42|Ag Silver 107.87|Cd Cadmium 112.41|In Indium 114.82|Sn Tin 118.71|Sb Antimony 121.76|Te Tellurium 127.60|I Iodine 126.90|Xe Xenon 131.29|Cs Caesium 132.91|Ba Barium 137.33|La Lanthanum 138.91|Ce Cerium 140.12|Pr Praseodymium 140.91|Nd Neodymium 144.24|Pm Promethium 145|Sm Samarium 150.36|Eu Europium 151.96|Gd Gadolinium 157.25|Tb Terbium 158.93|Dy Dysprosium 162.50|Ho Holmium 164.93|Er Erbium 167.26|Tm Thulium 168.93|Yb Ytterbium 173.05|Lu Lutetium 174.97|Hf Hafnium 178.49|Ta Tantalum 180.95|W Tungsten 183.84|Re Rhenium 186.21|Os Osmium 190.23|Ir Iridium 192.22|Pt Platinum 195.08|Au Gold 196.97|Hg Mercury 200.59|Tl Thallium 204.38|Pb Lead 207.2|Bi Bismuth 208.98|Po Polonium 209|At Astatine 210|Rn Radon 222|Fr Francium 223|Ra Radium 226|Ac Actinium 227|Th Thorium 232.04|Pa Protactinium 231.04|U Uranium 238.03|Np Neptunium 237|Pu Plutonium 244|Am Americium 243|Cm Curium 247|Bk Berkelium 247|Cf Californium 251|Es Einsteinium 252|Fm Fermium 257|Md Mendelevium 258|No Nobelium 259|Lr Lawrencium 266|Rf Rutherfordium 267|Db Dubnium 268|Sg Seaborgium 269|Bh Bohrium 270|Hs Hassium 277|Mt Meitnerium 278|Ds Darmstadtium 281|Rg Roentgenium 282|Cn Copernicium 285|Nh Nihonium 286|Fl Flerovium 289|Mc Moscovium 290|Lv Livermorium 293|Ts Tennessine 294|Og Oganesson 294";
const CATS={alkali:"Alkali metals",alkaline:"Alkaline earth metals",transition:"Transition metals",post:"Post-transition metals",metalloid:"Metalloids",nonmetal:"Reactive nonmetals",halogen:"Halogens",noble:"Noble gases",lanthanide:"Lanthanides",actinide:"Actinides"};
const inSet=(z,a)=>a.includes(z);
function cat(z){
 if(inSet(z,[3,11,19,37,55,87]))return"alkali";
 if(inSet(z,[4,12,20,38,56,88]))return"alkaline";
 if(inSet(z,[2,10,18,36,54,86,118]))return"noble";
 if(inSet(z,[9,17,35,53,85,117]))return"halogen";
 if(inSet(z,[5,14,32,33,51,52]))return"metalloid";
 if(inSet(z,[1,6,7,8,15,16,34]))return"nonmetal";
 if(z>=57&&z<=71)return"lanthanide";
 if(z>=89&&z<=103)return"actinide";
 if(inSet(z,[13,31,49,50,81,82,83,84,113,114,115,116]))return"post";
 return"transition";
}
function pos(z){
 if(z==1)return[1,1,0];if(z==2)return[1,18,0];
 const p=z<=10?2:z<=18?3:z<=36?4:z<=54?5:z<=86?6:7;
 const i=z-[0,0,3,11,19,37,55,87][p];
 if(p<4)return[p,i<2?i+1:i+11,p];
 if(p<6)return[p,i+1,p];
 if(i<2)return[p,i+1,p];
 if(i<=16)return[p==6?9:10,i+1,p];
 return[p,i-13,p];
}
function state(z){return inSet(z,[35,80])?"Liquid":inSet(z,[1,2,7,8,9,10,17,18,36,54,86])?"Gas":z==118?"Gas (predicted)":z>=104||inSet(z,[85,87,61,43])&&false?"Unknown":"Solid"}
const els=RAW.split("|").map((r,k)=>{const[s,n,m]=r.split(" ");const z=k+1;const[row,col,per]=pos(z);
 const f=row>=9;const block=f?"f":z==2?"s":col<=2?"s":col>=13?"p":"d";
 return{z,s,n,m,c:cat(z),row,col,per,block,group:f?"n/a (f-block)":col};});
const T=document.getElementById("table");
const btns={};
els.forEach(e=>{
 const b=document.createElement("button");b.className="el";b.style.setProperty("--c",`var(--${e.c})`);
 b.style.gridRow=e.row;b.style.gridColumn=e.col;
 b.innerHTML=`<span class="n">${e.z}</span><span class="s">${e.s}</span><span class="m">${e.n}</span>`;
 b.setAttribute("aria-label",`${e.n}, atomic number ${e.z}`);
 b.onclick=()=>{pick(e);if(!qz&&matchMedia("(max-width:900px)").matches)document.getElementById("detail").scrollIntoView({behavior:"smooth",block:"nearest"});};T.appendChild(b);btns[e.z]=b;});
[[6,"57–71","lanthanide"],[7,"89–103","actinide"]].forEach(([r,t,c])=>{
 const d=document.createElement("div");d.className="ph";d.textContent=t;d.style.gridRow=r;d.style.gridColumn=3;d.style.background=`var(--${c})`;T.appendChild(d);});
let sel=null,filter=null,qz=null,score=0,asked=0;
function pick(e){
 if(qz){answer(e);return}
 if(sel)btns[sel.z].classList.remove("sel");sel=e;btns[e.z].classList.add("sel");
 const big=document.getElementById("big");big.style.setProperty("--c",`var(--${e.c})`);
 big.innerHTML=`<span class="n">${e.z}</span><span class="s">${e.s}</span><span class="m">${e.m}</span>`;
 document.getElementById("dname").textContent=e.n;
 const rows=[["Atomic number",e.z],["Atomic mass",e.m+" u"],["Category",CATS[e.c]],["Group",e.group],["Period",e.per],["Block",e.block+"-block"],["State at room temperature",state(e.z)]];
 document.getElementById("dl").innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
 drawAtom(e);
}
function apply(){
 const q=document.getElementById("q").value.trim().toLowerCase();
 els.forEach(e=>{
  const mq=!q||e.n.toLowerCase().includes(q)||e.s.toLowerCase()==q||String(e.z)==q;
  btns[e.z].classList.toggle("dim",!(mq&&(!filter||e.c==filter)));});
}
document.getElementById("q").oninput=apply;
const L=document.getElementById("legend");
Object.entries(CATS).forEach(([k,v])=>{
 const b=document.createElement("button");b.setAttribute("aria-pressed","false");
 b.innerHTML=`<i style="background:var(--${k})"></i>${v}`;
 b.onclick=()=>{filter=filter==k?null:k;[...L.children].forEach(x=>x.setAttribute("aria-pressed","false"));if(filter)b.setAttribute("aria-pressed","true");apply();};
 L.appendChild(b);});
const QB=document.getElementById("quizbar");
function ask(){qz=els[Math.floor(Math.random()*118)];QB.innerHTML=`<b>Quiz:</b> find <b>${qz.n}</b> &nbsp; Score ${score}/${asked}`;}
function answer(e){
 asked++;const ok=e.z==qz.z;if(ok)score++;
 const b=btns[e.z];b.classList.add(ok?"ok":"bad");
 if(!ok)btns[qz.z].classList.add("ok");
 const prev=[b,btns[qz.z]];setTimeout(()=>{prev.forEach(x=>x.classList.remove("ok","bad"));ask();},900);
 qz={z:-1};
}
document.getElementById("quiz").onclick=function(){
 if(qz){qz=null;QB.style.display="none";this.textContent="Start quiz";return}
 score=0;asked=0;QB.style.display="block";this.textContent="Stop quiz";ask();};
document.getElementById("theme").onclick=()=>{
 const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme=="dark":matchMedia("(prefers-color-scheme:dark)").matches;
 r.dataset.theme=dark?"light":"dark";};
const EX={24:[2,8,13,1],29:[2,8,18,1],41:[2,8,18,12,1],42:[2,8,18,13,1],44:[2,8,18,15,1],45:[2,8,18,16,1],46:[2,8,18,18],47:[2,8,18,18,1],57:[2,8,18,18,9,2],58:[2,8,18,19,9,2],64:[2,8,18,25,9,2],78:[2,8,18,32,17,1],79:[2,8,18,32,18,1],89:[2,8,18,32,18,9,2],90:[2,8,18,32,18,10,2],91:[2,8,18,32,20,9,2],92:[2,8,18,32,21,9,2],93:[2,8,18,32,22,9,2],96:[2,8,18,32,25,9,2],103:[2,8,18,32,32,8,3]};
const ORDER=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1],[6,0],[4,3],[5,2],[6,1],[7,0],[5,3],[6,2],[7,1]];
function shells(z){
 if(EX[z])return EX[z];
 let r=z;const sh=[];
 for(const[n,l]of ORDER){if(r<=0)break;const t=Math.min(2*(2*l+1),r);sh[n-1]=(sh[n-1]||0)+t;r-=t;}
 return sh;
}
const A=document.createElement("div");A.id="atom";
document.getElementById("detail").appendChild(A);
function drawAtom(e){
 const sh=shells(e.z),n=sh.length,R=n>1?34:60,step=n>1?Math.min(32,(132-34)/(n-1)):0;
 let g="";
 sh.forEach((c,i)=>{
  const r=R+i*step;
  g+=`<circle cx="150" cy="150" r="${r}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
  let d="";
  for(let k=0;k<c;k++){const a=2*Math.PI*k/c;d+=`<circle cx="${(150+r*Math.cos(a)).toFixed(1)}" cy="${(150+r*Math.sin(a)).toFixed(1)}" r="3.4" fill="var(--accent)"/>`;}
  g+=`<g class="ring${i%2?" rev":""}" style="animation-duration:${6+i*3}s">${d}</g>`;
 });
 const svg=`<svg viewBox="0 0 300 300" role="img" aria-label="Bohr model of ${e.n}">${g}<circle cx="150" cy="150" r="17" fill="var(--${e.c})" stroke="var(--text)" stroke-width="1.5"/><text x="150" y="155" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">${e.s}</text></svg>`;
 const N=Math.max(0,Math.round(parseFloat(e.m))-e.z),K="KLMNOPQ";
 A.innerHTML=svg+`<div><h3>Atomic structure of ${e.n}</h3><p>Protons: <b>${e.z}</b> &nbsp; Electrons: <b>${e.z}</b> &nbsp; Neutrons: <b>≈${N}</b></p><div class="shells">${sh.map((c,i)=>`<span>${K[i]} shell: ${c}</span>`).join("")}</div><p class="note">Simplified Bohr model. Real electrons occupy orbitals, not circular paths. Configurations for the heaviest elements are predicted.</p></div>`;
}
pick(els[25]);

document.documentElement.dataset.theme="dark";
const NEON={alkali:"#ff6b6b",alkaline:"#ffa94d",transition:"#4dabf7",post:"#51cf66",metalloid:"#b197fc",nonmetal:"#ffe066",halogen:"#f783ac",noble:"#3bc9db",lanthanide:"#748ffc",actinide:"#e599f7"};
const mini=document.getElementById("mini");
els.forEach(e=>{const i=document.createElement("i");i.style.gridRow=e.row;i.style.gridColumn=e.col;i.style.setProperty("--cc",NEON[e.c]);i.style.setProperty("--d",(e.col+e.row)*0.12+"s");mini.appendChild(i);});
const fl=document.getElementById("float");
["H","He","C","N","O","Fe","Au","Na","Cl","Ag","U","Ne","Si","Cu","Zn","K","Ca","Hg"].forEach(s=>{const d=document.createElement("span");d.textContent=s;d.style.left=Math.random()*92+"%";d.style.top=Math.random()*88+"%";d.style.fontSize=1.6+Math.random()*2.6+"rem";d.style.animationDelay=-Math.random()*12+"s";d.style.animationDuration=10+Math.random()*10+"s";fl.appendChild(d);});
const land=document.getElementById("landing"),app=document.getElementById("app");
Object.values(btns).forEach((b,i)=>b.style.setProperty("--i",i));
document.getElementById("go").onclick=()=>{land.classList.add("leave");app.hidden=false;T.classList.remove("show");void T.offsetWidth;T.classList.add("show");setTimeout(()=>{land.hidden=true},600);window.scrollTo(0,0);};
document.getElementById("home").onclick=()=>{land.hidden=false;void land.offsetWidth;land.classList.remove("leave");};