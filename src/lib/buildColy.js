/* eslint-disable */
import { ANIMS, samplePose, poseToParts } from './colyRig';
const NS='http://www.w3.org/2000/svg';
const DARK='#1E2A22', GOLD='#F4C95D';
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function xf(p){return `translate(${p.x} ${p.y}) rotate(${p.rot} ${p.ox} ${p.oy}) translate(${p.ox} ${p.oy}) scale(${p.sx} ${p.sy}) translate(${-p.ox} ${-p.oy})`}
function star(cx,cy,r){return `M${cx} ${cy-r} Q${cx} ${cy} ${cx+r} ${cy} Q${cx} ${cy} ${cx} ${cy+r} Q${cx} ${cy} ${cx-r} ${cy} Q${cx} ${cy} ${cx} ${cy-r} Z`}
let UID=0;
const CONF_COL=['#F4C95D','#F49AB2','#7FB0D6','#B69DDB','#FFFFFF','#80D2B6'];

/** Vector-3D Coly. Same coordinate system as the rig (100 units, feet on y≈88). */
export function buildColy(){
  const id='c'+(UID++)+'_';
  const svg=el('svg',{viewBox:'-14 -16 128 128'});
  const defs=el('defs',{},svg);
  function grad(type,gid,attrs,stops){const g=el(type,{id:id+gid,...attrs},defs);for(const [o,c,op] of stops)el('stop',{offset:o,'stop-color':c,'stop-opacity':op==null?1:op},g);return g}
  grad('radialGradient','body',{cx:.36,cy:.28,r:.8},[[0,'#B4E8CB'],[.5,'#6FB089'],[1,'#3F7F5C']]);
  grad('radialGradient','hand',{cx:.35,cy:.3,r:.85},[[0,'#C6F0D8'],[.55,'#86C7A1'],[1,'#4E9068']]);
  grad('radialGradient','cheek',{cx:.5,cy:.5,r:.5},[[0,'#FF9FA6',.95],[1,'#FF9FA6',0]]);
  grad('radialGradient','eye',{cx:.4,cy:.3,r:.8},[[0,'#34463A'],[1,'#141C17']]);
  grad('linearGradient','gold',{x1:0,y1:0,x2:1,y2:1},[[0,'#FFE48A'],[.5,'#F4C95D'],[1,'#D9A024']]);
  grad('linearGradient','tear',{x1:0,y1:0,x2:0,y2:1},[[0,'#CFEFFF'],[1,'#6CC1F0']]);
  grad('radialGradient','ring',{cx:.5,cy:.5,r:.5},[[0,'#6FB089',.35],[1,'#6FB089',0]]);
  const clip=el('clipPath',{id:id+'mclip'},defs); const clipPath=el('path',{d:''},clip);

  const g={};
  // ground: glow + three ripple rings (they pulse with the hop)
  g.shadow=el('g',{},svg);
  el('ellipse',{cx:50,cy:94,rx:42,ry:8,fill:`url(#${id}ring)`},g.shadow);
  el('ellipse',{cx:50,cy:93,rx:27,ry:4.2,fill:'rgba(0,0,0,.28)'},g.shadow);
  for(const [rx,ry,op] of [[38,6,.30],[28,4.4,.22],[18,2.8,.16]]) el('ellipse',{cx:50,cy:94,rx,ry,fill:'none',stroke:`rgba(255,255,255,${op})`,'stroke-width':1.1},g.shadow);

  g.root=el('g',{},svg); const r=g.root;
  // feet
  for(const fx of [41.5,58.5]){
    el('rect',{x:fx-3.8,y:76,width:7.6,height:11,rx:3.8,fill:'#5CA079'},r);
    el('ellipse',{cx:fx,cy:88,rx:6.6,ry:3,fill:'#243127'},r);
    el('ellipse',{cx:fx-1.6,cy:87,rx:2.6,ry:.9,fill:'#fff',opacity:.22},r);
  }
  // body
  el('ellipse',{cx:50,cy:50,rx:34,ry:32,fill:`url(#${id}body)`},r);
  el('ellipse',{cx:50,cy:70,rx:19,ry:11,fill:'#fff',opacity:.09},r);
  el('path',{d:'M82 42 Q86 56 78 70',fill:'none',stroke:'#fff','stroke-width':2.2,'stroke-linecap':'round',opacity:.16},r);
  el('ellipse',{cx:33,cy:31,rx:11.5,ry:5.6,fill:'#fff',opacity:.38,transform:'rotate(-32 33 31)'},r);
  el('circle',{cx:22.5,cy:42,r:1.9,fill:'#fff',opacity:.5},r);
  // cheeks
  g.cheeks=el('g',{},r);
  el('ellipse',{cx:30.5,cy:56,rx:7,ry:4.6,fill:`url(#${id}cheek)`},g.cheeks);
  el('ellipse',{cx:69.5,cy:56,rx:7,ry:4.6,fill:`url(#${id}cheek)`},g.cheeks);
  // happy arc eyes
  g.eyesArc=el('g',{fill:'none',stroke:DARK,'stroke-width':2.7,'stroke-linecap':'round'},r);
  el('path',{d:'M32.5 48 Q38 40.5 43.5 48'},g.eyesArc); el('path',{d:'M56.5 48 Q62 40.5 67.5 48'},g.eyesArc);
  // round glossy eyes
  for(const side of ['L','R']){
    const cx=side==='L'?38:62;
    g['eye'+side]=el('g',{},r);
    g['pupil'+side]=el('g',{},g['eye'+side]);
    el('ellipse',{cx,cy:45.5,rx:4.8,ry:5.7,fill:`url(#${id}eye)`},g['pupil'+side]);
    el('circle',{cx:cx-1.5,cy:43,r:1.9,fill:'#fff'},g['pupil'+side]);
    el('circle',{cx:cx+1.6,cy:47.8,r:.95,fill:'#fff',opacity:.85},g['pupil'+side]);
  }
  // brows
  g.browL=el('path',{d:'M32.5 37.5 Q38 34.6 43.5 37.5',fill:'none',stroke:'#2B4636','stroke-width':2.5,'stroke-linecap':'round'},r);
  g.browR=el('path',{d:'M56.5 37.5 Q62 34.6 67.5 37.5',fill:'none',stroke:'#2B4636','stroke-width':2.5,'stroke-linecap':'round'},r);
  // mouth
  g.mouthFill=el('path',{d:'',fill:'#3A2326'},r);
  g.tongue=el('g',{'clip-path':`url(#${id}mclip)`},r);
  g.tongueEl=el('ellipse',{cx:50,cy:66,rx:4,ry:2.6,fill:'#F58C95'},g.tongue);
  g.mouthStroke=el('path',{d:'',fill:'none',stroke:DARK,'stroke-width':2.6,'stroke-linecap':'round'},r);
  g.mouthO=el('g',{},r); el('ellipse',{cx:50,cy:62,rx:3.4,ry:4.4,fill:'#3A2326'},g.mouthO); el('ellipse',{cx:50,cy:64,rx:1.8,ry:1.4,fill:'#F58C95'},g.mouthO);
  // tear
  g.tear=el('g',{},r); el('path',{d:'M68.4 52 Q65.8 56.4 68.4 58.4 Q71 56.4 68.4 52 Z',fill:`url(#${id}tear)`,stroke:'#fff','stroke-width':.5,'stroke-opacity':.6},g.tear);
  // trophy + bubble are held in front of the body, under the near hand
  g.trophy=el('g',{},r); const ti=el('g',{transform:'translate(-7 -10)'},g.trophy);
  el('path',{d:'M5.5 50.5 Q-0.5 50.5 0.5 56.5 Q2 62.5 7.5 62.5',fill:'none',stroke:`url(#${id}gold)`,'stroke-width':2.2,'stroke-linecap':'round'},ti);
  el('path',{d:'M22.5 50.5 Q28.5 50.5 27.5 56.5 Q26 62.5 20.5 62.5',fill:'none',stroke:`url(#${id}gold)`,'stroke-width':2.2,'stroke-linecap':'round'},ti);
  el('path',{d:'M5.5 48.5 H22.5 V57 Q22.5 67 14 67.5 Q5.5 67 5.5 57 Z',fill:`url(#${id}gold)`},ti);
  el('rect',{x:12.3,y:66.5,width:3.4,height:6.5,fill:'#E2AE2C'},ti);
  el('rect',{x:8.5,y:72.5,width:11,height:4.2,rx:1.6,fill:`url(#${id}gold)`},ti);
  el('path',{d:star(14,57.4,4),fill:'#FFF6C9'},ti);
  el('path',{d:'M8.6 51.8 Q8.6 60 10.4 63',fill:'none',stroke:'#fff','stroke-width':1.2,'stroke-linecap':'round',opacity:.55},ti);
  g.bub=el('g',{},r); const bi=el('g',{transform:'translate(-7 -12)'},g.bub);
  el('path',{d:'M9 70 L6.5 78 L16 73 Z',fill:'#FAF6EE'},bi);
  el('circle',{cx:15,cy:62,r:12.5,fill:'#FAF6EE'},bi);
  el('ellipse',{cx:11,cy:56,rx:5,ry:3,fill:'#fff',opacity:.7,transform:'rotate(-30 11 56)'},bi);
  el('path',{d:'M10.6 58.6 Q10.6 53.6 15 53.6 Q19.4 53.6 19.4 57.6 Q19.4 60.6 15 62.6 Q14 63.6 14 66',fill:'none',stroke:'#7C867E','stroke-width':2.6,'stroke-linecap':'round'},bi);
  el('circle',{cx:14,cy:69.8,r:1.6,fill:'#7C867E'},bi);

  // arms with mitt hands
  g.armL=el('g',{},r);
  el('ellipse',{cx:15,cy:54,rx:8.4,ry:4.9,fill:`url(#${id}hand)`},g.armL);
  el('circle',{cx:7,cy:54,r:5.7,fill:`url(#${id}hand)`},g.armL);
  el('ellipse',{cx:5.4,cy:51.8,rx:2.1,ry:1.2,fill:'#fff',opacity:.5},g.armL);
  g.armR=el('g',{},r);
  el('ellipse',{cx:85,cy:54,rx:8.4,ry:4.9,fill:`url(#${id}hand)`},g.armR);
  el('circle',{cx:93,cy:54,r:5.7,fill:`url(#${id}hand)`},g.armR);
  el('ellipse',{cx:91.4,cy:51.8,rx:2.1,ry:1.2,fill:'#fff',opacity:.5},g.armR);
  g.thumb=el('g',{},g.armR); el('ellipse',{cx:93.4,cy:48.6,rx:2.5,ry:4.2,fill:`url(#${id}hand)`,transform:'rotate(-8 93.4 48.6)'},g.thumb);
  // thinking dots
  g.dots=[]; for(let i=0;i<8;i++){const d=el('g',{},svg); el('circle',{cx:0,cy:0,r:2.2,fill:'#6FB089'},d); g.dots.push(d)}
  // confetti
  g.conf=[]; for(let i=0;i<16;i++){const c=el('g',{},svg); const col=CONF_COL[i%6];
    if(i%3===0) el('circle',{cx:0,cy:0,r:1.5,fill:col},c); else el('rect',{x:-2,y:-1,width:4,height:2,rx:.5,fill:col},c); g.conf.push(c)}
  // sparkles
  g.sp1=el('g',{},svg); el('path',{d:star(16,28,6.5),fill:GOLD},g.sp1);
  g.sp2=el('g',{},svg); el('path',{d:star(84,24,5.5),fill:GOLD},g.sp2);
  g.sp3=el('g',{},svg); el('path',{d:star(92,56,4.5),fill:GOLD},g.sp3);

  function set(node,p){node.setAttribute('transform',xf(p));node.setAttribute('opacity',p.op)}
  function draw(pose){
    const P=poseToParts(pose);
    set(g.root,P.root); set(g.shadow,P.shadow);
    for(const k of ['armR','armL','eyesArc','eyeL','eyeR','pupilL','pupilR','browR','browL','mouthO','cheeks','sp1','sp2','sp3','trophy','tear']) set(g[k],P[k]);
    set(g.bub,P.bub);
    g.thumb.setAttribute('transform',xf(P.thumb)); g.thumb.setAttribute('opacity',P.thumb.op);
    g.mouthFill.setAttribute('d',P.mouthD); g.mouthFill.setAttribute('fill-opacity',P.mouthFillOp);
    clipPath.setAttribute('d',P.mouthD);
    g.tongue.setAttribute('opacity',P.mouthFillOp);
    g.tongueEl.setAttribute('cy',(pose.my+(pose.mcy-pose.my)*0.48)); g.tongueEl.setAttribute('rx',Math.max(1,pose.mw*0.5)); g.tongueEl.setAttribute('ry',Math.max(.8,(pose.mcy-pose.my)*0.22));
    g.mouthStroke.setAttribute('d',P.mouthStrokeD); g.mouthStroke.setAttribute('stroke-opacity',P.mouthCurveOp);
    P.dots.forEach((p,i)=>{g.dots[i].setAttribute('transform',`translate(${p.x} ${p.y}) scale(${p.sx})`);g.dots[i].setAttribute('opacity',p.op)});
    P.confetti.forEach((p,i)=>{g.conf[i].setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(1.5)`);g.conf[i].setAttribute('opacity',p.op)});
  }
  draw(samplePose(ANIMS.idle,0));
  return {svg,draw};
}

