const TAU=Math.PI*2, S=Math.sin,C=Math.cos;
let g;const fill=(col)=>{g.fillStyle=col;g.fill()},stroke=(col,w=1)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()},path=()=>g.beginPath();
function circ(x,y,r,c){ellipse(x,y,r,r,c)}
function ellipse(x,y,a,b,c){path();g.ellipse(x,y,Math.max(.2,a),Math.max(.2,b),0,0,TAU);fill(c)}
function poly(pts,c){path();g.moveTo(...pts[0]);pts.slice(1).forEach(p=>g.lineTo(...p));g.closePath();fill(c)}
function ln(pts,c,w=1){path();g.moveTo(...pts[0]);pts.slice(1).forEach(p=>g.lineTo(...p));stroke(c,w)}
function rrect(x,y,w,h,r,c){path();g.roundRect(x,y,w,h,r);fill(c)}
function curve(x,y,cx,cy,ex,ey,col,w){path();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,ex,ey);stroke(col,w)}
function star(x,y,r,n,c){let p=[];for(let i=0;i<2*n;i++){let a=i*Math.PI/n-Math.PI/2,rr=r*(i%2?.47:1);p.push([x+C(a)*rr,y+S(a)*rr])}poly(p,c)}
function env(x,y,w,seal=true){let h=w*.64;rrect(x-w/2,y-h/2,w,h,2,'#f8e8bf');ln([[x-w*.47,y+h*.42],[x,y-h*.15],[x+w*.47,y+h*.42]],'#d8bc93',1);ln([[x-w*.45,y-h*.36],[x,y+h*.11],[x+w*.45,y-h*.36]],'#ab744c',1);if(seal)circ(x,y+h*.09,Math.max(1.3,w*.067),'#c36547')}
const seeded=(n)=>{let a=Math.sin(n*712.67+45.27)*47322.11;return a-Math.floor(a)};
function layer(xw,cam,y,amp,f,c,par,phase){path();g.moveTo(-5,1150);for(let x=-5;x<=xw+11;x+=9){const xx=x+cam*par;g.lineTo(x,y+S(xx*f+phase)*amp+S(xx*f*2.2+phase*2.1)*amp*.25)}g.lineTo(xw+11,1150);g.closePath();fill(c)}
function tree(x,y,k,a,b){g.save();g.translate(x,y);g.scale(k,k);rrect(-1.5,-17,3,19,1,'#667761');ellipse(0,-22,9,17,a);ellipse(-3,-26,4,10,b);g.restore()}
function houses(x,y,k,seed){g.save();g.translate(x,y);g.scale(k,k);for(let i=0;i<5;i++){let xx=i*16,ht=8+seeded(seed+i)*10,yy=S(i*1.3)*3;g.fillStyle=i%2?'#e3c9a1':'#e9dbc5';g.fillRect(xx,yy-ht,12,ht);poly([[xx-2,yy-ht],[xx+5,yy-ht-6],[xx+14,yy-ht]],i%2?'#a97b64':'#a76d64');g.fillStyle='#6d8881';g.fillRect(xx+3,yy-ht+4,2,3);g.fillRect(xx+8,yy-ht+4,2,3)}g.restore()}
function windmill(x,y,k,t){g.save();g.translate(x,y);g.scale(k,k);poly([[-8,0],[8,0],[4,-26],[-4,-26]],'#d4b491');poly([[-6,-25],[0,-34],[6,-25]],'#ae7f64');rrect(-2,-7,4,7,2,'#83958a');g.translate(0,-24);g.rotate(t*.18+.6);for(let i=0;i<4;i++){g.rotate(TAU/4);ln([[0,0],[0,-19]],'#8c866b',1.3);poly([[0,-16],[3,-18],[3,-9],[0,-7]],'#eee2bd')}circ(0,0,2,'#8c8165');g.restore()}
function kite(x,y,w,t=0,palette=['#c96654','#e9be81']){g.save();g.translate(x,y);g.rotate(.22+S(t)*.12);poly([[0,-w*.62],[w*.4,0],[0,w*.69],[-w*.4,0]],palette[0]);poly([[0,-w*.62],[w*.4,0],[0,w*.16]],palette[1]);ln([[0,-w*.62],[0,w*.69]],'#eddbc3',.7);ln([[-w*.4,0],[w*.4,0]],'#b67e5a',.7);curve(0,w*.65,-w*.33,w*.94,w*.12,w*1.68,'#c98161',1.3);for(let i=1;i<=3;i++){let yy=w*(.72+i*.24),xx=-w*.09+S(i*1.5+t)*w*.13;poly([[xx-4,yy-2],[xx+4,yy+2],[xx+4,yy-2],[xx-4,yy+2]],palette[i%2])}g.restore()}
function autumnArt(s,bw,bh,t,cam){const road='#819670',far='#b0b58b';
 layer(bw,cam,298,37,.014,'#e0c7a1',.12,.7);layer(bw,cam,344,45,.012,'#9eb589',.27,1.25);layer(bw,cam,400,26,.012,far,.33,2.7);layer(bw,cam,450,29,.014,'#9eb17d',.35,1);
 let gr=g.createLinearGradient(0,440,0,765);gr.addColorStop(0,'#98b589');gr.addColorStop(1,'#507863');g.fillStyle=gr;g.fillRect(-10,450,bw+20,bh+300);
 for(let i=-1;i<12;i++){let x=32+i*55,y=398+S(i*.85)*17;for(let j=0;j<3;j++){let xx=x+j*6,bb=y+8+j*4;tree(xx,bb,.5+seeded(i*9+j)*.4,['#c58f64','#d2ae6e','#cd9a68'][j],['#e7b87d','#e9c589','#e4a678'][j])}}
 for(let i=0;i<7;i++){let y=490+30*i;curve(-5,y,(bw*.54)+S(i)*30,y-18,bw+8,y+10,'#c7c48c79',1+seeded(i+50)*1.1)}
 for(let i=0;i<32;i++){let x=seeded(i+120)*bw,y=568+seeded(i+104)*160,hh=8+seeded(i+19)*17;ln([[x,y],[x+hh*.15,y-hh]],'#607e66',1.2);ellipse(x+hh*.15,y-hh,2,4.5,'#c69f6a');}
}
function moonArt(s,bw,bh,t,cam){let gr=g.createLinearGradient(0,417,0,745);gr.addColorStop(0,'#7c9eaa');gr.addColorStop(1,'#2a485e');g.fillStyle=gr;
 for(let i=0;i<58;i++){let x=12+seeded(i+93)*(bw-20),y=90+seeded(i+135)*200;circ(x,y,seeded(i+211)*.75+.38,i%4?'#b8ccc7':'#e9d8b7')}
 circ(bw*.65,136,27,'#f4e0b8');circ(bw*.65+10,129,25,'#526e8c');
 layer(bw,cam,339,48,.012,'#8298a6',.16,.8);layer(bw,cam,386,36,.016,'#59788c',.24,1.2);layer(bw,cam,419,18,.027,'#38576d',.26,1);g.fillStyle=gr;g.fillRect(-8,418,bw+16,bh+300);
 for(let i=-1;i<9;i++){let x=18+i*88,y=414+S(i)*9;for(let j=0;j<3;j++){let ww=22+j%2*5,xx=x+j*15,yy=y-15-13*seeded(i*3+j);rrect(xx,yy,ww,18,1,'#435b6a');poly([[xx-2,yy+1],[xx+ww*.5,yy-11],[xx+ww+3,yy+1]],'#314d60');rrect(xx+6,yy+6,4,5,1,'#f0c78b');rrect(xx+12,yy+6,4,5,1,'#e4ba7a');}}
 for(let i=0;i<68;i++){let x=seeded(i+21)*bw,y=442+seeded(i+71)*250,w=6+seeded(i+48)*30;ln([[x,y],[x+w,y]],i%7===0?'#d3b88e70':'#aacac83d',1)}
 for(let i=0;i<12;i++){let x=12+i*45,y=635+seeded(i)*95;for(let j=0;j<3;j++){curve(x+j*4,y,x+j*3+2,y-21,x+j*6,y-34-j*3,'#a2b3a066',1.4);ellipse(x+j*6,y-34-j*3,1.5,4,'#a38d6e')}}
}
function gateArt(s,bw,bh,t,cam){layer(bw,cam,328,31,.015,'#bdd4c9',.16,.5);layer(bw,cam,371,26,.018,'#90b7af',.3,3);let gr=g.createLinearGradient(0,420,0,765);gr.addColorStop(0,'#9ec8b9');gr.addColorStop(1,'#3e7474');g.fillStyle=gr;g.fillRect(-10,415,bw+20,bh+250);
 for(let i=0;i<4;i++){let x=90+i*184,y=413;path();g.moveTo(x-65,y);g.lineTo(x-65,y-46);g.bezierCurveTo(x-38,y-70,x+38,y-70,x+65,y-46);g.lineTo(x+65,y);g.closePath();fill('#9aada0');path();g.moveTo(x-55,y+1);g.lineTo(x-55,y-16);g.bezierCurveTo(x-35,y-55,x+35,y-55,x+55,y-16);g.lineTo(x+55,y+1);g.closePath();fill('#86b2a8');curve(x-69,y-52,x,y-85,x+69,y-52,'#d0cbb7',3);for(let j=-2;j<3;j++){rrect(x+j*23-2,y-58-Math.abs(j)*-3,4,12,1,'#a6aa9a');}}
 for(let i=0;i<2;i++){let x=306+i*248,y=365,kk=i?.72:1;g.save();g.translate(x,y);g.scale(kk,kk);for(let j=0;j<3;j++){let w=30-j*7,yy=-24*j;rrect(-w*.41,yy-17,w*.82,19,1,'#a0af9c');rrect(-4,yy-10,8,10,1,'#63867d');poly([[-w*.65,yy-15],[0,yy-29],[w*.65,yy-15],[w*.76,yy-11],[0,yy-18],[-w*.76,yy-11]],'#62948a')}g.restore()}
 for(let i=0;i<60;i++){let x=seeded(i+41)*bw,y=428+seeded(i+91)*260;ln([[x,y],[x+seeded(i+35)*24+5,y]],'#dae5c83b',1.3)}
 for(let i=0;i<6;i++){let x=i*137-14,y=635+seeded(i*19)*73;ellipse(x,y,14,4.6,'#6b9c7b');ellipse(x+12,y-3,8.5,2.8,'#729e7e');for(let j=-1;j<2;j++){poly([[x,y-4],[x+j*3-3,y-13],[x+j*4,y-16],[x+j*4+2,y-8]],'#d7a993')}}
}
function canyonArt(s,bw,bh,t,cam){
 const sky=g.createLinearGradient(0,250,0,510);sky.addColorStop(0,'#e6d6a9');sky.addColorStop(1,'#97ada0');
 layer(bw,cam,303,32,.015,'#bdc4a8',.11,1.3);layer(bw,cam,360,43,.013,'#9eaa94',.25,.8);
 for(let i=-1;i<4;i++){let x=i*220-35,yy=310+S(i*2)*40;let apr=76+seeded(i+31)*32;poly([[x-86,437],[x-72,yy-85],[x-45,yy-apr],[x-4,yy-54],[x+6,yy-20],[x+50,yy+35],[x+84,437]],'#aba187');poly([[x-86,437],[x-72,yy-85],[x-44,yy-apr],[x-23,yy-43],[x-42,437]],'#9a947d');poly([[x-45,yy-apr],[x-4,yy-54],[x+6,yy-20],[x-22,yy-14]],'#c8b293');for(let z=0;z<5;z++){let x1=x-47+z*25,y1=yy+z*7;ln([[x1,y1],[x1-6,y1+72]],'#887f6966',1.4)}}
 layer(bw,cam,423,18,.022,'#799788',.33,.9);const gr=g.createLinearGradient(0,420,0,780);gr.addColorStop(0,'#a9bda2');gr.addColorStop(.37,'#76a398');gr.addColorStop(1,'#3b7774');g.fillStyle=gr;g.fillRect(-10,420,bw+20,bh+420);
 for(let i=0;i<60;i++){let x=seeded(i+81)*bw,y=438+seeded(i+91)*280,ww=7+seeded(i+42)*24;curve(x,y,x+ww*.6,y-2,x+ww,y,'#d2dfbd45',1.2)}
 for(let i=0;i<10;i++){let x=28+i*51,y=632+seeded(i+26)*83;for(let j=0;j<4;j++){curve(x+j*3,y,x+j*4,y-14,x+j*7,y-31,'#638d79',1.7);ellipse(x+j*7,y-31,1.8,5,'#c9b582')}}
 // stacked rock islands, one miniature spring workshop visible through the canyon
 for(let i=0;i<2;i++){let x=bw*.37+i*233,y=419;ellipse(x+18,y+3,43,6,'#5d827875');poly([[x-22,y+2],[x+39,y+2],[x+30,y-16],[x+12,y-19],[x-13,y-14]],'#99a990');rrect(x-2,y-26,26,17,2,'#c1ab83');poly([[x-6,y-25],[x+11,y-36],[x+28,y-25]],'#aa7155');rrect(x+5,y-20,6,8,1,'#69867e');rrect(x+15,y-20,5,5,1,'#eacb97')}
}
function scenery(s,bw,bh,t,cam,quiet,visibleW=bw){
 const gr=g.createLinearGradient(0,-100,0,650);gr.addColorStop(0,s.sky[0]);gr.addColorStop(.53,s.sky[1]);gr.addColorStop(1,s.sky[2]);g.fillStyle=gr;g.fillRect(-10,-500,bw+20,bh+1000);
 if(s.theme==='kite'){autumnArt(s,bw,bh,t,cam);return}if(s.theme==='moon'){moonArt(s,bw,bh,t,cam);return}if(s.theme==='gate'){gateArt(s,bw,bh,t,cam);return}if(s.theme==='canyon'){canyonArt(s,bw,bh,t,cam);return}let sx=visibleW*.74-cam*.085;circ(sx,130,40,'#ffe7b6');circ(sx,130,34,'#fff0d3');for(let i=-2;i<6;i++){let x=i*145+57-cam*.07+(quiet?0:S(t*.045+i)*3),y=105+seeded(i+5)*76;ellipse(x,y,33,3,'#f5f3d9');ellipse(x-3,y-3,18,5,'#f5f3d9');ellipse(x+10,y-1,16,4,'#f5f3d9');}
 layer(bw,cam,285,29,.014,'#c0d1bd',.15,.2);layer(bw,cam,330,31,.016,s.far,.23,1);for(let i=-2;i<7;i++){let x=i*135+75-cam*.3,y=353+S(i)*16;if(x<-95||x>bw+20)continue;houses(x,y,.79,i);tree(x-9,y+1,.62,'#99b39b','#a7baa0')}
 
 for(let i=0;i<3;i++){let x=103+i*12-cam*.13+(quiet?0:9*S(t*.15+i)),y=225+i%2*7+(quiet?0:2*S(t*.48+i));curve(x-3,y-2,x-1,y-2,x,y,'#7d9b90',.9);curve(x,y,x+2,y-3,x+4,y-2,'#7d9b90',.9)}
 layer(bw,cam,389,24,.013,s.near,.31,.5);layer(bw,cam,415,10,.012,'#82a796',.37,2.5);
 let gr2=g.createLinearGradient(0,417,0,750);gr2.addColorStop(0,'#b9d2bb');gr2.addColorStop(.4,s.water);gr2.addColorStop(1,'#2b6768');g.fillStyle=gr2;g.fillRect(-10,420,bw+20,bh+500);
 for(let i=0;i<58;i++){let xx=seeded(i+61)*(bw+140)-70-(cam*.07)%(88),yy=425+Math.pow(seeded(i+205),1.25)*310,w=6+seeded(i+198)*25;if(!quiet)xx+=S(t*.33+i)*2;ln([[xx,yy],[xx+w,yy]],i%3?'#cee1c444':'#447e7844',1+seeded(i+12)*1.2)}
 for(let i=0;i<3;i++){let xx=(i*240+220-cam*.3),yy=433+i%2*12;if(xx<0||xx>bw)continue;poly([[xx-11,yy],[xx+10,yy],[xx+7,yy+3],[xx-6,yy+3]],'#758c78');ln([[xx-1,yy],[xx-1,yy-17]],'#8c967f',1);poly([[xx-3,yy-15],[xx-3,yy-1],[xx-10,yy-1]],'#e4d1aa')}
 for(let i=-1;i<8;i++){let xx=i*83+25-cam*.56,yy=680+S(i*2)*13;if(xx< -20||xx>bw+10)continue;for(let j=0;j<7;j++){let x=xx+4*j,le=13+seeded(i*10+j)*43;curve(x,yy,x+j-4,yy-le*.7,x+(j-3)*2,yy-le,'#326a62',2);if(j%3===0)ellipse(x+(j-3)*2,yy-le,1.9,5,'#8b8461')}}
}
const mats={spring:['#416f75','#7bc4bf','#3e6567'],home:['#9c7052','#e3ae75','#5e5147'],wood:['#a46d49','#e5a168','#674e45'],brass:['#95743d','#ecc677','#5d6459'],ceramic:['#498889','#a1d1c6','#496e6d'],bonus:['#af6c58','#edb591','#715545'],post:['#a65e50','#e18768','#6c4944']};
function springCoil(x,y,h,phase){ln([[x-6,y],[x+6,y]],'#355f65',2.6);let pts=[[x,y]];for(let i=1;i<8;i++)pts.push([x+(i%2?-1:1)*6,y+i*h/8]);pts.push([x,y+h]);ln(pts,'#335f66',4);ln(pts,'#a1d0c0',1.8);ln([[x-6,y+h],[x+6,y+h]],'#416f73',2.8)}
function materialEffect(o,p,s,age){let h=s[2]/2,dt=Math.max(0,age),fade=Math.max(0,1-dt/.88),kind=s[3];if(fade<=0)return;g.save();g.translate(p.x,p.y);g.globalAlpha=fade;
 if(kind==='wood'||kind==='home'){for(let i=-2;i<=2;i++){let x=i*6,y=3+S(i)*4+dt*18;ellipse(x+i*dt*19,y,1.6,1.1,'#d1a46f')}}
 else if(kind==='brass'||kind==='bonus'){for(let i=0;i<3;i++){let ww=h*.5+dt*41-i*6;path();g.ellipse(0,3+i*2,Math.max(2,ww),Math.max(1,(dt*19+i*2)),0,0,TAU);stroke('#f0d198',1.2)}}
 else if(kind==='ceramic'){for(let i=0;i<3;i++){let xx=(i-1)*19+dt*(i-1)*21;star(xx,-5-i*3-dt*19,4*(1-fade*.25),4,'#f3e7b3')}}
 else if(kind==='spring'){for(let i=1;i<3;i++){curve(-h*.65-dt*14,-5-i*3-dt*21,0,-12-i*7-dt*21,h*.65+dt*14,-5-i*3-dt*21,'#c8ebd4',2)}}
 g.restore();}
function platform(s,p,dy,owned,full,t,bendX=0,imp=0){
 let [,,w,kind,n]=s,[side,top,dark]=mats[kind],x=p.x,y=p.y,h=w*.5;g.save();g.translate(x,y);
 if(kind==='spring'){ellipse(2,105,h*.88,4,'#396e6749');rrect(-h+8,21,w-16,9,2,'#416f70');for(let sign of [-1,1]){let xx=sign*(h-15),h1=27-Math.min(10,Math.abs(dy)*.3);springCoil(xx,10,h1,t);poly([[xx-4,37],[xx+4,37],[xx+2,100],[xx-2,101]],'#527972');ln([[xx-3,70],[xx+2,72]],'#c1c4a0',1.4)}ln([[-h+9,40],[h-10,60]],'#789589',2.6);rrect(-h*.6,1,w*.6,9,3,'#72aeb0');for(let i=-1;i<=1;i++){ln([[i*8-3,5],[i*8,1],[i*8+3,5]],'#dbecd0',1.4)}}
 else if(kind==='bonus'&&s[7]){kite(0,-49,31,t*.4+x*.07,['#cf865a','#f6d49c']);ln([[-h*.7,2],[-6,-26]],'#c8a779',1.3);ln([[h*.7,2],[5,-26]],'#c8a779',1.3);ellipse(0,84,h*.72,3,'#47766d28');}else if(s[5]||s[7]){ellipse(3,45,h*1.1,3.5,'#386c6b45');poly([[-h-5,28],[h+6,28],[h-6,40],[h-15,42],[-h+12,42]],'#65746b');poly([[-h-5,27],[h+5,27],[h+2,32],[-h+1,32]],'#d28d5e');ln([[-h+9,35],[h-7,35]],'#a8a387',1.6);for(let a of [-1,1]){rrect(a*(h-10)-2,12,4,16,1,dark)}let prop=S(t*.8)*6;ln([[-h+4,22],[-h-5+prop,45]],'#a37e58',1.7);ln([[-h-5+prop,43],[-h-7+prop,48]],'#ab8c63',3.3);}
 else {ellipse(2,105,h*.9,4,'#42726937');for(let sign of [-1,1]){let xx=sign*(h-11);poly([[xx-4,12],[xx+4,13],[xx+2,100+sign*4],[xx-2,103+sign*4]],dark);ln([[xx-3,24],[xx+2,26]],top,2);ln([[xx-3,82],[xx+2,84]],'#b2aa90',2)}
 ln([[-h+9,40],[h-10,59]],side,3);}{let gr=g.createLinearGradient(0,5,0,18);gr.addColorStop(0,top);gr.addColorStop(.35,side);gr.addColorStop(1,dark);poly([[-h+2,5],[-h+6,17],[h-5,17],[h-1,5]],gr);}
 if(kind==='wood'||kind==='home'){ln([[-h+8,8],[-7,9],[h-8,8]],'#d3ac76bb',1);ln([[-h+8,13],[-9,14],[9,12],[h-8,13]],'#694e4766',1.1);for(let x0 of [-h*.52,h*.52]){circ(x0,10,1.3,'#805b43');circ(x0-.22,9.7,.4,'#efd4a0')}}
 if(kind==='brass'||kind==='bonus'){ln([[-h+9,8],[h-9,8]],'#f3da91',1.2);for(let x0 of [-h*.51,h*.51]){circ(x0,12,1.6,'#765b43');circ(x0-.3,11.5,.6,'#f8dc9a')}}
 if(kind==='ceramic'){ln([[-h+8,8],[-h*.43,8]],'#ebebcbb3',1.3);ln([[h*.1,8],[h-8,8]],'#c1e5d199',1.2)}

 if(kind==='brass'||kind==='bonus'){for(let i=-2;i<=2;i++){let ht=15+(i+2)%4*4;let shift=Math.sin((1-imp)*18+i*.7)*imp*5;ln([[i*7,15],[i*7+shift,17+ht]],'#ab8747',3.5);ln([[i*7-1,17],[i*7-1+shift,14+ht]],'#e1c184',.8)}}
 if(kind==='ceramic'){rrect(-h+8,13,w-16,10,4,'#74aca6');for(let i=-2;i<=2;i++)ln([[i*8-2,15],[i*8,19],[i*8+2,15]],'#cfdfbf',1)}
 if(kind==='post'){rrect(0,-55,7,58,2,'#87674d');rrect(-12,-67,34,26,4,full?'#bf694f':'#8e7765');rrect(-14,-70,38,5,2,'#e8b383');env(5,-54,17);rrect(13,-84,2,15,1,'#846346');poly([[15,-84],[28,-81],[15,-76]],'#dc7753')}
 else if(kind==='home'){rrect(-h+3,-56,3,58,1,'#88674c');poly([[-h+5,-55],[-h+29,-49],[-h+5,-39]],'#df7d61');ln([[-h+7,-48],[-h+19,-48]],'#ffe3b3',1)}
 else if(n>0&&!owned){let z= -41+S(t*2.5+x)*2;g.save();g.translate(0,z);if(kind==='bonus'){star(0,0,9.5,5,'#ffedaa');star(0,0,5.8,5,'#ce9356')}else{g.rotate(-.1);env(0,0,19)}g.restore()}
 for(let sign of [-1,1]){rrect(sign*h-3,-3,6,13,2,dark);circ(sign*h,-2,3.2,top);circ(sign*h-.6,-2.6,1.1,'#ffdfb2')}
 path();g.moveTo(-h,-2);g.quadraticCurveTo(bendX*2,dy*2+3,h,-2);stroke(dark,4.3);path();g.moveTo(-h,-3);g.quadraticCurveTo(bendX*2,dy*2+2,h,-3);stroke(top,2);
 if(kind!=='home'&&kind!=='post'){const width=s[9]||10.5;rrect(-width,3,width*2,4,1,'#b38b58');for(let u of [-1,1])ln([[u*width,0],[u*width,7]],'#fbdf9c',1.35);ln([[0,2],[0,6]],'#e4b273',1.7)}
 g.restore();}
function bird(x,y,rot,squash,t,flight,face=1){
g.save();g.translate(x,y);g.rotate(rot);g.scale(1.15*face*(1+squash*.24),1.05*(1-squash*.23));
 // paper tail, boots, stitched felt silhouette
 poly([[-12,-2],[-25,-8],[-23,-1],[-14,5]],'#355c64');poly([[-13,2],[-24,0],[-19,6],[-10,7]],'#5a8780');
 if(flight){ln([[-5,10],[-9,13],[-13,10]],'#79553a',2.7);ln([[5,11],[9,14],[13,12]],'#79553a',2.6)}else{ln([[-6,11],[-6,16],[-10,17]],'#79553a',2.8);ln([[5,11],[6,16],[11,16]],'#79553a',2.8)}
 ellipse(-1,-1,15,15,'#3b6368');{let v=g.createRadialGradient(-4,-7,1,1,0,16);v.addColorStop(0,'#91b4a2');v.addColorStop(.75,'#61918b');v.addColorStop(1,'#4e7676');ellipse(1,0,13,14,v)}let plum=g.createLinearGradient(0,-10,11,13);plum.addColorStop(0,'#f6dbae');plum.addColorStop(1,'#d8aa77');ellipse(5,2,9,11,plum);
 poly([[11,-5],[23,-2],[13,2]],'#d69052');ln([[15,-1],[20,-1]],'#a46842',.9);let blink=!flight&&t%4.35>4.19;if(blink){curve(6,-6.5,8,-5.8,10,-7,'#344849',1.3)}else{ellipse(8,-7,2,2.6,'#263c3d');circ(8.6,-7.7,.72,'#fbf4d7')}
 g.save();g.rotate(-.12);ellipse(-1,-14,13,5,'#b55845');ellipse(-2,-17,10,4.8,'#cc7053');rrect(-1,-16,16,3.2,1.4,'#915346');circ(-2,-21,1.4,'#db9b6c');g.restore();
 curve(-14,-1,-2,5,8,10,'#bc7252',3);poly([[-11,1],[-22,3+S(t*6)*1.7],[-18,7],[-11,5]],'#bd604b');
 g.save();g.translate(-6,1);g.rotate(flight?-.33+.1*S(t*11):.12);ellipse(0,0,7.7,4.8,'#436e70');curve(-5,0,1,4,4,1,'#88a59a',.85);g.restore();
 rrect(-8,6,10,8,2,'#946747');rrect(-7.5,6,9,6.8,1.7,'#ba8056');rrect(-8,6,10,3,1,'#d89b67');ln([[-7,8],[-7,12],[-1,12]],'#d6a572',.65);circ(-3,9,1,'#f8cc83');g.restore();}
function note(x,y,c,w){ellipse(x,y,2.8,1.8,c);ln([[x+2,y],[x+2,y-9],[x+7,y-7]],c,w)}
let bk={};
function backdrop(lv,bw,bh,k,h,oy,cam){let el=document.getElementById('landscape'),key=[lv.name,bw,bh,k,h,oy].join(':');
 if(bk.key!==key){let pad=176,r=Math.min(1.35,window.devicePixelRatio||1),w=(bw+pad)*k;
 el.width=Math.ceil(w*r);el.height=Math.ceil(h*r);el.style.width=w+'px';el.style.height=h+'px';let prior=g;g=el.getContext('2d',{alpha:false});g.setTransform(k*r,0,0,k*r,16*k*r,oy*k*r);scenery(lv,bw+pad,bh,0,0,true,bw);g=prior;bk={key,x:null};}
 let x=Math.round((-16-cam*.245)*k*10)/10;if(bk.x!==x){el.style.transform='translate3d('+x+'px,0,0)';bk.x=x;}}
function targetPlate(v,s,clr,solid,clear=false){const h=s[2]/2,cw=s[9]||10.5;g.save();g.translate(v.x,v.y);g.globalAlpha=solid?1:.66;
 if(solid){rrect(-h+2,-7,h*2-4,12,4,'#254e47');rrect(-h+4,-6,h*2-8,8,3,clr);ln([[-h+8,6],[h-8,6]],clr,2.4);for(let d of [-1,1]){circ(d*(h-2),-2,4.1,'#4f6e54');circ(d*(h-2),-2,2.7,clr)}if(clear){rrect(-cw,-6,cw*2,8,2,'#fff4bb');ln([[-cw,-9],[-cw,5]],'#a47a4b',1.6);ln([[cw,-9],[cw,5]],'#a47a4b',1.6);}}
 else{ln([[-h-2,-3],[h+2,-3]],'#506259',3.1);g.setLineDash([6,4]);ln([[-h-3,-4],[h+3,-4]],clr,2.5);g.setLineDash([]);}
 ln([[-h-6,0],[-h-6,-12],[-h+5,-12]],'#304d46',4.5);ln([[h+6,0],[h+6,-12],[h-5,-12]],'#304d46',4.5);ln([[-h-6,0],[-h-6,-12],[-h+5,-12]],clr,2.3);ln([[h+6,0],[h+6,-12],[h-5,-12]],clr,2.3);g.restore()}
function checkMark(x,y,clr,clear=false){circ(x,y,9.3,'#f7e6b8');circ(x,y,7.8,clear?'#a46b3b':'#2c675b');if(clear)star(x,y,5.6,4,'#ffe8a3');else ln([[x-3.2,y],[x-.6,y+2.2],[x+4,y-3.1]],clr,2)}
function arrowHead(x,y,ang,clr,width=7){let ux=Math.cos(ang),uy=Math.sin(ang),vx=-uy,vy=ux;poly([[x,y],[x-ux*9+vx*width,y-uy*9+vy*width],[x-ux*9-vx*width,y-uy*9-vy*width]],'#345650');poly([[x-ux*1,y-uy*1],[x-ux*8+vx*(width-2),y-uy*8+vy*(width-2)],[x-ux*8-vx*(width-2),y-uy*8-vy*(width-2)]],clr)}
function coachMark(p,c,t){let bx=p.x-3,by=p.y+8,ex=bx+c.x*.78,ey=by+c.y*.78,u=.28+.72*(.5+.5*S(t*3.8-1.2)),xx=bx+(ex-bx)*u,yy=by+(ey-by)*u,ang=Math.atan2(ey-by,ex-bx);
 g.save();g.setLineDash([5,5]);ln([[bx,by],[ex,ey]],'#31594fa6',5);ln([[bx,by],[ex,ey]],'#f1dfb0',2.4);g.setLineDash([]);arrowHead(ex,ey,ang,'#f2d49a',8);
 circ(xx,yy,13.5,'#315e52');circ(xx,yy,10.8,'#f4dfb0');circ(xx,yy,6,'#bd8556');ln([[xx-1,yy-4],[xx-1,yy+4],[xx+4,yy+8]],'#f8ecd0',2);g.restore()}
function pullCord(p,dx,dy,r){if(Math.hypot(dx,dy)<5)return;let bx=p.x,by=p.y+5,ex=bx+dx*.70,ey=by+dy*.72+7,ang=Math.atan2(ey-by,ex-bx),clr=r?.hit?(r.clean?'#ffe1a0':'#daebbc'):'#e9d4aa';
 g.save();ln([[bx,by],[ex,ey]],'#315b50',5.8);ln([[bx,by],[ex,ey]],clr,2.8);for(let j=1;j<=3;j++){let x=bx+(ex-bx)*j/4,y=by+(ey-by)*j/4;circ(x,y,2.5,'#315b50');circ(x,y,1.5,clr)}
 circ(ex,ey,12,'#355d51');circ(ex,ey,9.5,clr);circ(ex,ey,5.5,r?.hit?'#4e8266':'#927354');arrowHead(ex+Math.cos(ang)*18,ey+Math.sin(ang)*18,ang,clr,6);g.restore()}
function runwayTrail(report,pred){if(!report||!pred.length)return;g.save();path();g.moveTo(report.start.x,report.start.y);pred.forEach(v=>g.lineTo(v.x,v.y));g.setLineDash([2.5,5]);g.lineDashOffset=0;stroke('#2f574f',4.3);stroke(report.hit?(report.clean?'#ffedac':'#e8efd0'):'#f3dfbd',1.9);g.setLineDash([]);g.restore()}
function rewardWave(p,s,age){if(age<0||age>.43)return;let f=1-age/.43,h=s[2]/2;g.save();g.translate(p.x,p.y);g.globalAlpha=f*.95;rrect(-h+3,-4,h*2-6,8,3,'#e5b35b');ln([[-h+7,0],[h-7,0]],'#fff4b5',2.8);for(let i=0;i<2;i++){let w=8+age*94+i*11;path();g.ellipse(0,2,Math.min(h+12,w),4+age*17+i*3,0,0,TAU);stroke('#ffe5a0',1.7)}for(let j=-2;j<=2;j++){let x=j*(6+age*32),yy=-4-age*25-Math.abs(j)*4;star(x,yy,4.8*f+1,4,'#ffe3a0')}g.restore()}

export function scene(ctx,o){
g=ctx;const{lv,Ss,pos,cam,bw,bh,t,q,mode,idx,dx,dy,visited,particles,pred,quiet,impact,ghost,tail}=o;
backdrop(lv,bw,bh,o.k,o.h,o.baseOY??o.oy,cam);g.clearRect(-2,-o.oy-2,bw+4,bh+4);
 if(lv.theme==='bay'){windmill(182-cam*.245,359,.95,quiet?0:t);windmill(646-cam*.245,356,.85,quiet?0:t);}else if(lv.theme==='kite'){kite(74-cam*.13+(quiet?0:S(t*.6)*10),215,34,quiet?0:t);kite(298-cam*.2+(quiet?0:S(t*.32)*15),158,24,quiet?0:t+1,['#d99b5e','#f3e1b3']);}else if(lv.theme==='moon'){for(let i=0;i<5;i++){let x=(i*78+30-cam*.13),y=426+S(i*3+t*.31)*3;ellipse(x,y+10,9,2.2,'#d7a76c99');rrect(x-4,y-6,8,7,1,'#cf865b');ellipse(x,y,6,3,'#cf865b');circ(x,y-2,2.4,'#ffe3ad')}}else {for(let i=0;i<4;i++){let x=i*138+42-cam*.25,y=428+S(i)*6;poly([[x-7,y],[x+7,y],[x+4,y+3],[x-4,y+3]],'#956b56');curve(x,y,x-1,y-14,x+3,y-16,'#947e62',1);poly([[x-1,y-13],[x+8,y-4],[x-1,y-4]],'#e8d8ac')}}
 if(lv.theme==='canyon'){for(let i=0;i<7;i++){let x=32+i*70-cam*.19,y=250+S(i)*23;curve(x-16,y, x+8+S(t*.36+i)*4,y-8,x+22,y-3,'#f7dfb777',1.4)}}
 for(let i=0;i<6;i++){let x=((i*83+34-cam*.35)%(bw+10)),y=479+(i*42)%118;let a=quiet?.35:.3+.24*S(t*.8+i);g.globalAlpha=a;curve(x,y,x+7,y-1,x+13,y,'#e1e7c5',1.3)}g.globalAlpha=1;
 for(let i=0;i<2;i++){let x=i?bw-12:13,h=bh-o.oy-7;g.save();g.globalAlpha=lv.theme==='moon'?.40:.56;for(let j=0;j<7;j++){let xx=x+(i?-1:1)*j*3,hh=24+seeded(90+i*8+j)*45;curve(xx,h,xx+(i?-1:1)*8,h-hh*.54,xx+(i?-1:1)*12,h-hh,lv.theme==='moon'?'#385969':'#365f58',2.4);if(j%2===0)ellipse(xx+(i?-1:1)*12,h-hh,2.6,6,lv.theme==='moon'?'#a89672':'#8e7952')}g.restore()}
 for(let i=0;i<5;i++){let x=(i*94+24-cam*.14)%bw,y=bh-o.oy-30-(i%3)*20;g.save();g.globalAlpha=.35;ellipse(x,y,11,3.5,lv.theme==='moon'?'#6f9190':'#7aaa91');ellipse(x+5,y-1,6,2.2,'#a5b893');curve(x-9,y+1,x,y-1,x+8,y+1,'#c5d1aa',.8);g.restore()}
 g.save();g.translate(-cam,0);let full=visited.has(1)&&visited.has(2);
Ss.forEach((s,i)=>{let p=o.pose(s,t);if(p.x<cam-65||p.x>cam+bw+65)return;let d=i===idx&&mode==='aim'?.18*dy:Math.max(0,impact[i]||0)*S((1-(impact[i]||0))*13)*4;platform(s,p,d,visited.has(s[4]),full,t,i===idx&&mode==='aim'?pos.x-p.x:0,impact[i]||0)});
if(mode==='fly'){tail.forEach((v,i)=>circ(v.x,v.y,(i+1)/tail.length*2.6,'#fff0d28f'))}
if(mode==='aim'){
 const report=o.preview,hit=report?.hit;
 runwayTrail(report,pred);pullCord(o.pose(Ss[idx],t),dx,dy,report);
 if(hit){let now=o.pose(Ss[hit.i],t),live=hit.i!==idx;targetPlate(now,Ss[hit.i],live?(report.clean?'#ffde8d':'#d8ecbe'):'#dbbc88',live,report.clean&&live);if(Ss[hit.i][5]||Ss[hit.i][7])targetPlate({x:hit.px,y:hit.py},Ss[hit.i],'#efd39a',false);g.save();g.translate(hit.x,hit.y);ln([[0,-10],[0,5]],'#30554e',3.5);ln([[0,-10],[0,5]],report.clean?'#ffe6a4':'#daebbe',1.8);circ(0,-2.5,3,'#fff4bd');g.restore();if(live)checkMark(hit.x,hit.y-18,'#f7e9b6',report.clean)}
 else if(report?.target>=0){let tt=o.pose(Ss[report.target],t);targetPlate(tt,Ss[report.target],'#dfb692',false);if(report.c){let x=report.c.x,y=report.c.y;ln([[x-4,y-8],[x+4,y],[x-4,y]],'#a95e40',2.6)}}
}

if(o.refusal&&o.missing>=0){let m=o.pose(Ss[o.missing],t);let x=Math.max(cam+26,Math.min(cam+bw-26,m.x)),y=Math.max(216,Math.min(530,m.y-65));g.save();g.translate(x,y);circ(0,0,13,'#b15a3c');env(0,0,17);if(Math.abs(x-m.x)>1){let h=m.x<x?-1:1;poly([[h*11,0],[h*20,-7],[h*20,7]],'#b15a3c')}else curve(-5,11,0,17,5,11,'#ffe5b4',2);g.restore();}
if(o.coach&&idx===0&&mode==='idle')coachMark(o.pose(Ss[idx],t),o.coach,quiet?0:t);

let r=mode==='fly'?Math.max(-.35,Math.min(.36,pos.vy/1300)):(mode==='aim'?dx*.001:0), sq=mode==='aim'?q*.95:Math.max(0,impact[idx]||0)*(o.lastLand?.reward ? .90 : .58);
bird(pos.x,pos.y,r,sq,t,mode==='fly',mode==='fly'&&pos.vx<0?-1:1);
if(o.lastLand) {let m=o.lastLand,sp=Ss[m.i],pp=o.pose(sp,t),ag=t-m.t;if(ag<=.9){materialEffect(o,pp,sp,ag);if(m.reward)rewardWave(pp,sp,ag)}}
if(o.echo>0){let z=1-o.echo,p=o.pose(Ss[idx],t);g.globalAlpha=o.echo*.8;g.save();g.translate(p.x+10,p.y-52-z*13);g.rotate(-.05);rrect(-28,-16,56,24,6,'#ead5a0');rrect(-26,-14,52,20,5,'#f9e7b7');star(-17,-4,5,4,'#9d6c40');g.fillStyle='#806442';g.font='bold 11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('清音',5,-3);g.restore();g.globalAlpha=1;}
 for(let p of particles){g.globalAlpha=Math.max(0,p.life/p.max);if(p.type==='spark'){star(p.x,p.y,2.8,4,p.c)}else{ellipse(p.x,p.y,p.size,p.size*.69,p.c)}}g.globalAlpha=1;
if(ghost&&mode==='idle'){let p=o.pose(Ss[idx],t),a=(t*.65)%1;let ux=p.x+31-22*a,uy=p.y+8+29*a;g.globalAlpha=.72*(1-Math.pow(2*a-1,6));ln([[ux+2,uy-6],[ux+1,uy-11],[ux-1,uy-12],[ux-3,uy-10],[ux-3,uy+1],[ux-6,uy-1],[ux-8,uy],[ux-8,uy+2],[ux-3,uy+10],[ux+5,uy+10],[ux+9,uy+4],[ux+9,uy-1],[ux+5,uy-4],[ux+2,uy-4]],'#fdf6dc',2.5);g.globalAlpha=1}
g.restore();}
