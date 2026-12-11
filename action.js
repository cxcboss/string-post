// Shared native button action. Desktop/keyboard clicks retain native behavior.
// Some touch browsers omit the synthetic click immediately after a canvas drag;
// a qualified primary-touch release gets one deferred fallback, not a second action.
export function bindAction(btn,action){
 let pt=null,pending=0,touchHandled=-100000;
 const clear=()=>{if(pending){clearTimeout(pending);pending=0}};
 const run=(touch=false)=>{if(btn.disabled)return;if(touch)touchHandled=performance.now();action()};
 btn.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary&&!btn.disabled){clear();pt={id:e.pointerId,x:e.clientX,y:e.clientY}}});
 btn.addEventListener('pointermove',e=>{if(pt&&pt.id===e.pointerId&&Math.hypot(e.clientX-pt.x,e.clientY-pt.y)>13)pt=null});
 btn.addEventListener('pointercancel',e=>{if(pt?.id===e.pointerId)pt=null;clear()});
 btn.addEventListener('pointerup',e=>{if(!pt||e.pointerId!==pt.id)return;const a=pt;pt=null;const b=btn.getBoundingClientRect();if(btn.disabled||Math.hypot(e.clientX-a.x,e.clientY-a.y)>13||e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)return;
 // Let the user agent's normal touchend/click run first. If absent, invoke once.
 clear();pending=setTimeout(()=>{pending=0;if(btn.isConnected)run(true)},48);
 });
 btn.addEventListener('click',e=>{const nativeTouch=e.pointerType==='touch'||!!e.sourceCapabilities?.firesTouchEvents;
 if(pending){clear();run(true);return}
 if(performance.now()-touchHandled<500&&nativeTouch)return;
 run(nativeTouch);
 });
}
