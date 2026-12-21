// Beadz · cartão de lembrancinha de aniversário (60 × 90 mm) com a pulseira presa.
// Usado na página /aniversario do site (prévia) e no gerar.js (arquivo de impressão).
// Medidas em milímetros. Fonte: Fredoka Bold (a mesma do logo).
(function(root){
const FW={" ":0.235,"!":0.248,"\"":0.399,"#":0.697,"$":0.442,"%":0.779,"&":0.696,"'":0.193,"(":0.357,")":0.357,"*":0.468,"+":0.49,",":0.223,"-":0.403,".":0.22,"/":0.489,"0":0.565,"1":0.379,"2":0.566,"3":0.565,"4":0.551,"5":0.493,"6":0.521,"7":0.522,"8":0.541,"9":0.521,":":0.221,";":0.22,"<":0.583,"=":0.445,">":0.583,"?":0.476,"@":0.844,"A":0.711,"B":0.609,"C":0.631,"D":0.655,"E":0.603,"F":0.613,"G":0.719,"H":0.65,"I":0.239,"J":0.531,"K":0.597,"L":0.569,"M":0.809,"N":0.67,"O":0.721,"P":0.595,"Q":0.782,"R":0.604,"S":0.542,"T":0.64,"U":0.675,"V":0.728,"W":0.947,"X":0.689,"Y":0.638,"Z":0.598,"[":0.324,"\\":0.491,"]":0.324,"^":0.489,"_":0.768,"`":0.448,"a":0.557,"b":0.554,"c":0.503,"d":0.554,"e":0.535,"f":0.419,"g":0.546,"h":0.563,"i":0.251,"j":0.234,"k":0.512,"l":0.311,"m":0.791,"n":0.566,"o":0.558,"p":0.541,"q":0.543,"r":0.432,"s":0.457,"t":0.429,"u":0.568,"v":0.577,"w":0.737,"x":0.538,"y":0.576,"z":0.545,"{":0.354,"|":0.202,"}":0.354,"~":0.556,"Á":0.711,"À":0.711,"Â":0.711,"Ã":0.711,"Ä":0.711,"É":0.603,"Ê":0.603,"È":0.603,"Í":0.239,"Î":0.239,"Ó":0.721,"Ô":0.721,"Õ":0.721,"Ö":0.721,"Ú":0.675,"Ü":0.675,"Ç":0.631,"Ñ":0.67,"á":0.557,"à":0.557,"â":0.557,"ã":0.557,"ä":0.557,"é":0.535,"ê":0.535,"è":0.535,"í":0.237,"î":0.237,"ó":0.558,"ô":0.558,"õ":0.558,"ö":0.558,"ú":0.568,"ü":0.568,"ç":0.487,"ñ":0.566};
const tw=(s,size)=>[...s].reduce((a,c)=>a+(FW[c]??0.58),0)*size; // largura do texto em mm
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NV='#1D2B4F';
const SW='stroke="#1D2B4F" stroke-linejoin="round" stroke-linecap="round"';
// Contas especiais (desenho de -50 a 50). Mesmos nomes do catálogo da Beadz.
const face=(y=-4,dx=13)=>`<ellipse cx="${-dx}" cy="${y}" rx="4.5" ry="6.5" fill="${NV}"/><ellipse cx="${dx}" cy="${y}" rx="4.5" ry="6.5" fill="${NV}"/><ellipse cx="-25" cy="${y+15}" rx="7" ry="4" fill="#F7ADA6"/><ellipse cx="25" cy="${y+15}" rx="7" ry="4" fill="#F7ADA6"/><path d="M-18 ${y+10}Q0 ${y+30} 18 ${y+10}" fill="none" ${SW} stroke-width="6"/>`;
const star=(r1,r2,n=5)=>'M'+Array.from({length:n*2},(_,i)=>{const r=i%2?r2:r1,a=-Math.PI/2+i*Math.PI/n;return(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)}).join('L')+'Z';
const CHARMS={
 smile:{n:'Smile',art:`<circle r="46" fill="#A3D8E1" ${SW} stroke-width="4"/>`+face()},
 coracao:{n:'Coração',art:`<path d="M0 44C-30 22-48 4-46-16-44-34-22-42 0-24 22-42 44-34 46-16 48 4 30 22 0 44Z" fill="#F7ADA6" ${SW} stroke-width="4"/><ellipse cx="-24" cy="-16" rx="8" ry="5" fill="#fff" transform="rotate(-35 -24 -16)"/>`},
 arcoiris:{n:'Arco-íris',art:`<path d="M-46 22a46 46 0 0 1 92 0h-12a34 34 0 0 0-68 0z" fill="#F7ADA6" ${SW} stroke-width="3"/><path d="M-34 22a34 34 0 0 1 68 0h-11a23 23 0 0 0-46 0z" fill="#FFB549"/><path d="M-23 22a23 23 0 0 1 46 0h-11a12 12 0 0 0-24 0z" fill="#00BB31"/><circle cx="-38" cy="26" r="12" fill="#fff" ${SW} stroke-width="3"/><circle cx="38" cy="26" r="12" fill="#fff" ${SW} stroke-width="3"/>`},
 estreladomar:{n:'Estrela-do-mar',art:`<path d="${star(48,22)}" fill="#F7ADA6" ${SW} stroke-width="4"/><circle r="4" fill="#fff"/><circle cy="-22" r="3" fill="#fff"/><circle cx="-20" cy="-5" r="3" fill="#fff"/><circle cx="20" cy="-5" r="3" fill="#fff"/>`},
 flor:{n:'Flor',art:[0,72,144,216,288].map(a=>`<circle cx="0" cy="-27" r="20" fill="#fff" ${SW} stroke-width="4" transform="rotate(${a})"/>`).join('')+`<circle r="16" fill="#FFB549" ${SW} stroke-width="4"/>`},
 planeta:{n:'Planeta',art:`<circle r="34" fill="#4DAFDA" ${SW} stroke-width="4"/><ellipse rx="49" ry="12" fill="none" stroke="#F4A925" stroke-width="7" transform="rotate(-18)"/><circle cx="-12" cy="-14" r="6" fill="#A3D8E1"/>`},
 estrela:{n:'Estrela',art:`<path d="${star(48,24)}" fill="#FFB549" ${SW} stroke-width="4"/>`},
 morango:{n:'Morango',art:`<path d="M0 46C-30 34-44 4-40-14-36-30-16-34 0-30 16-34 36-30 40-14 44 4 30 34 0 46Z" fill="#DE4343" ${SW} stroke-width="4"/><path d="M-26-30q13 10 26 0q13 10 26 0q-8-14-26-12q-18-2-26 12z" fill="#00BB31"/>`+[[-14,-4],[12,-2],[0,12],[-18,16],[18,16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#FFB549"/>`).join('')},
 gatinho:{n:'Gatinho',art:`<path d="M-42 -8L-38 -46L-14 -32Q0 -36 14 -32L38 -46L42 -8Q46 40 0 42Q-46 40 -42 -8Z" fill="#fff" ${SW} stroke-width="4"/>`+face(2,14)},
 bola:{n:'Bola',art:`<circle r="46" fill="#fff" ${SW} stroke-width="4"/><path d="M0 -14l13.3 9.7-5.1 15.6H-8.2L-13.3-4.3z" fill="${NV}"/>`+[0,72,144,216,288].map(a=>`<g transform="rotate(${a})"><path d="M0 -14V-28" ${SW} stroke-width="3"/><path d="M-10 -45h20l-3 7h-14z" fill="${NV}"/></g>`).join('')},
 borboleta:{n:'Borboleta',art:`<path d="M0-4C-10-30-44-44-46-18-48 2-22 6-8 2-30 10-36 34-18 40-6 44 0 24 0 10 0 24 6 44 18 40 36 34 30 10 8 2 22 6 48 2 46-18 44-44 10-30 0-4Z" fill="#4DAFDA" ${SW} stroke-width="4"/><ellipse rx="5" ry="26" fill="${NV}"/><circle cx="-26" cy="-18" r="7" fill="#F7ADA6"/><circle cx="26" cy="-18" r="7" fill="#F7ADA6"/>`}
};
// Temas de festa: cor do cartão, cores do título e conta especial da pulseira.
// bg fundo · ink texto · acc destaque · tit título · ol contorno · dep sombra do título · pal cores das contas
// pal = cores das contas na paleta Beadz (filamentos Bambu Lab, beadz/paleta)
const THEMES={
 smile:{n:'Smile',bg:'#BFE3FA',ink:NV,acc:'#1F6FC4',dep:'#1F6FC4',charm:'smile',pal:['#A3D8E1','#FFFFFF','#F7ADA6','#FFB549']},
 arco:{n:'Arco-íris',bg:'#DCD0FF',ink:NV,acc:'#FF5D73',dep:'#FF5D73',charm:'arcoiris',pal:['#DE4343','#FFB549','#00BB31','#4DAFDA','#0078BF','#F7ADA6']},
 mar:{n:'Fundo do mar',bg:'#8FD8FF',ink:NV,acc:'#1F6FC4',dep:'#1F6FC4',charm:'estreladomar',pal:['#4DAFDA','#A3D8E1','#FFFFFF','#F7ADA6']},
 jardim:{n:'Jardim',bg:'#FFD6E8',ink:NV,acc:'#3A9D5D',dep:'#3A9D5D',charm:'flor',pal:['#F7ADA6','#FFFFFF','#FFB549','#00BB31']},
 borboleta:{n:'Borboletas',bg:'#EDE6FF',ink:NV,acc:'#9B7BFF',dep:'#B9A2FF',charm:'borboleta',pal:['#4DAFDA','#A3D8E1','#FFFFFF','#F7ADA6']},
 espaco:{n:'Espaço',bg:'#1D2B4F',ink:'#FFFFFF',acc:'#FFD45C',tit:'#FFFFFF',ol:'#3557FF',dep:'#0B1330',charm:'planeta',pal:['#042F56','#0078BF','#FFB549','#FFFFFF']},
 estrela:{n:'Estrelinhas',bg:'#FFE57A',ink:NV,acc:'#1F6FC4',dep:'#1F6FC4',charm:'estrela',pal:['#FFB549','#FFFFFF','#A3D8E1','#0078BF']},
 frutas:{n:'Frutinhas',bg:'#FFF2B3',ink:NV,acc:'#FF5D73',dep:'#FF5D73',charm:'morango',pal:['#DE4343','#00BB31','#FFB549','#FFFFFF']},
 gatinhos:{n:'Gatinhos',bg:'#FFD6E8',ink:NV,acc:'#FF8FB8',dep:'#FF8FB8',charm:'gatinho',pal:['#FFFFFF','#F7ADA6','#A3D8E1','#042F56']},
 futebol:{n:'Futebol',bg:'#7EE0A8',ink:NV,acc:NV,dep:'#2E8B57',charm:'bola',pal:['#FFFFFF','#042F56','#00BB31']},
 coracao:{n:'Corações',bg:'#FFD6E8',ink:NV,acc:'#FF5D8F',dep:'#FF5D8F',charm:'coracao',pal:['#F7ADA6','#FFFFFF','#DE4343','#A3D8E1']}
};
// Largura no fio (mm): conta redonda de 6 mm ocupa 5,3 mm (polos achatados); letra = cubo de 7 mm; especial = 12 mm.
const BEAD=5.3,LET=7,CH=12;
// Fila de peças entre as duas fendas do cartão (o resto da pulseira fica atrás do cartão).
function frontRow(o,span){
 const t=THEMES[o.tema]||THEMES.smile, letters=[...(o.letras||'').toUpperCase().replace(/[^A-Z0-9ÁÉÍÓÚÂÊÔÃÕÇ]/g,'')].slice(0,8);
 const mid=[];letters.forEach(c=>mid.push({k:'L',c}));
 if(letters.length<=1)mid.unshift({k:'X',c:t.charm});else mid.push({k:'X',c:t.charm});
 if(letters.length===1){mid.push({k:'X',c:t.charm})}
 let w=mid.reduce((a,p)=>a+(p.k==='L'?LET:p.k==='X'?CH:BEAD),0);
 const side=Math.max(0,Math.floor((span-w)/2/BEAD));
 const pal=o.pal||t.pal,row=[];
 for(let i=side;i>0;i--)row.push({k:'B',c:pal[i%pal.length]});
 row.push(...mid);
 for(let i=1;i<=side;i++)row.push({k:'B',c:pal[i%pal.length]});
 return row;
}
let uid=0;
function bead(p,x,y){
 if(p.k==='B'){const id='g'+(uid++);return `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${p.c}"/><stop offset="1" stop-color="${p.c}"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${BEAD/2+.05}" ry="3" fill="url(#${id})" stroke="rgba(29,43,79,.35)" stroke-width=".18"/>`}
 if(p.k==='L')return `<rect x="${x-LET/2+.15}" y="${y-3.4}" width="${LET-.3}" height="6.8" rx="1.2" fill="#fff" stroke="rgba(29,43,79,.4)" stroke-width=".2"/><text x="${x}" y="${y+1.9}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="5.2" fill="${NV}">${esc(p.c)}</text>`;
 return `<g transform="translate(${x} ${y}) scale(${CH/100})">${CHARMS[p.c].art}</g>`;
}
// Divide o agradecimento em até 2 linhas e escolhe o maior tamanho que cabe.
function fitLines(text,maxW,maxSize,minSize){
 const words=text.trim().split(/\s+/);let best=null;
 for(let cut=1;cut<=words.length;cut++){
  const ls=cut===words.length?[text.trim()]:[words.slice(0,cut).join(' '),words.slice(cut).join(' ')];
  const size=Math.min(maxSize,...ls.map(l=>maxW/Math.max(.01,tw(l,1))));
  if(!best||size>best.size+.01)best={ls,size};
 }
 best.size=Math.max(minSize,best.size);return best;
}
// Texto com contorno branco e sombra colorida, como um adesivo (mesmo estilo do logo).
function sticker(txt,x,y,size,anchor,t){
 const a=`x="${x}" y="${y}" text-anchor="${anchor}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${size.toFixed(2)}"`,e=esc(txt),sw=(size*.2).toFixed(2);
 return `<text ${a} fill="${t.dep}" stroke="${t.dep}" stroke-width="${sw}" stroke-linejoin="round" transform="translate(${(size*.05).toFixed(2)} ${(size*.08).toFixed(2)})">${e}</text>`+
  `<text ${a} fill="${t.ol||'#fff'}" stroke="${t.ol||'#fff'}" stroke-width="${sw}" stroke-linejoin="round">${e}</text><text ${a} fill="${t.tit||t.ink}">${e}</text>`;
}
const charmAt=(k,x,y,sc,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${CHARMS[k].art}</g>`;
function fundo(t){ // fundo com bolinhas, como contas espalhadas
 let s=`<rect width="60" height="90" fill="${t.bg}"/>`;
 for(let r=0;r<16;r++)for(let c=0;c<11;c++){const x=c*6+(r%2?3:0),y=r*6+1;s+=`<circle cx="${x}" cy="${y}" r=".55" fill="#fff" opacity="${t.bg==='#1D2B4F'?.22:.45}"/>`}
 return s;
}
function rodape(o,t){
 let s=`<rect y="81" width="60" height="9" fill="#fff"/>`;
 for(let i=0,x=1.6;x<60;i++,x+=2.45)s+=`<circle cx="${x.toFixed(2)}" cy="81" r="1.05" fill="${t.pal[i%t.pal.length]}" stroke="rgba(29,43,79,.3)" stroke-width=".15"/>`;
 s+=o.logoSVG?`<g transform="translate(4 82.6)">${o.logoSVG}</g>`:o.logo?`<image href="${o.logo}" x="4" y="82.6" width="15.5" height="6.45" preserveAspectRatio="xMinYMid meet"/>`:`<text x="4" y="87.8" font-family="Fredoka,sans-serif" font-weight="700" font-size="5" fill="#1F6FC4">beadz</text>`;
 s+=`<text x="56" y="87.1" text-anchor="end" font-family="Fredoka,sans-serif" font-weight="700" font-size="2.6" fill="#1D2B4F">beadz.com.br</text>`;
 return s;
}
const wrap=(s,x,y)=>{const id='cc'+(uid++);return`<g transform="translate(${x} ${y})"><clipPath id="${id}"><rect width="60" height="90"/></clipPath><g clip-path="url(#${id})">${s}</g></g>`};
// o: {tema, titulo, nome, idade, para, letras, pal, comPulseira, fendas:'corte'|'reais'|false, emBranco, logo|logoSVG}
function cardSVG(o,{x=0,y=0,standalone=false}={}){
 const t=THEMES[o.tema]||THEMES.smile,ink=t.ink;let s=fundo(t);
 // decoração: conta do tema grande no canto e duas pequenas
 s+=charmAt(t.charm,50.2,21.5,.125,12)+charmAt(t.charm,7.2,58.5,.055,-14)+charmAt(t.charm,53.3,59.5,.065,10);
 s+=`<path d="${star(2.2,.8,4)}" transform="translate(41 5.5)" fill="#fff"/><path d="${star(1.4,.5,4)}" transform="translate(55.5 31)" fill="#fff"/>`;
 let top=8.5;
 if(o.para){const p='Para '+o.para,fs=Math.min(3.4,36/tw(p,1)),w=tw(p,fs)+4.4;top=12;
  s+=`<rect x="3.6" y="3" width="${w.toFixed(2)}" height="${(fs+2.4).toFixed(2)}" rx="${((fs+2.4)/2).toFixed(2)}" fill="#fff"/><text x="5.8" y="${(3+fs+.55).toFixed(2)}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs.toFixed(2)}" fill="${NV}">${esc(p)}</text>`}
 const f=fitLines(o.titulo||'Obrigado por vir!',o.para?35:37,9.2,4.5);
 f.ls.forEach((l,i)=>s+=sticker(l,5.6,+(top+f.size*(.8+i*1.0)).toFixed(2),f.size,'start',t));
 // janela branca onde a pulseira passa, com as duas fendas
 s+=`<rect x="2.5" y="33" width="55" height="17" rx="8.5" fill="#fff"/><rect x="3.8" y="34.3" width="52.4" height="14.4" rx="7.2" fill="none" stroke="${t.acc}" stroke-width=".3" stroke-dasharray="1 .8" opacity=".55"/>`;
 const fend=o.comPulseira?'pulseira':(o.fendas===undefined?'corte':o.fendas);
 if(fend==='corte'){[6,54].forEach(fx=>s+=`<line x1="${fx}" y1="37.5" x2="${fx}" y2="45.5" stroke="#8C96AA" stroke-width=".25" stroke-dasharray="1 .7"/>`);
  s+=`<text x="30" y="42.6" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="2.5" fill="#B8C0CF">a pulseira passa aqui</text>`}
 if(fend==='reais')[6,54].forEach(fx=>s+=`<rect x="${fx-.3}" y="37.5" width=".6" height="8" rx=".3" fill="#3d4760"/>`);
 if(o.comPulseira){
  const row=frontRow(o,47),W=row.reduce((a,p)=>a+(p.k==='L'?LET:p.k==='X'?CH:BEAD),0);
  s+=`<line x1="6" y1="41.5" x2="54" y2="41.5" stroke="#7d8aa6" stroke-width=".35"/>`;
  let cx=30-W/2;row.forEach(p=>{const w=p.k==='L'?LET:p.k==='X'?CH:BEAD;s+=bead(p,cx+w/2,41.5);cx+=w});
  [6,54].forEach(fx=>s+=`<rect x="${fx-.35}" y="37.5" width=".7" height="8" rx=".35" fill="#3d4760"/>`);
 }
 s+=`<text x="30" y="56.4" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="3.3" fill="${ink}" opacity=".85">com carinho,</text>`;
 if(o.emBranco){ // versão para escrever à mão
  s+=`<rect x="9" y="59.5" width="42" height="10" rx="5" fill="#fff" opacity=".85"/><rect x="21" y="71.3" width="9" height="6.4" rx="3.2" fill="#fff" opacity=".85"/><text x="32" y="76" font-family="Fredoka,sans-serif" font-weight="700" font-size="3.6" fill="${ink}">anos</text>`;
 } else {
  const nome=(o.nome||'').trim()||'Nome',ns=Math.min(10,44/tw(nome,1));
  s+=sticker(nome,30,+(64.6+ns*.36).toFixed(2),ns,'middle',t);
  const idade=String(o.idade??'').trim();
  if(idade){const num=/^\d+$/.test(idade),lab=num?(idade==='1'?'aninho':'anos'):idade,lw=tw(lab,3.6),gw=num?8.4+1.4+lw:lw,gx=30-gw/2;
   if(num){const nf=idade.length>2?3.4:idade.length>1?4.2:5;
    s+=`<circle cx="${(gx+4.2).toFixed(2)}" cy="74.4" r="4.2" fill="${t.acc}" stroke="#fff" stroke-width=".7"/><circle cx="${(gx+2.9).toFixed(2)}" cy="72.9" r="1" fill="#fff" opacity=".45"/><text x="${(gx+4.2).toFixed(2)}" y="${(74.4+nf*.36).toFixed(2)}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${nf}" fill="${t.acc==='#FFD45C'?NV:'#fff'}">${esc(idade)}</text>`;
    s+=`<text x="${(gx+9.8).toFixed(2)}" y="75.7" font-family="Fredoka,sans-serif" font-weight="700" font-size="3.6" fill="${ink}">${lab}</text>`}
   else s+=`<text x="30" y="75.7" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="3.6" fill="${ink}">${esc(lab)}</text>`}
 }
 s+=rodape(o,t);
 const g=wrap(s,x,y);
 return standalone?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 90" width="60mm" height="90mm">${g}</svg>`:g;
}
// Verso: convite para montar a própria pulseira e o aviso de peças pequenas.
function versoSVG(o,{x=0,y=0}={}){
 const t=THEMES[o.tema]||THEMES.smile;let s=fundo(t);
 s+=charmAt(t.charm,10,10,.09,-12)+charmAt(t.charm,51,13,.07,14);
 s+=`<rect x="5" y="17" width="50" height="40" rx="7" fill="#fff"/>`;
 s+=o.logoSVG?`<g transform="translate(13.5 20.5) scale(2.13)">${o.logoSVG}</g>`:`<text x="30" y="32" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="12" fill="#1F6FC4">beadz</text>`;
 [['Gostou da pulseira?',4.2,42],['Monte a sua com o seu nome em',3,47.5],['beadz.com.br',4.6,53.4]].forEach(([l,fs,yy],i)=>s+=`<text x="30" y="${yy}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs}" fill="${i===2?'#1F6FC4':NV}">${l}</text>`);
 s+=`<rect x="5" y="61" width="50" height="14" rx="5" fill="#fff" opacity=".9"/>`;
 ['Contém peças pequenas.','Não indicado para menores de 3 anos.','Para vestir, estique o elástico com cuidado.'].forEach((l,i)=>s+=`<text x="30" y="${66+i*3.6}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="2.5" fill="${NV}">${l}</text>`);
 s+=rodape({},t).replace(/<text[^>]*>beadz<\/text>/,'').replace('beadz.com.br</text>','</text>');
 s+=`<text x="30" y="87.1" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="2.6" fill="#1D2B4F">feita em 3D, com carinho</text>`;
 return wrap(s,x,y);
}
const api={CHARMS,THEMES,cardSVG,versoSVG,frontRow,tw,BEAD,LET,CH};
if(typeof module!=='undefined')module.exports=api;else root.BeadzCartao=api;
})(this);
