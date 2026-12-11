import{pose,launch,flight,land,R,GRAV}from'./levels.js';
export const STEP=1/120;
export function aimTarget(S,t,idx,visited){const a=pose(S[idx],t),missing=S.map((s,i)=>({s,i,p:pose(s,t)})).filter(({s})=>s[4]===1&&!visited.has(1)||s[4]===2&&!visited.has(2)).sort((x,y)=>Math.abs(x.p.x-a.x)-Math.abs(y.p.x-a.x));return missing.length?missing[0].i:S.length-1;}
export function trace(S,t,idx,position,dx,dy,target){
 let v=launch(position,dx,dy,S[idx]),start=v,tm=t,out=[],cross=new Map,hit=null,prev=null,apex=v.y+R;
 for(let j=1;j<=260;j++){let a=v;v=flight(a,STEP);const age=j*STEP;
 apex=Math.min(apex,v.y+R);
 if(v.vy>=0){S.forEach((s,i)=>{let p0=pose(s,tm),p=pose(s,tm+STEP),h0=a.y+R-p0.y,h1=v.y+R-p.y;if(h0<=1e-6&&h1>=0&&h0!==h1){const f=-h0/(h1-h0);cross.set(i,{x:a.x+(v.x-a.x)*f,y:p0.y+(p.y-p0.y)*f,px:p0.x+(p.x-p0.x)*f,py:p0.y+(p.y-p0.y)*f})}});
 let i=land(a,v,tm,tm+STEP,S,idx,age);if(i>=0){let c=cross.get(i);hit={...c,i,hit:true,age};out.push({x:c.x,y:c.y-R,...{hit:true,i},contact:c});break}}
 if(j%7===0)out.push({x:v.x,y:v.y});
 if(v.y>630||v.x<-150||v.x>S.at(-1)[0]+200)break;tm+=STEP}
 let tp=pose(S[target],t),side=Math.sign(tp.x-position.x)||1,c=cross.get(target),reason;
 if(hit)reason='hit';else if(Math.sign(-dx)!==side&&Math.abs(dx)>10)reason='direction';else if(!c||apex>tp.y+1)reason='height';else reason=side*(c.x-c.px)>0?'far':'near';
 return{out,hit,reason,target,side,c,apex,start,clean:!!hit&&Math.abs(hit.x-hit.px)<=(S[hit.i][9]||10.5)}
}
