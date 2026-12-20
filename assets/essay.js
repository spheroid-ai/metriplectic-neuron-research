'use strict';
const $=s=>document.querySelector(s), blue='#174e94', orange='#b64b24', teal='#0e7065', ink='#41596e',rule='#ccd5d8', tau=2*Math.PI;
const canvas=$('#wave'),ctx=canvas.getContext('2d'),pause=$('#pause');
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,last=0,clock=1.5,raf=0;
function landscape(t){
 const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(devicePixelRatio,2);
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)}
 const s=Math.min(w/605,h/493);ctx.setTransform(s*scale,0,0,s*scale,w*scale*.50,h*scale*.50);ctx.clearRect(-w/s,-h/s,2*w/s,2*h/s);
 const path=(a,b,c,width=1)=>{ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke()};
 const dot=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()};
 const circ=(x,y,r,c,w,lo=0,hi=tau)=>{ctx.beginPath();ctx.arc(x,y,r,lo,hi);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
 const point=(i,j)=>{
 let a=i/42-1,b=j/42-1;
 const r=Math.hypot(a-.06,b+.03),amp=(76*Math.cos(8*r-1.1*t)+49*Math.sin(5.3*a-1.5*b+.68*t))*Math.exp(-1.32*r*r);
 return [(a-b)*139,(a+b)*73-amp-53,amp]};
 const xy=(i,j)=>point(i,j).slice(0,2);
 // A fine oscillating surface and its discrete sampling points.
 for(let i=0;i<=84;i+=6)for(let j=0;j<=84;j+=6){
   let [x,y]=xy(i,j),v=(i+j-84)*73/42+84;
   if((i+j)%18===0)path([x,y],[x,v],'#38618a22',.75);
   dot(x,v,1.15,'#174e9460');
 }
 for(let i=0;i<=84;i++)for(let j=0;j<=84;j++){
   let [x,y,v]=point(i,j),c=v>48?'#b64b24ac':v<-12?'#16467382':'#24649668';
   if(i)path([x,y],xy(i-1,j),c,.73);
   if(j)path([x,y],xy(i,j-1),c,.73);
   if(i%6===0&&j%6===0)dot(x,y,v>47?2.45:1.55,v>47?orange:blue)
 }
 const pts=[[18,42],[48,18],[78,36],[42,60],[36,78],[72,66],[60,54],[30,30]].map(([i,j])=>[(i-j)*139/42,(i+j-84)*73/42+84]);
 for(const [a,b] of [[0,7],[0,3],[7,1],[1,2],[1,6],[2,6],[3,4],[4,5],[3,6],[6,5],[2,5],[7,3]])path(pts[a],pts[b],'#174e948c',1.45);
 pts.forEach(([x,y],i)=>{
   const a=t*(.75+i*.045)+i*3.4,r=i===6?26:15;
   dot(x,y,r+2,'#faf9f5');circ(x,y,r,blue,1.6);circ(x,y,r,i%3===0?orange:teal,3.8,2,3.9);
   path([x,y],[x+(r-2)*Math.cos(a),y+(r-2)*Math.sin(a)],blue,2);dot(x,y,2.4,blue)
 })
}

function animate(t){raf=0;if(!motion||!visible)return;if(t-last>47){clock+=Math.min(.08,(t-last)/1000);last=t;landscape(clock)}raf=requestAnimationFrame(animate)}
function play(){pause.textContent=motion?'Pause motion':'Play motion';if(motion&&visible&&!raf)raf=requestAnimationFrame(animate)}
pause.onclick=()=>{motion=!motion;play()};
new IntersectionObserver(es=>{visible=es[0].isIntersecting;play()}).observe(canvas);
landscape(clock);play();
const text=(x,y,t,anchor='start',color=ink,size=12)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'">'+t+'</text>';
const line=(x,y,X,Y,color=rule,width=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="'+width+'"/>';
const svg=(w,h,html,title)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+title+'">'+html+'</svg>';
// Diagrams illustrate the architecture. Only the data plots below use experiment arrays.
const circle=(x,y,r,fill='none',stroke=ink,sw=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const pen=(d,c=blue,w=1.6)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const dialAt=(x,y,a,r=14,c=blue)=>circle(x,y,r,'#faf9f5',c,1.6)+line(x,y,x+(r-3)*Math.cos(a),y+(r-3)*Math.sin(a),c,2)+circle(x,y,1.5,c,c);
function historyArt(){
 let z=pen('M48 80 L112 28 L183 71 L48 80',ink,1.3)+pen('M48 80 Q110 123 183 71',orange,1.2);
 for(const [x,y,a] of [[48,80,.5],[112,28,-1.7],[183,71,2.9]])z+=dialAt(x,y,a,20);
 $('#gaugeArt').innerHTML=svg(230,120,z,'Three distinct local frames linked by transport');
 z='';for(let j=0;j<4;j++)z+='<ellipse cx="115" cy="60" rx="'+(41+j*14)+'" ry="'+(12+j*8)+'" transform="rotate(-18 115 60)" stroke="'+blue+'" stroke-width="1.25" fill="none" opacity="'+(.25+j*.2)+'"/>';
 for(let k=0;k<8;k++){let a=k*.38,x=83*Math.cos(a),y=36*Math.sin(a);z+=circle(115+x*.951+.309*y,60-x*.309+y*.951,1.8+k*.49,k===7?orange:blue,'none')}
 $('#orbitArt').innerHTML=svg(230,120,z,'Several energy orbits and a sampled trajectory');
 z='';for(let i=0;i<19;i++){let d='';for(let j=0;j<60;j++){let v=j/59;d+=(j?'L':'M')+(v*177+5+2.25*i)+' '+(46+3*i-37*Math.sin(6*v-i*.13)*Math.exp(-Math.pow(v-.47,2)*8))}z+=pen(d,i===8?orange:blue,i===8?2:1)}
 $('#fieldArt').innerHTML=svg(230,120,z,'A field spread across neighbouring sites');
}
historyArt();
const on=(a,fn)=>document.querySelectorAll('['+a+']').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('['+a+']').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));fn(+button.getAttribute(a))}));
const hand=$('#hand');
on('data-seek',sec=>{hand.currentTime=sec;hand.play().catch(()=>{})});
function markChapter(){const n=Array.from(document.querySelectorAll('[data-seek]'));const i=n.filter(b=>+b.dataset.seek<=hand.currentTime).length-1;n.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))}
hand.addEventListener('timeupdate',markChapter);markChapter();
// A deterministic spanning tree. With one net unit of input and output and
// no leakage, conservation gives unit flow on the unique path, zero elsewhere.
function tree(){
 let n=21,m=13,p=[-1],s=768;
 for(let i=1;i<n*m;i++){
   s=(48271*s)%2147483647;
   p.push(i<n?i-1:i%n===0?i-n:i-(s%2?n:1))
 }
 return {p,n,m};
}
const maze=tree();
function showMaze(j){
 const {p,n,m}=maze,start=6*n,ends=[2*n-1,8*n-1,n*m-1],end=ends[j],pos=i=>[40+i%n*20,24+20*Math.floor(i/n)];
 function chain(i){let a=[];while(i>=0){a.push(i);i=p[i]}return a}
 const A=chain(start),B=chain(end);while(A.length&&B.length&&A.at(-1)===B.at(-1)&&A.at(-2)===B.at(-2)){A.pop();B.pop()}
 const route=[...A,...B.slice(0,-1).reverse()];
 let z='<g stroke-linecap="round">';
 for(const [c,w] of [['#c6d1d2',14],['#fffefa',11]])p.forEach((v,i)=>{if(v>=0)z+=line(...pos(i),...pos(v),c,w)});
 const path=route.map((k,i)=>(i?'L':'M')+pos(k).join(' ')).join('');
 z+=pen(path,blue,6)+'</g>';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)z+='<path d="'+path+'" stroke="#bce2ef" fill="none" stroke-width="2.2" stroke-dasharray="4 12"><animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1.3s" repeatCount="indefinite"/></path>';
 z+=circle(...pos(start),8,teal,'white',2)+text(22,pos(start)[1]+5,'In','end',teal,16);
 ends.forEach((v,i)=>{z+=circle(...pos(v),8,i===j?orange:'white',i===j?'white':ink,2)+text(460,pos(v)[1]+6,'ABC'[i],'start',i===j?orange:ink,18)});
 $('#maze').innerHTML=svg(483,290,z,'A branching maze. The blue route carries current from the left to terminal '+'ABC'[j]);
 $('#route').textContent='The route to '+'ABC'[j]+' carries current through '+(route.length-1)+' links. All other branches carry zero current at equilibrium.';
}
showMaze(0);on('data-exit',showMaze);
function circuit(stage){
 const narrow=$('#pathway').clientWidth<540,pts=narrow?[[38,68],[165,68],[292,68]]:[[92,101],[400,101],[708,101]],names=['Touch','Timing','Motor'];
 const note=['Fingertip forces activate sensory cells. Their spikes reach other populations at different points in each local cycle.','Each cell combines excitation with inhibition. Its group clock changes how strongly it receives input and when it may fire.','Spikes from competing motor populations set a command. The hand moves, changing the pressure that the sensors will report next.','Recent motor and pressure spikes leave local traces. If the store can pay for a change, the connection can retain a new timing offset.'];
 let z='',r=narrow?28:40,cy=pts[0][1],cx=pts[1][0],gap=narrow?127:308,lineY=narrow?153:218;
 let color=stage===3?orange:ink;
 z+=pen('M'+(cx+gap)+' '+(cy+r)+' V'+lineY+' H'+(cx-gap)+' V'+(cy+r+3)+' l-5 7 m5 -7 l5 7',stage===0?teal:'#8294a0',1.55)
 +text(cx,lineY-7,'Pressure changes','middle',stage===0?teal:ink,narrow?13:17);
 for(let i=0;i<2;i++){
  const [x,y]=pts[i],c=stage===i+1?orange:'#8294a0',e=pts[i+1][0]-r-5;
  z+=line(x+r+2,y,e,y,c,2)+pen('M'+(e-6)+' '+(y-5)+' l6 5 -6 5',c,2)
 }
 z+=pen('M'+(cx+gap-r*.95)+' '+(cy+r*.75)+' Q'+(cx+gap*.5)+' '+(cy+2.6*r)+' '+(cx-gap+r*.95)+' '+(cy+r*.75),color,1.3);
 const edgeX=cx+gap*.5;
 z+=line(edgeX,cy+r*1.39,edgeX,cy+16,color,1.6)+dialAt(edgeX,cy,stage===3?3.5:2,13,color)+text(edgeX,cy-24,'Offset','middle',color,narrow?12:17);
 pts.forEach(([x,y],i)=>{let c=i===stage?orange:blue;
 z+=text(x,y-r-15,names[i],'middle',c,narrow?14:20);
 z+=circle(x,y,r,i===stage?'#fbe7d8':'#faf9f5',c,1.6);
 for(let k=0;k<8;k++)z+=circle(x+r*.71*Math.cos(k*tau/8),y+r*.71*Math.sin(k*tau/8),r*.087,k%3===0?c:'#faf9f5',c,1.1);
 z+=dialAt(x,y,i*2.7+.3,.385*r,c)
 });
 $('#pathway').innerHTML=svg(narrow?330:800,narrow?170:238,z,'Touch and motor activity influence a stored timing offset on a connection');
 $('#explain').textContent=note[stage];
}

let stage=0;on('data-stage',n=>{stage=n;circuit(n)});circuit(0);
let grid=2;
function compare(step){
 grid=step;if(!$('#holds').clientWidth)return;
 const a=data.recall.filter(r=>r.exercise==='edc'&&r.t===step);
 const duration=m=>{const [key,start,end]=a.find(r=>r.mode===m).events.split(' ')[2].split('/').map(Number);return end-start};
 const w=$('#holds').clientWidth,h=175,small=w<525;
 const x=t=>8+(w-20)*t/1000;
 let z='<rect x="'+x(650)+'" width="'+(x(950)-x(650))+'" y="0" height="141" fill="#d4e5e0"/>'+line(x(800),0,x(800),141,teal,1.4);
 for(const t of small?[0,400,800,1000]:[0,200,400,600,800,1000])z+=text(x(t),163,t+'',t===0?'start':t===1000?'end':'middle',ink,12);
 const prior=duration('frozen'),active=duration('active');
 for(const [v,y,c,l] of [[prior,45,ink,'Prior settings'],[active,114,blue,'After practice']]){
 z+=text(x(0),y-17,l,'start',c,14)+line(x(0),y,x(v),y,c,21)+text(x(v)-6,y+4,v+' ms','end','#ffffff',small?11:14)}
 $('#holds').innerHTML=svg(w,h,z,'C hold with prior settings '+prior+' milliseconds, after practice '+active+' milliseconds');
 $('#holdNote').textContent='The new settings extended C by '+(active-prior)+' ms, bringing it inside the shaded target range.';
}
on('data-grid',compare);compare(2);

function dial(){
 const d=+$('#phase').value,open=Math.min(d,360-d)<=.2711889838989454*180;
 $('#deg').textContent=d+'°';
 $('#dials').innerHTML=['Original','Relabel','Shift timing'].map((name,i)=>{
 const hand=i?-d:0,mark=i===1?-d:0,ok=i!==2||open;
 let z='<g transform="translate(105 105)"><circle r="82" fill="#fafbf8" stroke="#b8c5c6"/>';
 for(let a=0;a<60;a++)z+='<g transform="rotate('+a*6+')">'+line(0,-79,0,a%5===0?-68:-74,a%5===0?ink:rule)+'</g>';
 z+='<g transform="rotate('+mark+')"><path d="M -54 -61.7 A 82 82 0 0 0 -54 61.7" fill="none" stroke="'+teal+'" stroke-width="8"/></g><g transform="rotate('+hand+')">'+line(0,0,-74,0,ok?blue:orange,4)+'<circle cx="-74" r="6" fill="'+(ok?blue:orange)+'"/></g><circle r="6" fill="#172838"/></g>';
 return '<div class="dial"><h3>'+name+'</h3>'+svg(210,210,z,name+' clock')+'<p style="color:'+(ok?teal:orange)+'">'+(ok?'OPEN':'CLOSED')+' · '+((180-hand+mark)%360)+'°</p></div>'}).join('');
 $('#verdict').textContent=open?'All three gates are open. The physical shift stays within the firing window.':'Only the physically shifted gate closes. The clock and window moved together in the middle dial, so its cell is still eligible to fire.';
}
$('#phase').oninput=dial;$('#reset').onclick=()=>{$('#phase').value=90;dial()};dial();
const rows=data.commands.slice().sort((a,b)=>a.device-b.device||a.wiring-b.wiring||a.source_ms-b.source_ms);
$('.bars').innerHTML=[['passive','Relabel clocks'],['shift','Shift local timing'],['cut','Shift after disconnection']].map(([k,label])=>{
 let n=rows.reduce((s,r)=>s+r[k+'_changed'],0);return '<div><span>'+label+'</span><div class="track"><div style="width:'+100*n/304+'%"></div></div><strong>'+n+' / 304</strong></div>'}).join('');
function scatter(){
 if(!$('#scatter').clientWidth)return;let w=$('#scatter').clientWidth,h=w<580?233:277,left=48,dx=(w-left-8)/19,z='',chosen=+$('#history').value;
 const sy=y=>19+(h-62)*(.052-y)/.013;
 for(let v of [.04,.043,.046,.049,.052])z+=text(left-8,sy(v)+4,v.toFixed(3),'end',ink,11)+line(left,sy(v),w-3,sy(v));
 rows.forEach((r,i)=>{
 let x=left+(Math.floor(i/4)+.5+(i%4-1.5)*.19)*dx,y=sy(r.shift_cmd),c=r.wiring===496?blue:orange,sz=w<580?2.25:4.2;
 if(i%4===0&&(w>580||i%12===0))z+=text(left+(i/4+.5)*dx,h-21,r.device,'middle',ink,11);
 if(i===chosen)z+='<circle cx="'+x+'" cy="'+y+'" r="9" stroke="'+c+'" fill="none"/>';
 z+='<g data-row="'+i+'" style="cursor:pointer" fill="'+c+'"><title>Device '+r.device+', '+r.wiring+' / '+r.source_ms+' ms, '+r.shift_cmd.toFixed(5)+'</title>'+(r.source_ms===2?'<circle cx="'+x+'" cy="'+y+'" r="'+sz+'"/>':'<rect x="'+(x-sz)+'" y="'+(y-sz)+'" width="'+(sz*2)+'" height="'+(sz*2)+'"/>')+'</g>'});
 z+=text((w+left)/2,h-1,'Device ID','middle',ink,11);$('#scatter').innerHTML=svg(w,h,z,'Peak change in normalized command per history');
 const c=rows[chosen];$('#selection').textContent='ID '+c.device+' · '+c.wiring+' / '+c.source_ms+' ms · Δ '+c.shift_cmd.toFixed(5);
}
$('#scatter').onclick=e=>{let g=e.target.closest('[data-row]');if(g){$('#history').value=g.dataset.row;scatter()}};
$('#history').oninput=scatter;
function budget(){
 const e=+$('#store').value/100,d=Math.max(0,Math.min(.4,(e-.05)*(1+.4*(e+.05)))),heat=d+.4*(1-Math.cos(d));
 $('#reserve').textContent=e.toFixed(2);$('#debit').style.width=250*d+'%';
 $('#write').textContent=d===0?'At the reserve floor the connection stays fixed.':(d===.4?'The full change fits.':'The store limits the change.')+' The angle moves by '+d.toFixed(3)+' radians and releases '+heat.toFixed(3)+' units of heat.';
}
$('#store').oninput=budget;budget();
const film=$('#film'),slider=$('#scrub'),colors=[blue,teal,orange];
function traces(){
 if(!$('#series').clientWidth)return;
 const w=$('#series').clientWidth,h=178,x=t=>35+(w-49)*t/4000,y=v=>h-29-v*(h-48);let z='';
 for(let v of [0,.5,1])z+=text(26,y(v)+4,v,'end',ink,11)+line(35,y(v),w-14,y(v));
 for(let s=0;s<5;s++)z+=text(x(1000*s),h-9,s+'s','middle',ink,11);
 colors.forEach((c,i)=>{
 let d='M35 '+y(0);for(let r of data.practice)d+='H'+x(r.ms)+'V'+y(r['site'+(i+5)]);
 z+='<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="2"/>'});
 z+='<g id="pointer">'+line(0,8,0,h-28,ink,1.4)+'</g>';$('#series').innerHTML=svg(w,h,z,'Three learned connection angles in radians');
 update(film.currentTime);
}
function update(sec){
 const t=Math.min(4000,Math.round(sec*1000)),r=data.practice[Math.floor(t/50)];
 $('#time').textContent=(t/1000).toFixed(2)+' s';slider.value=t;
 $('#pointer')?.setAttribute('transform','translate('+(35+($('#series').clientWidth-49)*t/4000)+' 0)');
 $('#angles').innerHTML=colors.map((c,i)=>'<span style="color:'+c+'">'+['Index','Middle','Ring'][i]+' '+r['site'+(i+5)].toFixed(2)+'</span>').join('');
}
function tick(){update(film.currentTime);if(!film.paused&&!film.ended)requestAnimationFrame(tick)}
film.onplay=tick;film.onseeked=film.onended=()=>update(film.currentTime);slider.oninput=()=>{film.pause();film.currentTime=+slider.value/1000;update(+slider.value/1000)};
$('#replay').onclick=()=>{film.currentTime=0;film.play()};
let mode='development';
function timing(){
 if(!$('#times').clientWidth)return;const w=$('#times').clientWidth,h=249,x=t=>80+(w-98)*(t-1280)/975;
 let z='<rect x="'+x(1300)+'" y="6" width="'+(x(1600)-x(1300))+'" height="202" fill="#dbece8"/>'+line(x(1450),6,x(1450),208,teal);
 for(let v of (w<360?[1300,1600,2200]:[1300,1600,1900,2200]))z+=text(x(v),230,v,'middle',ink,11)+line(x(v),6,x(v),208);
 ['active','frozen','inactive','common','moved'].forEach((m,i)=>{
 let y=28+40*i;z+=text(78,y+4,['Acquired','Prior','Read off','Uniform','Relocated'][i],'end',ink,12);
 for(let dt of [2,5]){let r=data[mode].find(t=>t.mode===m&&t.t===dt),[,start,end]=r.events.split(' ')[1].split('/').map(Number),color=dt===2?blue:orange,Y=y+(dt===2?-5:5);
 z+='<g><title>'+start+'–'+end+' ms · '+(end-start)+' ms hold</title>'+line(x(start),Y,x(end),Y,color,3)+'<circle r="4" cx="'+x(start)+'" cy="'+Y+'" fill="'+color+'"/></g>'}});
 $('#times').innerHTML=svg(w,h,z,'C onset and duration, milliseconds after start');
 $('#interpret').textContent=mode==='development'?'The acquired setting brought C forward by 172 and 175 ms relative to the prior. Uniform and relocated settings also passed.':'With the new reset, the acquired setting held C for 108 and 110 ms longer than the prior. None of the settings passed the contact checks.';
}
document.querySelectorAll('[data-case]').forEach(el=>el.onclick=()=>{mode=el.dataset.case;document.querySelectorAll('[data-case]').forEach(x=>x.setAttribute('aria-pressed',x===el));timing()});
function render(){landscape(clock);scatter();traces();timing();circuit(stage);compare(grid)}
document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open){scatter();timing();traces();compare(grid)}
 else{el.querySelectorAll('video').forEach(v=>v.pause())}}));
window.addEventListener('resize',render);render();
if(publication.arxiv){
 $('#status').textContent='Version 0.6 · The analysis package covers the reported measurements. Simulator code, learned settings and raw trajectories remain private.';
 for(let [key,caption] of [['arxiv','arXiv']])if(publication[key]){const a=document.createElement('a');a.textContent=caption+' ↗';a.href=publication[key];$('#downloads').prepend(a);const copy=a.cloneNode(true);$('.actions').append(copy)}
}

// The recording includes 250 ms of settling before the first active packet.
const fingers=['thumb','index','middle','ring','little'];
let touchMode=0,moveMode=0,handFrame=0;
function touchChart(){
 const box=$('#touchPlot'), w=box.clientWidth;
 if(!w)return;
 const skip=58, right=35, stride=w>380?41:35, h=stride*5+4, x=ms=>skip+(w-skip-right)*(ms+250)/30000;
 const trace=data.fingertips,col=touchMode?'_spikes':'_N',upper=touchMode?Math.max(...trace.map(r=>Math.max(...fingers.map(k=>r[k+col])))):1.25;
 let z='';
 fingers.forEach((k,i)=>{
  const y=2+stride*(i+1)-4, c=touchMode?orange:blue;
  z+=text(0,y-8,['Thumb','Index','Middle','Ring','Little'][i],'start',ink,12);
  z+=line(skip,y,w-right,y);
  let d='M'+x(0)+' '+y;
  trace.forEach(r=>{d+='L'+x(r.ms).toFixed(2)+' '+(y-r[k+col]*(stride-6)/upper).toFixed(2)});
  z+=pen(d,c,1.15)+'<text id="sense'+i+'" x="'+w+'" y="'+(y-8)+'" text-anchor="end" fill="'+c+'" font-size="11.5" font-family="monospace"></text>';
 });
 z+='<g id="fingerTime">'+line(0,0,0,h-4,ink,1.15)+'</g>';
 box.innerHTML=svg(w,h,z,touchMode?'Spikes per 50 millisecond packet in each tactile group':'Five measured fingertip force magnitudes in newtons');
 $('#touchScale').textContent=touchMode?'Spikes per 50 ms':'Force magnitude · N';
 syncTouch();
}
function syncTouch(){
 const sec=Math.min(30,hand.currentTime),ms=sec*1000-250;
 const row=data.fingertips[Math.min(data.fingertips.length-1,Math.floor(ms/50))];
 const w=$('#touchPlot').clientWidth;
 const pin=$('#fingerTime');if(!pin)return;
 pin.setAttribute('transform','translate('+(58+(w-93)*sec/30)+' 0)');
 fingers.forEach((k,i)=>{$('#sense'+i).textContent=row?row[k+(touchMode?'_spikes':'_N')].toFixed(touchMode?0:2):'–'});
 $('#handTime').textContent=sec.toFixed(2)+' s';
}
function followHand(){handFrame=0;syncTouch();if(!hand.paused&&!hand.ended)handFrame=requestAnimationFrame(followHand)}
hand.addEventListener('play',()=>{if(!handFrame)followHand()});
['seeked','timeupdate','pause','ended'].forEach(event=>hand.addEventListener(event,syncTouch));
document.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>{for(const other of document.querySelectorAll('video'))if(other!==v)other.pause()}));
$('#priorFilm').addEventListener('toggle',e=>{if(!e.target.open)$('#earlier').pause()});
on('data-touch',k=>{touchMode=k;touchChart()});
function offsets(){
 const box=$('#shiftPlot'),w=box.clientWidth,small=w<465,h=small?202:241;
 if(!w)return;
 const title=moveMode?'Bulb displacement error (mm)':'Palm displacement error (mm)';
 const tag=moveMode?'socket':'bulb',mx=moveMode?22:4,my=moveMode?50:5;
 const left=30, x=t=>left+(w-left-12)*t/(mx*1000),y=v=>h-26-(h-64)*v/my;
 let z=text(0,13,title,'start',ink,12);
 for(let i=0;i<=5;i++){
  const v=i*my/5;z+=text(left-9,y(v)+4,v,'end',ink,11)+line(left,y(v),w-10,y(v))
 }
 for(let a of (moveMode?[0,5,10,15,20]:[0,1,2,3,4]))z+=text(x(a*1000),h-6,a,'middle',ink,12);
 for(let grid of [2,5]){
  const list=data.response.filter(r=>r.grid_ms===grid&&r.moved===tag), end=list.at(-1), c=grid===2?blue:orange;
  const d=list.map((r,j)=>(j?'L':'M')+x(r.ms).toFixed(2)+' '+y(r.error_mm).toFixed(2)).join('');
  z+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+(grid===2?2.45:1.9)+'" stroke-dasharray="'+(grid===2?'none':'6 5')+'" fill="none"/>';
  z+=circle(x(end.ms),y(end.error_mm),3.7,c,'#fff',1.2)
 }
 box.innerHTML=svg(w,h,z,title+' for the same controller at 2 and 5 ms integration steps');
 $('#adjust').textContent=moveMode?'We moved the socket 33.85 mm. The pickup shifted less than 0.1 mm. The hand redirected the bulb during the carry, following the socket shift to within 2.60 and 3.71 mm before contact.':'We moved the bulb 4.91 mm. The palm shifted about 4.4 mm towards it before the fingers touched anything. The two curves almost coincide.';
}
on('data-move',n=>{moveMode=n;offsets()});
window.addEventListener('resize',()=>{touchChart();offsets()});
touchChart();offsets();
$('#displacement-record').addEventListener('toggle',offsets);


// Adjustable analytic illustrations. Only the earlier figures load recordings.
function relation(){
 const a=Number($('#mismatch').value), x=v=>184+v*0.81, y=v=>140-58*v;
 const energy=v=>1-Math.cos(v*Math.PI/180), drive=v=>Math.sin(v*Math.PI/180);
 let g='';
 for(const value of [-1,0,1,2])g+=line(38,y(value),330,y(value),rule)+text(24,y(value)+4,value,'end');
 for(const degree of [-180,-90,0,90,180])g+=text(x(degree),218,degree+'°','middle');
 for(const [fn,c] of [[energy,blue],[drive,orange]]){
   const pts=Array.from({length:181},(_,i)=>[x(2*i-180),y(fn(2*i-180))]);
   g+=pen('M'+pts.map(pt=>pt.join(' ')).join(' L'),c,2);
 }
 g+=line(x(a),15,x(a),202,ink,.8);
 for(const [fn,c] of [[energy,blue],[drive,orange]])g+=circle(x(a),y(fn(a)),4,c,'white');
 $('#lawAngle').textContent=a+'°';
 $('#lawGraph').innerHTML=svg(357,228,g,'Potential and signed drive at '+a+' degrees');
 $('#cost').textContent='Energy '+energy(a).toFixed(2);
 $('#pull').textContent='Drive '+drive(a).toFixed(2);
}
function paths(){
 const a=+$('#turn').value, b=+$('#relabel').value, r=Math.PI/180;
 $('#turnValue').textContent=a+'°';$('#relValue').textContent=b+'°';
 const ab=(a+b)*r,bc=-b*r, d=ab+bc;
 const P=Math.cos(d/2)**2;
 let z=pen('M36 122L164 44L296 122',blue,2)+pen('M36 122L164 200L296 122',teal,2);
 z+=dialAt(36,122,0,22,ink)+dialAt(164,44,-ab,24,blue)+dialAt(164,200,0,24,teal);
 z+=text(78,66,(a+b)+'°','middle',blue,14)+text(248,66,(-b)+'°','middle',blue,14)+text(81,192,'0°','middle',teal,14)+text(250,192,'0°','middle',teal,14);
 z+=text(36,162,'Input','middle')+text(296,174,'Output','middle')+text(164,12,'Relay P','middle')+text(164,243,'Relay Q','middle');
 z+=circle(296,122,36,'#faf9f5',rule)+line(296,122,326,122,teal,1.8)+line(296,122,296+30*Math.cos(d),122-30*Math.sin(d),blue,1.8);
 const u=296+15*(1+Math.cos(d)),v=122-15*Math.sin(d);
 z+=line(296,122,u,v,orange,3)+circle(u,v,3,orange,orange);
 z+=text(164,117,'Relative phase','middle',ink,12)+text(164,140,a+'°','middle',orange,18);
 $('#dual').innerHTML=svg(350,255,z,'Two paths. The upper offsets sum to '+a+' degrees, the lower to zero.');
 $('#power').textContent=(100*P).toFixed(1)+'%';
}
$('#mismatch').addEventListener('input',relation);
for(const id of ['#turn','#relabel'])$(id).addEventListener('input',paths);
paths();relation();


// A direct link to a chart opens only the supplementary material it needs.
function revealFigure(){
 const node=document.getElementById(location.hash.slice(1));
 if(!node)return;
 let inside=false;
 for(let p=node;p;p=p.parentElement){
   if(p.tagName==='DETAILS'){p.open=true;inside=true}
 }
 if(inside)requestAnimationFrame(()=>{
    render();
    node.scrollIntoView({block:'start',behavior:'instant'});
 });
}
window.addEventListener('hashchange',revealFigure);
revealFigure();
