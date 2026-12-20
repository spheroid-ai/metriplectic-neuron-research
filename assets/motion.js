// Orthographic drawings from the logged poses. Frames interpolate in screen space only.
(() => {
  const box = document.getElementById('comparison');
  const get = id => box.querySelector('#' + id);
  const samples = new Map();
  for (const r of data.motion) {
    if (!samples.has(r.scene)) samples.set(r.scene, []);
    samples.get(r.scene).push({
      ms:r.ms, points:Array.from({length:24}, (_,i) => [r['x'+i],r['y'+i]]),
      force:Array.from({length:5}, (_,i) => r['f'+i])
    });
  }
  const names = {A:'Original', B:'Socket moved', C:'Bulb also moved', D:'Live feedback', R:'Old commands'};
  const colours = {A:'#455e77', B:'#174e94', C:'#0e7065', D:'#0e7065', R:'#974125'};
  const chapters = [
    {t:3850, pair:'BC', note:'B → C · We moved the bulb 4.91 mm. Before contact, the palm had shifted 4.40 mm.'},
    {t:21802, pair:'AB', note:'A → B · Moving just the socket by 33.85 mm changed the pickup by less than 0.1 mm. Before contact, the bulb’s shift matched the socket shift to within 2.60 mm.'},
    {t:23786, pair:'DR', note:'Same layout and noise in both runs. The old commands hit the overlap limit before grasp. The live controller reached the opening.'}
  ];
  const range = get('poseTime'), play = get('posePlay');
  let section = -1, time = 0, panels, frame = 0, previous = 0;
  function paint({key, canvas, status}, t) {
    const rows = samples.get(key);
    const stopped = key === 'R' && t >= 3932;
    const i = rows.findLastIndex(r => r.ms <= t);
    const a = rows[i], b = rows[i+1] || a;
    const f = b === a ? 0 : (t-a.ms)/(b.ms-a.ms);
    const pts = a.points.map((p,j) => p.map((v,k) => v+f*(b.points[j][k]-v)));
    const ctx = canvas.getContext('2d'), colour = colours[key];
    ctx.setTransform(2,0,0,-2,400,620);
    ctx.clearRect(-200,-20,400,330);
    ctx.lineJoin = ctx.lineCap = 'round';
    function path(nodes, stroke, weight, fill) {
      ctx.beginPath();
      nodes.forEach(([x,y],j) => j ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
      if (fill) {ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
      ctx.strokeStyle=stroke;ctx.lineWidth=weight;ctx.stroke();
    }
    function dot([x,y], radius, fill) {
      ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    }
    const [sx,sy]=pts[23], base=pts[21], top=pts[22];
    for (let x=-180;x<=180;x+=30) for(let y=0;y<310;y+=30)dot([x,y],.95,'#d7e0e1');
    const slate='#80959e';
    path([[sx-43,sy-104],[sx+43,sy-104]],slate,7);
    path([[sx,sy-103],[sx,sy-23]],slate,10);
    path([[sx-16,sy],[sx-16,sy-21],[sx+16,sy-21],[sx+16,sy]],slate,5,'#e1e9e9');
    // Guide at each socket mouth. Trail follows the base, never a commanded path.
    ctx.setLineDash([4,6]);
    path([[sx,sy],[sx,sy+60]],slate,1.8);
    ctx.setLineDash([]);
    path([...rows.slice(0,i+1).map(r=>r.points[21]),base],'#b64b24',2.8);
    dot(rows[0].points[21],4,'#b64b24');
    const axis=u=>base.map((v,k)=>v+u*(top[k]-v));
    path([base,axis(.52)],'#9b6835',17);
    path([axis(.44),top],'#d79e55',49);
    path([axis(.45),top],'#ffdf9a',44);
    dot(base,4,'#b64b24');
    const wrist=pts[0];
    path([wrist,pts[1],pts[5],pts[9],pts[13],pts[17]],colour,5,colour+'28');
    dot(wrist,12,colour);
    dot(wrist,5,'white');
    for (const k of [1,4,3,2,0]) {
      const first=1+4*k, finger=pts.slice(first,first+4);
      path(finger,'#fcfcf7',14);
      path(finger,colour,10);
      for(const p of finger.slice(0,3)){dot(p,7,colour);dot(p,3,'#f3f8f6')}
      const force=a.force[k], end=finger[3];
      dot(end,7,colour);
      dot(end,4,'white');
      if(force>.02)dot(end,Math.min(11,2+5*Math.sqrt(force)),'#eb7033');
    }
    status.textContent=stopped?'Stopped · 3.932 s':
      key==='D' && t>=23786 ? 'At the opening' :
      'Max pad · '+Math.max(...a.force).toFixed(2)+' N';
    status.classList.toggle('halt',stopped);
  }
  // A fixed comparison at the specified pre-contact sample, independent of the scrubber.
  function shift(n) {
    const inset=get('poseDelta');
    inset.hidden=n===2;
    if(n===2)return;
    const target=n?'socket':'bulb', part=n?'base':'palm';
    const c=data.contrasts.find(r=>r.grid_ms===2 && r.moved===target);
    const trial=k=>data.bulb.find(r=>r.grid_ms===2 && r.mode==='live' && r.layout===k);
    const delta=['x','y'].map(k=>trial(c.next)[target+'_'+k]-trial(c.prior)[target+'_'+k]);
    const measured=[c[part+'_x'],c[part+'_y']];
    const factor=92/Math.hypot(...delta), centre=[79,42];
    const start=centre.map((v,i)=>v+(i?1:-1)*factor*delta[i]/2);
    function end(vec){return vec.map((v,i)=>start[i]+(i?-1:1)*factor*v)}
    const [x0,y0]=start,[tx,ty]=end(delta),[x,y]=end(measured);
    const stamp=((n?c.before_socket_ms:c.measure_ms)/1000).toFixed(3);
    const size=Math.hypot(...measured).toFixed(2);
    inset.innerHTML='<svg viewBox="0 -17 158 130" role="img" aria-label="Horizontal '+part+' displacement of '+size+' millimetres at '+stamp+' seconds.">'+
      '<line x1="'+x0+'" y1="'+y0+'" x2="'+tx+'" y2="'+ty+'" stroke="#b64b24" stroke-dasharray="3 3" stroke-width="1.8"/>'+
      '<circle cx="'+tx+'" cy="'+ty+'" r="7" stroke="#b64b24" fill="none" stroke-width="1.8"/>'+
      '<path d="M'+x0+' '+y0+' L'+x+' '+y+'" stroke="#174e94" stroke-width="2.4"/>'+
      '<circle cx="'+x0+'" cy="'+y0+'" r="2.5" fill="#172a38"/>'+
      '<circle cx="'+x+'" cy="'+y+'" r="4" fill="#174e94"/>'+
      '<text font-size="12" font-family="monospace" text-anchor="middle" x="79" y="108" fill="#495e6d">'+stamp+' s</text></svg>';
  }
  function show(n) {
    if(section===n)return;
    const rebuild=(section===2)!==(n===2) || section<0;
    section=n;shift(n);
    box.querySelectorAll('[data-pose]').forEach((el,j)=>el.setAttribute('aria-pressed',j===n));
    get('poseNote').textContent=chapters[n].note;
    box.querySelector('h3').textContent=n===2?'Live feedback and command replay':'One controller, three layouts';
    const keys=n===2?'DR':'ABC';
    if(rebuild) {
      const host=get('poseRow');
      host.replaceChildren();
      panels=[...keys].map(key=>{
        const el=document.createElement('div'), label=document.createElement('strong');
        label.textContent=(n===2?'':key+' · ')+names[key];
        const canvas=document.createElement('canvas'),status=document.createElement('span');
        canvas.width=800;canvas.height=660;
        canvas.setAttribute('aria-hidden','true');
        el.append(label,canvas,status);host.append(el);
        return {key,el,canvas,status};
      });
    }
    for (const p of panels) p.el.classList.toggle('dim',!chapters[n].pair.includes(p.key));
  }
  function draw(ms) {
    time=Math.max(0,Math.min(29750,ms));
    if(section!==2)show(time<=3950?0:1);
    for(const panel of panels)paint(panel,time);
    range.value=time;get('poseClock').textContent=(time/1000).toFixed(2)+' s';
    range.setAttribute('aria-valuetext',get('poseClock').textContent);
  }
  function pause() {
    cancelAnimationFrame(frame);frame=0;previous=0;
    play.textContent=time===29750 ? 'Restart' : 'Play';
  }
  function step(now) {
    const dt=previous?Math.min(100,now-previous):0;
    previous=now;
    draw(time+2*dt);
    if(time>=29750) {
      if(section===2)return pause();
      show(2);draw(0);
    }
    frame=requestAnimationFrame(step);
  }
  play.onclick=()=>{
    if(frame)return pause();
    if(time===29750 || (time===3850 && section===0)){show(0);draw(0)}
    document.querySelectorAll('video').forEach(v=>v.pause());
    play.textContent='Pause';frame=requestAnimationFrame(step);
  };
  range.oninput=()=>{draw(+range.value);pause()};
  box.querySelectorAll('[data-pose]').forEach((el,n)=>el.onclick=()=>{
    show(n);draw(chapters[n].t);pause();
  });
  document.querySelectorAll('video').forEach(v=>v.addEventListener('play',pause));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  show(0);draw(3850);
})();
