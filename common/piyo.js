/* ピヨでもわかる麻雀 共通の動き（2026-12-08）
   ・答え（.verdict h2.ok / .ng）が出たら、正解・不正解のカットインを出す。
   ・筆文字の牌のために、字を読みこんだら牌を描き直す合図を出す（piyo:fonts）。 */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OK=['お見事','正解','あっぱれ'],NG=['惜しい','もう一歩'];
  let last=0;
  function cut(ok){
    if(reduce)return;const now=Date.now();if(now-last<900)return;last=now;
    const d=document.createElement('div');d.className='pcut '+(ok?'ok':'ng');d.setAttribute('aria-hidden','true');
    const w=ok?OK[Math.random()*OK.length|0]:NG[Math.random()*NG.length|0];
    d.innerHTML=`<div class="band2"></div>${ok?'<div class="rays"></div>':''}<b>${w}</b>${ok?'<i>正<br>解</i>':''}`;
    document.body.appendChild(d);setTimeout(()=>d.remove(),1400);
  }
  function scan(n){
    if(!(n instanceof Element))return;
    const hs=n.matches&&n.matches('.verdict h2')?[n]:n.querySelectorAll?n.querySelectorAll('.verdict h2'):[];
    for(const h of hs){if(h.dataset.pc)continue;h.dataset.pc=1;if(h.classList.contains('ok'))cut(true);else if(h.classList.contains('ng'))cut(false)}
  }
  function start(){
    new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)scan(n)}).observe(document.body,{childList:true,subtree:true});
    if(window.TileArt&&TileArt.loadFont)TileArt.loadFont().then(()=>document.dispatchEvent(new Event('piyo:fonts')));
  }
  if(document.body)start();else addEventListener('DOMContentLoaded',start);
})();
