const bank={spring:[1,2.2,3.29,5.4],wood:[1,2.72,5.2],home:[1,2.1,4.2],brass:[1,2.04,3.89,5.7],ceramic:[1,2.61,4.12],bonus:[1,2.5,4.48],post:[1,2,3,4]};
export class Voice{
 constructor(){this.muted=false;this.events=[];}
 unlock(){if(!this.c){const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return;let c=this.c=new AC({latencyHint:'interactive'});this.main=c.createGain();this.main.gain.value=this.muted?0:.7;const limiter=c.createDynamicsCompressor();limiter.threshold.value=-14;limiter.knee.value=7;limiter.ratio.value=5;this.main.connect(limiter);limiter.connect(c.destination);
 
 let n=c.createBuffer(1,c.sampleRate*.8,c.sampleRate),a=n.getChannelData(0),s=123456;for(let i=0;i<a.length;i++){s=(Math.imul(1664525,s)+1013904223)>>>0;a[i]=s/2147483648-1}this.noise=n;}
 if(this.c?.state==='suspended')this.c.resume().catch(()=>{});}
 setMute(){this.unlock();this.muted=!this.muted;if(this.main)this.main.gain.setTargetAtTime(this.muted?0:.7,this.c.currentTime,.02);}
 mark(){}
 tone(f,dur,vol,delay=0,to=f,type='sine'){let c=this.c;if(!c||c.state==='closed')return;let t=c.currentTime+.002+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(this.main);o.start(t);o.stop(t+dur+.012);o.onended=()=>{o.disconnect();g.disconnect()};}
 grain(hz,dt,gain,delay=0){let c=this.c;if(!c)return;let t=c.currentTime+.002+delay,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noise;f.type='bandpass';f.frequency.value=hz;f.Q.value=.9;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dt);s.connect(f).connect(g).connect(this.main);s.start(t);s.stop(t+dt+.01);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect()}}
 tension(q){if(!this.c)return;let now=this.c.currentTime;if((now-(this.last??-3))<.085)return;this.last=now;this.grain(450+q*440,.055,.06);this.tone(110+q*80,.032,.018);}
 target(clean){this.tone(clean?770:550,.08,.015);}
 jump(q,kind){this.mark('pluck');if(kind==='spring'){this.tone(140+q*130,.36,.095,0,245+q*80,'sine');this.tone(293.66,.18,.045,.015,196);}this.tone(110+q*100,.19,.16,0,60+q*20,'triangle');this.grain(1150,.084,.15);this.tone(275+q*100,.075,.04,.006,175);}
 hit(kind,stamp,force=1,delay=0){this.mark(kind);const b=[220,293.66,369.99,493.88][stamp]||261.63,ratios=bank[kind]||bank.wood, long=kind==='wood'?.24:kind==='home'?.33:kind==='ceramic'?.58:kind==='spring'?.45:.95;
 ratios.forEach((m,i)=>this.tone(b*m,long/(1+i*.22),(.18*Math.max(.48,Math.min(1.2,force)))/(1+i*1.7),delay+i*.001, b*m*.998));this.grain(kind==='wood'?950:1850,.045,.085,delay);}
 fail(){this.mark('splash');this.grain(760,.32,.18);this.grain(1600,.085,.11,.026);this.tone(250,.15,.1,.04,100);}
 clear(n){this.mark('clean');let root=[261.63,293.66,369.99,493.88][n]||329.63;
 // Two resolved notes distinct in timing and pitch from the material impact, rather than simply louder.
 this.tone(root*1.5,.17,.095,.055,root*1.5,'sine');
 this.tone(root*2,.41,.092,.16,root*1.997,'sine');
 this.tone(root*3,.24,.024,.165,root*3,'sine');
 }

 arrive(route=[]){this.mark('arrive');route.forEach((v,i)=>this.hit(v.kind,v.n,v.strength*.82,.18+i*.225));const end=.2+route.length*.225;this.tone(587.33,.92,.11,end);this.tone(880,.78,.05,end+.05);}
}
