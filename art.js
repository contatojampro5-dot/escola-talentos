// Arte dos mestres: motor de desenho (personS) trazido do app Firmes, com os mestres da Escola Talentos.
"use strict";
let MUID=0;
const eyeS=(x,y,r,c="#1B140F")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${(x+r*.34).toFixed(1)}" cy="${(y-r*.36).toFixed(1)}" r="${(r*.4).toFixed(1)}" fill="#fff"/><circle cx="${(x-r*.32).toFixed(1)}" cy="${(y+r*.36).toFixed(1)}" r="${(r*.17).toFixed(1)}" fill="#fff" opacity=".85"/>`;
const shadowS=(rx=46,cy=188)=>`<ellipse cx="100" cy="${cy}" rx="${rx}" ry="6.5" fill="#3c3c3c" opacity=".13"/>`;
const sparkS=(x,y,s,c)=>`<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${c}"/>`;
function auraS(u,c){
 let rays="";for(let i=0;i<12;i++){const a=i*Math.PI/6,b=.055,r=99,p=(t)=>`${(100+r*Math.cos(t)).toFixed(1)} ${(104+r*Math.sin(t)).toFixed(1)}`;rays+=`<path d="M100 104L${p(a-b)}L${p(a+b)}Z"/>`}
 return`<defs><radialGradient id="${u}a"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".5" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><g class="m-rays" fill="${c}" opacity=".16">${rays}</g><circle cx="100" cy="104" r="98" fill="url(#${u}a)"/>`;
}
const GOLD="#F2C14E";
function featherS(x,y,ang,l,w,fill,extra=""){return`<path d="M0 0C${(l*.3).toFixed(1)} ${-w} ${(l*.78).toFixed(1)} ${-w} ${l} 0C${(l*.78).toFixed(1)} ${w} ${(l*.3).toFixed(1)} ${w} 0 0Z" transform="translate(${x} ${y}) rotate(${ang})" fill="${fill}"${extra}/>`}
function legendSpark(){return sparkS(34,40,7,"#FFF4C7")+sparkS(166,52,5,"#FFF4C7")+sparkS(172,150,6,"#FFE08A")+sparkS(28,138,4.5,"#FFE08A")+sparkS(146,22,4,"#fff")}

/* Pessoas: figura base comum, com cabelo, barba, roupa e pose de cada mestre */
function personS(u,o){
 const K=o.skin,KS=o.skinSh,g=o.gold,trim=g?GOLD:o.trim;
 const sleeve=o.sleeve||o.tunic;
 const feet=`<ellipse cx="88" cy="185.5" rx="10.5" ry="4.6" fill="#5A3E2B"/><ellipse cx="112" cy="185.5" rx="10.5" ry="4.6" fill="#5A3E2B"/><ellipse cx="88" cy="183.2" rx="6.5" ry="2.8" fill="${K}"/><ellipse cx="112" cy="183.2" rx="6.5" ry="2.8" fill="${K}"/>`;
 const tunic=`<defs><linearGradient id="${u}t" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="${o.tunic}"/><stop offset="1" stop-color="${o.tunicSh}"/></linearGradient></defs>
 <path d="M80 102C71 126 65 156 62 182Q100 190 138 182C135 156 129 126 120 102Z" fill="url(#${u}t)"/>`;
 const belt=o.belt?`<path d="M69 142Q100 150 131 142L132.5 150Q100 158 67.5 150Z" fill="${o.belt}"/>`:"";
 const mantle=o.mantle?`<path d="M80 102C71 126 65 156 62 182L80 185C80 156 86 128 98 108Z" fill="${o.mantle}"/>
 <path d="M80 103C98 106 118 124 131 158L137 183L124 185C115 154 100 130 82 118Z" fill="${o.mantle}"/>
 <path d="M82 118C100 130 115 154 124 185" stroke="${trim}" stroke-width="${g?3.4:2.4}" fill="none" stroke-linecap="round" opacity="${g?1:.75}"/>
 <path d="M80 185C80 156 86 128 98 108" stroke="${o.mantleSh}" stroke-width="2.2" fill="none" opacity=".6"/>`:"";
 const arm=o.arms||"down";
 let arms="",hands="";
 if(arm==="down"){
  arms=`<path d="M83 105C70 111 62 129 62 150C64 156 74 156 76 150C76 134 80 122 88 114Z" fill="${sleeve}"/><path d="M117 105C130 111 138 129 138 150C136 156 126 156 124 150C124 134 120 122 112 114Z" fill="${o.sleeveR||sleeve}"/>`;
  hands=`<circle cx="69" cy="155" r="6.6" fill="${K}"/><circle cx="131" cy="155" r="6.6" fill="${K}"/>`;
 }else if(arm==="front"){
  arms=`<path d="M83 105C70 113 65 131 71 146C77 153 88 151 93 145C88 136 86 124 90 113Z" fill="${sleeve}"/><path d="M117 105C130 113 135 131 129 146C123 153 112 151 107 145C112 136 114 124 110 113Z" fill="${o.sleeveR||sleeve}"/>`;
  hands=`<circle cx="87" cy="146" r="6.6" fill="${K}"/><circle cx="113" cy="146" r="6.6" fill="${K}"/>`;
 }else{ /* oração: mãos juntas no peito */
  arms=`<path d="M83 105C71 113 68 129 74 140C80 146 90 143 96 136C90 130 88 122 90 113Z" fill="${sleeve}"/><path d="M117 105C129 113 132 129 126 140C120 146 110 143 104 136C110 130 112 122 110 113Z" fill="${o.sleeveR||sleeve}"/>`;
  hands=`<g transform="rotate(-4 100 128)"><rect x="90.6" y="111" width="9.6" height="29" rx="4.8" fill="${K}"/><rect x="99.8" y="111" width="9.6" height="29" rx="4.8" fill="${K}"/><path d="M100 114V138" stroke="${KS}" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="94" cy="133" rx="3.4" ry="5.4" transform="rotate(18 94 133)" fill="${KS}" opacity=".55"/><ellipse cx="106" cy="133" rx="3.4" ry="5.4" transform="rotate(-18 106 133)" fill="${KS}" opacity=".55"/></g>`;
 }
 const neck=`<path d="M91 92H109V106Q100 111 91 106Z" fill="${KS}"/>`;
 const collar=`<path d="M86 102Q100 112 114 102" stroke="${o.tunicSh}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 const ears=`<ellipse cx="69.5" cy="73" rx="5.6" ry="7.2" fill="${K}"/><ellipse cx="130.5" cy="73" rx="5.6" ry="7.2" fill="${K}"/><path d="M68.5 70Q71 73 69 77M131.5 70Q129 73 131 77" stroke="${KS}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
 const head=`<circle cx="100" cy="70" r="31" fill="${K}"/>`;
 const face=`${eyeS(88,74,5.3,"#20150F")}${eyeS(112,74,5.3,"#20150F")}
 <path d="M81.5 64.5Q88 60.5 94.5 63.5M105.5 63.5Q112 60.5 118.5 64.5" stroke="${o.brow}" stroke-width="3.1" fill="none" stroke-linecap="round"/>
 <path d="M100 76Q97 83.5 99.5 85.5Q102.5 86.2 104 84.4" stroke="${KS}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <ellipse cx="80.5" cy="84" rx="5.2" ry="3.2" fill="#E07B68" opacity=".33"/><ellipse cx="119.5" cy="84" rx="5.2" ry="3.2" fill="#E07B68" opacity=".33"/>`;
 const mouth=`<path d="M93.5 92.5Q100 97.5 106.5 92.5" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 return`${o.behind||""}${feet}${tunic}${belt}${mantle}${o.onBody||""}${arms}${o.held||""}${hands}${o.overHands||""}${neck}${collar}${ears}${head}${o.hairBack||""}${face}${o.beard?o.beard+(o.mouthOver||""):mouth}${o.hair||""}${o.top||""}`;
}

function salomaoS(u,s){
 const g=s===3,hair="#3A2618";
 const hairS=`<path d="M69 72C65 48 81 36 100 36C120 36 135 48 131 72C127 62 120 56 112 54C104 57 96 57 88 54C80 56 73 62 69 72Z" fill="${hair}"/>`;
 const top=`<path d="M78 46L82 30L91 40L100 26L109 40L118 30L122 46Z" fill="${GOLD}"/><path d="M78 46H122" stroke="#C9971F" stroke-width="3"/><circle cx="100" cy="33" r="3" fill="#2F6FD0"/>${s>=1?`<circle cx="86" cy="40" r="2" fill="#D6336C"/><circle cx="114" cy="40" r="2" fill="#2FB67C"/>`:""}`;
 const beard=`<path d="M71 78C72 102 85 118 100 120C115 118 128 102 129 78C125 88 118 92 112 91C108 90 104 89.5 100 89.5C96 89.5 92 90 88 91C82 92 75 88 71 78Z" fill="#3E2A1C"/><path d="M88 89.5Q100 84 112 89.5Q106 94 100 92.5Q94 94 88 89.5Z" fill="#2F2016"/>`;
 const mouthOver=`<path d="M95.5 97Q100 100 104.5 97" stroke="#E2A086" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 const book=`<g><path d="M80 130Q90 126 100 130Q110 126 120 130V152Q110 148 100 152Q90 148 80 152Z" fill="#F4E8C8"/><path d="M100 130V152" stroke="#B9A27A" stroke-width="1.6"/><path d="M84 136H96M84 141H96M104 136H116M104 141H116M84 146H94M104 146H114" stroke="#B9A27A" stroke-width="1.4" stroke-linecap="round"/></g>`;
 const o={skin:"#D2A07A",skinSh:"#B07F5A",brow:hair,tunic:"#F4E6C8",tunicSh:"#D9C8A2",mantle:"#e5484d",mantleSh:"#c93a3e",trim:GOLD,sleeve:"#F4E6C8",sleeveR:"#D9C8A2",belt:GOLD,gold:true,hair:hairS,top,beard,mouthOver,arms:s===0?"down":"front",held:s>=1?book:""};
 const fig=personS(u,o);
 if(s<2)return`${shadowS(s===0?44:46)}${fig}`;
 const temple=`<g><path d="M140 84L170 66L200 84Z" fill="#E9DCC5"/><rect x="142" y="84" width="58" height="6" fill="#D4C3A6"/>${[146,164,182].map(x=>`<rect x="${x}" y="90" width="10" height="92" rx="2" fill="#EFE4D0"/>`).join("")}<rect x="140" y="180" width="60" height="7" rx="2" fill="#D4C3A6"/></g>`;
 return`${g?auraS(u,"#FFE29A"):""}${shadowS(60,188)}<g transform="translate(-14 0)">${fig}</g>${temple}${g?legendSpark():""}`;
}

const mouthOverS = c => `<path d="M95.5 97.5Q100 100.5 104.5 97.5" stroke="${c || "#C9846F"}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const beardS = (c, sh) => `<path d="M71 78C72 102 85 120 100 123C115 120 128 102 129 78C125 88 118 92 112 91C108 90 104 89.5 100 89.5C96 89.5 92 90 88 91C82 92 75 88 71 78Z" fill="${c}"/><path d="M88 89.5Q100 84 112 89.5Q106 94 100 92.5Q94 94 88 89.5Z" fill="${sh}"/>`;
const capHair = c => `<path d="M69 74C65 48 81 36 100 36C120 36 135 48 131 74C127 62 120 56 112 54C104 57 96 57 88 54C80 56 73 62 69 74Z" fill="${c}"/>`;
function sceneWrap(u, g, aura, fig, scene) { return `${g ? auraS(u, aura) : ""}${shadowS(60, 188)}<g transform="translate(-14 0)">${fig}</g>${scene}${g ? legendSpark() : ""}`; }


/* José · governador do Egito, guardou trigo na fartura (Gn 41) */
function joseS(u, s) {
  const g = s === 3, wheat = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${[-22, -11, 0, 11, 22].map(r => `<g transform="rotate(${r} 0 22)"><path d="M0 22V-14" stroke="#C9971F" stroke-width="2.4"/>${[-22, -16, -10].map(z => `<ellipse cx="-3" cy="${z}" rx="2.6" ry="4.4" fill="#F2C14E" transform="rotate(-20 -3 ${z})"/><ellipse cx="3" cy="${z}" rx="2.6" ry="4.4" fill="#E0A82E" transform="rotate(20 3 ${z})"/>`).join("")}</g>`).join("")}<rect x="-8" y="8" width="16" height="6" rx="3" fill="#1899d6"/></g>`;
  const behind = `<path d="M66 60C58 84 58 104 64 118L82 112V70ZM134 60C142 84 142 104 136 118L118 112V70Z" fill="#1899d6"/><path d="M63 84L81 82M62 98L81 96M137 84L119 82M138 98L119 96" stroke="#F2C14E" stroke-width="4"/>`;
  const top = `<path d="M66 70C62 44 80 32 100 32C120 32 138 44 134 70C128 58 116 53 100 53C84 53 72 58 66 70Z" fill="#1899d6"/><path d="M72 53Q100 38 128 53M82 38Q100 31 118 38" stroke="#F2C14E" stroke-width="3.4" fill="none"/><path d="M67 67Q100 44 133 67" stroke="#F2C14E" stroke-width="4.5" fill="none"/>${s >= 1 ? `<circle cx="100" cy="52" r="4.5" fill="#E5484D" stroke="#F2C14E" stroke-width="2"/>` : ""}`;
  const col = `<path d="M80 106Q100 126 120 106L124 114Q100 138 76 114Z" fill="#F2C14E"/><path d="M80 112Q100 130 120 112" stroke="#1899d6" stroke-width="3" fill="none"/>`;
  const o = { skin: "#C58E66", skinSh: "#A26F49", brow: "#2A1B12", tunic: "#FBF7EC", tunicSh: "#DDD5C0", trim: GOLD, sleeve: "#FBF7EC", sleeveR: "#DDD5C0", belt: "#F2C14E", gold: g, behind, top, onBody: col, arms: s === 0 ? "down" : "front", held: s >= 1 ? wheat(100, 138, .8) : "" };
  const fig = personS(u, o);
  if (s < 2) return `${shadowS(46)}${fig}`;
  return sceneWrap(u, g, "#FFE29A", fig, `<g><path d="M144 186V130Q144 104 170 104Q196 104 196 130V186Z" fill="#E2B27A"/><path d="M170 104Q196 104 196 130V186H176V130Q176 108 164 104Z" fill="#C48F55"/><rect x="158" y="150" width="20" height="36" rx="9" fill="#6B4525"/><path d="M146 186Q168 164 194 186Z" fill="#F2C14E"/></g>`);
}
/* Lídia · vendedora de púrpura (At 16.14) */
function lidiaS(u, s) {
  const g = s === 3, veil = "#a560e8";
  const behind = `<path d="M64 72C58 104 60 134 68 152Q100 158 132 152C140 134 142 104 136 72Z" fill="${veil}"/>`;
  const hair = `<path d="M73 68C76 53 88 47 100 47C112 47 124 53 127 68C118 62 110 56 100 51C90 56 82 62 73 68Z" fill="#4A2A1A"/>`;
  const top = `<path d="M64 78C62 46 80 30 100 30C120 30 138 46 136 78C134 68 130 60 124 54C116 48 108 46 100 46C92 46 84 48 76 54C70 60 66 68 64 78Z" fill="${veil}"/><path d="M70 60Q100 44 130 60" stroke="${GOLD}" stroke-width="2.8" fill="none"/><circle cx="70" cy="86" r="2.6" fill="${GOLD}"/><circle cx="130" cy="86" r="2.6" fill="${GOLD}"/>`;
  const cloth = `<g><path d="M76 130H124V150Q124 156 118 156H82Q76 156 76 150Z" fill="#b983ee"/><path d="M76 138H124M76 146H124" stroke="#8549ba" stroke-width="2"/><path d="M112 130V156" stroke="${GOLD}" stroke-width="4"/></g>`;
  const o = { skin: "#DDA883", skinSh: "#BB835D", brow: "#4A2A1A", tunic: "#FBF1F7", tunicSh: "#DFCBDD", mantle: "#8549ba", mantleSh: "#6d3a9e", trim: GOLD, sleeve: "#b983ee", sleeveR: "#a560e8", belt: GOLD, gold: g, behind, hair, top, arms: s === 0 ? "down" : "front", held: s >= 1 ? cloth : "" };
  const fig = personS(u, o);
  if (s < 2) return `${shadowS(46)}${fig}`;
  return sceneWrap(u, g, "#E3C2FF", fig, `<g><rect x="140" y="172" width="58" height="14" rx="3" fill="#8C5A34"/>${[["#8549ba", 158, 146], ["#C04A8A", 144, 146], ["#b983ee", 148, 130]].map(([c, y, x], i) => `<rect x="${x}" y="${y - i * 0}" width="${46 - i * 2}" height="13" rx="6.5" fill="${c}"/><circle cx="${x + 6.5}" cy="${y + 6.5}" r="4" fill="#fff" opacity=".45"/>`).join("")}<path d="M150 128V100H190V128" stroke="#8C5A34" stroke-width="4" fill="none"/><path d="M154 102H186V126Q178 120 170 126T154 126Z" fill="#a560e8"/></g>`);
}
const ARTMAP = { jose: joseS, lidia: lidiaS, salomao: salomaoS };
const CROP = s => s >= 2 ? "44 28 84 84" : "58 28 84 84";
function mArt(id, stage, crop) {
  return `<svg viewBox="${crop ? CROP(stage) : (stage < 2 ? "38 24 124 172" : "0 0 200 200")}" aria-hidden="true">${ARTMAP[id]("m" + (++MUID) + id, stage)}</svg>`;
}
