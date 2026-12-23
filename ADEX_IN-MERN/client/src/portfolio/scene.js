/* Living nature scene for the portfolio page: time-of-day sky, an hourly weather cycle,
   and five regions (forest, caves, village, highway, city) that follow the scroll position.
   Vanilla canvas, no dependencies. Used only by pages/Profile.jsx. */
export function startScene(opts){
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let alive=true;const timers=[];
/* ---------- living scene: time of day, hourly weather, regions ---------- */
const cv=opts.canvas,cx=cv.getContext('2d'),hud=opts.hud;let curTh='';
let SUN=null,W,H,t=0,nf=0,S=1,wind=0,sb=[200,200,200],tops=[0,1,2,3,4,5],ps=0,flash=0,bolt=[];
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=k=>k*k*(3-2*k);
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const C=(d,n)=>rgb(mix(d,n,nf).map(v=>v*S));
const hs=(a,b=0,c=0)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v)};
function interp(K,x){for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(x>=a[0]&&x<=b[0]){const k=ss((x-a[0])/(b[0]-a[0]||1));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)}}return K[K.length-1].slice(1)}
const N=[10,16,24,24,36,38],D=[160,200,200,246,240,222];
const SKY=[[0,1,...N],[5.5,1,...N],[7,.3,120,150,165,240,196,150],[9,0,...D],[16.5,0,...D],[18,.35,92,102,132,232,150,100],[19.5,1,...N],[24,1,...N]];
/* minute of the hour: cloud, mist, rain, storm, snow — repeats every hour */
const WX=[[0,0,0,0,0,0],[12,0,0,0,0,0],[18,.4,.45,0,0,0],[24,.7,.2,.25,0,0],[30,.9,0,.7,.2,0],[36,1,0,1,1,0],[42,.9,0,.6,.3,0],[47,.7,0,.15,0,.4],[52,.7,.1,0,0,1],[57,.3,.1,0,0,.3],[60,0,0,0,0,0]];
const STARS=Array.from({length:90},()=>[rnd(),rnd()*.6,rnd()]),CLOUDS=Array.from({length:7},()=>({x:rnd()*1400,y:.06+rnd()*.3,s:.6+rnd(),v:.5+rnd()})),
 RP=Array.from({length:320},()=>[rnd(),rnd(),.7+rnd()*.6]),SP=Array.from({length:220},()=>[rnd(),rnd(),rnd(),rnd()*6]),
 CV=Array.from({length:26},()=>[rnd(),rnd(),rnd()]),CARS=[[90,0,0,[190,60,50]],[70,300,1,[60,100,150]],[110,600,0,[220,200,120]],[80,900,1,[90,140,90]],[100,150,0,[200,200,200]]],
 BL=Array.from({length:26},(_,i)=>[(i+rnd()*.7)/26,40+rnd()*60,.18+rnd()*.46,i]),HS=[[.04,1.1,0],[.17,.9,1],[.3,1.25,2],[.5,.95,1],[.64,1.2,0],[.79,.9,2],[.9,1.15,1]],
 LAY=[{n:22,by:.8,h:.2,d:[88,114,72],n_:[26,40,34]},{n:15,by:.89,h:.3,d:[56,84,62],n_:[20,34,28]},{n:8,by:.99,h:.46,d:[36,60,42],n_:[12,22,18]}].map(L=>({...L,T:Array.from({length:L.n},(_,i)=>[(i+rnd())/L.n,.7+rnd()*.6,rnd()*6])}));
function fit(){W=cv.width=innerWidth;H=cv.height=innerHeight}
function measure(){tops=opts.ids.map(id=>document.getElementById(id).getBoundingClientRect().top+scrollY);tops[0]=0;tops.push(document.documentElement.scrollHeight)}
function hill(yy,sd,col){cx.fillStyle=col;cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W+40;x+=40)cx.lineTo(x,H*yy+Math.sin(x*.004+sd)*H*.035+Math.sin(x*.011+sd*3)*H*.012);cx.lineTo(W,H);cx.fill()}
function tree(x,by,h,ph){const amp=h*(.02+.06*wind),s=Math.sin(t*1.3+ph)*amp+Math.sin(t*2.9+ph*2)*amp*.35,wd=h*.5;
 cx.fillRect(x-h*.02,by-h*.16,h*.04,h*.16);cx.beginPath();
 for(let k=0;k<4;k++){const y=by-h*(.12+k*.2),w=wd*(1-k*.2),o=s*(k+1)/4,o2=s*(k+2)/4;cx.moveTo(x+o-w/2,y);cx.lineTo(x+o2,y-h*.34);cx.lineTo(x+o+w/2,y)}cx.fill()}
function ctree(x,by,h,ph){const s=Math.sin(t*1.5+ph)*h*(.03+.05*wind);cx.fillStyle=C([100,70,46],[34,26,20]);cx.fillRect(x-h*.04,by-h*.5,h*.08,h*.5);
 cx.fillStyle=C([86,128,66],[22,44,34]);[[0,-.78,.34],[-.2,-.62,.26],[.2,-.64,.26]].forEach(([a,b,r])=>{cx.beginPath();cx.arc(x+a*h+s*(1-b),by+b*h,r*h,0,6.3);cx.fill()})}
function house(x,by,s,k,sm){const w=70*s,h=46*s,HC=[[236,226,200],[220,200,170],[200,214,190]];
 cx.fillStyle=C(HC[k%3],[62,52,46]);cx.fillRect(x,by-h,w,h);cx.fillStyle=C([150,78,42],[70,40,30]);cx.beginPath();cx.moveTo(x-6*s,by-h);cx.lineTo(x+w/2,by-h-34*s);cx.lineTo(x+w+6*s,by-h);cx.fill();
 cx.fillStyle=C([90,60,40],[30,24,20]);cx.fillRect(x+w*.12,by-h*.55,w*.2,h*.55);
 cx.fillStyle=nf>.3?rgb([255,214,120],.35+nf*.65):C([180,205,205],[60,70,70]);cx.fillRect(x+w*.55,by-h*.72,w*.28,h*.3);
 if(sm)for(let j=0;j<5;j++){const u=(t*22+j*18)%90;cx.fillStyle=rgb([210,210,205],.35*(1-u/90));cx.beginPath();cx.arc(x+w*.8+u*.3*(1+wind*2),by-h-26*s-u,4+u*.1,0,6.3);cx.fill()}}
function bld(x,by,w,h,sd){cx.fillStyle=C([132,142,138],[30,40,48]);cx.fillRect(x,by-h,w,h);
 const cs=Math.floor(w/14),rs=Math.min(20,Math.floor(h/18));
 for(let r=0;r<rs;r++)for(let c=0;c<cs;c++){const lit=hs(sd,r,c)<.45;cx.fillStyle=lit?rgb([255,220,140],.25+nf*.7):rgb([200,225,232],.28);cx.fillRect(x+6+c*14,by-h+8+r*18,8,10)}}
function car(x,y,dir,col){cx.fillStyle=rgb(col);cx.fillRect(x,y-14,46,14);cx.fillRect(x+10,y-23,24,10);cx.fillStyle='#111';cx.beginPath();cx.arc(x+10,y,5,0,6.3);cx.arc(x+36,y,5,0,6.3);cx.fill();
 if(nf>.3){const hx=dir?x:x+46,g=cx.createRadialGradient(hx,y-8,0,hx,y-8,70);g.addColorStop(0,rgb([255,235,170],.6*nf));g.addColorStop(1,rgb([255,235,170],0));cx.fillStyle=g;cx.fillRect(hx-70,y-78,140,140)}}
function road(yt,hh){cx.fillStyle=C([76,78,76],[26,28,30]);cx.fillRect(0,yt,W,hh);cx.strokeStyle=C([240,235,210],[150,150,140]);cx.lineWidth=3;cx.setLineDash([24,22]);cx.lineDashOffset=-t*80;cx.beginPath();cx.moveTo(0,yt+hh/2);cx.lineTo(W,yt+hh/2);cx.stroke();cx.setLineDash([]);
 CARS.forEach(([v,o,dir,col])=>{const x=((t*v+o)%(W+200)),px=dir?W+100-x:x-100;car(px,yt+(dir?hh*.4:hh*.85),dir,col)})}
function forest(){hill(.6,1,C([150,176,140],[30,46,40]));haze(.63,.5);hill(.7,2.5,C([112,146,100],[22,36,32]));haze(.73,.38);
 LAY.forEach(L=>{cx.fillStyle=C(L.d,L.n_);L.T.forEach(([x,s,ph])=>tree(x*W,H*L.by,H*L.h*s,ph))});
 const s=H/900,bx=W*.84,by=H*.95,a1=-1.25+Math.sin(t*.5)*.25,a2=.9+Math.sin(t*.7+1)*.35,x1=bx+Math.cos(a1)*170*s,y1=by+Math.sin(a1)*170*s,x2=x1+Math.cos(a1+a2)*130*s,y2=y1+Math.sin(a1+a2)*130*s;
 cx.strokeStyle=C([46,56,50],[176,182,166]);cx.lineCap='round';cx.lineWidth=16*s;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();
 cx.fillStyle='rgb(200,110,50)';[[bx,by],[x1,y1],[x2,y2]].forEach(([a,b])=>{cx.beginPath();cx.arc(a,b,9*s,0,6.3);cx.fill()})}
function cave(){cx.fillStyle='rgba(16,20,18,.97)';cx.fillRect(0,0,W,H);const g=cx.createRadialGradient(W/2,H*.55,40,W/2,H*.55,W*.7);g.addColorStop(0,'rgba(80,100,78,.35)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.fillStyle='#0a0e0c';CV.forEach(([x,w,h])=>{x*=W;w=w*70+30;h=h*H*.28+H*.06;cx.beginPath();cx.moveTo(x-w/2,0);cx.lineTo(x,h);cx.lineTo(x+w/2,0);cx.fill()});
 cx.fillStyle='#0d130f';CV.forEach(([x,w,h],i)=>{x=((x*1.7+.3)%1)*W;w=w*80+40;h=h*H*.22+H*.05;cx.beginPath();cx.moveTo(x-w/2,H);cx.lineTo(x,H-h);cx.lineTo(x+w/2,H);cx.fill();
  if(i%4===0){const f=.6+.4*Math.sin(t*2+i),gl=cx.createRadialGradient(x,H-h,0,x,H-h,90);gl.addColorStop(0,`rgba(170,235,130,${.5*f})`);gl.addColorStop(1,'rgba(170,235,130,0)');cx.fillStyle=gl;cx.fillRect(x-90,H-h-90,180,180);cx.fillStyle=`rgba(190,245,150,${.8*f})`;cx.beginPath();cx.moveTo(x,H-h-16);cx.lineTo(x+7,H-h);cx.lineTo(x,H-h+6);cx.lineTo(x-7,H-h);cx.fill();cx.fillStyle='#0d130f'}});
 for(let i=0;i<5;i++){const [x,w,h]=CV[i*5],u=(t*.55+i*.37)%1,tipY=h*H*.28+H*.06;cx.fillStyle='rgba(170,210,230,.7)';cx.beginPath();cx.arc(x*W,tipY+u*u*(H-tipY),2.2,0,6.3);cx.fill()}}
function village(){hill(.66,2,C([140,170,110],[26,42,34]));haze(.69,.45);hill(.76,4,C([112,150,92],[20,36,28]));haze(.78,.3);cx.fillStyle=C([96,132,76],[16,30,24]);cx.fillRect(0,H*.87,W,H*.13);
 HS.forEach(([x,s,k],i)=>house(x*W,H*(.875+(i%2)*.04),s*H/760,k,i%3===0));[[.12,0],[.4,2],[.57,4],[.72,1],[.97,3]].forEach(([x,ph])=>ctree(x*W,H*.93,H*.22,ph))}
function highway(){hill(.7,3,C([128,160,104],[22,38,30]));const g=cx.createLinearGradient(0,0,W,0);g.addColorStop(0,C([96,132,76],[16,30,24]));g.addColorStop(.55,C([120,130,118],[28,36,38]));g.addColorStop(1,C([110,120,120],[24,32,36]));cx.fillStyle=g;cx.fillRect(0,H*.84,W,H*.16);
 for(let x=10;x<W;x+=88){const c=x/W,by=H*.87;if(c<.4)house(x,by,.5+c*.6,Math.floor(x/88),false);else bld(x,by,50,50+(c-.35)*H*.75*(.5+hs(x)*.7),x)}
 road(H*.87,H*.09)}
function city(){cx.fillStyle=C([120,130,126],[26,34,40]);cx.fillRect(0,H*.86,W,H*.14);
 BL.forEach(([x,w,h,i])=>{bld(x*W,H*.88,w,h*H,i*7+3);if(h>.5){cx.fillStyle=rgb([255,60,50],.4+.6*Math.max(0,Math.sin(t*3+i)));cx.beginPath();cx.arc(x*W+w/2,H*.88-h*H-6,3,0,6.3);cx.fill()}});road(H*.9,H*.08)}
const BIRDS=Array.from({length:7},()=>({x:rnd()*1600,y:.12+rnd()*.25,v:30+rnd()*40,s:.7+rnd()*.8,ph:rnd()*6})),FF=Array.from({length:40},()=>[rnd(),.55+rnd()*.4,rnd()*6,.5+rnd()]),GR=Array.from({length:280},(_,i)=>[i*7+rnd()*5,.5+rnd()]);
function birds(a){if(a<.03)return;cx.strokeStyle=rgb([30,34,30],a*.7);cx.lineWidth=1.6;cx.lineCap='round';BIRDS.forEach(b=>{b.x+=b.v*.016;const x=(b.x%(W+300))-150,y=H*b.y+Math.sin(t*.7+b.ph)*18,f=Math.sin(t*9+b.ph)*5*b.s,w=11*b.s;cx.beginPath();cx.moveTo(x-w,y-f);cx.quadraticCurveTo(x-w/2,y-f-4*b.s,x,y);cx.quadraticCurveTo(x+w/2,y-f-4*b.s,x+w,y-f);cx.stroke()})}
function flies(a){if(a<.05)return;FF.forEach(([x,y,ph,r])=>{const tw=.5+.5*Math.sin(t*1.6*r+ph),px=x*W+Math.sin(t*.4*r+ph)*40,py=y*H+Math.cos(t*.5*r+ph)*25,g=cx.createRadialGradient(px,py,0,px,py,14);g.addColorStop(0,`rgba(210,255,140,${a*tw*.9})`);g.addColorStop(1,'rgba(210,255,140,0)');cx.fillStyle=g;cx.fillRect(px-14,py-14,28,28)})}
function grass(by,h){cx.strokeStyle=C([70,110,56],[16,34,26]);cx.lineWidth=1.6;cx.beginPath();GR.forEach(([x,r])=>{if(x>W)return;const hh=h*r,s=Math.sin(t*1.8+x*.02)*hh*(.15+.35*wind)+Math.sin(t*3.7+x*.05)*hh*.05;cx.moveTo(x,by);cx.quadraticCurveTo(x+s*.3,by-hh*.6,x+s,by-hh)});cx.stroke()}
function haze(yy,a){const g=cx.createLinearGradient(0,H*yy-H*.12,0,H*yy+H*.1);g.addColorStop(0,rgb(sb,0));g.addColorStop(.5,rgb(sb,a));g.addColorStop(1,rgb(sb,0));cx.fillStyle=g;cx.fillRect(0,H*yy-H*.12,W,H*.22)}
/* ambient sound: wind, rain, thunder, birdsong by day, crickets at night (synthesised, starts only when the visitor turns it on) */
let on=false,AC=null,wG,rG,hG;
function nz(){const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=b;s.loop=true;return s}
function startSound(){AC=new(window.AudioContext||window.webkitAudioContext)();const mk=(ty,f,q)=>{const n=nz(),fl=AC.createBiquadFilter(),g=AC.createGain();fl.type=ty;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;n.connect(fl);fl.connect(g);g.connect(AC.destination);n.start();return g};wG=mk('lowpass',420,.7);rG=mk('highpass',3500,.5);hG=mk('lowpass',160,1)}
function thunder(){if(!on||!AC)return;setTimeout(()=>{const T=AC.currentTime;hG.gain.cancelScheduledValues(T);hG.gain.setValueAtTime(.5,T);hG.gain.setTargetAtTime(0,T+.15,1.1)},500+Math.random()*1200)}
function chirp(){if(!on||!AC)return;const dy=nf<.5&&wxRain<.3,cr=nf>=.5&&wxRain<.2;if(!dy&&!cr)return;const o=AC.createOscillator(),g=AC.createGain(),T=AC.currentTime,f=dy?2400+Math.random()*1800:4300;o.type='sine';o.frequency.setValueAtTime(f,T);if(dy)o.frequency.exponentialRampToValueAtTime(f*1.35,T+.09);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.025,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+(dy?.12:.06));o.connect(g);g.connect(AC.destination);o.start(T);o.stop(T+.15)}
let wxRain=0;timers.push(setInterval(()=>{chirp();if(nf>=.5)setTimeout(chirp,90)},900));
const REG=[()=>{forest();birds((1-nf)*(1-cl(wxRain*1.5)));flies(nf);grass(H,H*.07)},cave,()=>{village();birds((1-nf)*(1-cl(wxRain*1.5)));flies(nf*.6);grass(H,H*.045)},highway,city],NAMES=['Forest','Caves','Village','Highway','City'];
function render(){
 const d=new Date(),hr=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600,mn=d.getMinutes()+d.getSeconds()/60;
 const sk=interp(SKY,hr),[cloud,mist,rain,storm,snow]=interp(WX,mn);nf=sk[0];SUN=null;wxRain=rain;
 const th=(hr<6.5||hr>=18.5)?'dark':'light';if(th!==curTh){curTh=th;opts.onTheme(th)}
 wind=cl(.2+storm*.9+rain*.3+.2*Math.sin(t*.4),0,1.4);S=1-storm*.3-cloud*.12;
 const gr=[118,126,126].map(v=>v*(1-nf*.75)),top=mix(mix(sk.slice(1,4),gr,cloud*.5),[0,0,0],storm*.35),bot=mix(mix(sk.slice(4,7),gr,cloud*.5),[0,0,0],storm*.35);sb=bot;
 const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,rgb(top));g.addColorStop(1,rgb(bot));cx.fillStyle=g;cx.fillRect(0,0,W,H);
 STARS.forEach(([x,y,r],i)=>{cx.fillStyle=`rgba(255,255,240,${nf*(1-cloud)*(.5+.5*Math.sin(t*2+i))*.9})`;cx.fillRect(x*W,y*H,1+r*1.5,1+r*1.5)});
 const sa=(hr-6)/12,ma=((hr-18+24)%24)/12;
 if(sa>-.05&&sa<1.05){const x=W*sa,y=H*.7-Math.sin(Math.PI*cl(sa))*H*.5,gl=cx.createRadialGradient(x,y,0,x,y,150);SUN={x,y};gl.addColorStop(0,rgb([255,226,150],.5*(1-cloud*.8)));gl.addColorStop(1,rgb([255,226,150],0));cx.fillStyle=gl;cx.fillRect(x-150,y-150,300,300);cx.fillStyle=rgb([255,236,180],1-cloud*.8);cx.beginPath();cx.arc(x,y,32,0,6.3);cx.fill()}
 if(ma<1.05){const x=W*ma,y=H*.7-Math.sin(Math.PI*cl(ma))*H*.5;cx.fillStyle=rgb([230,232,220],(1-cloud*.7)*.95);cx.beginPath();cx.arc(x,y,24,0,6.3);cx.fill()}
 if(cloud>.02){cx.fillStyle=C([252,252,248],[70,80,86]);cx.globalAlpha=cloud*.75;CLOUDS.forEach(c=>{c.x+=c.v*8*.016;const x=((c.x%(W+500))-250),y=c.y*H,s=c.s*60;[[0,0,1.6],[1.1,.2,1.2],[-1.1,.25,1.1],[.4,-.5,1.2]].forEach(([a,b,r])=>{cx.beginPath();cx.ellipse(x+a*s,y+b*s,r*s,r*s*.55,0,0,6.3);cx.fill()})});cx.globalAlpha=1}
 const y=scrollY+H*.5;let i=0;while(i<4&&y>=tops[i+1])i++;const f=cl((y-tops[i])/((tops[i+1]-tops[i])||1)),p=i+(f<.25?(f-.25)/.5:f>.75?(f-.75)/.5:0);ps+=(p-ps)*(rm?1:.08);
 REG.forEach((fn,j)=>{const a=cl(1-Math.abs(ps-j));if(a>.01){cx.globalAlpha=a;fn();cx.globalAlpha=1}});
 if(SUN&&cloud<.7){const k=(1-cloud)*Math.max(cl(1-ps),cl(1-Math.abs(ps-2)))*.17;if(k>.01)for(let j=0;j<5;j++){const bx=SUN.x+(j-2)*W*.12+Math.sin(t*.3+j)*30,g=cx.createLinearGradient(SUN.x,SUN.y,bx+(bx-SUN.x)*1.2,H);g.addColorStop(0,rgb([255,236,170],k));g.addColorStop(1,rgb([255,236,170],0));cx.fillStyle=g;cx.beginPath();cx.moveTo(SUN.x-8,SUN.y);cx.lineTo(SUN.x+8,SUN.y);cx.lineTo(bx+70,H);cx.lineTo(bx-70,H);cx.fill()}}
 if(mist>.02){const mg=cx.createLinearGradient(0,H*.25,0,H);mg.addColorStop(0,rgb(bot,0));mg.addColorStop(1,rgb(bot,mist*.75));cx.fillStyle=mg;cx.fillRect(0,0,W,H);
  for(let k=0;k<6;k++){const x=((t*14*(1+k*.2)+k*300)%(W+600))-300,y2=H*(.55+k*.07),r=cx.createRadialGradient(x,y2,0,x,y2,260);r.addColorStop(0,rgb([236,240,232],mist*.3));r.addColorStop(1,rgb([236,240,232],0));cx.fillStyle=r;cx.fillRect(x-260,y2-260,520,520)}}
 if(rain>.02){const n=Math.floor(RP.length*rain);cx.strokeStyle=`rgba(160,185,195,${.35+.3*rain})`;cx.lineWidth=1;cx.beginPath();const sp=700+500*storm;
  for(let k=0;k<n;k++){const [a,b,v]=RP[k],yy=(b*H+t*sp*v)%H,xx=(a*W+yy*.15*(1+wind))%W;cx.moveTo(xx,yy);cx.lineTo(xx-3-wind*5,yy+14+storm*8)}cx.stroke()}
 if(rain>.05){cx.strokeStyle='rgba(190,210,220,.5)';cx.lineWidth=1;for(let k=0;k<Math.floor(50*rain);k++){const[a,b]=RP[k*3%RP.length],u=(t*1.6*RP[k][2]+b*7)%1;cx.globalAlpha=(1-u)*.6;cx.beginPath();cx.ellipse(a*W,H*(.9+(b*7%1)*.09),u*12,u*3.5,0,0,6.3);cx.stroke()}cx.globalAlpha=1}
 if(snow>.02){const n=Math.floor(SP.length*snow);cx.fillStyle='rgba(255,255,255,.88)';for(let k=0;k<n;k++){const [a,b,r,ph]=SP[k],yy=(b*H+t*(40+r*40))%H,xx=a*W+Math.sin(t*.8+ph)*26;cx.beginPath();cx.arc(xx,yy,1.2+r*2.2,0,6.3);cx.fill()}}
 if(storm>.4&&!rm&&Math.random()<.004*storm){flash=1;thunder();bolt=[];let bx=Math.random()*W,by=0;while(by<H*.6){bolt.push([bx,by]);bx+=(Math.random()-.5)*60;by+=30+Math.random()*30}}
 if(flash>0){cx.fillStyle=`rgba(255,255,255,${flash*.35})`;cx.fillRect(0,0,W,H);cx.strokeStyle=`rgba(255,255,255,${flash})`;cx.lineWidth=2.5;cx.beginPath();bolt.forEach(([x,y],k)=>k?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke();flash-=.07}
 const wm=cl(1-Math.abs(nf-.4)/.4)*(1-cloud*.6);if(wm>.02){cx.fillStyle=rgb([255,140,60],wm*.13);cx.fillRect(0,0,W,H)}
 if(nf>.5){cx.fillStyle=rgb([30,60,120],(nf-.5)*.2);cx.fillRect(0,0,W,H)}
 if(snow>.05){const sg=cx.createLinearGradient(0,H*.55,0,H);sg.addColorStop(0,'rgba(240,246,250,0)');sg.addColorStop(1,`rgba(240,246,250,${snow*.45})`);cx.fillStyle=sg;cx.fillRect(0,0,W,H)}
 const vg=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.3)');cx.fillStyle=vg;cx.fillRect(0,0,W,H);
 if(on&&AC){const T=AC.currentTime;wG.gain.setTargetAtTime(.015+wind*.06,T,.6);rG.gain.setTargetAtTime(rain*.05,T,.6)}
 const wn=storm>.5?'Thunderstorm':rain>.3?'Rain':snow>.3?'Snow':mist>.25?'Mist':cloud>.5?'Overcast':'Clear',tx=`${NAMES[Math.round(cl(ps,0,4))]} · ${wn} · ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
 if(hud.textContent!==tx)hud.textContent=tx}
let last=0,raf=0;
function frame(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(!document.hidden){t+=dt;render()}if(alive)raf=requestAnimationFrame(frame)}
const onResize=()=>{fit();measure()};
fit();measure();addEventListener('resize',onResize);addEventListener('load',measure);timers.push(setInterval(measure,2500));
let q=0;const onScroll=()=>{if(!q){q=1;requestAnimationFrame(()=>{render();q=0})}};
if(rm){render();addEventListener('scroll',onScroll);timers.push(setInterval(render,30000))}else raf=requestAnimationFrame(frame);
return{
 setSound(v){on=v;if(on&&!AC)startSound();if(AC)on?AC.resume():AC.suspend()},
 stop(){alive=false;cancelAnimationFrame(raf);timers.forEach(clearInterval);removeEventListener('resize',onResize);removeEventListener('load',measure);removeEventListener('scroll',onScroll);if(AC){try{AC.close()}catch(e){}}}
};
}
