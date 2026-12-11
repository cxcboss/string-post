import {bindAction} from './action.js';
const ICONS=[
 '<circle cx="16" cy="13" r="6" fill="#cb8b52"/><path d="M3 23q6-4 13 0t13 0M3 27q6-4 13 0t13 0" fill="none" stroke="#507e73" stroke-width="2" stroke-linecap="round"/>',
 '<path d="m16 3 9 11-9 13-9-13Z" fill="#be7756"/><path d="M16 3 25 14H16z" fill="#dfad68"/><path d="M16 27q-5 3 1 6" fill="none" stroke="#b28258" stroke-width="1.5"/>',
 '<path d="M21 3a12 12 0 1 0 8 17A12 12 0 0 1 21 3" fill="#6e9b98"/><path d="M14 18v8h8v-8l-4-3z" fill="#e4b26a" stroke="#815e4c" stroke-width="1"/>',
 '<path d="M3 24V12q13-11 26 0v12h-6v-6q-7-7-14 0v6z" fill="#608c84"/><path d="M3 13Q16 2 29 13" fill="none" stroke="#c89d62" stroke-width="2.4"/>',
 '<path d="m2 24 8-19 6 13 6-13 8 19z" fill="#bd8b67"/><path d="M5 25h22M12 22l7-4-6-3 7-4" fill="none" stroke="#527e79" stroke-width="2" stroke-linecap="round"/>'
];
export function routeGroups(stage){const ss=stage.stations,n2=ss.filter(s=>s[4]===2),bonus=ss.some(s=>s[4]===3);
 if(n2.length>1)return[['瓷路','ceramic'],['铜路','brass']];
 if(bonus)return[['平路','plain'],['金铃','bonus']];
 return[['晨信','main']];
}
export function recordsAt(album,i){const v=album?.[i];return Array.isArray(v)?v.filter(a=>a&&Array.isArray(a.phrase)&&a.phrase.length>0):[]}
export function routeRecord(album,i,kind){return recordsAt(album,i).filter(v=>kind==='main'||(kind==='plain'?!v.phrase.some(p=>p.kind==='bonus'):v.phrase.some(p=>p.kind===kind))).sort((a,b)=>(b.clean||0)-(a.clean||0)||(a.shots||999)-(b.shots||999))[0]||null}
export function wholeProgress(stages,album){let earned=0,total=0,stops=0;stages.forEach((s,i)=>{let hits=0;for(let [name,kind] of routeGroups(s)){total++;if(routeRecord(album,i,kind)){earned++;hits++}}if(hits)stops++});return {earned,total,stops}}
export function openLimit(stages,album){let max=0;for(let i=0;i<stages.length-1;i++)if(recordsAt(album,i).length)max=Math.max(max,i+1);return max}
export class Atlas{
 constructor(stages,onPick,onOpen,onClose){this.stages=stages;this.onPick=onPick;this.onOpen=onOpen;this.onClose=onClose;this.dialog=document.querySelector('#atlas');this.rows=document.querySelector('#atlas-list');this.status=document.querySelector('#atlas-summary');this.scrollButton=document.querySelector('#atlas-scroll');this.motion=matchMedia('(prefers-reduced-motion:reduce)').matches;
 bindAction(this.scrollButton,()=>{const d=this.dialog;if(!d.open)return;const atBottom=d.scrollHeight-d.clientHeight-d.scrollTop<4;d.scrollBy({top:(atBottom?-1:1)*Math.max(90,d.clientHeight*.64),behavior:this.motion?'instant':'smooth'});});this.dialog.addEventListener('scroll',()=>this.scrollCue(),{passive:true});window.addEventListener('resize',()=>this.scrollCue());this.dialog.addEventListener('close',()=>this.onClose());bindAction(document.querySelector('#atlas-close'),()=>{if(this.dialog.open)this.dialog.close()});this.dialog.addEventListener('click',e=>{if(e.target!==this.dialog)return;const r=this.dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)this.dialog.close()});}
 scrollCue(){const d=this.dialog,btn=this.scrollButton;if(!d.open){btn.hidden=true;return}let more=d.scrollHeight-d.clientHeight>3,top=d.scrollHeight-d.clientHeight-d.scrollTop<4;btn.hidden=!more;btn.classList.toggle('up',top);btn.setAttribute('aria-label',top?'滚动回上一段邮路':'继续滚动邮路图')}
 show(album,world){if(this.dialog.open)return;const {earned,total,stops}=wholeProgress(this.stages,album);this.status.textContent=stops+'/'+this.stages.length+' 站 · 路线邮戳 '+earned+'/'+total;this.status.classList.toggle('full',earned===total);this.rows.replaceChildren();let cap=openLimit(this.stages,album);
 this.stages.forEach((s,i)=>{let row=document.createElement('article');row.className='atlas-stop'+(i===world?' current':'')+(i>cap?' locked':'');
 let mark=document.createElement('div');mark.className='atlas-glyph';mark.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+ICONS[i%ICONS.length]+'</svg>';row.append(mark);
 let main=document.createElement('div');main.className='atlas-main';let h=document.createElement('h2');h.textContent=s.name;if(i===world){let pin=document.createElement('span');pin.className='atlas-pin';pin.textContent='•';h.append(pin)}main.append(h);
 let buttons=document.createElement('div');buttons.className='atlas-routes';for(let [label,kind] of routeGroups(s)){let best=routeRecord(album,i,kind),btn=document.createElement('button');btn.type='button';btn.disabled=i>cap;btn.className='route-stamp '+(best?'earned':'missing');let top=document.createElement('span');top.className='route-name';top.textContent=label;let info=document.createElement('small');info.className='route-state';info.textContent=best?'✓ 清音×'+best.clean:i>cap?'未解锁':'待签收 →';btn.append(top,info);btn.setAttribute('aria-label',(best?'重走':'挑战')+' '+s.name+' '+label+(i>cap?' 未解锁':''));bindAction(btn,()=>{if(!this.dialog.open)return;this.dialog.close();this.onPick(i,kind);});buttons.append(btn);}main.append(buttons);row.append(main);this.rows.append(row);});
 this.onOpen();this.dialog.showModal();this.dialog.scrollTop=0;requestAnimationFrame(()=>this.scrollCue());document.querySelector('#atlas-close').focus({preventScroll:true});
 }
}
