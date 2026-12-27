// Arte dos mestres: motor de desenho (personS) trazido do app Firmes, com os mestres da Escola Talentos.
"use strict";
let MUID=0,MOOD="";
// expressões: "" calmo, "ok" feliz, "sad" preocupado, "hm" pensando
const BROW={"":"M81.5 64.5Q88 60.5 94.5 63.5M105.5 63.5Q112 60.5 118.5 64.5",ok:"M81.5 62.5Q88 57 94.5 61.5M105.5 61.5Q112 57 118.5 62.5",sad:"M81.5 66Q88 61 94.5 60M105.5 60Q112 61 118.5 66",hm:"M81.5 64Q88 60 94.5 63.2M105.5 59.5Q112 55 118.5 59.5"};
const MOUTH={"":'<path d="M93.5 92.5Q100 97.5 106.5 92.5" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>',ok:'<path d="M91.5 90.5Q100 92.5 108.5 90.5Q106 100 100 100Q94 100 91.5 90.5Z" fill="#7A3B2E"/><path d="M93.500 91.200Q100 93 106.500 91.200L105.500 93.500Q100 95 94.500 93.500Z" fill="#fff"/>',sad:'<path d="M94 96Q100 91.500 106 96" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>',hm:'<path d="M96 93.500Q101.500 97 106.500 92" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>'};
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
 <path d="${BROW[MOOD]}" stroke="${o.brow}" stroke-width="3.1" fill="none" stroke-linecap="round"/>
 <path d="M100 76Q97 83.5 99.5 85.5Q102.5 86.2 104 84.4" stroke="${KS}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <ellipse cx="80.5" cy="84" rx="5.2" ry="3.2" fill="#E07B68" opacity=".33"/><ellipse cx="119.5" cy="84" rx="5.2" ry="3.2" fill="#E07B68" opacity=".33"/>`;
 const mouth=MOUTH[MOOD];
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
function mArt(id, stage, crop, mood) {
  MOOD = mood || ""; const g = ARTMAP[id]("m" + (++MUID) + id, stage); MOOD = "";
  return `<svg viewBox="${crop ? CROP(stage) : (stage < 2 ? "38 24 124 172" : "0 0 200 200")}" aria-hidden="true">${g}</svg>`;
}
/* Clientes: mesmo motor, com cabelo, pele e roupa sorteados pelo nome (sempre iguais para o mesmo nome) */
const SKIN = [["#F0C5A0", "#D49F78"], ["#DDA883", "#BB835D"], ["#B97F56", "#94603C"], ["#8A5836", "#6A4025"], ["#F5D3B5", "#DBAA85"]], CLOTH = [["#1cb0f6", "#0878b5"], ["#ff8a5c", "#d96534"], ["#2fae4e", "#1f8439"], ["#a560e8", "#7d3fbd"], ["#ffc42e", "#d99a00"], ["#ef6a9b", "#c4457a"]];
const HAIR = {
  short: c => ({ hair: capHair(c) }),
  long: c => ({ behind: `<path d="M66 64C58 92 58 116 66 132Q100 140 134 132C142 116 142 92 134 64Z" fill="${c}"/>`, hair: `<path d="M68 78C64 50 80 35 100 35C120 35 136 50 132 78C129 62 120 55 104 50C94 58 78 60 68 78Z" fill="${c}"/>` }),
  bun: c => ({ behind: `<circle cx="100" cy="33" r="13" fill="${c}"/>`, hair: `<path d="M69 74C65 48 81 37 100 37C119 37 135 48 131 74C127 60 116 53 100 53C84 53 73 60 69 74Z" fill="${c}"/>` }),
  curly: c => ({ behind: [[72, 56, 14], [128, 56, 14], [66, 72, 12], [134, 72, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(""), hair: [[80, 46, 13], [93, 40, 13], [107, 40, 13], [120, 46, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("") }),
  bald: c => ({ hair: `<path d="M68 78C66 68 67 62 71 57C73 62 73 68 74 74ZM132 78C134 68 133 62 129 57C127 62 127 68 126 74Z" fill="${c}"/>` })
};
function clientS(name, age, mood, crop) {
  let h = 7; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const f = /^(dona|cliente)|a$|(marli|ivone|beatriz)$/i.test(name.split(",")[0].trim()) && !/^seu /i.test(name), old = (age || (/^(seu|dona)/i.test(name) ? 66 : 35)) > 57;
  const sk = SKIN[h % 5], cl = CLOTH[(h >>> 3) % 6], hc = old ? "#C9CDD2" : ["#2B1C14", "#4A2A1A", "#7A4A25", "#1d1d22"][(h >>> 5) % 4], hs = f ? ["long", "bun", "curly"][(h >>> 7) % 3] : old ? "bald" : ["short", "curly"][(h >>> 7) % 2];
  MOOD = mood || ""; const p = personS("c" + (++MUID), { skin: sk[0], skinSh: sk[1], brow: old ? "#8d9299" : hc, tunic: cl[0], tunicSh: cl[1], sleeve: cl[0], sleeveR: cl[1], belt: "", arms: mood === "sad" ? "front" : "down", top: old ? `<g fill="none" stroke="#4a4f57" stroke-width="2"><circle cx="88" cy="74" r="8.500"/><circle cx="112" cy="74" r="8.500"/><path d="M96.500 73Q100 71 103.500 73"/></g>` : "", ...HAIR[hs](hc) }); MOOD = "";
  return `<svg viewBox="${crop ? "56 22 88 88" : "38 20 124 176"}" aria-hidden="true">${shadowS(46)}${p}</svg>`;
}
/* Ilustrações por assunto, nas cores da trilha */
const C1 = "var(--c)", C2 = "var(--b)", G1 = "#ffc42e", G2 = "#d99a00", W = "#fff", K = "#2b2f38";
const coin = (x, y, r) => `<circle cx="${x}" cy="${y + r * .16}" r="${r}" fill="${G2}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${G1}"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="${G2}" stroke-width="${r * .12}"/><path d="M${x} ${y - r * .4}V${y + r * .4}M${x - r * .24} ${y + r * .2}Q${x} ${y + r * .42} ${x + r * .24} ${y + r * .18}Q${x + r * .24} ${y} ${x} ${y}Q${x - r * .24} ${y - r * .02} ${x - r * .24} ${y - r * .2}Q${x} ${y - r * .42} ${x + r * .24} ${y - r * .2}" stroke="${G2}" stroke-width="${r * .13}" fill="none" stroke-linecap="round"/>`;
const pile = (x, y, n) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - i * 9}" rx="17" ry="6.500" fill="${G2}"/><ellipse cx="${x}" cy="${y - i * 9 - 3}" rx="17" ry="6.500" fill="${G1}"/>`).join("");
const SPOT = {
  bank: `<path d="M100 22L160 54H40Z" fill="${C2}"/><circle cx="100" cy="43" r="6" fill="${G1}"/><rect x="42" y="54" width="116" height="9" fill="${C1}"/>${[52, 78, 106, 132].map(x => `<rect x="${x}" y="63" width="15" height="46" fill="${W}"/><rect x="${x + 10}" y="63" width="5" height="46" fill="#dfe6ec"/>`).join("")}<rect x="38" y="109" width="124" height="10" rx="2" fill="${C2}"/>${coin(172, 104, 14)}`,
  grow: `${pile(48, 116, 2)}${pile(86, 116, 4)}${pile(124, 116, 6)}<path d="M40 82Q90 70 132 34" stroke="${C2}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M118 30L140 26L136 48Z" fill="${C2}"/><path d="M160 118V88" stroke="#2fae4e" stroke-width="5"/><path d="M160 96Q140 94 142 76Q160 78 160 96ZM160 90Q180 88 178 68Q160 72 160 90Z" fill="#3cc35f"/>`,
  chart: `<rect x="42" y="24" width="116" height="78" rx="9" fill="${K}"/><rect x="49" y="31" width="102" height="64" rx="4" fill="${W}"/>${[[58, 24], [75, 38], [92, 30], [109, 48], [126, 42]].map(([x, h]) => `<rect x="${x}" y="${90 - h}" width="11" height="${h}" rx="3" fill="${C1}"/>`).join("")}<path d="M58 62L81 48L98 54L132 36" stroke="${G2}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M88 102H112L116 118H84Z" fill="#8d949e"/>`,
  calc: `<rect x="62" y="16" width="66" height="102" rx="11" fill="${C2}"/><rect x="70" y="25" width="50" height="22" rx="5" fill="${W}"/><path d="M96 41H113" stroke="${C2}" stroke-width="4" stroke-linecap="round"/>${[0, 1, 2].flatMap(r => [0, 1, 2].map(c => `<rect x="${70 + c * 18}" y="${55 + r * 19}" width="13" height="13" rx="4" fill="${c === 2 ? G1 : W}"/>`)).join("")}${coin(148, 98, 18)}`,
  umb: `<path d="M44 74A56 52 0 0 1 156 74Q147 64 137 74Q127 64 118.500 74Q109 64 100 74Q91 64 81.500 74Q72 64 63 74Q53 64 44 74Z" fill="${C1}"/><path d="M81.500 74Q78 36 100 22Q122 36 118.500 74Q109 64 100 74Q91 64 81.500 74Z" fill="${C2}"/><path d="M100 72V112Q100 122 110 122Q119 122 119 112" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>${pile(68, 118, 2)}`,
  house: `<path d="M44 68L98 24L152 68Z" fill="${C2}"/><rect x="58" y="66" width="80" height="52" fill="${W}"/><rect x="58" y="66" width="80" height="6" fill="#dfe6ec"/><rect x="88" y="84" width="20" height="34" rx="3" fill="${C1}"/><rect x="65" y="80" width="16" height="15" rx="2" fill="${G1}"/><rect x="115" y="80" width="16" height="15" rx="2" fill="${G1}"/>${coin(158, 104, 15)}`,
  phone: `<rect x="70" y="12" width="58" height="108" rx="12" fill="${K}"/><rect x="75" y="20" width="48" height="90" rx="6" fill="${W}"/><rect x="81" y="28" width="36" height="22" rx="5" fill="${C1}"/><path d="M82 62H116M82 72H106" stroke="#cdd4db" stroke-width="5" stroke-linecap="round"/><rect x="81" y="86" width="36" height="14" rx="7" fill="#2fae4e"/><rect x="120" y="66" width="60" height="38" rx="7" fill="${C2}" transform="rotate(-10 150 85)"/><rect x="128" y="80" width="13" height="10" rx="2" fill="${G1}" transform="rotate(-10 150 85)"/>`,
  shield: `<path d="M100 14L148 30V68Q146 102 100 122Q54 102 52 68V30Z" fill="${C2}"/><path d="M100 14V122Q54 102 52 68V30Z" fill="${C1}"/><path d="M80 66L95 81L122 52" stroke="${W}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  aim: `<circle cx="96" cy="68" r="50" fill="${C2}"/><circle cx="96" cy="68" r="37" fill="${W}"/><circle cx="96" cy="68" r="24" fill="${C1}"/><circle cx="96" cy="68" r="10" fill="${W}"/><path d="M98 66L152 24" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M146 14L150 28L164 30L176 16L160 14L160 4Z" fill="${G1}"/>`,
  doc: `<rect x="60" y="14" width="74" height="100" rx="8" fill="${W}" stroke="${C1}" stroke-width="4"/><path d="M74 36H120M74 50H120M74 64H104" stroke="#cdd4db" stroke-width="6" stroke-linecap="round"/><circle cx="118" cy="94" r="15" fill="${G1}"/><path d="M110 104L106 122L118 115L130 122L126 104Z" fill="${G2}"/><path d="M74 86Q82 76 88 86T100 84" stroke="${C2}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  leaf: `<rect x="0" y="0" width="0" height="0"/><path d="M36 118H164" stroke="#8a6a45" stroke-width="7" stroke-linecap="round"/><path d="M84 116V70" stroke="#6b4a2b" stroke-width="8"/><circle cx="84" cy="54" r="30" fill="#3cc35f"/><circle cx="64" cy="68" r="17" fill="#2fae4e"/><circle cx="104" cy="68" r="17" fill="#2fae4e"/><path d="M144 116V48" stroke="#aab3bc" stroke-width="6"/><g fill="${C1}"><path d="M144 48L138 14Q148 18 147 46Z"/><path d="M144 48L176 62Q168 69 142 51Z"/><path d="M144 48L114 66Q113 56 142 45Z"/></g><circle cx="144" cy="48" r="5" fill="${C2}"/>`,
  chain: `${[[36, 42], [84, 66], [132, 42]].map(([x, y], i) => `<path d="M${x} ${y + 12}L${x + 21} ${y}L${x + 42} ${y + 12}V${y + 36}L${x + 21} ${y + 48}L${x} ${y + 36}Z" fill="${i % 2 ? C1 : C2}"/><path d="M${x} ${y + 12}L${x + 21} ${y + 24}L${x + 42} ${y + 12}L${x + 21} ${y}Z" fill="${W}" opacity=".45"/>`).join("")}<path d="M78 72L84 78M126 78L132 72" stroke="${G1}" stroke-width="7" stroke-linecap="round"/>`,
  talk: `<path d="M36 26H112Q122 26 122 36V68Q122 78 112 78H70L52 94V78H46Q36 78 36 68V36Q36 26 46 26Z" fill="${C1}"/><path d="M52 44H104M52 58H86" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M98 62H156Q166 62 166 72V98Q166 108 156 108H150V122L134 108H98Q88 108 88 98V72Q88 62 98 62Z" fill="${G1}"/><circle cx="110" cy="85" r="5" fill="${K}"/><circle cx="127" cy="85" r="5" fill="${K}"/><circle cx="144" cy="85" r="5" fill="${K}"/>`
};
const SPOTOF = { a1: "bank", a2: "calc", a3: "bank", a4: "chart", a5: "chart", a6: "calc", a7: "house", a8: "shield", b1: "doc", b2: "chart", b3: "umb", b4: "phone", b5: "calc", b6: "doc", b7: "chart", b8: "grow", b9: "umb", b10: "house", b11: "phone", b12: "umb", c1: "house", c2: "aim", c3: "shield", c4: "grow", c5: "doc", c6: "aim", c7: "talk", c8: "shield", c9: "shield", d1: "leaf", d2: "leaf", d3: "chain", d4: "phone", e1: "talk", e2: "talk", f1: "calc", f2: "aim", g1: "grow", g2: "doc", g3: "umb", h1: "chart", h2: "chart", i1: "grow", i2: "doc", i3: "chart", j1: "house", l1: "umb", l2: "umb", n1: "chart", n2: "shield" };
const spot = k => `<svg class="spot" viewBox="20 0 170 130" aria-hidden="true">${SPOT[SPOTOF[k] || k]}</svg>`;
