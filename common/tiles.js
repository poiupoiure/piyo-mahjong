/* ピヨでもわかる麻雀 共通の牌（2026-12-08）。4人対局の「牌の絵 第2版」と同じ絵を、全部の授業で使う。
   各授業の face(t) は、これがあれば TileArt.svg(t) を使う。 */
/* 牌の絵 第2版（2026-12-08）
   筆文字の漢字・模様の入った筒子・節のある竹の索子。絵は viewBox 0 0 40 54 で描く。
   TileArt.parts(t) … {shapes: SVGの図形, texts:[{ch,x,y,size,color}]}（字は別にして、キャンバスでも描けるようにする）
   TileArt.svg(t)   … 字も入れたSVG（ページの中にそのまま置く用）
   t は 0〜33（萬0-8・筒9-17・索18-26・東南西北白發中27-33）、赤5は 34(萬)・35(筒)・36(索)。'5m' '0p' '7z' の書き方も使える */
(function(){
const B='#1d4fa0',G='#17714a',R='#c8262b',INK='#15161c';
const DK={[B]:'#10306a',[G]:'#0c4a2e',[R]:'#87161a'};
const FONT='"Yuji Syuku","Yu Mincho","Hiragino Mincho ProN",serif';
const KN='一二三四五六七八九',HN=['東','南','西','北','白','發','中'];
const code2n=c=>{if(typeof c==='number')return c;const n=+c[0],s=c[1];return n===0?{m:34,p:35,s:36}[s]:{m:0,p:9,s:18,z:27}[s]+n-1};
const bt=t=>t>=34?[4,13,22][t-34]:t;

/* 筒子の丸: 外の輪・白い輪・色の輪・点線の飾り・真ん中 */
function coin(x,y,r,c){
  const d=DK[c];
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/>`+
    `<circle cx="${x}" cy="${y}" r="${r*.86}" fill="${c}"/>`+
    `<circle cx="${x}" cy="${y}" r="${r*.68}" fill="#fbf8ef"/>`+
    `<circle cx="${x}" cy="${y}" r="${r*.54}" fill="${c}"/>`+
    `<circle cx="${x}" cy="${y}" r="${r*.38}" fill="none" stroke="#fbf8ef" stroke-width="${r*.11}" stroke-dasharray="${r*.18} ${r*.13}"/>`+
    `<circle cx="${x}" cy="${y}" r="${r*.2}" fill="#fbf8ef"/><circle cx="${x}" cy="${y}" r="${r*.09}" fill="${d}"/>`;
}
/* 一筒: 大きな花の丸 */
function bigCoin(){
  let s=`<circle cx="20" cy="27" r="16.5" fill="${DK[B]}"/><circle cx="20" cy="27" r="15.2" fill="${B}"/><circle cx="20" cy="27" r="13.4" fill="#fbf8ef"/>`;
  for(let i=0;i<20;i++){const a=i/20*Math.PI*2;s+=`<circle cx="${(20+Math.cos(a)*11.6).toFixed(2)}" cy="${(27+Math.sin(a)*11.6).toFixed(2)}" r="1.05" fill="${G}"/>`}
  s+=`<circle cx="20" cy="27" r="9.8" fill="${R}"/><circle cx="20" cy="27" r="8.6" fill="#fbf8ef"/>`;
  for(let i=0;i<8;i++){const a=i/8*360;s+=`<ellipse cx="20" cy="21.2" rx="2.3" ry="4" fill="${R}" transform="rotate(${a} 20 27)"/>`}
  s+=`<circle cx="20" cy="27" r="3.2" fill="${G}"/><circle cx="20" cy="27" r="1.6" fill="#fbf8ef"/><circle cx="20" cy="27" r=".7" fill="${R}"/>`;
  return s;
}
const PIN=[null,[[20,15.5],[20,38.5]],[[10.5,12.5],[20,27],[29.5,41.5]],[[12.5,15.5],[27.5,15.5],[12.5,38.5],[27.5,38.5]],[[11.5,13.5],[28.5,13.5],[20,27],[11.5,40.5],[28.5,40.5]],[[12.5,11.5],[27.5,11.5],[12.5,27],[27.5,27],[12.5,42.5],[27.5,42.5]],[[9.5,8.5],[20,13],[30.5,17.5],[12.5,31.5],[27.5,31.5],[12.5,44.5],[27.5,44.5]],[[12.5,8.5],[27.5,8.5],[12.5,20.8],[27.5,20.8],[12.5,33.2],[27.5,33.2],[12.5,45.5],[27.5,45.5]],[[9.5,11.5],[20,11.5],[30.5,11.5],[9.5,27],[20,27],[30.5,27],[9.5,42.5],[20,42.5],[30.5,42.5]]];
const PC=[null,[G,B],[B,R,G],[B,G,G,B],[B,G,R,G,B],[G,G,R,R,R,R],[G,G,G,R,R,R,R],[B,B,B,B,B,B,B,B],[B,B,B,R,R,R,G,G,G]];
const PR=[0,8.2,7.3,7.2,6.6,6.2,5.5,5.6,5.6];

/* 索子の竹: 節が3つ、左に光 */
function bamboo(x,y,h,c,w=5.6){
  const d=DK[c],top=y-h/2;let s=`<rect x="${x-w/2}" y="${top}" width="${w}" height="${h}" rx="${w/2}" fill="${c}"/>`+
    `<rect x="${x-w/2+1}" y="${top+1.2}" width="1.3" height="${h-2.4}" rx=".65" fill="#ffffff" opacity=".38"/>`;
  for(const ny of [top+1,y,top+h-1])s+=`<rect x="${x-w/2-.6}" y="${ny-.8}" width="${w+1.2}" height="1.6" rx=".8" fill="${d}"/>`;
  return s;
}
const tilt=(x,y,h,c,a)=>`<g transform="rotate(${a} ${x} ${y})">${bamboo(x,y,h,c,5)}</g>`;
const SOU=[null,[[20,16],[20,38]],[[20,16],[12.5,38],[27.5,38]],[[12.5,16],[27.5,16],[12.5,38],[27.5,38]],[[10.5,16],[29.5,16],[20,27,1],[10.5,38],[29.5,38]],[[10.5,16],[20,16],[29.5,16],[10.5,38],[20,38],[29.5,38]],[[20,9.5,1],[10.5,27],[20,27],[29.5,27],[10.5,43.5],[20,43.5],[29.5,43.5]],null,[[10.5,10.5],[20,10.5,1],[29.5,10.5],[10.5,27],[20,27,1],[29.5,27],[10.5,43.5],[20,43.5,1],[29.5,43.5]]];
const SOU8=()=>tilt(7.5,15,18,G,0)+tilt(15.5,15,18,G,20)+tilt(24.5,15,18,G,-20)+tilt(32.5,15,18,G,0)+tilt(7.5,39,18,G,0)+tilt(15.5,39,18,G,-20)+tilt(24.5,39,18,G,20)+tilt(32.5,39,18,G,0);
/* 一索: 竹にとまる鳥（このアプリのオリジナル） */
function bird(){
  return `<g transform="translate(2.5 1) scale(.92)">`+
  `<path d="M6 40 Q4 30 10 26 Q8 34 12 40 Z" fill="${B}"/><path d="M9 44 Q5 36 9 31 Q10 38 15 43 Z" fill="${R}"/><path d="M13 47 Q9 40 13 35 Q14 42 19 46 Z" fill="${G}"/>`+
  `<line x1="20" y1="40" x2="18" y2="50" stroke="${R}" stroke-width="1.7" stroke-linecap="round"/><line x1="24" y1="40" x2="25" y2="50" stroke="${R}" stroke-width="1.7" stroke-linecap="round"/>`+
  `<ellipse cx="21" cy="31" rx="9" ry="10.5" fill="${G}"/><path d="M14 28 Q21 22 27 29 Q23 38 15 35 Z" fill="${DK[G]}"/>`+
  `<path d="M16 30 Q20 27 24 31" stroke="#fbf8ef" stroke-width=".8" fill="none" opacity=".7"/><path d="M15.5 33 Q20 30 23.5 34" stroke="#fbf8ef" stroke-width=".8" fill="none" opacity=".7"/>`+
  `<circle cx="25" cy="15" r="6" fill="${G}"/><path d="M30 13.5 L36 15.5 L30 18 Z" fill="${R}"/><circle cx="26.6" cy="14" r="1.8" fill="#fff"/><circle cx="27" cy="14" r=".9" fill="${INK}"/>`+
  `<path d="M22 10 Q20 4 24 2.5 Q24.5 6 27 9 Z" fill="${R}"/><path d="M21.5 19 Q19 23 18 25 L25 25 Q25 21.5 26 19.5 Z" fill="${G}"/></g>`;
}

function partsN(t){
  if(t>=34){const p=partsN(bt(t));
    let sh=p.shapes;for(const c of [B,G,DK[B],DK[G]])sh=sh.split(`"${c}"`).join(`"${c===DK[B]||c===DK[G]?DK[R]:R}"`);
    return {shapes:sh,texts:p.texts.map(x=>({...x,color:R}))}}
  let s='',tx=[];
  if(t<9){tx=[{ch:KN[t],x:20,y:23.5,size:21,color:INK},{ch:'萬',x:20,y:49.5,size:23,color:R}]}
  else if(t<18){const n=t-9;if(n===0)s=bigCoin();else PIN[n].forEach(([x,y],i)=>s+=coin(x,y,PR[n],PC[n][i]))}
  else if(t<27){const n=t-18;if(n===0)s=bird();else if(n===7)s=SOU8();else{const h=n===6||n===8?13:16;SOU[n].forEach(([x,y,red])=>s+=bamboo(x,y,h,red?R:G))}}
  else if(t===31){s=''}
  else{tx=[{ch:HN[t-27],x:20,y:39,size:31,color:t===32?G:t===33?R:INK}]}
  return {shapes:s,texts:tx};
}
const parts=c=>partsN(code2n(c));
function svg(c,attrs=''){
  const p=parts(c);
  const t=p.texts.map(x=>`<text x="${x.x}" y="${x.y}" font-size="${x.size}" fill="${x.color}" stroke="${x.color}" stroke-width=".5" paint-order="stroke" text-anchor="middle" style="font-family:${FONT.replace(/"/g,"'")}">${x.ch}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 54" ${attrs}>${p.shapes}${t}</svg>`;
}
/* キャンバスに描く（3D用）。フォントを読みこんでから使う */
function draw(ctx,c,W,H){
  const p=parts(c),k=W/40;
  return new Promise(res=>{
    const img=new Image();
    img.onload=()=>{ctx.drawImage(img,0,0,W,H);
      for(const x of p.texts){ctx.font=`${x.size*k}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='alphabetic';
        ctx.fillStyle=x.color;ctx.strokeStyle=x.color;ctx.lineWidth=.5*k;ctx.lineJoin='round';
        ctx.strokeText(x.ch,x.x*k,x.y*k);ctx.fillText(x.ch,x.x*k,x.y*k)}
      res()};
    img.onerror=()=>res();
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 40 54">${p.shapes}</svg>`);
  });
}
const loadFont=()=>document.fonts?document.fonts.load(`40px "Yuji Syuku"`,'一二三四五六七八九萬東南西北白發中').catch(()=>{}):Promise.resolve();
window.TileArt={parts,svg,draw,loadFont,code2n,FONT,BACKS:{緑:['#1b8a5c','#0f5a3b'],オレンジ:['#e8862a','#b85f14'],青:['#2a62b8','#173e7c'],えんじ:['#9c2a3a','#681a25']}};
})();
