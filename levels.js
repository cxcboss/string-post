export const stages=[
 {theme:'bay',name:'晨雾湾',letters:2,sky:['#f8ddb5','#c4e5db','#7ebdb2'],far:'#a8c9b7',near:'#759e84',water:'#579b91',accent:'#de764e',stations:[
  [80,482,80,'home',0], [247,437,78,'wood',1], [414,466,82,'brass',2], [565,417,88,'post',0] ]},
 {theme:'kite',name:'纸鸢坡',letters:2,sky:['#efad82','#f4dba8','#bacb9d'],far:'#a4b78e',near:'#6e9370',water:'#7e9c77',accent:'#c96a54',stations:[
  [80,481,78,'home',0],[216,447,72,'wood',1],[332,364,62,'bonus',3,0,0,12,.53,8],[393,479,77,'ceramic',2],[555,417,82,'post',0] ]},
 {theme:'moon',name:'风铃渡',letters:2,sky:['#263e59','#5f7591','#a2bab5'],far:'#879ea8',near:'#526f83',water:'#42677b',accent:'#d66c54',stations:[
  [80,481,80,'home',0],[249,446,86,'wood',1,20,0.8],[379,392,62,'bonus',3,0,0,12,.7,8],[434,459,74,'brass',2,28,.76],[594,415,82,'post',0]]},
 {theme:'gate',name:'双桥渡口',letters:2,sky:['#cfdcdb','#b8dfda','#91bcaf'],far:'#97b9b2',near:'#618a7e',water:'#5c9d97',accent:'#c9764b',stations:[
  [80,481,80,'home',0],[239,417,78,'wood',1],[398,348,62,'ceramic',2,0,0,0,0,7],[418,474,83,'brass',2,0,0,0,0,11],[559,404,82,'post',0]]},
 {theme:'canyon',name:'弹弦谷',letters:2,sky:['#f5c792','#e1d0a6','#8bab99'],far:'#a5b4a0',near:'#638a7d',water:'#528e81',accent:'#e0a967',stations:[
  [80,474,80,'home',0], [228,451,75,'wood',1], [363,394,76,'spring',2,0,0,0,0,9,{vx:0.95,vy:1.25}], [458,306,62,'bonus',3,0,0,14,.55,8], [608,395,82,'post',0] ]}
];
export const GRAV=810, VX=4.10, VY=6.30, R=16, MAX_PULL=100;
export function pose(s,t){return{x:s[0]+(s[5]||0)*Math.sin(t*(s[6]||0)),y:s[1]+(s[7]||0)*Math.sin(t*(s[8]||0))};}
export function launch(p,dx,dy,station){let m=Math.hypot(dx,dy), k=m>MAX_PULL?MAX_PULL/m:1;dx*=k;dy*=k;return{x:p.x+dx*.22,y:p.y-R+dy*.18,vx:-dx*VX*(station?.[10]?.vx||1),vy:-Math.max(0,dy)*VY*(station?.[10]?.vy||1)};}
export function flight(v,dt){const q={...v};q.x+=v.vx*dt;q.y+=v.vy*dt+GRAV*dt*dt*.5;q.vy+=GRAV*dt;return q;}
export function land(old,v,oldT,t,S,launchIdx,age){if(v.vy<0||age<.12)return -1;let best=-1,bt=2;S.forEach((s,i)=>{let p0=pose(s,oldT),p=pose(s,t),h0=old.y+R-p0.y,h1=v.y+R-p.y;if(h0>1e-6||h1<0||h1===h0)return;const f=-h0/(h1-h0),x=old.x+(v.x-old.x)*f,sx=p0.x+(p.x-p0.x)*f;if(Math.abs(x-sx)<s[2]/2-1 && f<bt){best=i;bt=f}});return best}
