/* ---------- DATA (symbol|name|atomic mass) ---------- */
const RAW = `H|Hydrogen|1.008;He|Helium|4.0026;Li|Lithium|6.94;Be|Beryllium|9.0122;B|Boron|10.81;C|Carbon|12.011;N|Nitrogen|14.007;O|Oxygen|15.999;F|Fluorine|18.998;Ne|Neon|20.180;Na|Sodium|22.990;Mg|Magnesium|24.305;Al|Aluminium|26.982;Si|Silicon|28.085;P|Phosphorus|30.974;S|Sulfur|32.06;Cl|Chlorine|35.45;Ar|Argon|39.95;K|Potassium|39.098;Ca|Calcium|40.078;Sc|Scandium|44.956;Ti|Titanium|47.867;V|Vanadium|50.942;Cr|Chromium|51.996;Mn|Manganese|54.938;Fe|Iron|55.845;Co|Cobalt|58.933;Ni|Nickel|58.693;Cu|Copper|63.546;Zn|Zinc|65.38;Ga|Gallium|69.723;Ge|Germanium|72.630;As|Arsenic|74.922;Se|Selenium|78.971;Br|Bromine|79.904;Kr|Krypton|83.798;Rb|Rubidium|85.468;Sr|Strontium|87.62;Y|Yttrium|88.906;Zr|Zirconium|91.224;Nb|Niobium|92.906;Mo|Molybdenum|95.95;Tc|Technetium|98;Ru|Ruthenium|101.07;Rh|Rhodium|102.91;Pd|Palladium|106.42;Ag|Silver|107.87;Cd|Cadmium|112.41;In|Indium|114.82;Sn|Tin|118.71;Sb|Antimony|121.76;Te|Tellurium|127.60;I|Iodine|126.90;Xe|Xenon|131.29;Cs|Caesium|132.91;Ba|Barium|137.33;La|Lanthanum|138.91;Ce|Cerium|140.12;Pr|Praseodymium|140.91;Nd|Neodymium|144.24;Pm|Promethium|145;Sm|Samarium|150.36;Eu|Europium|151.96;Gd|Gadolinium|157.25;Tb|Terbium|158.93;Dy|Dysprosium|162.50;Ho|Holmium|164.93;Er|Erbium|167.26;Tm|Thulium|168.93;Yb|Ytterbium|173.05;Lu|Lutetium|174.97;Hf|Hafnium|178.49;Ta|Tantalum|180.95;W|Tungsten|183.84;Re|Rhenium|186.21;Os|Osmium|190.23;Ir|Iridium|192.22;Pt|Platinum|195.08;Au|Gold|196.97;Hg|Mercury|200.59;Tl|Thallium|204.38;Pb|Lead|207.2;Bi|Bismuth|208.98;Po|Polonium|209;At|Astatine|210;Rn|Radon|222;Fr|Francium|223;Ra|Radium|226;Ac|Actinium|227;Th|Thorium|232.04;Pa|Protactinium|231.04;U|Uranium|238.03;Np|Neptunium|237;Pu|Plutonium|244;Am|Americium|243;Cm|Curium|247;Bk|Berkelium|247;Cf|Californium|251;Es|Einsteinium|252;Fm|Fermium|257;Md|Mendelevium|258;No|Nobelium|259;Lr|Lawrencium|266;Rf|Rutherfordium|267;Db|Dubnium|268;Sg|Seaborgium|269;Bh|Bohrium|270;Hs|Hassium|277;Mt|Meitnerium|278;Ds|Darmstadtium|281;Rg|Roentgenium|282;Cn|Copernicium|285;Nh|Nihonium|286;Fl|Flerovium|289;Mc|Moscovium|290;Lv|Livermorium|293;Ts|Tennessine|294;Og|Oganesson|294`;

const CATS = {
  alkali:{label:'Alkali Metals',c:'--alkali'}, alkaline:{label:'Alkaline Earth Metals',c:'--alkaline'},
  transition:{label:'Transition Metals',c:'--transition'}, post:{label:'Post-Transition Metals',c:'--post'},
  metalloid:{label:'Metalloids',c:'--metalloid'}, nonmetal:{label:'Reactive Nonmetals',c:'--nonmetal'},
  halogen:{label:'Halogens',c:'--halogen'}, noble:{label:'Noble Gases',c:'--noble'},
  lanth:{label:'Lanthanides',c:'--lanth'}, actin:{label:'Actinides',c:'--actin'},
  unknown:{label:'Unknown Chemical Properties',c:'--unknown'}
};
const has = (list, z) => list.includes(z);
function category(z){
  if (z >= 109) return 'unknown';
  if (has([3,11,19,37,55,87], z)) return 'alkali';
  if (has([4,12,20,38,56,88], z)) return 'alkaline';
  if (z >= 57 && z <= 71) return 'lanth';
  if (z >= 89 && z <= 103) return 'actin';
  if (has([5,14,32,33,51,52], z)) return 'metalloid';
  if (has([1,6,7,8,15,16,34], z)) return 'nonmetal';
  if (has([9,17,35,53,85], z)) return 'halogen';
  if (has([2,10,18,36,54,86], z)) return 'noble';
  if (has([13,31,49,50,81,82,83,84], z)) return 'post';
  return 'transition';
}
const PERIOD_END = [2,10,18,36,54,86,118];
function position(z){
  const period = PERIOD_END.findIndex(e => z <= e) + 1;
  let group = null, row = period, f = false;
  if (z === 1) group = 1; else if (z === 2) group = 18;
  else if (period <= 3) { const o = z - PERIOD_END[period-2]; group = o <= 2 ? o : o + 10; }
  else if (period <= 5) group = z - PERIOD_END[period-2];
  else { const start = PERIOD_END[period-2]; const o = z - start;
    if (o <= 2) group = o;
    else if (o <= 17) { f = true; row = period + 3; group = o - 2; }   // La–Lu / Ac–Lr rows
    else group = o - 17 + 3; }
  return {period, group, row, f};
}
const GASES = [1,2,7,8,9,10,17,18,36,54,86], LIQUIDS = [35,80];
const NO_STD_MASS = z => has([43,61,84,85,86,87,88,89], z) || z >= 93;
const ELEMENTS = RAW.split(';').map((s, i) => {
  const [symbol, name, mass] = s.split('|'), z = i + 1, p = position(z), cat = category(z);
  const block = p.f ? 'f' : (p.group <= 2 ? 's' : p.group >= 13 ? 'p' : 'd');
  return { z, symbol, name, mass: parseFloat(mass), massText: mass, massNumber: NO_STD_MASS(z), cat, ...p, block: z === 2 ? 's' : block,
    state: has(GASES, z) ? 'Gas' : has(LIQUIDS, z) ? 'Liquid' : (z === 85 || z === 87 || z >= 104) ? 'Unknown' : 'Solid' };
});


/* ---------- PROPERTY DATA: density, melting K, boiling K, Pauling EN, 1st ionization kJ/mol, electron affinity kJ/mol, oxidation states ---------- */
/* Density is g/L for gases (0 °C, 1 atm) and g/cm³ otherwise. Empty = not available / not reliably known. */
const PROPS = `
0.0899,14.01,20.28,2.20,1312,72.8,-1 1;0.1786,,4.22,,2372,,0;0.534,453.65,1603,0.98,520,59.6,1;1.85,1560,2742,1.57,899.5,,2;2.34,2349,4200,2.04,800.6,26.7,3;
2.267,,,2.55,1086.5,121.8,-4 2 4;1.2506,63.15,77.36,3.04,1402.3,,-3 3 5;1.429,54.36,90.2,3.44,1313.9,141,-2;1.696,53.53,85.03,3.98,1681,328,-1;0.9002,24.56,27.07,,2080.7,,0;
0.971,370.87,1156,0.93,495.8,52.8,1;1.738,923,1363,1.31,737.7,,2;2.70,933.47,2792,1.61,577.5,42.5,3;2.33,1687,3538,1.90,786.5,134.1,-4 4;1.82,317.3,553.7,2.19,1011.8,72,-3 3 5;
2.07,388.36,717.87,2.58,999.6,200.4,-2 4 6;3.2,171.6,239.11,3.16,1251.2,349,-1 1 3 5 7;1.784,83.8,87.3,,1520.6,,0;0.862,336.53,1032,0.82,418.8,48.4,1;1.55,1115,1757,1.00,589.8,2.4,2;
2.989,1814,3109,1.36,633.1,18.1,3;4.54,1941,3560,1.54,658.8,7.6,2 3 4;6.11,2183,3680,1.63,650.9,50.6,2 3 4 5;7.15,2180,2944,1.66,652.9,64.3,2 3 6;7.44,1519,2334,1.55,717.3,,2 3 4 6 7;
7.874,1811,3134,1.83,762.5,15.7,2 3;8.86,1768,3200,1.88,760.4,63.7,2 3;8.912,1728,3186,1.91,737.1,112,2;8.96,1357.77,2835,1.90,745.5,119.2,1 2;7.134,692.68,1180,1.65,906.4,,2;
5.907,302.91,2477,1.81,578.8,41,3;5.323,1211.4,3106,2.01,762,119,-4 2 4;5.776,,,2.18,947,78,-3 3 5;4.81,494,958,2.55,941,195,-2 4 6;3.122,265.8,332,2.96,1139.9,324.6,-1 1 3 5;
3.749,115.79,119.93,3.00,1350.8,,0 2;1.532,312.46,961,0.82,403,46.9,1;2.64,1050,1655,0.95,549.5,5,2;4.469,1799,3609,1.22,600,29.6,3;6.506,2128,4682,1.33,640.1,41.1,4;
8.57,2750,5017,1.6,652.1,86.1,3 5;10.22,2896,4912,2.16,684.3,71.9,4 6;11.5,2430,4538,1.9,702,53,4 7;12.37,2607,4423,2.2,710.2,101.3,3 4;12.41,2237,3968,2.28,719.7,109.7,3;
12.02,1828.05,3236,2.20,804.4,53.7,2 4;10.501,1234.93,2435,1.93,731,125.6,1;8.69,594.22,1040,1.69,867.8,,2;7.31,429.75,2345,1.78,558.3,28.9,3;7.287,505.08,2875,1.96,708.6,107.3,2 4;
6.685,903.78,1860,2.05,834,103.2,-3 3 5;6.232,722.66,1261,2.1,869.3,190.2,-2 4 6;4.93,386.85,457.4,2.66,1008.4,295.2,-1 1 5 7;5.894,161.4,165.03,2.6,1170.4,,0 2 4 6;1.873,301.59,944,0.79,375.7,45.5,1;
3.594,1000,2170,0.89,502.9,13.95,2;6.145,1193,3737,1.10,538.1,48,3;6.77,1068,3716,1.12,534.4,50,3 4;6.773,1208,3793,1.13,527,,3;7.007,1297,3347,1.14,533.1,,3;
7.26,1315,3273,,540,,3;7.52,1345,2067,1.17,544.5,,2 3;5.243,1099,1802,,547.1,,2 3;7.895,1585,3546,1.20,593.4,,3;8.229,1629,3503,,565.8,,3;
8.55,1680,2840,1.22,573,,3;8.795,1734,2993,1.23,581,,3;9.066,1802,3141,1.24,589.3,,3;9.321,1818,2223,1.25,596.7,,3;6.965,1097,1469,,603.4,,2 3;
9.84,1925,3675,1.27,523.5,33,3;13.31,2506,4876,1.3,658.5,,4;16.654,3290,5731,1.5,761,31,5;19.25,3695,5828,2.36,770,78.6,4 6;21.02,3459,5869,1.9,760,14.5,4 6 7;
22.59,3306,5285,2.2,840,106.1,4 8;22.56,2719,4701,2.20,880,151,3 4;21.45,2041.4,4098,2.28,870,205.3,2 4;19.282,1337.33,3129,2.54,890.1,222.8,1 3;13.534,234.32,629.88,2.00,1007.1,,1 2;
11.85,577,1746,1.62,589.4,36.4,1 3;11.34,600.61,2022,,715.6,35.1,2 4;9.78,544.7,1837,2.02,703,91.2,3 5;9.196,527,1235,2.0,812.1,183.3,2 4;,,,2.2,899,270.1,-1 1 3 5 7;
9.73,202,211.5,2.2,1037,,0 2;,,,,,,1;5.5,973,2010,0.9,509.3,9.6,2;10.07,1323,3573,1.1,499,35,3;11.72,2115,5061,1.3,587,,4;
15.37,1841,4300,1.5,568,,4 5;19.1,1405.3,4404,1.38,597.6,,3 4 5 6;20.45,917,4273,,604.5,,3 4 5 6;19.816,912.5,3501,,584.7,,3 4 5 6;12,1449,2880,,578,,3;
13.51,1613,3383,,581,,3;14.78,1259,,,601,,3 4;15.1,1173,,,608,,3;8.84,1133,,,619,,3;,,,,627,,3;
,,,,635,,2 3;,,,,642,,2 3;,,,,478,,3;,,,,,,;,,,,,,;
,,,,,,;,,,,,,;,,,,,,;,,,,,,;,,,,,,;
,,,,,,;,,,,,,;,,,,,,;,,,,,,;,,,,,,;,,,,,,;,,,,,,;,,,,,,
`;
{
  const num = v => (v === '' || v === undefined) ? null : parseFloat(v);
  PROPS.split(';').forEach((r, i) => {
    const [d, mp, bp, en, ie, ea, ox] = r.trim().split(',');
    Object.assign(ELEMENTS[i], { density: num(d), mp: num(mp), bp: num(bp), en: num(en), ie: num(ie), ea: num(ea), ox: ox ? ox.trim().split(' ') : [] });
  });
}

/* ---------- ELECTRON CONFIGURATION (Madelung order + known exceptions) ---------- */
const ORDER = ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
const CAP = {s:2,p:6,d:10,f:14};
const EXC = {24:{'4s':1,'3d':5},29:{'4s':1,'3d':10},41:{'5s':1,'4d':4},42:{'5s':1,'4d':5},44:{'5s':1,'4d':7},45:{'5s':1,'4d':8},
  46:{'5s':0,'4d':10},47:{'5s':1,'4d':10},57:{'4f':0,'5d':1},58:{'4f':1,'5d':1},64:{'4f':7,'5d':1},78:{'6s':1,'5d':9},79:{'6s':1,'5d':10},
  89:{'5f':0,'6d':1},90:{'5f':0,'6d':2},91:{'5f':2,'6d':1},92:{'5f':3,'6d':1},93:{'5f':4,'6d':1},96:{'5f':7,'6d':1},103:{'6d':0,'7p':1}};
function configOf(z){
  let left = z; const occ = {};
  for (const o of ORDER) { const n = Math.min(left, CAP[o[1]]); occ[o] = n; left -= n; if (!left) break; }
  Object.assign(occ, EXC[z] || {});
  return Object.entries(occ).filter(([, n]) => n > 0);
}
const shellsOf = z => { const sh = []; configOf(z).forEach(([o, n]) => sh[+o[0]-1] = (sh[+o[0]-1] || 0) + n); return sh.map(x => x || 0); };
const NOBLE = [[2,'He'],[10,'Ne'],[18,'Ar'],[36,'Kr'],[54,'Xe'],[86,'Rn']];
function configText(z){
  const cfg = configOf(z), sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const full = cfg.sort((a,b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])).map(([o,n]) => o + sup(n)).join(' ');
  const core = [...NOBLE].reverse().find(([nz]) => nz < z);
  if (!core) return { full, short: full };
  const rest = configOf(z).filter(([o]) => ORDER.indexOf(o) > ORDER.indexOf(configOf(core[0]).slice(-1)[0][0]) );
  return { full, short: `[${core[1]}] ` + rest.map(([o,n]) => o + sup(n)).join(' ') };
}

/* ==== LOGIC START (pure functions: facts, daily element, quiz generation) ==== */
const FACTS = `1|Hydrogen is the most abundant element in the universe and powers the Sun through fusion.
2|Helium was detected in the Sun's spectrum in 1868, years before it was found on Earth.
3|Lithium is the lightest metal and is used in rechargeable batteries.
4|Beryllium is very transparent to X-rays, so it is used in X-ray tube windows.
6|Carbon forms both diamond and graphite, two very different pure forms of the same element.
7|Nitrogen makes up about 78% of Earth's atmosphere.
8|Oxygen makes up about 21% of Earth's atmosphere by volume.
9|Fluorine is the most electronegative of all the elements.
10|Neon glows reddish-orange when an electric current passes through it.
11|Sodium reacts vigorously with water, and with chlorine it forms table salt.
12|Magnesium sits at the centre of the chlorophyll molecule in green plants.
13|Aluminium is the most abundant metal in Earth's crust.
14|Silicon is the second most abundant element in Earth's crust and the basis of most computer chips.
15|Phosphorus was isolated in 1669 by Hennig Brand, who made it from urine.
16|Sulfur has been known since antiquity and was once called brimstone.
17|Chlorine is widely used to disinfect drinking water and swimming pools.
18|Argon is the third most abundant gas in Earth's atmosphere.
19|Potassium was the first metal isolated by electrolysis, by Humphry Davy in 1807.
20|Calcium is a major component of bones and teeth.
21|Scandium is named after Scandinavia, and Mendeleev predicted its existence before it was found.
22|Titanium is strong, light and corrosion-resistant, so it is used in aircraft and medical implants.
26|Iron is the main metal in Earth's core and is essential to haemoglobin in your blood.
29|Copper was one of the first metals that humans learned to work.
30|Zinc is used to coat steel (galvanising) to protect it from rusting.
31|Gallium melts at about 29.8 °C, so a solid piece can melt in your hand.
32|Germanium was predicted by Mendeleev as "eka-silicon" before it was discovered in 1886.
35|Bromine is one of only two elements that are liquid at room temperature.
39|Yttrium is named after Ytterby, a village in Sweden.
43|Technetium was the first element to be produced artificially, in 1937.
44|Ruthenium is named after Ruthenia, the Latin name for Russia.
47|Silver has the highest electrical conductivity of any metal.
53|Iodine is needed by the human body to make thyroid hormones.
55|Caesium atoms define the second in the world's atomic clocks.
61|Promethium has no stable isotopes.
63|Europium is named after the continent of Europe.
67|Holmium is named after Stockholm.
71|Lutetium is named after Lutetia, the Latin name for Paris.
72|Hafnium is named after Hafnia, the Latin name for Copenhagen.
74|Tungsten has the highest melting point of all metals, and its symbol W comes from "wolfram".
75|Rhenium is named after the river Rhine.
76|Osmium is the densest naturally occurring element.
78|Platinum is used in catalytic converters that clean vehicle exhaust.
79|A single gram of gold can be beaten into a sheet of about one square metre.
80|Mercury is the only metal that is liquid at room temperature.
82|Lead's symbol Pb comes from its Latin name, plumbum.
84|Polonium was discovered by Marie and Pierre Curie in 1898 and named after Poland.
86|Radon is a radioactive noble gas formed by the decay of radium.
87|Francium was discovered in 1939 by Marguerite Perey.
88|Radium was discovered by Marie and Pierre Curie in 1898.
90|Thorium is named after Thor, the Norse god of thunder.
92|Uranium is named after the planet Uranus and is used as nuclear fuel.
93|Neptunium is named after the planet Neptune.
94|Plutonium was first produced in 1940 at the University of California, Berkeley.
95|Americium is used in many household smoke detectors.
96|Curium is named after Marie and Pierre Curie.
97|Berkelium is named after Berkeley, California.
98|Californium is named after the state of California.
99|Einsteinium is named after Albert Einstein.
100|Fermium is named after Enrico Fermi.
101|Mendelevium is named after Dmitri Mendeleev, who devised the periodic table.
102|Nobelium is named after Alfred Nobel.
103|Lawrencium is named after Ernest Lawrence, inventor of the cyclotron.
104|Rutherfordium is named after Ernest Rutherford.
105|Dubnium is named after Dubna, the Russian town where it was studied.
106|Seaborgium is named after Glenn Seaborg, and it was named while he was still alive.
107|Bohrium is named after Niels Bohr.
108|Hassium is named after Hesse, a German state.
109|Meitnerium is named after the physicist Lise Meitner.
110|Darmstadtium is named after the German city of Darmstadt.
111|Roentgenium is named after Wilhelm Röntgen, discoverer of X-rays.
112|Copernicium is named after the astronomer Nicolaus Copernicus.
113|Nihonium is named after Japan ("Nihon") and was the first element discovered in Asia.
114|Flerovium is named in honour of the physicist Georgy Flerov.
115|Moscovium is named after the Moscow region.
116|Livermorium is named after Lawrence Livermore National Laboratory.
117|Tennessine is named after the US state of Tennessee.
118|Oganesson is the heaviest element known, named after Yuri Oganessian.`;
const FACT = {}; FACTS.split('\n').forEach(l => { const i = l.indexOf('|'); FACT[+l.slice(0, i)] = l.slice(i + 1); });
const CAT_KEYS = Object.keys(CATS);
function factsFor(e){
  const out = []; if (FACT[e.z]) out.push(FACT[e.z]);
  if (e.mp != null) out.push(`${e.name} melts at ${e.mp} K (${(e.mp - 273.15).toFixed(1)} °C).`);
  if (e.bp != null) out.push(`${e.name} boils at ${e.bp} K (${(e.bp - 273.15).toFixed(1)} °C).`);
  if (e.density != null) out.push(`The density of ${e.name} is ${e.density} ${GASES.includes(e.z) ? 'g/L (0 °C, 1 atm)' : 'g/cm³'}.`);
  out.push(`${e.name} is in ${e.f ? 'the f-block' : 'group ' + e.group}, period ${e.period}, and is classed as ${CATS[e.cat].label.toLowerCase()}.`);
  out.push(`A neutral ${e.name} atom has ${e.z} electrons, arranged ${shellsOf(e.z).join('-')} across its shells.`);
  if (e.en != null) out.push(`The Pauling electronegativity of ${e.name} is ${e.en}.`);
  if (e.ox.length) out.push(`${e.name} commonly shows the oxidation state${e.ox.length > 1 ? 's' : ''} ${e.ox.map(o => o === '0' ? '0' : o[0] === '-' ? '−' + o.slice(1) : '+' + o).join(', ')}.`);
  return out;
}
function todayElement(d = new Date()){
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  return ELEMENTS[(day * 37) % 118];            // 37 is coprime with 118: every element appears once per 118 days
}
const rnd = n => Math.floor(Math.random() * n);
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuf(a).slice(0, n);
const one = a => a[rnd(a.length)];
const DIFF = { beginner: { max: 36, mult: 1, label: 'Beginner' }, intermediate: { max: 86, mult: 1.5, label: 'Intermediate' }, advanced: { max: 118, mult: 2, label: 'Advanced' } };
const MODES = { symbol: 'Guess the Element by Symbol', name: 'Guess the Symbol by Element Name', number: 'Identify the Atomic Number', mass: 'Identify the Atomic Mass',
  cat: 'Guess the Element Category', config: 'Identify Electron Configuration', gp: 'Identify Group and Period', props: 'Physical & Chemical Properties', mixed: 'Mixed Chemistry Challenge' };
const opts4 = (correct, wrongs) => { const o = shuf([correct, ...wrongs]); return { options: o, answer: o.indexOf(correct) }; };
const fmtOx = o => o === '0' ? '0' : o[0] === '-' ? '−' + o.slice(1) : '+' + o;
const dens = e => e.density == null ? null : (GASES.includes(e.z) ? e.density / 1000 : e.density);
function superlative(p, label, val, fmt){
  const cand = p.filter(x => val(x) != null);
  for (let t = 0; t < 30; t++) {
    const four = sample(cand, 4), vs = four.map(val); if (new Set(vs).size < 4) continue;
    const top = four.reduce((a, b) => val(b) > val(a) ? b : a);
    return { key: label + four.map(x => x.z).sort().join('-'), text: `Which of these elements has the highest ${label}?`, ...opts4(top.name, four.filter(x => x !== top).map(x => x.name)),
      why: `${top.name} has the highest ${label} here. Values: ${four.map(x => `${x.symbol} ${fmt(x)}`).join(', ')}.` };
  }
  return null;
}
const GEN = {
  symbol(p){ const e = one(p); return { key: 'sy' + e.z, text: `Which element has the symbol “${e.symbol}”?`, ...opts4(e.name, sample(p.filter(x => x !== e), 3).map(x => x.name)), why: `${e.symbol} is the chemical symbol of ${e.name} (atomic number ${e.z}).` }; },
  name(p){ const e = one(p); return { key: 'nm' + e.z, text: `What is the chemical symbol of ${e.name}?`, ...opts4(e.symbol, sample(p.filter(x => x !== e), 3).map(x => x.symbol)), why: `${e.name} has the symbol ${e.symbol} (atomic number ${e.z}).` }; },
  number(p){ const e = one(p), s = new Set([e.z]); for (let t = 0; s.size < 4 && t < 300; t++) { const v = e.z + rnd(17) - 8; if (v >= 1 && v <= 118) s.add(v); }
    return { key: 'nu' + e.z, text: `What is the atomic number of ${e.name}?`, ...opts4(String(e.z), [...s].filter(v => v !== e.z).slice(0, 3).map(String)), why: `${e.name} has ${e.z} protons, so its atomic number is ${e.z}.` }; },
  mass(p){ const q = p.filter(x => !x.massNumber), e = one(q), w = sample(q.filter(x => x.massText !== e.massText), 3);
    return { key: 'ma' + e.z, text: `What is the standard atomic mass of ${e.name} (in u)?`, ...opts4(e.massText, [...new Set(w.map(x => x.massText))].slice(0, 3)), why: `The standard atomic mass of ${e.name} is ${e.massText} u.` }; },
  cat(p){ const e = one(p.filter(x => ![1, 84, 85].includes(x.z)));
    return { key: 'ca' + e.z, text: `Which category does ${e.name} (${e.symbol}) belong to?`, ...opts4(CATS[e.cat].label, sample(CAT_KEYS.filter(k => k !== e.cat), 3).map(k => CATS[k].label)), why: `${e.name} belongs to the category: ${CATS[e.cat].label}.` }; },
  config(p){ const e = one(p), c = configText(e.z), near = ELEMENTS.filter(x => x.z !== e.z && Math.abs(x.z - e.z) <= 6 && configText(x.z).short !== c.short);
    const w = [...new Set(sample(near, 8).map(x => configText(x.z).short))].slice(0, 3);
    return { key: 'co' + e.z, text: `Which is the electron configuration of ${e.name}?`, ...opts4(c.short, w), why: `${e.name} (Z = ${e.z}): ${c.short}. Full: ${c.full}.` }; },
  gp(p){ const e = one(p.filter(x => !x.f)), s = new Set([`Group ${e.group}, period ${e.period}`]);
    for (let t = 0; s.size < 4 && t < 300; t++) { const g = e.group + rnd(7) - 3, pe = e.period + rnd(3) - 1; if (g >= 1 && g <= 18 && pe >= 1 && pe <= 7) s.add(`Group ${g}, period ${pe}`); }
    return { key: 'gp' + e.z, text: `In which group and period is ${e.name} found?`, ...opts4(`Group ${e.group}, period ${e.period}`, [...s].slice(1, 4)), why: `${e.name} is in group ${e.group}, period ${e.period}.` }; },
  props(p){
    const t = one(['liquid', 'en', 'mp', 'density']);
    if (t === 'liquid') { const c = one(p.filter(x => x.state === 'Liquid')), w = sample(p.filter(x => x.state === 'Solid' || x.state === 'Gas'), 3);
      return { key: 'li' + c.z + w.map(x => x.z).sort().join('-'), text: 'Which of these elements is a liquid at 25 °C?', ...opts4(c.name, w.map(x => x.name)), why: `${c.name} is a liquid at 25 °C. Bromine and mercury are the only elements liquid at room temperature.` }; }
    if (t === 'en') return superlative(p, 'electronegativity', x => x.en, x => x.en);
    if (t === 'mp') return superlative(p, 'melting point', x => x.mp, x => x.mp + ' K');
    return superlative(p, 'density', dens, x => (+dens(x).toPrecision(3)) + ' g/cm³');
  }
};
const MIXED = ['symbol', 'name', 'number', 'mass', 'cat', 'config', 'gp', 'props'];
function makeQuiz(mode, diff, n = 10){
  const pool = ELEMENTS.filter(e => e.z <= DIFF[diff].max), used = new Set(), qs = [];
  for (let t = 0; qs.length < n && t < 500; t++) {
    const q = GEN[mode === 'mixed' ? one(MIXED) : mode](pool);
    if (q && q.options.length === 4 && !used.has(q.key)) { used.add(q.key); qs.push(q); }
  }
  return qs;
}
/* ==== LOGIC END ==== */

/* ---------- SCREENS ---------- */
const $ = s => document.querySelector(s);
const show = id => { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); document.body.dataset.screen = id; document.querySelectorAll('#bnav [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === id)); window.scrollTo(0, 0); };
const store = { get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} } };
const LITE = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;   // lighter animation and rendering on phones / low-end devices
if (LITE) document.documentElement.classList.add('lite');


(function theme(){
  const root = document.documentElement, b = $('#themeBtn'); let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  const set = t => { root.dataset.theme = t; b.setAttribute('aria-pressed', t === 'light'); b.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode'); try { localStorage.setItem('theme', t); } catch (e) {} };
  set(saved === 'light' ? 'light' : 'dark');
  b.onclick = () => set(root.dataset.theme === 'light' ? 'dark' : 'light');
})();

(function floatingAtoms(){
  const bg = $('#bg');
  for (let i = 0; i < 16; i++) { const o = document.createElement('div'), s = 40 + Math.random() * 120;
    o.className = 'orb'; o.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${18+Math.random()*24}s;animation-delay:${-Math.random()*30}s`;
    bg.appendChild(o); }
})();

$('#startBtn').onclick = () => show(store.get('name') ? 'dashboard' : 'intro');
function enter(){
  const name = $('#nameInput').value.trim();
  if (!name) { $('#nameErr').textContent = 'Enter your name to continue.'; return; }
  store.set('name', name); $('#nameErr').textContent = ''; openDashboard();
}
$('#nameBtn').onclick = enter;
$('#nameInput').addEventListener('keydown', e => { if (e.key === 'Enter') enter(); });
function openDashboard(){ $('#greeting').textContent = `Welcome, ${store.get('name') || 'Explorer'}!`; show('dashboard'); applyFilters(); }

/* ---------- TABLE ---------- */
const isMetal = e => ['alkali','alkaline','transition','post','lanth','actin'].includes(e.cat) || (e.cat === 'unknown' && e.z >= 109 && e.z <= 112);
const matchFilter = (e, f) => f === 'all' ? true : f === 'metals' ? isMetal(e) : f === 'nonmetals' ? ['nonmetal','halogen','noble'].includes(e.cat) : e.cat === f;

function buildTable(){
  const t = $('#table'); t.innerHTML = '';
  const put = (el, col, row) => { el.style.gridColumn = col; el.style.gridRow = row; t.appendChild(el); };
  const lab = (txt, col, row) => { const d = document.createElement('div'); d.className = 'lbl'; d.textContent = txt; put(d, col, row); };
  for (let g = 1; g <= 18; g++) lab(g, g + 1, 1);
  for (let p = 1; p <= 7; p++) lab(p, 1, p + 1);
  ELEMENTS.forEach(e => {
    const b = document.createElement('button'); b.className = 'el'; b.dataset.z = e.z;
    b.style.setProperty('--c', `var(${CATS[e.cat].c})`);
    b.setAttribute('aria-label', `${e.name}, atomic number ${e.z}`);
    b.innerHTML = `<span class="f front"><span class="fav" aria-hidden="true">♥</span><span class="z">${e.z}</span><span class="s">${e.symbol}</span><span class="n">${e.name}</span><span class="m">${e.massNumber ? '[' + e.massText + ']' : e.massText}</span></span><span class="f back">${e.symbol}</span><span class="f r"></span><span class="f l"></span><span class="f t"></span><span class="f b"></span>`;
    b.onclick = ev => { if (ev.target.closest('.fav')) toggleFav(e.z); else if (PICK) pickFromTable(e.z); else openModal(e); };
    if (e.f && e.row === 9) b.style.marginTop = '18px';
    put(b, e.group + (e.f ? 3 : 1), e.f ? e.row : e.period + 1);
  });
  [[6,'57–71'],[7,'89–103']].forEach(([p, txt]) => { const d = document.createElement('div'); d.className = 'ph'; d.textContent = txt; put(d, 4, p + 1); });
}
/* ---------- SEARCH + CATEGORY FILTERS ---------- */
const ALT = { 13: ['aluminum'], 55: ['cesium'] };
let activeFilter = 'all', pinned = null, suggItems = [], suggIdx = -1;

function searchElements(raw){
  const q = raw.trim().toLowerCase(); if (!q) return [];
  const rank = e => {
    const names = [e.name.toLowerCase(), ...(ALT[e.z] || [])], sym = e.symbol.toLowerCase();
    if (String(e.z) === q || sym === q || names.includes(q)) return 0;
    if (names.some(n => n.startsWith(q))) return 1;
    if (sym.startsWith(q)) return 2;
    if (q.length >= 3 && names.some(n => n.includes(q))) return 3;
    return 9;
  };
  return ELEMENTS.map(e => [rank(e), e]).filter(([r]) => r < 9).sort((a, b) => a[0] - b[0] || a[1].z - b[1].z).map(x => x[1]);
}
function applyFilters(){
  const q = $('#search').value.trim(), hits = pinned ? [ELEMENTS[pinned - 1]] : searchElements(q);
  const set = (q || pinned) ? new Set(hits.map(e => e.z)) : null, active = !!set || activeFilter !== 'all'; let n = 0;
  document.querySelectorAll('.el').forEach(b => {
    const e = ELEMENTS[b.dataset.z - 1], ok = (!set || set.has(e.z)) && matchFilter(e, activeFilter);
    b.classList.toggle('dim', !ok); b.classList.toggle('hit', ok && active); b.classList.toggle('sel', pinned === e.z); if (ok) n++;
  });
  $('#count').textContent = active ? `${n} of 118 elements highlighted` : 'All 118 elements shown';
  const msg = $('#searchMsg');
  msg.textContent = (q && !pinned && !hits.length) ? `No elements found for “${q}”. Try a name (Hydrogen), a symbol (H) or a number (1–118).`
    : (set && n === 0 ? 'Those matches are not in the selected category. Choose “All Elements” to see them.' : '');
  msg.classList.toggle('warn', !!msg.textContent);
  $('#clearSearch').hidden = !(q || pinned);
}
function hideSugg(){ $('#sugg').hidden = true; $('#search').setAttribute('aria-expanded', 'false'); $('#search').removeAttribute('aria-activedescendant'); }
function showSugg(){
  const q = $('#search').value.trim(), box = $('#sugg');
  if (!q || pinned) { suggItems = []; hideSugg(); return; }
  suggItems = searchElements(q).slice(0, 8); suggIdx = -1;
  box.innerHTML = suggItems.length
    ? suggItems.map((e, i) => `<li role="option" id="sg${i}" data-i="${i}" aria-selected="false" style="--c:var(${CATS[e.cat].c})"><span class="sw">${e.symbol}</span><span><b>${e.name}</b><em>#${e.z} · ${CATS[e.cat].label}</em></span></li>`).join('')
    : '<li class="none" role="option" aria-disabled="true">No elements found</li>';
  box.hidden = false; $('#search').setAttribute('aria-expanded', 'true');
}
function moveSugg(d){
  if (!suggItems.length) return;
  suggIdx = (suggIdx + d + suggItems.length) % suggItems.length;
  $('#sugg').querySelectorAll('li').forEach((li, i) => li.setAttribute('aria-selected', i === suggIdx));
  $('#search').setAttribute('aria-activedescendant', 'sg' + suggIdx);
}
function pick(e){
  pinned = e.z; $('#search').value = e.name; hideSugg(); applyFilters();
  document.querySelector(`.el[data-z="${e.z}"]`).scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
  setTimeout(() => { if (pinned === e.z) openModal(e); }, 450);   // let the highlight pulse first
}
function buildControls(){
  const f = $('#filters');
  const chip = (key, label, color) => {
    const b = document.createElement('button'); b.className = 'fchip'; if (color) b.style.setProperty('--c', `var(${color})`);
    b.innerHTML = `<i></i>${label} <b>${ELEMENTS.filter(e => matchFilter(e, key)).length}</b>`; b.setAttribute('aria-pressed', key === activeFilter);
    b.onclick = () => { activeFilter = key; f.querySelectorAll('.fchip').forEach(x => x.setAttribute('aria-pressed', x === b)); applyFilters(); };
    f.appendChild(b);
  };
  chip('all', 'All Elements');
  Object.entries(CATS).forEach(([k, v]) => chip(k, v.label, v.c));
  const sep = document.createElement('span'); sep.className = 'sep'; f.appendChild(sep);
  chip('metals', 'Metals'); chip('nonmetals', 'Nonmetals');

  const input = $('#search');
  input.addEventListener('input', () => { pinned = null; showSugg(); applyFilters(); });
  input.addEventListener('focus', showSugg);
  input.addEventListener('blur', () => setTimeout(hideSugg, 150));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if ($('#sugg').hidden) showSugg(); moveSugg(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSugg(-1); }
    else if (e.key === 'Enter') { const it = suggItems[suggIdx >= 0 ? suggIdx : 0]; if (it) { e.preventDefault(); pick(it); } }
    else if (e.key === 'Escape') hideSugg();
  });
  $('#sugg').addEventListener('mousedown', e => { const li = e.target.closest('li[data-i]'); if (li) { e.preventDefault(); pick(suggItems[+li.dataset.i]); } });
  $('#clearSearch').onclick = () => { input.value = ''; pinned = null; hideSugg(); applyFilters(); input.focus(); };
}

/* ---------- DETAIL PANEL + 3D ATOM ---------- */
let atom = null, lastFocus = null, currentZ = null;
const NA = 'Not available';
const kelvin = k => k == null ? NA : `${k} K (${(k - 273.15).toFixed(1)} °C)`;
const oxText = list => list.length ? list.map(o => o === '0' ? '0' : o[0] === '-' ? '−' + o.slice(1) : '+' + o).join(', ') : NA;
const dl = rows => `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const sec = (title, body) => `<details class="sec" open><summary><h3>${title}</h3></summary>${body}</details>`;

function openModal(e){
  lastFocus = document.activeElement; currentZ = e.z; markSeen(e.z);
  const cfg = configText(e.z), sh = shellsOf(e.z), neutrons = Math.round(e.mass) - e.z, gas = GASES.includes(e.z);
  const modal = $('#modal'); modal.querySelector('.panel').style.setProperty('--c', `var(${CATS[e.cat].c})`);
  $('#mHead').innerHTML = `<div class="tile">${e.symbol}</div><div><h2 id="mTitle">${e.name}</h2><span class="catpill">${CATS[e.cat].label}</span><button id="favBtn" class="favbtn" aria-pressed="false">♡ Add to favourites</button><button id="cmpAdd" class="favbtn">⚖ Compare</button></div>`;
  $('#mLeft').innerHTML =
    sec('Overview', dl([['Atomic number', e.z], ['Symbol', e.symbol], ['Atomic mass', e.massNumber ? `${e.massText} (mass number of the most stable known isotope)` : e.massText],
      ['Category', CATS[e.cat].label], ['Group', e.f ? 'f-block (no group)' : e.group], ['Period', e.period], ['Block', e.block], ['State at 25 °C', e.state]])) +
    sec('Physical Properties', dl([['Density', e.density == null ? NA : `${e.density} ${gas ? 'g/L (0 °C, 1 atm)' : 'g/cm³'}`], ['Melting point', kelvin(e.mp)], ['Boiling point', kelvin(e.bp)]])) +
    sec('Chemical Properties', dl([['Electronegativity (Pauling)', e.en == null ? NA : e.en], ['First ionization enthalpy', e.ie == null ? NA : `${e.ie} kJ/mol`],
      ['Electron affinity', e.ea == null ? NA : `${e.ea} kJ/mol`], ['Common oxidation states', oxText(e.ox)]]));
  $('#mStruct').innerHTML = dl([['Protons', e.z], ['Electrons (neutral atom)', e.z], ['Neutrons (approx.)', neutrons], ['Shell distribution', sh.join(', ')]]);
  const order = configOf(e.z).sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])), sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  $('#mConfig').innerHTML = dl([['Full', cfg.full], ['Short (noble-gas core)', cfg.short], ['Outer-shell electrons', sh[sh.length - 1]]]) +
    `<div class="cfg" aria-label="Subshell occupancy">${order.map(([o, n]) => `<span>${o}${sup(n)}</span>`).join('')}</div>`;
  if (matchMedia('(max-width:760px)').matches) $('#mLeft').querySelectorAll('details.sec').forEach((d, i) => { d.open = i === 0; });
  modal.classList.remove('closing'); modal.hidden = false; modal.querySelector('.panel').scrollTop = 0; $('#closeBtn').focus(); refreshFavUI();
  requestAnimationFrame(() => { if (atom) atom.dispose(); atom = buildAtom($('#atom3d'), e, sh, neutrons); });
}
function closeModal(){
  const modal = $('#modal'); if (modal.hidden || modal.classList.contains('closing')) return;
  modal.classList.add('closing');
  setTimeout(() => { modal.hidden = true; modal.classList.remove('closing'); if (atom) { atom.dispose(); atom = null; } if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }, 220);
}
$('#closeBtn').onclick = closeModal;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });

function buildAtom(box, e, shells, neutrons){
  box.innerHTML = '';
  if (!window.THREE) { box.innerHTML = '<p style="padding:20px">3D view needs the Three.js script to load.</p>'; return { dispose(){} }; }
  const w = box.clientWidth, h = box.clientHeight;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, w / h, .1, 100); cam.position.z = 3 + shells.length * 1.1;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setSize(w, h); r.setPixelRatio(Math.min(devicePixelRatio, LITE ? 1.5 : 2)); box.appendChild(r.domElement);
  scene.add(new THREE.AmbientLight(0xffffff, .6)); const pl = new THREE.PointLight(0xffffff, 1.2); pl.position.set(5, 5, 8); scene.add(pl);
  const g = new THREE.Group(); scene.add(g);
  const sphere = (rad, col) => new THREE.Mesh(new THREE.SphereGeometry(rad, 16, 16), new THREE.MeshStandardMaterial({ color: col, roughness: .4 }));
  const total = Math.min(e.z + Math.max(neutrons, 0), 60), pc = Math.round(total * e.z / (e.z + Math.max(neutrons, 0) || 1)), nr = .09 + Math.cbrt(total) * .06;
  for (let i = 0; i < total; i++) { const m = sphere(.11, i < pc ? 0xff6b6b : 0xadb5bd), k = (i + .5) / total, phi = Math.acos(1 - 2 * k), th = Math.PI * (1 + Math.sqrt(5)) * i, rr = nr * Math.cbrt(k) * 1.6;
    m.position.set(rr * Math.sin(phi) * Math.cos(th), rr * Math.sin(phi) * Math.sin(th), rr * Math.cos(phi)); g.add(m); }
  const electrons = [];
  shells.forEach((n, i) => { const R = nr + .6 + i * .55, tilt = new THREE.Group(); tilt.rotation.set(i * .55, i * .8, 0); g.add(tilt);
    const ring = new THREE.Mesh(new THREE.RingGeometry(R - .008, R + .008, 96), new THREE.MeshBasicMaterial({ color: 0x8aa0ff, side: THREE.DoubleSide, transparent: true, opacity: .45 })); tilt.add(ring);
    for (let j = 0; j < n; j++) { const el = sphere(.06, 0x5eead4); el.material.emissive = new THREE.Color(0x14b8a6); tilt.add(el); electrons.push({ el, R, a: j / n * Math.PI * 2, s: .02 / (1 + i * .35) }); } });
  let drag = false, px = 0, py = 0, raf;
  const c = r.domElement;
  c.onpointerdown = ev => { drag = true; px = ev.clientX; py = ev.clientY; c.setPointerCapture(ev.pointerId); c.style.cursor = 'grabbing'; };
  c.onpointerup = () => { drag = false; c.style.cursor = 'grab'; };
  c.onpointermove = ev => { if (!drag) return; g.rotation.y += (ev.clientX - px) * .01; g.rotation.x += (ev.clientY - py) * .01; px = ev.clientX; py = ev.clientY; };
  c.addEventListener('wheel', ev => { ev.preventDefault(); cam.position.z = Math.min(20, Math.max(1.5, cam.position.z + ev.deltaY * .005)); }, { passive: false });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function loop(){ raf = requestAnimationFrame(loop); if (!still) { electrons.forEach(o => { o.a += o.s; o.el.position.set(Math.cos(o.a) * o.R, Math.sin(o.a) * o.R, 0); }); if (!drag) g.rotation.y += .002; } r.render(scene, cam); })();
  return { dispose(){ cancelAnimationFrame(raf); r.dispose(); box.innerHTML = ''; } };
}

/* ---------- 3D TABLE ROTATION (drag, flip, reset) ---------- */
(function tableRotation(){
  const wrap = $('.tablewrap'), t = $('#table'), btn = $('#rotBtn');
  const BX = 16, BY = -14;
  let rx = BX, ry = BY, vx = 0, vy = 0, down = false, moved = false, sx = 0, sy = 0, lx = 0, ly = 0, raf = 0;
  let on = matchMedia('(pointer: fine)').matches;               // touch screens keep normal scrolling until switched on
  const paint = () => { t.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; };
  const setOn = v => { on = v; wrap.classList.toggle('rot', on); btn.setAttribute('aria-pressed', on); btn.textContent = on ? '3D rotate: on' : '3D rotate: off'; };
  const glide = () => { if (down) return; rx += vx; ry += vy; vx *= .94; vy *= .94; paint(); if (Math.abs(vx) + Math.abs(vy) > .02) raf = requestAnimationFrame(glide); };
  const snap = (nrx, nry, ms) => { cancelAnimationFrame(raf); vx = vy = 0; t.style.transition = `transform ${ms}ms cubic-bezier(.2,.8,.2,1)`; rx = nrx; ry = nry; paint(); setTimeout(() => { t.style.transition = ''; }, ms); };

  wrap.addEventListener('pointerdown', e => {
    if (!on || e.button !== 0) return;
    cancelAnimationFrame(raf); t.style.transition = ''; down = true; moved = false; vx = vy = 0; sx = lx = e.clientX; sy = ly = e.clientY;
  });
  wrap.addEventListener('pointermove', e => {
    if (!down) return;
    if (!moved) { if (Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return; moved = true; wrap.setPointerCapture(e.pointerId); wrap.classList.add('grabbing'); }
    vy = (e.clientX - lx) * .3; vx = -(e.clientY - ly) * .3; ry += vy; rx += vx; lx = e.clientX; ly = e.clientY; paint();
  });
  const end = () => { if (!down) return; down = false; wrap.classList.remove('grabbing'); if (moved) glide(); };
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
  wrap.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);   // a drag must not open an element

  const reset = () => snap(BX + Math.round((rx - BX) / 360) * 360, BY + Math.round((ry - BY) / 360) * 360, 900);   // takes the shortest way back
  wrap.addEventListener('dblclick', e => { if (on && !e.target.closest('.el')) reset(); });
  $('#viewBtn').onclick = reset;
  $('#flipBtn').onclick = () => snap(rx, ry + 360, 1300);
  btn.onclick = () => setOn(!on);
  setOn(on);
})();

/* ---------- LEARNING TOOLS: storage, navigation, favourites ---------- */
const LS = { get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const me = () => (store.get('name') || 'Explorer').trim() || 'Explorer';
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lbKey = n => n.trim().toLowerCase();
const HOOKS = {}; let eotdAtom = null, qTimer = null;
const stopTimer = () => { clearInterval(qTimer); qTimer = null; };
function go(id){ if (eotdAtom) { eotdAtom.dispose(); eotdAtom = null; } stopTimer(); cfgStop(); if (id !== 'dashboard') PICK = null; show(id); if (HOOKS[id]) HOOKS[id](); cmpSync(); }
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
$('#hubBtn').onclick = () => go('hub');
const nav = (title, extra = '') => `<nav class="lnav glass"><button class="chip" data-go="hub">← Learning Hub</button><button class="chip" data-go="dashboard">Periodic Table</button>${extra}<h2>${title}</h2></nav>`;
const ring = (pct, size = 96) => { const r = size / 2 - 8, C = 2 * Math.PI * r, h = size / 2;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="--C:${C}" role="img" aria-label="${Math.round(pct * 100)} percent"><circle class="rt" cx="${h}" cy="${h}" r="${r}"/><circle class="rf" cx="${h}" cy="${h}" r="${r}" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - pct)}"/><text class="rtx" x="50%" y="50%" dominant-baseline="central" text-anchor="middle">${Math.round(pct * 100)}%</text></svg>`; };
function countUp(el, to, ms = 1200){ const t0 = performance.now(); (function f(t){ const p = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (el.dataset.suf || ''); if (p < 1) requestAnimationFrame(f); })(t0); }
const runCounters = () => document.querySelectorAll('[data-count]').forEach(el => countUp(el, +el.dataset.count));

let seen = new Set(LS.get('pt_seen', []));
function markSeen(z){ if (!seen.has(z)) { seen.add(z); LS.set('pt_seen', [...seen]); } }
let favs = new Set(LS.get('pt_favs', []).filter(z => Number.isInteger(z) && z >= 1 && z <= 118));
function toggleFav(z){ if (favs.has(z)) favs.delete(z); else favs.add(z); LS.set('pt_favs', [...favs]); refreshFavUI(); }
function refreshFavUI(){
  document.querySelectorAll('#table .el .fav').forEach(f => f.classList.toggle('on', favs.has(+f.closest('.el').dataset.z)));
  const fb = $('#favBtn'); if (fb && currentZ) { const on = favs.has(currentZ); fb.textContent = on ? '♥ Saved' : '♡ Add to favourites'; fb.setAttribute('aria-pressed', on); fb.classList.toggle('on', on); }
  const ea = document.querySelector('[data-ea="fav"]'); if (ea) ea.textContent = favs.has(todayElement().z) ? '♥ In Favourites' : '♡ Add to Favourites';
  if ($('#favs').classList.contains('active')) drawFavs();
  if ($('#hub').classList.contains('active')) HOOKS.hub();
}
$('#modal').addEventListener('click', e => { if (e.target.closest('#favBtn') && currentZ) toggleFav(currentZ); });

/* ---------- LEADERBOARD DATA (local to this browser) ---------- */
const getLB = () => { const d = LS.get('pt_lb', null); return d && d.users ? d : { users: {} }; };
const myUser = () => getLB().users[lbKey(me())] || null;
function submitResult(a){
  const lb = getLB(), k = lbKey(me());
  const u = lb.users[k] || (lb.users[k] = { name: me(), points: 0, quizzes: 0, best: 0, correct: 0, total: 0, history: [] });
  if (u.history.some(h => h.id === a.id)) return u;                       // never count one attempt twice
  u.name = me(); u.points += a.score; u.quizzes++; u.best = Math.max(u.best, a.score); u.correct += a.correct; u.total += a.total;
  u.history.unshift({ ...a, date: Date.now() }); u.history = u.history.slice(0, 50); LS.set('pt_lb', lb); return u;
}

/* ---------- ELEMENT OF THE DAY ---------- */
let eoIdx = 0;
function renderStrip(){
  const e = todayElement(), box = $('#eotdStrip'); if (!box) return;
  box.style.setProperty('--c', `var(${CATS[e.cat].c})`);
  box.innerHTML = `<div class="tile">${e.symbol}</div><div class="tx"><small>ELEMENT OF THE DAY</small><b>${e.name}</b> · #${e.z}<span class="fx">${esc(factsFor(e)[0])}</span></div><button class="chip hot" data-go="eotd">Discover</button>`;
}
HOOKS.dashboard = renderStrip;
HOOKS.eotd = () => {
  const e = todayElement(), sh = shellsOf(e.z), fs = factsFor(e); eoIdx = 0;
  $('#eotdBody').innerHTML = nav('Element of the Day') + `<div class="eotd" style="--c:var(${CATS[e.cat].c})"><div><div class="eo-sym">${e.symbol}</div><h2>${e.name}</h2>
    <div class="eo-meta"><span class="catpill">${CATS[e.cat].label}</span><span class="catpill">Atomic number ${e.z}</span><span class="catpill">Mass ${e.massNumber ? '[' + e.massText + ']' : e.massText} u</span></div>
    <p class="eo-fact" id="eoFact" aria-live="polite">${esc(fs[0])}</p><p class="note" id="eoN">Fact 1 of ${fs.length}</p>
    <div class="eo-btns"><button class="btn3d sm" data-ea="explore">Explore This Element</button><button class="chip" data-ea="structure">View Atomic Structure</button><button class="chip" data-ea="fav"></button><button class="chip" data-ea="fact">Discover Another Fact</button></div></div>
    <div id="eotdAtom" class="eo-atom" aria-label="Animated 3D atom. Drag to rotate."></div></div>`;
  refreshFavUI();
  requestAnimationFrame(() => { if ($('#eotd').classList.contains('active')) eotdAtom = buildAtom($('#eotdAtom'), e, sh, Math.round(e.mass) - e.z); });
};
$('#eotdBody').addEventListener('click', ev => {
  const b = ev.target.closest('[data-ea]'); if (!b) return; const e = todayElement(), a = b.dataset.ea;
  if (a === 'explore') openModal(e);
  else if (a === 'structure') { openModal(e); setTimeout(() => $('#atom3d').scrollIntoView({ behavior: 'smooth', block: 'center' }), 350); }
  else if (a === 'fav') toggleFav(e.z);
  else if (a === 'fact') { const fs = factsFor(e); eoIdx = (eoIdx + 1) % fs.length; $('#eoFact').textContent = fs[eoIdx]; $('#eoN').textContent = `Fact ${eoIdx + 1} of ${fs.length}`; }
});

/* ---------- FAVOURITES SCREEN ---------- */
let favQ = '', favSort = 'z';
HOOKS.favs = () => {
  $('#favsBody').innerHTML = nav('Favourites') + `<div class="favtools glass"><input id="favSearch" type="text" placeholder="Search favourites…" aria-label="Search favourites" autocomplete="off"><select id="favSort" aria-label="Sort favourites"><option value="z">Sort: Atomic number</option><option value="name">Sort: Name</option><option value="cat">Sort: Category</option></select><span id="favCount" class="count"></span></div><div id="favGrid"></div>`;
  $('#favSearch').value = favQ; $('#favSort').value = favSort;
  $('#favSearch').oninput = e => { favQ = e.target.value; drawFavs(); }; $('#favSort').onchange = e => { favSort = e.target.value; drawFavs(); };
  $('#favGrid').addEventListener('click', e => {
    const u = e.target.closest('[data-unfav]'); if (u) return toggleFav(+u.dataset.unfav);
    const c = e.target.closest('[data-open]'); if (c) openModal(ELEMENTS[+c.dataset.open - 1]);
  });
  drawFavs();
};
function drawFavs(){
  const grid = $('#favGrid'); if (!grid) return;
  let list = ELEMENTS.filter(e => favs.has(e.z)); const total = list.length;
  if (favQ.trim()) { const m = new Set(searchElements(favQ).map(e => e.z)); list = list.filter(e => m.has(e.z)); }
  list.sort(favSort === 'name' ? (a, b) => a.name.localeCompare(b.name) : favSort === 'cat' ? (a, b) => CAT_KEYS.indexOf(a.cat) - CAT_KEYS.indexOf(b.cat) || a.z - b.z : (a, b) => a.z - b.z);
  $('#favCount').textContent = `${total} saved element${total === 1 ? '' : 's'}`;
  grid.className = list.length ? 'favgrid' : '';
  grid.innerHTML = !total ? `<div class="empty"><div class="bigheart">♥</div><h3>No favourites yet</h3><p>Tap the heart on any element, or use “Add to favourites” in its detail panel, to build your personal collection.</p><button class="btn3d sm" data-go="dashboard">Browse the table</button></div>`
    : !list.length ? `<p class="note">No favourites match “${esc(favQ)}”.</p>`
    : list.map((e, i) => `<div class="fwrap" style="animation-delay:${i * 40}ms"><button class="fcard" data-open="${e.z}" style="--c:var(${CATS[e.cat].c})" aria-label="Open ${e.name}"><span class="fz">${e.z}</span><span class="fs">${e.symbol}</span><b>${e.name}</b><span class="fm">${e.massNumber ? '[' + e.massText + ']' : e.massText} u</span><span class="catpill">${CATS[e.cat].label}</span></button><button class="unfav" data-unfav="${e.z}" aria-label="Remove ${e.name} from favourites">♥</button></div>`).join('');
}

/* ---------- FLASHCARDS ---------- */
let FL = LS.get('pt_flash', null); if (!FL || !Array.isArray(FL.known)) FL = { known: [], practice: [], session: null };
let flView = 'decks';
const flSave = () => LS.set('pt_flash', FL);
const deckEls = k => k === 'all' ? ELEMENTS : k === 'practice' ? ELEMENTS.filter(e => FL.practice.includes(e.z)) : ELEMENTS.filter(e => e.cat === k);
const deckName = k => k === 'all' ? 'All 118 elements' : k === 'practice' ? 'Need practice' : CATS[k].label;
HOOKS.flash = () => { flView = 'decks'; renderFlash(); };
function renderFlash(){
  const body = $('#flashBody'), s = FL.session;
  if (flView === 'decks') {
    const sess = s && s.order.length && s.idx < s.order.length ? s : null;
    body.innerHTML = nav('Flashcards') + `<div class="flsum glass">${ring(FL.known.length / 118, 110)}<div style="flex:1;min-width:200px"><h3>${FL.known.length} of 118 elements mastered</h3><p>${FL.practice.length} marked “need practice”. Your progress is saved on this device.</p>
      <div class="eo-btns"><button class="btn3d sm" data-fa="deck" data-deck="all">Study all 118</button>${sess ? `<button class="chip" data-fa="continue">Continue: ${esc(deckName(sess.deck))} (card ${sess.idx + 1}/${sess.order.length})</button>` : ''}${FL.practice.length ? `<button class="chip no-btn" data-fa="deck" data-deck="practice">Practice ${FL.practice.length} cards</button>` : ''}</div></div></div>
      <h3 style="margin-top:22px">Category decks</h3><div class="decks">${CAT_KEYS.map(k => { const els = deckEls(k), kn = els.filter(e => FL.known.includes(e.z)).length;
        return `<button class="deck" data-fa="deck" data-deck="${k}" style="--c:var(${CATS[k].c})">${ring(kn / els.length, 54)}<span><b>${CATS[k].label}</b><small>${kn}/${els.length} known</small></span></button>`; }).join('')}</div>`;
    return;
  }
  if (flView === 'done') {
    const els = s.order.map(z => ELEMENTS[z - 1]), kn = els.filter(e => FL.known.includes(e.z)).length, pr = els.filter(e => FL.practice.includes(e.z)).length;
    body.innerHTML = nav('Flashcards') + `<div class="glass center" style="padding:34px"><h2>🎉 Session complete!</h2><p>${esc(deckName(s.deck))}</p>${ring(kn / els.length, 140)}<p><b>${kn}</b> known · <b>${pr}</b> need practice · ${els.length - kn - pr} skipped</p>
      <div class="eo-btns" style="justify-content:center">${pr ? `<button class="btn3d sm" data-fa="deck" data-deck="practice">Practice missed cards</button>` : ''}<button class="chip" data-fa="restart">Restart learning</button><button class="chip" data-fa="decks">All decks</button></div></div>`;
    return;
  }
  const z = s.order[s.idx], e = ELEMENTS[z - 1], kn = s.order.filter(x => FL.known.includes(x)).length;
  const st = FL.known.includes(z) ? '✓ Known' : FL.practice.includes(z) ? '↻ Needs practice' : '';
  body.innerHTML = nav('Flashcards', `<button class="chip" data-fa="decks">All decks</button>`) + `<div class="fl-head"><span>${esc(deckName(s.deck))}</span><b>Card ${s.idx + 1} of ${s.order.length}</b>${ring(kn / s.order.length, 64)}</div>
    <div class="fc ${flipped ? 'flipped' : ''}" style="--c:var(${CATS[e.cat].c})" data-fa="flip" tabindex="0" role="button" aria-label="Flashcard for ${e.name}. Press to flip.">
      <div class="fc-in"><div class="fc-face"><span class="badge">${st}</span><div class="fc-num">Atomic number ${e.z}</div><div class="fc-sym">${e.symbol}</div><div class="fc-name">${e.name}</div><span class="catpill">${CATS[e.cat].label}</span><small>Click to flip</small></div>
      <div class="fc-face fc-back"><dl><dt>Atomic mass</dt><dd>${e.massNumber ? '[' + e.massText + ']' : e.massText} u</dd><dt>Category</dt><dd>${CATS[e.cat].label}</dd><dt>Group / period</dt><dd>${e.f ? 'f-block' : e.group} / ${e.period}</dd><dt>Configuration</dt><dd>${configText(z).short}</dd><dt>State</dt><dd>${e.state}</dd><dt>Electronegativity</dt><dd>${e.en == null ? NA : e.en}</dd></dl><div class="fc-fact">${esc(factsFor(e)[0])}</div></div></div></div>
    <div class="fl-ctrl"><button class="chip" data-fa="prev" ${s.idx === 0 ? 'disabled' : ''}>← Previous</button><button class="btn3d sm" data-fa="flip">Flip Card</button><button class="chip" data-fa="next">${s.idx === s.order.length - 1 ? 'Finish' : 'Next →'}</button></div>
    <div class="fl-ctrl"><button class="chip ok-btn" data-fa="known">✓ Mark as Known</button><button class="chip no-btn" data-fa="practice">↻ Need Practice</button><button class="chip" data-fa="shuffle">🔀 Shuffle</button><button class="chip" data-fa="restart">Restart Learning</button></div>
    <p class="note" style="text-align:center">Keyboard: ← → to move, Space to flip, K = known, P = need practice</p>`;
}
let flipped = false;
function flStart(k){ const els = deckEls(k); if (!els.length) return; FL.session = { deck: k, order: els.map(e => e.z), idx: 0 }; flSave(); flView = 'study'; flipped = false; renderFlash(); }
function flAdvance(){ const s = FL.session; if (s.idx < s.order.length - 1) { s.idx++; flipped = false; } else flView = 'done'; flSave(); renderFlash(); }
function flMark(t){ const z = FL.session.order[FL.session.idx], o = t === 'known' ? 'practice' : 'known'; FL[o] = FL[o].filter(x => x !== z); if (!FL[t].includes(z)) FL[t].push(z); flAdvance(); }
function flAction(a, el){
  const s = FL.session;
  if (a === 'deck') flStart(el.dataset.deck);
  else if (a === 'continue') { flView = 'study'; flipped = false; renderFlash(); }
  else if (a === 'decks') { flView = 'decks'; renderFlash(); }
  else if (a === 'flip') { flipped = !flipped; const c = $('#flashBody .fc'); if (c) c.classList.toggle('flipped', flipped); }
  else if (a === 'prev' && s.idx > 0) { s.idx--; flipped = false; flSave(); renderFlash(); }
  else if (a === 'next') flAdvance();
  else if (a === 'known' || a === 'practice') flMark(a);
  else if (a === 'shuffle') { s.order = shuf(s.order); s.idx = 0; flipped = false; flSave(); renderFlash(); }
  else if (a === 'restart') { const set = new Set(s.order); if (s.deck !== 'practice') { FL.known = FL.known.filter(z => !set.has(z)); FL.practice = FL.practice.filter(z => !set.has(z)); } flStart(s.deck); }
}
$('#flashBody').addEventListener('click', e => { const b = e.target.closest('[data-fa]'); if (b && !b.disabled) flAction(b.dataset.fa, b); });
document.addEventListener('keydown', e => {
  if (!$('#flash').classList.contains('active') || flView !== 'study' || e.target.closest('input,select,textarea') || !$('#modal').hidden) return;
  const k = e.key.toLowerCase();
  if (e.key === ' ' || k === 'enter') { if (document.activeElement.tagName === 'BUTTON') return; e.preventDefault(); flAction('flip'); }
  else if (e.key === 'ArrowRight') flAction('next'); else if (e.key === 'ArrowLeft') flAction('prev');
  else if (k === 'k') flAction('known'); else if (k === 'p') flAction('practice');
});

/* ---------- QUIZ ---------- */
let QS = { mode: 'mixed', diff: 'beginner', timer: false }, QZ = null;
const perf = a => a >= 90 ? 'Chemistry Master 🏆' : a >= 75 ? 'Expert Chemist 🧪' : a >= 50 ? 'Skilled Student 📘' : a >= 25 ? 'Rising Learner 🌱' : 'Curious Beginner 🔬';
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
HOOKS.quiz = () => renderQuizSetup();
function renderQuizSetup(){
  $('#quizBody').innerHTML = nav('Chemistry Quiz', `<button class="chip" data-go="board">🏆 Leaderboard</button>`) + `<div class="glass" style="padding:24px"><h3>Choose a quiz mode</h3><div class="qmodes">${Object.entries(MODES).map(([k, v]) => `<button class="qmode" data-qa="mode" data-v="${k}" aria-pressed="${k === QS.mode}">${v}</button>`).join('')}</div>
    <h3>Difficulty</h3><div class="seg">${Object.entries(DIFF).map(([k, v]) => `<button data-qa="diff" data-v="${k}" aria-pressed="${k === QS.diff}">${v.label} <small>(elements 1–${v.max})</small></button>`).join('')}</div>
    <div class="qopts"><label><input type="checkbox" id="qTimerOpt" ${QS.timer ? 'checked' : ''}> Countdown timer (20 s per question)</label></div>
    <button class="btn3d" data-qa="start">START QUIZ</button><p class="note" style="margin-top:14px">10 questions · 10 points each (×1 / ×1.5 / ×2 by difficulty) · +2 bonus per consecutive correct answer (max +10) · every question is generated from the periodic-table data in this app.</p></div>`;
}
function startQuiz(){
  const qs = makeQuiz(QS.mode, QS.diff, 10);
  QZ = { ...QS, qs, i: 0, score: 0, streak: 0, correct: 0, answers: [], locked: false, t0: Date.now(), id: Date.now() + '-' + Math.random().toString(36).slice(2, 8), submitted: false };
  renderQ();
}
function renderQ(){
  const q = QZ.qs[QZ.i], n = QZ.qs.length; QZ.locked = false;
  $('#quizBody').innerHTML = nav('Chemistry Quiz') + `<div class="qhead"><span>Question ${QZ.i + 1} / ${n}</span><span>Score <b id="qScore">${QZ.score}</b></span><span>🔥 Streak ${QZ.streak}</span></div><div class="qbar"><i style="width:${QZ.i / n * 100}%"></i></div>${QZ.timer ? '<div class="qtimer"><i id="qTime"></i></div>' : ''}
    <div class="qcard glass"><h3>${esc(q.text)}</h3><div class="opts">${q.options.map((o, k) => `<button class="opt" data-qa="ans" data-i="${k}" style="--d:${k * 70}ms"><b>${'ABCD'[k]}</b><span>${esc(o)}</span></button>`).join('')}</div><div id="qfb" aria-live="polite"></div></div>`;
  if (QZ.timer) { const t0 = Date.now(); stopTimer(); qTimer = setInterval(() => { const left = Math.max(0, 20000 - (Date.now() - t0)), bar = $('#qTime'); if (bar) bar.style.width = left / 200 + '%'; if (left <= 0) { stopTimer(); answerQ(-1); } }, 100); }
}
function answerQ(i){
  if (!QZ || QZ.locked) return; QZ.locked = true; stopTimer();
  const q = QZ.qs[QZ.i], ok = i === q.answer; let pts = 0;
  if (ok) { QZ.streak++; QZ.correct++; pts = Math.round(10 * DIFF[QZ.diff].mult) + Math.min((QZ.streak - 1) * 2, 10); QZ.score += pts; } else QZ.streak = 0;
  QZ.answers.push({ q: q.text, your: i >= 0 ? q.options[i] : '(no answer – time ran out)', right: q.options[q.answer], ok, why: q.why });
  document.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
  $('#qScore').textContent = QZ.score;
  const last = QZ.i === QZ.qs.length - 1;
  $('#qfb').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><strong>${ok ? `✓ Correct! +${pts} points${QZ.streak > 1 ? ` · 🔥 ${QZ.streak} in a row` : ''}` : i < 0 ? '⏱ Time’s up!' : '✗ Not quite.'}</strong><p>${ok ? '' : `Correct answer: <b>${esc(q.options[q.answer])}</b>. `}${esc(q.why)}</p><button class="btn3d sm" data-qa="next">${last ? 'See results' : 'Next question →'}</button></div>`;
  $('#qfb .btn3d').focus();
}
function finishQuiz(){
  const secs = Math.round((Date.now() - QZ.t0) / 1000), total = QZ.qs.length;
  if (!QZ.submitted) { QZ.submitted = true; QZ.user = submitResult({ id: QZ.id, score: QZ.score, correct: QZ.correct, total, mode: QZ.mode, diff: QZ.diff, secs }); }
  QZ.secs = secs; renderResult();
}
function renderResult(){
  const total = QZ.qs.length, acc = Math.round(QZ.correct / total * 100), best = (QZ.user || myUser() || {}).best || QZ.score;
  $('#quizBody').innerHTML = nav('Quiz Results') + `<div class="glass center" style="padding:30px"><h2>${perf(acc)}</h2><p>${MODES[QZ.mode]} · ${DIFF[QZ.diff].label}</p>${ring(acc / 100, 150)}
    <div class="stat"><span>Total score</span><b data-count="${QZ.score}">${QZ.score}</b></div>
    <div class="resgrid"><div class="stat"><b>${total}</b><span>Questions</span></div><div class="stat"><b data-count="${QZ.correct}">${QZ.correct}</b><span>Correct</span></div><div class="stat"><b data-count="${total - QZ.correct}">${total - QZ.correct}</b><span>Incorrect</span></div>
    <div class="stat"><b data-count="${acc}" data-suf="%">${acc}%</b><span>Accuracy</span></div><div class="stat"><b>${mmss(QZ.secs)}</b><span>Time taken</span></div><div class="stat"><b>${best}</b><span>Your best score</span></div></div>
    <div class="eo-btns" style="justify-content:center"><button class="btn3d sm" data-qa="again">Play Again</button>${QZ.correct < total ? '<button class="chip" data-qa="review">Review Incorrect Answers</button>' : ''}<button class="chip" data-go="board">🏆 Leaderboard</button><button class="chip" data-go="dashboard">Return to Dashboard</button></div></div>`;
  runCounters();
}
function renderReview(){
  const wrong = QZ.answers.filter(a => !a.ok);
  $('#quizBody').innerHTML = nav('Review') + `<div class="glass" style="padding:24px"><h3>Incorrect answers (${wrong.length})</h3>${wrong.map(a => `<div class="rev glass"><b>${esc(a.q)}</b><p>Your answer: ${esc(a.your)}</p><p>Correct answer: <b>${esc(a.right)}</b></p><p class="note">${esc(a.why)}</p></div>`).join('')}<button class="chip" data-qa="results">← Back to results</button></div>`;
}
$('#quizBody').addEventListener('click', e => {
  const b = e.target.closest('[data-qa]'); if (!b || b.disabled) return; const a = b.dataset.qa;
  if (a === 'mode' || a === 'diff') { QS[a] = b.dataset.v; document.querySelectorAll(`[data-qa="${a}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (a === 'start' || a === 'again') { QS.timer = !!($('#qTimerOpt') && $('#qTimerOpt').checked) || (a === 'again' && QS.timer); startQuiz(); }
  else if (a === 'ans') answerQ(+b.dataset.i);
  else if (a === 'next') { if (QZ.i < QZ.qs.length - 1) { QZ.i++; renderQ(); } else finishQuiz(); }
  else if (a === 'review') renderReview();
  else if (a === 'results') renderResult();
});

/* ---------- LEADERBOARD ---------- */
let lbFilter = 'points', lbConfirm = false;
const LBF = { points: ['All-Time', u => u.points], best: ['Highest Score', u => u.best], quizzes: ['Most Quizzes', u => u.quizzes], acc: ['Best Accuracy', u => u.total ? u.correct / u.total : 0] };
HOOKS.board = () => { lbConfirm = false; renderBoard(); };
function renderBoard(){
  const users = Object.entries(getLB().users).map(([k, u]) => ({ k, ...u })), val = LBF[lbFilter][1];
  users.sort((a, b) => val(b) - val(a) || b.points - a.points || a.name.localeCompare(b.name));
  const fmt = u => lbFilter === 'acc' ? Math.round(val(u) * 100) + '% accuracy' : lbFilter === 'best' ? val(u) + ' best' : lbFilter === 'quizzes' ? val(u) + ' quizzes' : val(u) + ' pts';
  const mine = lbKey(me()), myRank = users.findIndex(u => u.k === mine) + 1;
  const pod = [1, 0, 2].filter(i => users[i]).map(i => `<div class="pod p${i + 1}"><div class="medal">${i + 1}</div><div class="pname">${esc(users[i].name)}</div><div class="pval">${fmt(users[i])}</div><div class="pbar"></div></div>`).join('');
  const hist = (myUser() || { history: [] }).history.slice(0, 5);
  $('#boardBody').innerHTML = nav('Leaderboard', `<button class="chip" data-go="quiz">Take a quiz</button>`) + `<p class="note">Local leaderboard: it ranks players who used this browser on this device. It is not an online ranking.</p>
    <div class="tabs" role="group" aria-label="Leaderboard filter">${Object.entries(LBF).map(([k, v]) => `<button data-lb="${k}" aria-pressed="${k === lbFilter}">${v[0]}</button>`).join('')}</div>
    ${users.length ? `<div class="podium">${pod}</div>${myRank ? `<p class="note"><b>You are #${myRank}</b> of ${users.length}.</p>` : ''}
    <div class="lbrow hd"><span>#</span><span>Player</span><span>Points</span><span class="hide-s">Quizzes</span><span class="hide-s">Best</span><span>Accuracy</span></div>
    ${users.map((u, i) => { const ac = u.total ? Math.round(u.correct / u.total * 100) : 0; return `<div class="lbrow glass ${u.k === mine ? 'me' : ''}" style="--d:${i * 60}ms"><b>${i + 1}</b><span class="nm">${esc(u.name)}${u.k === mine ? ' (you)' : ''}</span><span>${u.points}</span><span class="hide-s">${u.quizzes}</span><span class="hide-s">${u.best}</span><span><span class="abar"><i style="width:${ac}%"></i></span>${ac}%</span></div>`; }).join('')}`
    : `<div class="empty glass"><div class="bigheart" style="color:var(--nonmetal);text-shadow:none">🏆</div><h3>No scores yet</h3><p>Finish a quiz to appear on the leaderboard.</p><button class="btn3d sm" data-go="quiz">Start a quiz</button></div>`}
    ${hist.length ? `<h3 style="margin-top:22px">Your recent quizzes</h3>${hist.map(h => `<div class="lbrow glass" style="grid-template-columns:1.4fr 1fr 1fr 1fr"><span>${new Date(h.date).toLocaleDateString()}</span><span>${esc(MODES[h.mode] || h.mode)}</span><span>${esc((DIFF[h.diff] || {}).label || h.diff)}</span><b>${h.score} pts (${h.correct}/${h.total})</b></div>`).join('')}` : ''}
    <div style="margin-top:24px">${lbConfirm ? `<span class="note">Delete all local scores and quiz history?</span> <button class="chip no-btn" data-lb="yes">Yes, reset</button> <button class="chip" data-lb="no">Cancel</button>` : users.length ? '<button class="chip" data-lb="reset">Reset leaderboard</button>' : ''}</div>`;
}
$('#boardBody').addEventListener('click', e => {
  const b = e.target.closest('[data-lb]'); if (!b) return; const v = b.dataset.lb;
  if (LBF[v]) lbFilter = v; else if (v === 'reset') lbConfirm = true; else if (v === 'no') lbConfirm = false; else if (v === 'yes') { LS.set('pt_lb', { users: {} }); lbConfirm = false; }
  renderBoard();
});

/* ---------- LEARNING HUB ---------- */
HOOKS.hub = () => {
  const u = myUser(), ed = todayElement(), kn = FL.known.length;
  $('#hubBody').innerHTML = `<nav class="lnav glass"><button class="chip" data-go="dashboard">← Periodic Table</button><button class="chip" data-go="board">🏆 Leaderboard</button><h2>Learning Hub</h2></nav>
    <div class="hubgrid">
      <button class="hcard h1" data-go="flash"><span class="hico">🃏</span><h3>Flashcards</h3><p>Master all 118 elements.</p><small>${ring(kn / 118, 56)}${kn} of 118 mastered</small></button>
      <button class="hcard h2" data-go="quiz"><span class="hico">🧪</span><h3>Chemistry Quiz</h3><p>Test your knowledge.</p><small>${u ? `${u.quizzes} attempt${u.quizzes === 1 ? '' : 's'} · best ${u.best}` : 'No attempts yet'}</small></button>
      <button class="hcard h3" data-go="favs"><span class="hico">❤️</span><h3>Favourites</h3><p>Your personal element collection.</p><small>${favs.size} saved</small></button>
      <button class="hcard h4" data-go="eotd" style="--c:var(${CATS[ed.cat].c})"><span class="hico">⭐</span><h3>Element of the Day</h3><p>Discover something new daily.</p><small><span class="tile">${ed.symbol}</span>${ed.name}</small></button>
    </div>
    <div class="statgrid"><div class="stat glass"><b>${seen.size}<small>/118</small></b><span>Elements explored</span></div><div class="stat glass"><b>${kn}</b><span>Flashcards mastered</span></div><div class="stat glass"><b>${u ? u.quizzes : 0}</b><span>Quiz attempts</span></div><div class="stat glass"><b>${u ? u.best : 0}</b><span>Highest quiz score</span></div></div>`;
};

/* ---------- SCIENCE LAB (Prompt 4, Round 1): heatmap + temperature explorer ---------- */
/* Empirical (Slater) atomic radius in pm. Not available for noble gases or elements after Am. */
'1:25;3:145;4:105;5:85;6:70;7:65;8:60;9:50;11:180;12:150;13:125;14:110;15:100;16:100;17:100;19:220;20:180;21:160;22:140;23:135;24:140;25:140;26:140;27:135;28:135;29:135;30:135;31:130;32:125;33:115;34:115;35:115;37:235;38:200;39:180;40:155;41:145;42:145;43:135;44:130;45:135;46:140;47:160;48:155;49:155;50:145;51:145;52:140;53:140;55:260;56:215;57:195;58:185;59:185;60:185;61:185;62:185;63:185;64:180;65:175;66:175;67:175;68:175;69:175;70:175;71:175;72:155;73:145;74:135;75:135;76:130;77:135;78:135;79:135;80:150;81:190;82:180;83:160;84:190;88:215;89:195;90:180;91:180;92:175;93:175;94:175;95:175'
  .split(';').forEach(s => { const [z, v] = s.split(':'); ELEMENTS[z - 1].rad = +v; });
const SUBL = { 6: 3915, 33: 887 };   // sublimation points at 1 atm (K): carbon and arsenic have no liquid at 1 atm
const HP = {
  mass: { l: 'Atomic Mass', u: 'u', v: e => e.mass }, rad: { l: 'Atomic Radius', u: 'pm', v: e => e.rad },
  density: { l: 'Density', u: 'g/cm³', v: dens, log: 1 }, en: { l: 'Electronegativity', u: 'Pauling', v: e => e.en },
  ie: { l: 'First Ionization Enthalpy', u: 'kJ/mol', v: e => e.ie }, ea: { l: 'Electron Affinity', u: 'kJ/mol', v: e => e.ea },
  mp: { l: 'Melting Point', u: 'K', v: e => e.mp }, bp: { l: 'Boiling Point', u: 'K', v: e => e.bp }
};
const STOPS = ['#2563eb', '#06b6d4', '#facc15', '#fb923c', '#ef4444'].map(h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));
const ramp = t => { t = Math.max(0, Math.min(1, t)) * 4; const i = Math.min(3, Math.floor(t)), f = t - i; return STOPS[i].map((c, k) => Math.round(c + (STOPS[i + 1][k] - c) * f)); };
const lum = a => (.299 * a[0] + .587 * a[1] + .114 * a[2]) / 255;
const NODATA = [92, 102, 120];
const ST = { solid: ['Solid', [91, 141, 255]], liquid: ['Liquid', [45, 212, 191]], gas: ['Gas', [244, 114, 182]], unk: ['Unknown', NODATA] };
const PRESETS = [[0, '0 K'], [298, 'Room temp (298 K)'], [500, '500 K'], [1000, '1000 K'], [2000, '2000 K'], [3000, '3000 K'], [6000, '6000 K']];
const NOTE = 'Predictions use each element’s melting and boiling point at 1 atm. Plasma, molecular dissociation and full phase diagrams are not modelled.';
const WARN = 'Only 1 atm melting/boiling data are loaded. Transition temperatures shift with pressure, so these states are the 1 atm prediction (dashed outlines) and may be wrong at this pressure.';
const LAB = { mode: 'cat', prop: 'en', T: 298, atm: 1, run: 0, dir: 1, hover: 0 };

function phaseAt(e, T){
  const sub = SUBL[e.z];
  if (sub != null) return { s: T < sub ? 'solid' : 'gas', n: `sublimes at ${sub} K (1 atm)` };
  if (e.z === 2) return { s: T < e.bp ? 'liquid' : 'gas', n: 'no solid at 1 atm' };   // helium solidifies only under pressure
  if (e.mp != null && T < e.mp) return { s: 'solid' };
  if (e.mp != null && e.bp != null) return { s: T < e.bp ? 'liquid' : 'gas' };
  if (e.mp == null && e.bp != null && T >= e.bp) return { s: 'gas' };
  return { s: 'unk', n: 'melting/boiling data incomplete' };
}
function labText(e){
  const h = `<b>${e.name} (${e.symbol})</b>`;
  if (LAB.mode === 'heat') { const p = HP[LAB.prop], v = p.v(e); return `${h}<br>${p.l}: ${v == null ? 'Not available' : +v.toPrecision(4) + ' ' + p.u}`; }
  const ph = phaseAt(e, LAB.T);
  return `${h}<br>At ${Math.round(LAB.T)} K (${Math.round(LAB.T - 273.15)} °C), ${+LAB.atm.toPrecision(3)} atm: <b>${ST[ph.s][0]}</b>${ph.n ? ' · ' + ph.n : ''}<br>Melts ${e.mp ?? 'n/a'} K · Boils ${e.bp ?? 'n/a'} K`;
}
function heatLegend(lo, hi, p){
  const at = t => p.log ? 10 ** (Math.log10(lo) + t * (Math.log10(hi) - Math.log10(lo))) : lo + t * (hi - lo);
  $('#heatLegend').innerHTML = `<div class="lgwrap"><div class="gbar"></div><div class="ticks">${[0, .25, .5, .75, 1].map(t => `<span>${+at(t).toPrecision(3)}</span>`).join('')}</div></div><span class="sw2" style="--c:rgb(${NODATA})"><i></i>No data</span><small class="note">${p.l} (${p.u})${p.log ? ' · log scale' : ''}</small>`;
}
function labPaint(){
  const heat = LAB.mode === 'heat', temp = LAB.mode === 'temp', p = HP[LAB.prop]; let lo, hi, L = x => x;
  if (heat) { const vs = ELEMENTS.map(p.v).filter(v => v != null); lo = Math.min(...vs); hi = Math.max(...vs); if (p.log) L = Math.log10; heatLegend(lo, hi, p); }
  document.querySelectorAll('#table .el').forEach(b => {
    const e = ELEMENTS[b.dataset.z - 1]; let col = null, st = '';
    if (heat) { const v = p.v(e); col = v == null ? NODATA : ramp((L(v) - L(lo)) / (L(hi) - L(lo))); }
    if (temp) { st = phaseAt(e, LAB.T).s; col = ST[st][1]; }
    b.classList.toggle('lab', !!col); b.classList.toggle('est', temp && LAB.atm !== 1); b.dataset.st = st;
    b.style.setProperty('--c', col ? `rgb(${col})` : `var(${CATS[e.cat].c})`);
    ['--cell-text', '--cell-muted'].forEach((k, i) => col ? b.style.setProperty(k, lum(col) > .6 ? ['#0b1020', '#2a3358'][i] : ['#fff', '#e3e8ff'][i]) : b.style.removeProperty(k));
  });
  if (LAB.hover && LAB.mode !== 'cat') $('#labInfo').innerHTML = labText(ELEMENTS[LAB.hover - 1]);
}
function setT(v, user){
  if (user) LAB.run = 0;
  LAB.T = Math.max(0, Math.min(6000, v)); $('#tRange').value = LAB.T;
  $('#tK').textContent = Math.round(LAB.T) + ' K'; $('#tC').textContent = (LAB.T - 273.15).toFixed(1) + ' °C'; labPaint();
}
function setMode(m){
  LAB.mode = m; LAB.run = 0;
  document.querySelectorAll('#labbar .seg [data-lm]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lm === m));
  $('#labHeat').hidden = m !== 'heat'; $('#labTemp').hidden = m !== 'temp';
  $('#labInfo').textContent = m === 'cat' ? '' : 'Hover or focus an element for details.'; setT(LAB.T);
}
let tLast = 0;
function tick(now){
  if (!LAB.run) return;
  const dt = Math.min(now - tLast, 100) / 1000; tLast = now; setT(LAB.T + LAB.dir * 600 * dt * +$('#tSpd').value);
  if (LAB.T <= 0 || LAB.T >= 6000) LAB.run = 0; else requestAnimationFrame(tick);
}
function buildLab(){
  document.querySelectorAll('#table .el .front').forEach(f => f.insertAdjacentHTML('beforeend', '<span class="stx" aria-hidden="true"></span>'));
  document.body.insertAdjacentHTML('beforeend', '<div id="tip" class="glass" hidden></div>');
  $('#labbar').innerHTML = `<div class="seg" role="group" aria-label="Table colour mode">${[['cat', 'Categories'], ['heat', 'Heatmap'], ['temp', 'Temperature']].map(([k, l]) => `<button data-lm="${k}" aria-pressed="${k === 'cat'}">${l}</button>`).join('')}</div>
    <div id="labHeat" hidden><div class="lrow"><label>Property <select id="heatSel">${Object.entries(HP).map(([k, p]) => `<option value="${k}"${k === LAB.prop ? ' selected' : ''}>${p.l} (${p.u})</option>`).join('')}</select></label><button class="chip" data-lm="cat">Reset to categories</button></div><div id="heatLegend" class="lrow"></div></div>
    <div id="labTemp" hidden><div class="lrow"><div class="tread"><b id="tK"></b><span id="tC"></span></div><input id="tRange" type="range" min="0" max="6000" step="1" value="${LAB.T}" aria-label="Temperature in kelvin"></div>
      <div class="lrow">${PRESETS.map(([t, l]) => `<button class="chip" data-t="${t}">${l}</button>`).join('')}</div>
      <div class="lrow"><button class="chip" id="tHeat">▶ Heat up</button><button class="chip" id="tCool">◀ Cool down</button><button class="chip" id="tStop">⏸ Pause</button><label>Speed <select id="tSpd"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="3">3×</option></select></label><label>Pressure <input id="pIn" type="number" min="0.0001" step="any" value="1"> atm</label></div>
      <div class="lrow">${Object.entries(ST).map(([k, [l, c]]) => `<span class="sw2" style="--c:rgb(${c})"><i></i>${l}</span>`).join('')}</div><p id="pWarn" class="note">${NOTE}</p></div>
    <p id="labInfo" class="note" aria-live="polite"></p>`;
  const bar = $('#labbar'), tip = $('#tip'), tbl = $('#table');
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lm) setMode(b.dataset.lm); else if (b.dataset.t) setT(+b.dataset.t, 1);
    else if (b.id === 'tHeat' || b.id === 'tCool') { LAB.dir = b.id === 'tHeat' ? 1 : -1; LAB.run = 1; tLast = performance.now(); requestAnimationFrame(tick); }
    else if (b.id === 'tStop') LAB.run = 0;
  });
  bar.addEventListener('input', e => { if (e.target.id === 'tRange') setT(+e.target.value, 1); });
  bar.addEventListener('change', e => {
    if (e.target.id === 'heatSel') { LAB.prop = e.target.value; labPaint(); }
    else if (e.target.id === 'pIn') { LAB.atm = Math.max(.0001, +e.target.value || 1); $('#pWarn').textContent = LAB.atm === 1 ? NOTE : WARN; labPaint(); }
  });
  const info = e => { const b = e.target.closest('.el'); if (!b || LAB.mode === 'cat') { tip.hidden = true; return; } LAB.hover = +b.dataset.z; tip.innerHTML = $('#labInfo').innerHTML = labText(ELEMENTS[b.dataset.z - 1]); tip.hidden = e.type === 'focusin'; };
  tbl.addEventListener('pointerover', info); tbl.addEventListener('focusin', info);
  tbl.addEventListener('pointermove', e => { if (!tip.hidden) { tip.style.left = Math.min(e.clientX + 16, innerWidth - 270) + 'px'; tip.style.top = e.clientY + 16 + 'px'; } });
  tbl.addEventListener('pointerleave', () => { tip.hidden = true; });
  setMode('cat');
}
/* ---- Scientific Exploration hub ---- */
function openLab(m){ if (m === 'cmp' || m === 'cfg') return go(m); go('dashboard'); setMode(m); $('#labbar').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
HOOKS.lab = () => {
  const C = [['heat', '🌡️', 'Property Heatmap', 'Colour all 118 elements by 8 properties, with a live legend.', '--alkali', 1], ['temp', '🔥', 'Temperature Explorer', 'Slide from 0 K to 6000 K and watch states of matter change.', '--transition', 1],
    ['cmp', '⚖️', 'Compare Elements', 'Compare two or three elements with charts and insights.', '--halogen', 1],
    ['cfg', '🧲', 'Electron Configuration', 'Animated orbital filling, shapes and practice.', '--noble', 1]];
  $('#labBody').innerHTML = `<nav class="lnav glass"><button class="chip" data-go="dashboard">← Periodic Table</button><h2>Scientific Exploration</h2></nav><div class="hubgrid">${C.map(([k, ic, t, d, c, on]) => `<button class="hcard" data-lab="${k}" style="--c:var(${c})" ${on ? '' : 'disabled'}><span class="hico">${ic}</span><h3>${t}</h3><p>${d}</p><small>${on ? 'Open →' : 'Coming in the next update'}</small></button>`).join('')}</div><p class="note">Values come from this app’s own dataset. Missing values are shown as unavailable, never as zero.</p>`;
};
$('#labBody').addEventListener('click', e => { const b = e.target.closest('[data-lab]'); if (b && b.dataset.lab) openLab(b.dataset.lab); });
$('#labBtn').onclick = () => go('lab');

/* ---------- PROMPT 6: Compare Elements, Electron Configuration Explorer, mobile navigation ---------- */
/* ==== CFG LOGIC START (pure functions) ==== */
const SUP = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const SUBM = { s: 1, p: 3, d: 5, f: 7 };                         // orbitals per subshell
const nlOf = o => +o[0] + 'spdf'.indexOf(o[1]);                    // n + l (Madelung rule)
function cfgModel(z){
  const subs = configOf(z).sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])).map(([o, n]) => ({ o, n, m: SUBM[o[1]], cap: 2 * SUBM[o[1]], sh: +o[0], l: 'spdf'.indexOf(o[1]) }));
  const seq = []; subs.forEach(s => { for (let j = 0; j < s.n; j++) seq.push({ o: s.o, j, m: s.m }); });
  return { subs, seq };
}
function occAt(model, step){                                       // Hund's rule: one electron per orbital (spin up) first, then pair (spin down)
  const occ = {}; model.subs.forEach(s => occ[s.o] = Array.from({ length: s.m }, () => [0, 0]));
  for (let i = 0; i < step; i++) { const { o, j, m } = model.seq[i]; occ[o][j < m ? j : j - m][j < m ? 0 : 1] = 1; }
  return occ;
}
const valenceOf = e => { const sh = shellsOf(e.z); return { n: sh[sh.length - 1], exact: e.block === 's' || e.block === 'p' }; };
const CPOOL = ELEMENTS.slice(2, 54), MAINGRP = CPOOL.filter(e => e.block === 's' || e.block === 'p');
const CGEN = {
  cfg(){ return GEN.config(CPOOL); },
  val(){ const e = one(MAINGRP), v = valenceOf(e).n, s = new Set([v]); while (s.size < 4) s.add(rnd(8) + 1);
    return { key: 'v' + e.z, text: `How many valence electrons does ${e.name} have?`, ...opts4(String(v), [...s].filter(x => x !== v).slice(0, 3).map(String)), why: `${e.name}: ${configText(e.z).short}. Its outer shell (n = ${shellsOf(e.z).length}) holds ${v} electrons.` }; },
  next(){ const i = rnd(ORDER.length - 2), a = ORDER[i], b = ORDER[i + 1];
    return { key: 'n' + a, text: `In the Aufbau (Madelung) order, which subshell fills right after ${a}?`, ...opts4(b, sample(ORDER.filter(x => x !== a && x !== b), 3)), why: `Subshells fill by increasing n + l (ties go to the lower n). ${a} has n + l = ${nlOf(a)} and ${b} has n + l = ${nlOf(b)}, so ${b} comes next.` }; },
  who(){ const e = one(CPOOL), c = configText(e.z).short;
    return { key: 'w' + e.z, text: `Which element has the ground-state configuration ${c}?`, ...opts4(e.name, sample(CPOOL.filter(x => x !== e), 3).map(x => x.name)), why: `${c} holds ${e.z} electrons in total, so it is ${e.name} (atomic number ${e.z}).` }; },
  bad(){ const four = sample(CPOOL, 4), wi = rnd(4), e = four[wi]; let tot = 0;
    const lines = four.map((x, i) => { if (i !== wi) return `${x.name}: ${configText(x.z).full}`;
      const subs = cfgModel(x.z).subs, k = subs.length - 1; subs[k].n += subs[k].n < subs[k].cap ? 1 : -1; tot = subs.reduce((a, s) => a + s.n, 0);
      return `${x.name}: ${subs.map(s => s.o + SUP(s.n)).join(' ')}`; });
    return { key: 'b' + four.map(x => x.z).join('-') + wi, text: 'One of these ground-state configurations is wrong. Which one?', options: lines, answer: wi, why: `${e.name} has ${e.z} electrons, but that line adds up to ${tot}. The correct configuration is ${configText(e.z).full}.` }; }
};
function cfgQuestions(){
  const out = [];
  shuf(Object.keys(CGEN)).forEach(k => { for (let t = 0; t < 30; t++) { const q = CGEN[k](); if (q && q.options.length === 4 && new Set(q.options).size === 4) { out.push(q); break; } } });
  return out;
}
function stepText(z, i, model){
  if (!i) return 'Press Play or Next to add electrons one at a time. Aufbau principle: electrons fill the lowest-energy subshell that still has room.';
  const s = model.seq[i - 1], m = s.m, sub = model.subs.find(x => x.o === s.o); let t = `Electron ${i} of ${z} enters ${s.o}. Aufbau: ${s.o} is the next lowest-energy subshell with space. `;
  if (m === 1) t += s.j === 0 ? 'An s subshell has one orbital, so the first electron enters it with spin up (↑).' : 'Pauli exclusion principle: the second electron in the same orbital must have the opposite spin (↓).';
  else t += s.j < m ? `Hund’s rule: it goes into its own empty orbital (${s.j + 1} of ${m}) with spin up (↑), because electrons spread out before pairing.` : `Pauli exclusion principle: orbital ${s.j - m + 1} already has one electron, so this one pairs with it using opposite spin (↓).`;
  if (EXC[z] && i === z) t += z === 24 || z === 29 ? ' Exception: half-filled (Cr) or completely filled (Cu) 3d is especially stable, so one 4s electron moves into 3d.' : ' This element is a known experimental exception to the simple filling order.';
  return t;
}
/* ==== CFG LOGIC END ==== */

/* ---------- generic searchable picker (used by Compare and Electron Configuration) ---------- */
const PK = {};
const pkHTML = (name, ph) => `<div class="pk" data-pk="${name}"><input type="text" placeholder="${ph}" autocomplete="off" spellcheck="false" aria-label="${ph}"><ul class="pkl" hidden></ul></div>`;
document.addEventListener('input', e => {
  const pk = e.target.closest('.pk'); if (!pk) return;
  const ul = pk.querySelector('.pkl'), q = e.target.value, hits = searchElements(q).slice(0, 6);
  ul.innerHTML = hits.map(h => `<li data-z="${h.z}" style="--c:var(${CATS[h.cat].c})"><span class="sw">${h.symbol}</span>${h.name} <em>#${h.z}</em></li>`).join('') || '<li class="none">No match</li>'; ul.hidden = !q.trim();
});
document.addEventListener('click', e => {
  const li = e.target.closest('.pkl li[data-z]');
  if (li) PK[li.closest('.pk').dataset.pk](+li.dataset.z); else if (!e.target.closest('.pk')) document.querySelectorAll('.pkl').forEach(u => { u.hidden = true; });
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.closest('.pk input')) return;
  const pk = e.target.closest('.pk'), li = pk.querySelector('li[data-z]'); if (li) PK[pk.dataset.pk](+li.dataset.z);
});
const nav2 = title => `<nav class="lnav glass"><button class="chip" data-go="dashboard">← Periodic Table</button><button class="chip" data-go="lab">Science Lab</button><h2>${title}</h2></nav>`;
let PICK = null;                                                   // 'cmp' | 'cfg' | null: next table tap goes to that tool instead of opening the panel

/* ---------- COMPARE ELEMENTS ---------- */
const CMP = { list: [], max: 2, rep: -1, msg: '' };
const SLOT = ['#38bdf8', '#f472b6', '#facc15'];
const massTxt = e => e.massNumber ? `[${e.massText}]` : e.massText;
const character = e => e.z >= 113 ? 'Not established' : isMetal(e) ? 'Metal' : e.cat === 'metalloid' ? 'Metalloid' : 'Nonmetal';
const R = (l, t, n, u) => ({ l, t, n, u });
const fnum = v => +v.toPrecision(4);
const CROWS = [
  ['Basic information', [R('Atomic number', e => e.z), R('Atomic mass', e => massTxt(e) + ' u', e => e.mass, 'u'), R('Group', e => e.f ? 'f-block' : e.group), R('Period', e => e.period), R('Category', e => CATS[e.cat].label), R('Block', e => e.block + '-block')]],
  ['Atomic properties', [R('Electron configuration', e => configText(e.z).short), R('Protons', e => e.z), R('Neutrons (approx.)', e => Math.round(e.mass) - e.z), R('Electrons (neutral atom)', e => e.z),
    R('Valence electrons', e => { const v = valenceOf(e); return v.exact ? v.n : 'variable'; }), R('Atomic radius (empirical)', e => e.rad == null ? NA : e.rad + ' pm', e => e.rad, 'pm'), R('Oxidation states', e => oxText(e.ox))]],
  ['Physical properties', [R('State at 25 °C', e => e.state), R('Density', e => dens(e) == null ? NA : fnum(dens(e)) + ' g/cm³', dens, 'g/cm³'), R('Melting point', e => e.mp == null ? NA : e.mp + ' K', e => e.mp, 'K'), R('Boiling point', e => e.bp == null ? NA : e.bp + ' K', e => e.bp, 'K')]],
  ['Chemical properties', [R('Electronegativity (Pauling)', e => e.en == null ? NA : e.en, e => e.en), R('First ionization energy', e => e.ie == null ? NA : e.ie + ' kJ/mol', e => e.ie, 'kJ/mol'),
    R('Electron affinity', e => e.ea == null ? NA : e.ea + ' kJ/mol', e => e.ea, 'kJ/mol'), R('Metallic character (by category)', character)]]
];
function cmpAdd(z){
  if (CMP.list.includes(z) && CMP.list[CMP.rep] !== z) CMP.msg = `${ELEMENTS[z - 1].name} is already selected.`;
  else if (CMP.rep >= 0) { CMP.list[CMP.rep] = z; CMP.rep = -1; CMP.msg = ''; }
  else if (CMP.list.length >= CMP.max) CMP.msg = `Already comparing ${CMP.max} elements. Remove or replace one first${CMP.max === 2 ? ', or switch to Compare 3' : ''}.`;
  else { CMP.list.push(z); CMP.msg = ''; }
  cmpSync(); cmpRender();
}
PK.cmp = cmpAdd;
function cmpSync(){
  document.querySelectorAll('#table .el').forEach(b => { const i = CMP.list.indexOf(+b.dataset.z); b.classList.toggle('cmpsel', i >= 0); b.querySelector('.front').dataset.cn = i >= 0 ? i + 1 : ''; });
  const bar = $('#cmpBar'), on = $('#dashboard').classList.contains('active') && (CMP.list.length || PICK); bar.hidden = !on; if (!on) return;
  bar.innerHTML = PICK === 'cfg' ? '<span>Tap any element to explore its electron configuration</span><button class="chip" data-pick="stop">Cancel</button>'
    : `<span>${PICK ? 'Tap elements to add them' : 'Comparing'}: <b>${CMP.list.map(z => ELEMENTS[z - 1].symbol).join(' · ') || 'none yet'}</b> (${CMP.list.length}/${CMP.max})</span><button class="chip hot" data-go="cmp">Open comparison</button>${PICK ? '<button class="chip" data-pick="stop">Done</button>' : ''}`;
}
const getCmps = () => LS.get('pt_cmps', []);
function radarSVG(L){
  const AX = ['rad', 'en', 'ie', 'ea', 'mp', 'bp', 'mass'], RL = { rad: 'Radius', en: 'Electroneg.', ie: 'Ionization', ea: 'Elec. affinity', mp: 'Melting pt', bp: 'Boiling pt', mass: 'Mass' };
  const ok = AX.filter(k => L.every(e => HP[k].v(e) != null)), miss = AX.filter(k => !ok.includes(k));
  if (ok.length < 3) return '<p class="note">A radar chart needs at least 3 properties that are available for every selected element, so it is not shown for this selection.</p>';
  const rng = {}; ok.forEach(k => { const vs = ELEMENTS.map(HP[k].v).filter(v => v != null); rng[k] = [Math.min(...vs), Math.max(...vs)]; });
  const N = ok.length, cx = 160, cy = 150, r0 = 100, pt = (i, t) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + Math.cos(a) * r0 * t, cy + Math.sin(a) * r0 * t]; }, f = a => a.map(v => v.toFixed(1)).join(',');
  return `<svg class="radar" viewBox="0 0 320 300" role="img" aria-label="Radar chart of normalised properties">${[.25, .5, .75, 1].map(t => `<polygon class="rg" points="${ok.map((_, i) => f(pt(i, t))).join(' ')}"/>`).join('')}
    ${ok.map((k, i) => { const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.17); return `<line class="rg" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/><text class="rtxt" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${lx < cx - 8 ? 'end' : lx > cx + 8 ? 'start' : 'middle'}" dominant-baseline="middle">${RL[k]}</text>`; }).join('')}
    ${L.map((e, s) => `<polygon points="${ok.map((k, i) => f(pt(i, (HP[k].v(e) - rng[k][0]) / (rng[k][1] - rng[k][0])))).join(' ')}" fill="${SLOT[s]}" fill-opacity=".22" stroke="${SLOT[s]}" stroke-width="2"/>`).join('')}</svg>
    <p class="note">Each axis runs from the lowest to the highest value among all 118 elements, so the chart shows relative position, not absolute values.${miss.length ? ` Left out (data missing for at least one element): ${miss.map(k => RL[k]).join(', ')}.` : ''}</p>`;
}
const INS = [['mass', 'atomic mass', 'heavier atoms'], ['rad', 'atomic radius', 'larger atoms by this empirical measure'], ['en', 'electronegativity', 'a stronger pull on bonding electrons on the Pauling scale'],
  ['ie', 'first ionization energy', 'more energy is needed to remove the first electron'], ['ea', 'electron affinity', 'more energy is released when an electron is added'],
  ['mp', 'melting point', 'a higher temperature is needed to melt it at 1 atm'], ['bp', 'boiling point', 'a higher temperature is needed to boil it at 1 atm'], ['density', 'density', 'more mass in the same volume']];
function insights(L){
  const out = [], skipped = [], names = L.map(e => e.name).join(', ').replace(/, ([^,]*)$/, ' and $1');
  if (!L.some(e => e.f) && new Set(L.map(e => e.group)).size === 1) out.push(`${names} are all in group ${L[0].group}, the same column of the table.`);
  if (new Set(L.map(e => e.period)).size === 1) out.push(`${names} are all in period ${L[0].period}, the same row of the table.`);
  INS.forEach(([k, name, mean]) => {
    const unit = HP[k].u, have = L.filter(e => HP[k].v(e) != null).sort((a, b) => HP[k].v(b) - HP[k].v(a)), miss = L.filter(e => HP[k].v(e) == null);
    if (have.length < 2) { skipped.push(name); return; }
    const hi = have[0], lo = have[have.length - 1], vh = HP[k].v(hi), vl = HP[k].v(lo);
    if (vh === vl) { out.push(`${have.map(e => e.name).join(' and ')} have the same ${name} (${fnum(vh)} ${unit}).`); return; }
    out.push(`${hi.name} has the ${have.length > 2 ? 'highest' : 'higher'} ${name} (${fnum(vh)} ${unit}) and ${lo.name} the ${have.length > 2 ? 'lowest' : 'lower'} (${fnum(vl)} ${unit}), meaning ${mean} for ${hi.name}.${miss.length ? ` (${miss.map(e => e.name).join(', ')} not compared: data unavailable.)` : ''}`);
  });
  return `<ul class="ins">${out.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${skipped.length ? `<p class="note">Not compared because data is unavailable for at least two of the selected elements: ${skipped.join(', ')}.</p>` : ''}`;
}
function cmpBody(L){
  const cards = `<div class="cmpcards" style="--n:${L.length}">${L.map((e, i) => `<article class="ccard" style="--c:var(${CATS[e.cat].c});--s:${SLOT[i]}"><div class="cn">#${e.z}</div><div class="cs">${e.symbol}</div><h3>${e.name}</h3><span class="catpill">${CATS[e.cat].label}</span><p class="cm">${massTxt(e)} u · shells ${shellsOf(e.z).join('-')}</p></article>`).join('')}</div>`;
  const rows = CROWS.map(([g, rs]) => `<tr class="gh"><td colspan="${L.length + 1}">${g}</td></tr>` + rs.map(r => {
    let hi = L.map(() => false);
    if (r.n) { const vs = L.map(r.n), av = vs.filter(v => v != null), mx = Math.max(...av); if (av.length > 1 && av.some(v => v !== mx)) hi = vs.map(v => v === mx); }
    return `<tr><td>${r.l}</td>${L.map((e, i) => `<td class="${hi[i] ? 'hi' : ''}">${esc(r.t(e))}${hi[i] ? ' ▲' : ''}</td>`).join('')}</tr>`; }).join('')).join('');
  const table = `<div class="glass panel2"><h3>Property comparison</h3><div class="twrap"><table class="cmptable"><thead><tr><th>Property</th>${L.map((e, i) => `<th style="border-bottom:3px solid ${SLOT[i]}">${e.symbol}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><p class="note">▲ marks the highest value among the selected elements for numeric properties. Neutron numbers are approximate (rounded atomic mass minus atomic number). Valence electrons are exact for s- and p-block elements only.</p></div>`;
  const bars = `<div class="glass panel2"><h3>Numeric properties</h3><p class="note">Each property has its own scale (longest bar = largest selected value), so different units are never mixed.</p>${CROWS.flatMap(g => g[1]).filter(r => r.n).map(r => {
    const vs = L.map(r.n), mx = Math.max(...vs.filter(v => v != null));
    return `<div class="brow"><b>${r.l}${r.u ? ' (' + r.u + ')' : ''}</b>${L.map((e, i) => `<div class="bl"><span style="color:${SLOT[i]}">${e.symbol}</span><span class="bt">${vs[i] == null ? '' : `<i style="--s:${SLOT[i]};width:${Math.max(2, vs[i] / mx * 100).toFixed(1)}%"></i>`}</span><span>${vs[i] == null ? NA : fnum(vs[i])}</span></div>`).join('')}</div>`; }).join('')}</div>`;
  return cards + `<div class="glass panel2"><h3>What the data says</h3>${insights(L)}</div>` + table + bars + `<div class="glass panel2"><h3>Radar chart</h3><div class="radarwrap">${radarSVG(L)}</div><p class="legend2">${L.map((e, i) => `<span class="sw2" style="--c:${SLOT[i]}"><i></i>${e.name}</span>`).join('')}</p></div>`;
}
function cmpRender(){
  if (!$('#cmp').classList.contains('active')) return;
  const L = CMP.list.map(z => ELEMENTS[z - 1]), n = L.length, saved = getCmps();
  $('#cmpBody').innerHTML = nav2('Compare Elements') + `<div class="glass panel2">
    <div class="seg" role="group" aria-label="Number of elements"><button data-ca="m2" aria-pressed="${CMP.max === 2}">Compare 2</button><button data-ca="m3" aria-pressed="${CMP.max === 3}">Compare 3</button></div>
    <div class="crow">${pkHTML('cmp', CMP.rep >= 0 ? `Replace ${L[CMP.rep].name} with…` : 'Search name, symbol or number…')}<select id="cmpSel" aria-label="Choose an element from the list"><option value="">Choose from list…</option>${ELEMENTS.map(e => `<option value="${e.z}">${e.z} · ${e.name} (${e.symbol})</option>`).join('')}</select><button class="chip" data-ca="pick">📍 Pick from table</button></div>
    <div class="crow chips2">${L.map((e, i) => `<span class="sel-chip" style="--c:var(${CATS[e.cat].c});--s:${SLOT[i]}"><b>${e.symbol}</b> ${e.name}<button data-ca="rep" data-i="${i}" aria-label="Replace ${e.name}" title="Replace">↻</button><button data-ca="rm" data-i="${i}" aria-label="Remove ${e.name}" title="Remove">✕</button></span>`).join('') || '<span class="note">No elements selected yet.</span>'}</div>
    <div class="crow"><button class="chip" data-ca="swap" ${n < 2 ? 'disabled' : ''}>⇄ Swap order</button><button class="chip" data-ca="reset" ${n ? '' : 'disabled'}>Reset</button><button class="chip hot" data-ca="save" ${n < 2 ? 'disabled' : ''}>💾 Save comparison</button></div>
    <p class="note" id="cmpMsg" role="status">${esc(CMP.msg)}</p></div>`
    + (n < 2 ? '<div class="glass panel2 center"><h3>Select at least two elements</h3><p>For example, compare sodium and potassium to see how properties change down group 1.</p><button class="chip hot" data-ca="demo">Load Na vs K</button></div>' : cmpBody(L))
    + `<div class="glass panel2"><h3>Saved comparisons</h3>${saved.length ? saved.map((s, i) => `<div class="saved"><span>${s.z.map(z => `<b>${ELEMENTS[z - 1].symbol}</b>`).join(' vs ')} <small>${new Date(s.t).toLocaleDateString()}</small></span><button class="chip" data-ca="load" data-i="${i}">Load</button><button class="chip" data-ca="del" data-i="${i}" aria-label="Delete saved comparison">✕</button></div>`).join('') : '<p class="note">Nothing saved yet. Select two or three elements and press “Save comparison”.</p>'}</div>`;
}
HOOKS.cmp = () => { CMP.msg = ''; CMP.rep = -1; cmpRender(); };
$('#cmpBody').addEventListener('click', e => {
  const b = e.target.closest('[data-ca]'); if (!b || b.disabled) return; const a = b.dataset.ca, i = +b.dataset.i;
  if (a === 'm2' || a === 'm3') { CMP.max = a === 'm2' ? 2 : 3; CMP.list = CMP.list.slice(0, CMP.max); CMP.rep = -1; CMP.msg = ''; }
  else if (a === 'rm') { CMP.list.splice(i, 1); CMP.rep = -1; CMP.msg = ''; }
  else if (a === 'rep') { CMP.rep = CMP.rep === i ? -1 : i; CMP.msg = CMP.rep >= 0 ? 'Now pick the replacement: search, use the list, or pick from the table.' : ''; }
  else if (a === 'swap') CMP.list = CMP.list.length === 2 ? CMP.list.reverse() : [...CMP.list.slice(1), CMP.list[0]];
  else if (a === 'reset') { CMP.list = []; CMP.rep = -1; CMP.msg = ''; }
  else if (a === 'demo') { CMP.list = [11, 19].slice(0, CMP.max); CMP.msg = ''; }
  else if (a === 'pick') { PICK = 'cmp'; go('dashboard'); return; }
  else if (a === 'save') { const key = [...CMP.list].sort().join(), all = getCmps().filter(s => [...s.z].sort().join() !== key); all.unshift({ z: [...CMP.list], t: Date.now() }); LS.set('pt_cmps', all.slice(0, 12)); CMP.msg = 'Comparison saved on this device.'; }
  else if (a === 'load') { const s = getCmps()[i]; if (s) { CMP.max = s.z.length; CMP.list = [...s.z]; CMP.rep = -1; CMP.msg = ''; } }
  else if (a === 'del') { const all = getCmps(); all.splice(i, 1); LS.set('pt_cmps', all); }
  cmpSync(); cmpRender();
});
$('#cmpBody').addEventListener('change', e => { if (e.target.id === 'cmpSel' && e.target.value) cmpAdd(+e.target.value); });
$('#cmpBar').addEventListener('click', e => { if (e.target.closest('[data-pick]')) { PICK = null; cmpSync(); } });

/* ---------- ELECTRON CONFIGURATION EXPLORER ---------- */
const CFG = { z: 11, step: 11, play: 0, speed: 1, z2: null, q: null, sel: null, tm: null };
function cfgStop(){ clearInterval(CFG.tm); CFG.tm = null; CFG.play = 0; }
function cfgPlay(){
  if (CFG.play) { cfgStop(); renderBox(); return; }
  if (CFG.step >= CFG.z) CFG.step = 0;
  CFG.play = 1; clearInterval(CFG.tm);
  CFG.tm = setInterval(() => { if (CFG.step >= CFG.z) { cfgStop(); } else CFG.step++; renderBox(); }, 900 / CFG.speed); renderBox();
}
PK.cfg = z => { cfgStop(); CFG.z = z; CFG.step = z; CFG.sel = null; renderCfg(); };
PK.cfg2 = z => { CFG.z2 = z; renderCfgCmp(); };
function infoRows(e){
  const c = configText(e.z), sh = shellsOf(e.z), v = valenceOf(e), m = cfgModel(e.z);
  return [['Full configuration', c.full], ['Noble-gas shorthand', c.short], ['Shell distribution (n = 1, 2, …)', sh.join(', ')], ['Electrons (neutral atom)', e.z],
    ['Valence electrons', v.exact ? v.n : `variable (outer shell n = ${sh.length} holds ${v.n}; d/f electrons can also take part in bonding)`], ['Highest occupied shell', 'n = ' + sh.length],
    ['Subshell filling', m.subs.map(s => `${s.o}: ${s.n}/${s.cap}`).join(' · ')]];
}
function cfgNote(e){
  const n = [];
  if (EXC[e.z]) n.push(`${e.name} is a known exception to the simple Madelung filling order: its observed ground state is ${configText(e.z).full}.`);
  if (e.z > 103) n.push('Configurations for elements beyond lawrencium are predicted by calculation, not measured.');
  return n.map(t => `<p class="note">${t}</p>`).join('');
}
function renderCfg(){
  const e = ELEMENTS[CFG.z - 1];
  $('#cfgBody').innerHTML = nav2('Electron Configuration') + `<div class="glass panel2"><div class="crow">${pkHTML('cfg', 'Search element…')}<button class="chip" data-cf="prev" aria-label="Previous element">◀</button><button class="chip" data-cf="next" aria-label="Next element">▶</button><button class="chip" data-cf="pick">📍 Pick from table</button></div>
    <div class="cfghead" style="--c:var(${CATS[e.cat].c})"><div class="tile">${e.symbol}</div><div><h2>${e.name}</h2><span class="catpill">Atomic number ${e.z} · ${CATS[e.cat].label}</span></div></div>
    ${dl(infoRows(e).map(([k, v]) => [k, esc(v)]))}${cfgNote(e)}</div>
    <div class="glass panel2"><h3>Orbital box diagram</h3><p class="note">Boxes are orbitals; arrows are electrons (↑ ↓ = opposite spins). This is a bookkeeping diagram, not a picture of electrons moving along paths.</p>
      <div class="crow"><button class="chip" data-cf="reset">⏮ Reset</button><button class="chip" data-cf="back">◀ Previous step</button><button class="chip hot" id="cfgPlay" data-cf="play">▶ Play</button><button class="chip" data-cf="fwd">Next step ▶</button><button class="chip" data-cf="end">Show all ⏭</button>
      <label class="note">Speed <select id="cfgSpd">${[[.5, '0.5×'], [1, '1×'], [2, '2×'], [4, '4×']].map(([v, l]) => `<option value="${v}"${v === CFG.speed ? ' selected' : ''}>${l}</option>`).join('')}</select></label><span class="note" id="cfgCount"></span></div>
      <div id="cfgBox"></div><p id="cfgExp" class="expl" aria-live="polite"></p><p id="cfgSub" class="note"></p></div>
    <div class="glass panel2"><h3>Orbital shapes</h3><p class="note">Simplified educational drawings. Each shape outlines the region where an electron is most likely to be found (a probability distribution), not a track it follows. The two colours show opposite signs of the wave function.</p>${shapesHTML(e)}</div>
    <div class="glass panel2"><h3>Compare with another element</h3><div class="crow">${pkHTML('cfg2', 'Search a second element…')}<button class="chip" data-cf="clr2">Clear</button></div><div id="cfgCmp"></div></div>
    <div class="glass panel2"><h3>The three filling rules</h3><dl class="rules"><dt>Aufbau principle</dt><dd>Electrons fill the lowest-energy subshell available first, in the order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, …</dd><dt>Pauli exclusion principle</dt><dd>An orbital holds at most two electrons, and they must have opposite spins.</dd><dt>Hund’s rule</dt><dd>Orbitals of the same energy each get one electron (same spin) before any of them gets a second.</dd></dl></div>
    <div class="glass panel2"><h3>Practice</h3><div id="cfgQ"></div></div>`;
  renderBox(); renderCfgCmp(); renderCfgQ();
}
function renderBox(){
  const box = $('#cfgBox'); if (!box) return;
  const z = CFG.z, m = cfgModel(z), occ = occAt(m, CFG.step), last = CFG.step ? m.seq[CFG.step - 1] : null;
  box.innerHTML = [...new Set(m.subs.map(s => s.sh))].map(n => `<div class="shrow"><span class="shl">n = ${n}</span>${m.subs.filter(s => s.sh === n).map(s => {
    const c = occ[s.o].flat().reduce((a, b) => a + b, 0), isNew = (k, sp) => last && last.o === s.o && (last.j < s.m ? last.j : last.j - s.m) === k && (last.j < s.m ? 0 : 1) === sp;
    return `<button class="sub${s.o === CFG.sel ? ' sel' : ''}" data-so="${s.o}" aria-label="${s.o} subshell, ${c} of ${s.cap} electrons"><b>${s.o}</b><span class="boxes">${occ[s.o].map(([u, d], k) => `<i class="ob">${u ? `<em class="ar${isNew(k, 0) ? ' new' : ''}">↑</em>` : ''}${d ? `<em class="ar${isNew(k, 1) ? ' new' : ''}">↓</em>` : ''}</i>`).join('')}</span><small>${c}/${s.cap}</small></button>`; }).join('')}</div>`).join('');
  $('#cfgExp').textContent = stepText(z, CFG.step, m); $('#cfgCount').textContent = `Electron ${CFG.step} of ${z}`;
  const p = $('#cfgPlay'); if (p) p.textContent = CFG.play ? '⏸ Pause' : '▶ Play';
  const s = m.subs.find(x => x.o === CFG.sel);
  $('#cfgSub').textContent = s ? `${s.o}: principal quantum number n = ${s.sh}, ${'spdf'[s.l]} subshell (l = ${s.l}), ${s.m} orbital${s.m > 1 ? 's' : ''}, holds at most ${s.cap} electrons. It currently has ${occ[s.o].flat().reduce((a, b) => a + b, 0)} of its final ${s.n}. Its n + l value is ${nlOf(s.o)}, position ${ORDER.indexOf(s.o) + 1} of ${ORDER.length} in the filling order.` : 'Tap a subshell (for example 3d) to see its energy level and capacity.';
}
function shapesHTML(e){
  const used = new Set(cfgModel(e.z).subs.map(s => s.o[1])), P = '#f472b6', N = '#38bdf8';
  const lobe = (cx, cy, rx, ry, rot, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" fill-opacity=".55" stroke="${c}" transform="rotate(${rot} 60 60)"/>`;
  const S = {
    s: `<circle cx="60" cy="60" r="38" fill="${N}" fill-opacity=".5" stroke="${N}"/>`,
    p: lobe(86, 60, 24, 12, 0, P) + lobe(34, 60, 24, 12, 0, N) + lobe(60, 34, 12, 24, 0, P).replace('fill-opacity=".55"', 'fill-opacity=".3"') + lobe(60, 86, 12, 24, 0, N).replace('fill-opacity=".55"', 'fill-opacity=".3"'),
    d: [45, 135, 225, 315].map((r, i) => lobe(60, 32, 11, 26, r, i % 2 ? N : P)).join(''),
    f: [0, 45, 90, 135, 180, 225, 270, 315].map((r, i) => lobe(60, 30, 8, 22, r, i % 2 ? N : P)).join('')
  }, T = { s: ['s', 'Spherical, 1 orbital'], p: ['p', 'Dumbbell-shaped, 3 orientations (px, py shown)'], d: ['d', 'Often drawn as a four-lobed clover, 5 orbitals'], f: ['f', 'More complex multi-lobed shapes, 7 orbitals'] };
  return `<div class="shapes">${Object.entries(T).map(([k, [n, d]]) => `<figure class="shape${used.has(k) ? ' on' : ''}"><svg viewBox="0 0 120 120" role="img" aria-label="Simplified ${n} orbital">${S[k]}</svg><figcaption><b>${n} orbital</b><small>${d}</small>${used.has(k) ? '<small class="inuse">used by ' + e.name + '</small>' : ''}</figcaption></figure>`).join('')}</div>`;
}
function renderCfgCmp(){
  const box = $('#cfgCmp'); if (!box) return;
  if (!CFG.z2) { box.innerHTML = '<p class="note">Choose another element to see both configurations side by side.</p>'; return; }
  const a = ELEMENTS[CFG.z - 1], b = ELEMENTS[CFG.z2 - 1], ra = infoRows(a), rb = infoRows(b), va = valenceOf(a), vb = valenceOf(b);
  box.innerHTML = `<div class="twrap"><table class="cmptable"><thead><tr><th></th><th>${a.symbol}</th><th>${b.symbol}</th></tr></thead><tbody>${ra.map((r, i) => `<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(rb[i][1])}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">${a.name} and ${b.name} ${va.exact && vb.exact ? (va.n === vb.n ? `both have ${va.n} valence electron${va.n > 1 ? 's' : ''}` + (a.group === b.group ? ' and sit in the same group.' : '.') : `have ${va.n} and ${vb.n} valence electrons.`) : 'include a d- or f-block element, so valence electron counts are not directly comparable.'} ${shellsOf(a.z).length === shellsOf(b.z).length ? 'They occupy the same number of shells.' : `${a.symbol} has ${shellsOf(a.z).length} occupied shells and ${b.symbol} has ${shellsOf(b.z).length}.`}</p>`;
}
function renderCfgQ(){
  const q = CFG.q, box = $('#cfgQ'); if (!box) return;
  if (!q) { box.innerHTML = '<p>Five questions: configurations, valence electrons, the next orbital to fill, identifying an element and spotting a wrong configuration.</p><button class="btn3d sm" data-cq="start">Start practice</button>'; return; }
  if (q.i >= q.qs.length) { box.innerHTML = `<div class="center"><h3>Score: ${q.score} / ${q.qs.length}</h3><p>${q.score === q.qs.length ? 'Perfect! 🎉' : q.score >= 3 ? 'Nicely done. Review the explanations and try again.' : 'Keep going: re-read the three filling rules above, then try again.'}</p><button class="btn3d sm" data-cq="start">Practice again</button></div>`; return; }
  const c = q.qs[q.i];
  box.innerHTML = `<div class="qhead"><span>Question ${q.i + 1} / ${q.qs.length}</span><span>Score <b>${q.score}</b></span></div><h3 class="qt">${esc(c.text)}</h3><div class="opts">${c.options.map((o, k) => `<button class="opt" data-cq="ans" data-i="${k}"><b>${'ABCD'[k]}</b><span>${esc(o)}</span></button>`).join('')}</div><div id="cqfb" aria-live="polite"></div>`;
}
HOOKS.cfg = () => { cfgStop(); renderCfg(); };
$('#cfgBody').addEventListener('click', e => {
  const so = e.target.closest('[data-so]'); if (so) { CFG.sel = so.dataset.so; renderBox(); return; }
  const cq = e.target.closest('[data-cq]');
  if (cq && !cq.disabled) {
    const a = cq.dataset.cq, q = CFG.q;
    if (a === 'start') { CFG.q = { qs: cfgQuestions(), i: 0, score: 0 }; renderCfgQ(); }
    else if (a === 'ans' && !q.locked) {
      q.locked = true; const c = q.qs[q.i], i = +cq.dataset.i, ok = i === c.answer; if (ok) q.score++;
      document.querySelectorAll('#cfgQ .opt').forEach((b, k) => { b.disabled = true; if (k === c.answer) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
      $('#cqfb').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✓ Correct!' : '✗ Not quite.'}</strong><p>${esc(c.why)}</p><button class="btn3d sm" data-cq="next">${q.i === q.qs.length - 1 ? 'See score' : 'Next question →'}</button></div>`;
    } else if (a === 'next') { q.i++; q.locked = false; renderCfgQ(); }
    return;
  }
  const b = e.target.closest('[data-cf]'); if (!b) return; const a = b.dataset.cf, z = CFG.z;
  if (a === 'prev' || a === 'next') { cfgStop(); CFG.z = (z + (a === 'next' ? 0 : -2) + 118) % 118 + 1; CFG.step = CFG.z; CFG.sel = null; renderCfg(); }
  else if (a === 'pick') { PICK = 'cfg'; go('dashboard'); }
  else if (a === 'play') cfgPlay();
  else if (a === 'reset') { cfgStop(); CFG.step = 0; renderBox(); }
  else if (a === 'back') { cfgStop(); CFG.step = Math.max(0, CFG.step - 1); renderBox(); }
  else if (a === 'fwd') { cfgStop(); CFG.step = Math.min(z, CFG.step + 1); renderBox(); }
  else if (a === 'end') { cfgStop(); CFG.step = z; renderBox(); }
  else if (a === 'clr2') { CFG.z2 = null; renderCfgCmp(); }
});
$('#cfgBody').addEventListener('change', e => { if (e.target.id === 'cfgSpd') { CFG.speed = +e.target.value; if (CFG.play) { cfgStop(); cfgPlay(); } } });

/* ---------- table integration, modal button, mobile menu ---------- */
function pickFromTable(z){
  if (PICK === 'cfg') { cfgStop(); CFG.z = z; CFG.step = z; CFG.sel = null; PICK = null; go('cfg'); } else cmpAdd(z);
}
$('#modal').addEventListener('click', e => { if (e.target.closest('#cmpAdd') && currentZ) { const z = currentZ; closeModal(); setTimeout(() => { go('cmp'); cmpAdd(z); }, 240); } });
const _dash = HOOKS.dashboard; HOOKS.dashboard = () => { _dash(); cmpSync(); };
$('#cmpBtn').onclick = () => go('cmp'); $('#cfgBtn').onclick = () => go('cfg');
$('#menuBtn').onclick = () => { const o = $('.topbar').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); };
$('#topLinks').addEventListener('click', e => { if (e.target.closest('button')) { $('.topbar').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); } });
$('.tablewrap').addEventListener('scroll', () => $('.scrollhint').classList.add('gone'), { passive: true, once: true });


buildControls(); buildTable(); buildLab(); applyFilters(); refreshFavUI(); renderStrip();