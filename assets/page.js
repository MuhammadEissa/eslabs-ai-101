(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)'),D=document,M='#53f5b0',V='#8979ff',L='#a99cff',P='#f3f6f2',G='#bdc9d5',N='#2c3a4d',I='#081525';
D.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
D.querySelectorAll('.rv').forEach(e=>io.observe(e));
const tr=D.querySelector('.track');const ds=[...D.querySelectorAll('.track details')];
const sc=()=>{const r=tr.getBoundingClientRect(),y=innerHeight*.62;tr.style.setProperty('--p',Math.max(0,Math.min(1,(y-r.top)/r.height)));ds.forEach(d=>d.classList.toggle('lit',d.getBoundingClientRect().top+30<y))};
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);ds.forEach(d=>d.addEventListener('toggle',sc));sc();
let W,H,S,x;
const T=(s,X,Y,c,z=14,w=400,f='Inter',a='left')=>{x.font=`${w} ${Math.max(11,z*S)}px "${f}",sans-serif`;x.fillStyle=c;x.textAlign=a;x.fillText(s,X,Y)};
const rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r)};
const cl=v=>Math.max(0,Math.min(1,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)};
const rnd=i=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
/* shared marks: a tick, a cross and a pencil in a circle */
const mk=(k,X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.strokeStyle=I;x.lineWidth=r*.24;x.lineCap='round';x.lineJoin='round';x.beginPath();if(k=='ok'){x.moveTo(X-r*.42,Y+r*.02);x.lineTo(X-r*.1,Y+r*.36);x.lineTo(X+r*.46,Y-r*.34)}else if(k=='no'){x.moveTo(X-r*.34,Y-r*.34);x.lineTo(X+r*.34,Y+r*.34);x.moveTo(X+r*.34,Y-r*.34);x.lineTo(X-r*.34,Y+r*.34)}else{x.moveTo(X-r*.4,Y+r*.4);x.lineTo(X+r*.4,Y-r*.4);x.moveTo(X-r*.4,Y+r*.4);x.lineTo(X-r*.05,Y+r*.4)}x.stroke();x.lineCap='butt'};
const box=(X,Y,w,h,r,f,s,l=1.5)=>{rr(X*S,Y*S,w*S,h*S,r*S);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=l*S;x.stroke()}};
const scenes={
/* an AI answer is checked line by line against the evidence: three lines are kept, one is corrected */
ai101(t){const c=t%21,A=1-ez((c-20)/.9),x0=30,Q='What set off this alert?',C=['A new program ran','The file is signed','It ran on one host','A firewall blocked it'],E=['seen on: 1 host','program start 02:10','firewall: blocked','signature: none'],to=[1,3,0,2],y=i=>150+i*65,s0=i=>5+i*2.6+(i>1?1.5:0),end=i=>s0(i)+(i==1?3.3:1.8);
 const a=c<1.9?0:c<5?1:c<16.6?2:3;['Ask','Answer','Check','Use'].forEach((s,i)=>T(s,x0*S+i*W*.225,46*S,i==a?M:G,18,i==a?700:400));
 x.globalAlpha=A;box(x0,64,504,40,9,I,a?N:M);T(Q.slice(0,Math.ceil(Q.length*cl((c-.2)/1.3))),(x0+15)*S,90*S,P,18,500);
 T('AI answer',x0*S,136*S,G,17,500);T('Evidence',326*S,136*S,G,17,500);
 let k=0,f=0;to.forEach((r,i)=>{const u=ez((c-s0(i))/.8),d=c>end(i),on=c>s0(i)&&!d,Y1=(y(i)+26)*S,Y2=(y(r)+26)*S,X1=284*S,X2=326*S;if(d)i==1?f++:k++;
  box(326,y(r),208,52,9,on&&u>.9?'rgba(83,245,176,.14)':I,on&&u>.9?M:N);
  if(u>0){const p=new Path2D();p.moveTo(X1,Y1);p.bezierCurveTo(X1+28*S,Y1,X2-28*S,Y2,X2,Y2);x.save();x.beginPath();x.rect(X1,0,(X2-X1)*u,H);x.clip();x.globalAlpha=A*(on?1:.45);x.strokeStyle=i==1&&c>s0(i)+1?L:M;x.lineWidth=(on?2.5:1.5)*S;x.stroke(p);x.restore();x.globalAlpha=A}});
 to.forEach((r,i)=>T(E[i],340*S,(y(i)+32)*S,P,17,400));
 C.forEach((s,i)=>{const q=cl((c-2-i*.7)/.6),d=c>end(i),on=c>s0(i)&&!d,bad=i==1&&c>s0(i)+1,fx=i==1?ez((c-s0(1)-2.1)/.6):0,co=i==1&&bad?L:M,Y=y(i);
  box(30,Y,254,52,9,q?(d?(i==1?'rgba(169,156,255,.13)':'rgba(83,245,176,.1)'):'rgba(137,121,255,.16)'):I,q?(on||d?co:V):N,on?2.5:1.5);
  if(q){if(i==1&&fx>.02){x.font=`500 ${Math.max(11,17*S)}px "Inter",sans-serif`;const w1=x.measureText('The file is ').width,w2=x.measureText('not ').width*fx,b=(Y+32)*S,X=40*S;T('The file is ',X,b,P,17,500);x.globalAlpha=A*fx;T('not',X+w1,b,L,17,700);x.fillStyle=L;x.fillRect(X+w1,b+4*S,w2*.85,2*S);x.globalAlpha=A;T('signed',X+w1+w2*1.06,b,P,17,500)}else T(s.slice(0,Math.ceil(s.length*q)),40*S,(Y+32)*S,P,17,500)}
  if(d)mk(i==1?'fix':'ok',267*S,(Y+26)*S,11*S,i==1?L:M);else if(on){x.strokeStyle=co;x.lineWidth=2.5*S;x.beginPath();x.arc(267*S,(Y+26)*S,9*S,t*5,t*5+4.4);x.stroke()}});
 const n=4-k-f;if(c>4.4)T(n?n+' to check':'All checked',x0*S,452*S,P,20,700);if(k)T(k+' kept',W*.35,452*S,M,20,700);if(f)T(f+' corrected',W*.54,452*S,L,20,700);x.globalAlpha=1},
/* real names become placeholders, the key stays behind, and only the masked note goes to the assistant */
ai101b(t){const c=t%17,A=1-ez((c-16)/.9),V0=['Dana Reed','LAP-204','192.0.2.24'],P0=['[USER-1]','[HOST-1]','[ADDRESS-1]'],ln=[['','opened a'],['strange file on',''],['that called','']],m=i=>1.3+i*1.8,go=ez((c-7.4)/1.5),rp=c-9.2,cx=i=>[38,196,354][i];x.globalAlpha=A;
 box(24,24,320,186,12,I,c<7?V:M);T('Incident note',40*S,54*S,G,17,500);
 x.setLineDash([5*S,6*S]);x.strokeStyle=N;x.lineWidth=2*S;x.beginPath();x.moveTo(377*S,24*S);x.lineTo(377*S,210*S);x.stroke();x.setLineDash([]);
 box(410,24,126,186,12,go>.95?'rgba(83,245,176,.08)':I,go>.95?M:N);T('Assistant',473*S,54*S,go>.95?P:G,17,500,'Inter','center');
 box(24,230,512,96,12,I,N);T('Key: stays with you',38*S,257*S,G,17,500);
 const fl=[];ln.forEach(([a,b],i)=>{const Y=94+i*42,h=c>m(i)&&c<m(i)+.9,u=ez((c-m(i))/.5),s=u>.5?P0[i]:V0[i];x.font=`500 ${Math.max(11,18*S)}px "Inter",sans-serif`;const w=a?x.measureText(a+' ').width:0;if(a)T(a,40*S,Y*S,P,18,500);
  x.font=`700 ${Math.max(11,18*S)}px "Inter",sans-serif`;const X=40*S+w,sw=x.measureText(s).width,sq=Math.abs(1-2*u)*.92+.08;x.fillStyle=u>.5?'rgba(83,245,176,.16)':'rgba(137,121,255,.3)';const hh=28*S*sq;rr(X-(a?0:4*S),(Y-6)*S-hh/2,sw+12*S,hh,6*S);x.fill();if(h){x.strokeStyle=u>.5?M:L;x.lineWidth=2*S;x.stroke()}
  if(sq>.5)T(s,X+(a?6:2)*S,Y*S,u>.5?M:P,18,700);if(b)T(b,X+sw+(a?18:15)*S,Y*S,P,18,500);fl.push([X,Y*S])});
 V0.forEach((s,i)=>{const u=ez((c-m(i)-.35)/.9);if(u<=0)return;const [X,Y]=fl[i],tx=cx(i)*S,ty=311*S;{const FX=X+(tx-X)*u,FY=Y+(ty-Y)*u;x.globalAlpha=A*Math.min(1,u*4);if(u<1){x.font=`500 ${Math.max(11,17*S)}px "Inter",sans-serif`;x.fillStyle='#3a3a74';rr(FX-7*S,FY-20*S,x.measureText(s).width+14*S,28*S,6*S);x.globalAlpha=A*Math.min(1,u*4,(1-u)*6);x.fill();x.globalAlpha=A*Math.min(1,u*4)}T(s,FX,FY,P,17,500)}x.globalAlpha=A*ez((c-m(i)-1.1)/.4);T(P0[i],tx,286*S,M,17,700);x.globalAlpha=A});
 if(go>0&&go<1){const X=250+go*190,Y=117;x.globalAlpha=A*Math.min(1,go*5,(1-go)*5);box(X,Y-32,50,64,6,'#0d1c30',M,2);for(let i=0;i<3;i++)box(X+9,Y-17+i*14,[32,24,28][i],5,2.5,M);x.globalAlpha=A}
 if(rp>0){const b=[[78,0],[90,1],[64,2],[84,3]];b.forEach(([w,i])=>{const u=cl(rp/.5-i);if(u)box(428,80+i*20,w*u,7,3.5,i==1?M:'#8fa0b3')});if(rp>2)T(P0[0],473*S,184*S,M,17,700,'Inter','center')}
 const a=c<7?0:c<10.8?1:2;T(['1. Replace the names','2. Send only the masked note','3. Put the names back yourself'][a],W/2,366*S,a?M:L,19,700,'Inter','center');x.globalAlpha=1},
/* an agent asks four times: two requests pass, one waits for a person, one is refused, all are logged */
ai101c(t){const c=t%20,A=1-ez((c-19)/.9),R=['Read the alert','Add a ticket note','Lock the account','Delete the logs'],s0=i=>.5+i*3.3+(i>2?1.8:0),D=i=>s0(i)+1.6+(i==2?2.4:0),y=i=>62+i*62,g=280;
 T('Agent asks',24*S,38*S,G,17,500);T('Check',g*S,38*S,P,17,700,'Inter','center');T('Runs',536*S,38*S,G,17,500,'Inter','right');x.globalAlpha=A;let n=0;
 R.forEach((s,i)=>{const Y=y(i),st=c-s0(i),d=c>D(i),v=d?ez((c-D(i))/.8):0,no=i==3,ask=i==2,w=184,on=st>1&&!d,X=st<0?0:ez(st/.9)*56-32;if(d)n++;
  x.strokeStyle=N;x.lineWidth=1.5*S;x.beginPath();x.moveTo(24*S,(Y+23)*S);x.lineTo(536*S,(Y+23)*S);x.stroke();
  const px=no?X+(d?-14*Math.sin(Math.min(1,(c-D(i))/.5)*Math.PI)*.8:0):X+v*(352-24);
  if(d&&!no){x.globalAlpha=A*ez((c-D(i)-.5)/.5);x.fillStyle='#0d1c30';x.fillRect(24*S,(Y+8)*S,206*S,30*S);T(ask?'Approved by a person':'On its list: allowed',24*S,(Y+29)*S,ask?L:G,17,500);x.globalAlpha=A}
  if(d&&no){x.globalAlpha=A*ez((c-D(i))/.5);x.fillStyle='#0d1c30';x.fillRect(330*S,(Y+8)*S,210*S,30*S);T('Not permitted',536*S,(Y+29)*S,L,17,700,'Inter','right');x.globalAlpha=A}
  if(on&&ask){x.fillStyle='#0d1c30';x.fillRect(330*S,(Y+8)*S,210*S,30*S);x.globalAlpha=A*(.85+.15*Math.sin(t*4));T('Asking a person',536*S,(Y+29)*S,L,17,700,'Inter','right');x.globalAlpha=A}
  if(st>0){x.globalAlpha=A*ez(st/.4);box(px,Y,w,46,9,'#0d1c30');box(px,Y,w,46,9,d&&!no?'rgba(83,245,176,.14)':'rgba(137,121,255,.2)',d?(no?L:M):V);T(s,(px+w/2)*S,(Y+29)*S,d&&no?G:P,17,600,'Inter','center');if(d&&no){x.fillStyle=L;x.fillRect((px+18)*S,(Y+23)*S,(w-36)*S*ez((c-D(i))/.5),2*S)}x.globalAlpha=A}});
 box(g-4,52,8,252,4,N);R.forEach((s,i)=>{const Y=(y(i)+23)*S,d=c>D(i),on=c>s0(i)+.8&&!d;x.fillStyle='#0d1c30';x.beginPath();x.arc(g*S,Y,20*S,0,7);x.fill();if(d)mk(i==3?'no':'ok',g*S,Y,15*S,i>1?L:M);else{x.strokeStyle=on?(i==2?L:M):N;x.lineWidth=2.5*S;x.beginPath();x.arc(g*S,Y,14*S,on?t*5:0,on?t*5+4.4:7);x.stroke()}});
 T('Log',24*S,361*S,G,17,500);for(let i=0;i<4;i++)box(66+i*30,347,22,16,4,i<n?(i==3?L:M):N);T(n<4?n+' recorded':'All four recorded',536*S,361*S,P,18,700,'Inter','right');x.globalAlpha=1}
};

Object.assign(scenes,{
/* closing mark: the ESLabs book opens */
mark(t){const u=.5+.5*Math.sin(t*.9),g=H*.05+u*H*.045,b=H*.44,w=H*.27,sl=H*.15,cx=W/2,cy=H*.52,q=(X,Y,w,h,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(X,Y);x.lineTo(X+w,Y+s);x.lineTo(X+w,Y+s+h);x.lineTo(X,Y+h);x.closePath();x.fill()};q(cx-g/2-w,cy-b/2-sl/2,w,b,sl,M);q(cx+g/2,cy-b/2+sl*.62,w,b,-sl,V);q(cx+g/2,cy-b/2-H*.02-u*H*.05+sl*.05,w,H*.07,-sl,V)}
});

const stills={ai101:18.5,ai101b:12.5,ai101c:18,mark:1.7};
let paused=R.matches,last=0,raf=0;
const st=[...D.querySelectorAll('canvas[data-scene]')].map(c=>({c,k:c.dataset.scene,x:c.getContext('2d'),t:0,on:false}));
const size=o=>{const r=o.c.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);o.W=r.width;o.H=r.height;o.c.width=r.width*q;o.c.height=r.height*q;o.x.setTransform(q,0,0,q,0,0)};
const draw=(o,t)=>{W=o.W;H=o.H;S=W/560;x=o.x;x.clearRect(0,0,W,H);scenes[o.k](t)};
const tick=n=>{const d=last?Math.min(.05,(n-last)/1000):0;last=n;let any=false;st.forEach(o=>{if(o.on){any=true;o.t+=d;draw(o,o.t)}});raf=any&&!paused?requestAnimationFrame(tick):0};
const go=()=>{if(!raf&&!paused){last=0;raf=requestAnimationFrame(tick)}};
const pb=D.querySelector('.pause'),lab=()=>{pb.setAttribute('aria-label',paused?'Play animations':'Pause animations');pb.title=pb.getAttribute('aria-label');pb.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${paused?'M3 1l11 7-11 7z':'M3 1h3.5v14H3zM9.5 1H13v14H9.5z'}"/></svg>`;D.documentElement.classList.toggle('still',paused)};
pb.hidden=false;pb.onclick=()=>{paused=!paused;lab();if(paused){cancelAnimationFrame(raf);raf=0}else go()};lab();
const redraw=()=>st.forEach(o=>{size(o);draw(o,paused&&o.t<1||R.matches?stills[o.k]:o.t)});
addEventListener('resize',redraw);redraw();D.fonts&&D.fonts.ready.then(redraw);
const vo=new IntersectionObserver(es=>{es.forEach(e=>{const o=st.find(q=>q.c==e.target);if(e.isIntersecting&&!o.on&&o.k.length>5&&o.k!='mark')o.t=0;o.on=e.isIntersecting});go()},{rootMargin:'-40px'});st.forEach(o=>vo.observe(o.c));
window.__still=(t,k)=>{paused=true;cancelAnimationFrame(raf);raf=0;const o=st.find(q=>q.k==k)||st[0];draw(o,t)};
/* numbers count up once */
if(!R.matches){const f=D.querySelector('.facts');new IntersectionObserver((e,ob)=>{if(!e[0].isIntersecting)return;ob.disconnect();f.querySelectorAll('dd').forEach(d=>{const v=+d.textContent,s=performance.now();if(isNaN(v))return;const r=n=>{const u=cl((n-s)/1100);d.textContent=Math.round(v*(1-Math.pow(1-u,3)));if(u<1)requestAnimationFrame(r);else d.textContent=v};requestAnimationFrame(r)})}).observe(f)}
/* list items arrive one after another */
D.querySelectorAll('.in,.out').forEach(g=>g.querySelectorAll('li').forEach((l,i)=>l.style.setProperty('--i',i)));
})();
