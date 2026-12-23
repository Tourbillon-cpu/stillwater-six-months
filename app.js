(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = $('experience'), reader = $('reader'), pages = $('pages');
  const duration = 60000;
  const C = window.__COPY__;
  // Day anchors select a passage. The two clocks never interpolate between passages.
  const beats = C.beats;
  // First visible day, section title, verbatim excerpt. Section 21 unlocks by date.
  const sections = C.source.sections.map(s => [s.day, s.title, s.quote]);
  const notes = C.source.notes.map(n => [n.day, n.text]);

  const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function applyStaticCopy() {
    const setText = (sel, text) => { const el = document.querySelector(sel); if (el) el.textContent = text; };
    const setAll = (sel, arr) => { document.querySelectorAll(sel).forEach((el, i) => { if (arr[i] != null) el.textContent = arr[i]; }); };
    document.title = C.entry.metaTitle;
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = C.entry.metaDescription;
    setText('.entry-header .edition .wide', C.entry.editionWide);
    setText('.entry-header .edition .narrow', C.entry.editionNarrow);
    setText('.introduction > .eyebrow', C.entry.eyebrow);
    const printEl = document.querySelector('.introduction .print p'); if (printEl) printEl.innerHTML = C.entry.print.map(escapeHtml).join('<br>');
    setText('.premise .premise-label', C.entry.premiseLabel);
    setAll('.premise p:not(.premise-label)', C.entry.premise);
    setText('#intro-guide summary', C.entry.introGuide.summary);
    setAll('#intro-guide p', C.entry.introGuide.paragraphs);
    setText('.introduction .duration', C.entry.duration);
    const top = document.querySelectorAll('.consent .document-top span');
    if (top[0]) top[0].textContent = C.entry.consent.topLeft;
    if (top[1]) top[1].textContent = C.entry.consent.topRight;
    setText('.consent h2', C.entry.consent.heading);
    setText('.consent .document-note', C.entry.consent.note);
    document.querySelectorAll('.clauses li').forEach((li, i) => {
      const c = C.entry.consent.clauses[i]; if (!c) return;
      const p = li.querySelector('p');
      if (p) {
        let html = escapeHtml(c.text);
        if (i === 0) html = html.replace('未过医疗伦理委员会论证', '<strong>未过医疗伦理委员会论证</strong>');
        if (i === 1) html = html.replace('拿半年换六十年', '<strong>拿半年换六十年</strong>');
        if (i === 2) html = html.replace('92.1%', '<strong class="risk">92.1%</strong>').replace('脑死亡', '<strong>脑死亡</strong>');
        p.innerHTML = html;
      }
      const b = li.querySelector('.confirm'); if (b) b.innerHTML = escapeHtml(c.button) + '<span aria-hidden="true">＋</span>';
    });
    setText('#signatures legend', C.entry.consent.legend);
    const labels = document.querySelectorAll('.signature-fields label');
    if (labels[0] && labels[0].childNodes[0]) labels[0].childNodes[0].nodeValue = C.entry.consent.sonLabel;
    if (labels[1] && labels[1].childNodes[0]) labels[1].childNodes[0].nodeValue = C.entry.consent.motherLabel;
    ['son-name','mother-name'].forEach(id => { const el = $(id); if (el) el.placeholder = C.entry.consent.placeholder; });
    setText('.consent .privacy', C.entry.consent.privacy);
    const enter = document.querySelector('#enter span'); if (enter) enter.textContent = C.entry.consent.enter;
    setText('#form-status', C.entry.consent.statusInitial);
    setAll('.entry-footer span', C.entry.footer);
    setText('#hold-state', C.experience.holdStateInitial);
    setText('.hold-help', C.experience.holdHelp);
    setText('#cancellation', C.experience.cancellationInitial);
    setText('.water-footer .keys', C.experience.keyboardHint);
    const foot = document.querySelectorAll('.water-footer > span'); if (foot[2]) foot[2].textContent = C.experience.timeRule;
    const paneTitles = document.querySelectorAll('#panes .pane h2');
    if (paneTitles[0]) paneTitles[0].innerHTML = escapeHtml(C.experience.leftTitle).replace(' / ', ' <i>/</i> ');
    if (paneTitles[1]) paneTitles[1].innerHTML = escapeHtml(C.experience.rightTitle).replace(' / ', ' <i>/</i> ');
    setText('#pair .voice.wife small', C.experience.pair.wifeLabel);
    setText('#pair .voice.mother small', C.experience.pair.motherLabel);
    setText('#final .eyebrow', C.experience.final.eyebrow);
    setText('#ending-title', C.experience.final.title);
    setText('#final .exchange', C.experience.final.exchange);
    setText('#final blockquote', C.experience.final.quote);
    const acts = document.querySelectorAll('#final .actions button');
    C.experience.final.actions.forEach((a, i) => { if (acts[i]) acts[i].textContent = a; });
    document.querySelectorAll('#tabs button').forEach((b, i) => { if (C.guide.tabs[i]) b.textContent = C.guide.tabs[i]; });
    const tplHost = document.getElementById('synopsis');
    const tpl = tplHost && tplHost.content ? tplHost.content.querySelector('article') : document.querySelector('#synopsis article');
    if (tpl) {
      const kids = Array.from(tpl.children);
      const smalls = kids.filter(el => el.tagName === 'SMALL');
      if (smalls[0]) smalls[0].textContent = C.synopsis.label;
      kids.filter(el => el.tagName === 'P').forEach((p, i) => { if (C.synopsis.paragraphs[i] != null) p.textContent = C.synopsis.paragraphs[i]; });
      const bq = tpl.querySelector('blockquote'); if (bq) bq.innerHTML = escapeHtml(C.synopsis.quote).replace(/\n/g, '<br>');
      if (smalls[1]) smalls[1].textContent = C.synopsis.source;
    }
  }
  applyStaticCopy();
  const state = {phase:'entry',elapsed:0,startedAt:null,pointer:null,key:null,beat:-1,day:0};
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = p => p * p * (3 - 2 * p);
  const year = day => 17 + Math.floor(day / 3);
  const stamp = b => C.ui.stamp.replace('{day}', b.day).replace('{age}', year(b.day));
  const tabs = Array.from($('tabs').children);
  const put = (id, value) => {
    if ($(id).textContent !== String(value)) $(id).textContent = value;
  };

  let confirmed = 0;
  const confirmButtons = Array.from(document.querySelectorAll('.confirm'));
  confirmButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (index !== confirmed) return;
      button.setAttribute('aria-pressed', 'true');
      button.innerHTML = '已确认<span aria-hidden="true">✓</span>';
      button.closest('li').classList.add('confirmed');
      button.disabled = true;
      confirmed++;
      $('form-status').textContent = C.ui.confirmStatus.replace('{n}', confirmed);
      if (confirmed < 3) {
        confirmButtons[confirmed].disabled = false;
        confirmButtons[confirmed].focus({ preventScroll: true });
      } else {
        $('signatures').disabled = false;
        $('form-status').textContent = C.ui.needNames;
        $('son-name').focus();
      }
    });
  });
  function validateNames() {
    const valid = confirmed === 3 && $('son-name').value.trim() && $('mother-name').value.trim();
    $('enter').disabled = !valid;
    if (confirmed === 3) $('form-status').textContent = valid ? C.ui.ready : '请签下两个名字';
  }
  $('son-name').addEventListener('input', validateNames);
  $('mother-name').addEventListener('input', validateNames);
  $('consent-form').addEventListener('submit', event => {
    event.preventDefault();
    validateNames();
    if ($('enter').disabled) return;
    $('entry').hidden = true;
    stage.hidden = false;
    document.querySelector('meta[name="theme-color"]').content = '#102e2e';
    restart();
    requestAnimationFrame(frame);
  });

  // Reading is independent of holding. Only unlocked excerpts enter the DOM.
  let closing = false, pausedEnding = null;
  const paragraph = (tag, text, parent = pages, cls = '') => {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = cls;
    parent.append(node);
    return node;
  };
  function excerpt(n, parent, beat) {
    const [day, title, quote] = sections[n - 1];
    if (day > state.day) return;
    const item = paragraph('details','',parent);
    paragraph('summary','第 ' + n + ' 节　' + title, item);
    if (n === 21) {
      // The index shows every unlocked note. A passage opens near the relevant date.
      const unlocked = notes.filter(([d]) => d <= state.day);
      const near = beat && unlocked.filter(([d]) => Math.abs(d - beat.day) <= 3);
      const lines = near?.length ? near : unlocked.slice(beat ? -1 : 0);
      lines.forEach(([,line]) => paragraph('blockquote', line, item));
    } else {
      paragraph('blockquote',quote,item);
    }
  }
  function passage(b,parent) {
    paragraph('small', C.ui.scriptLabel.replace('{source}', b.sourceL), parent);
    paragraph('p', b.left + b.detail, parent);
    paragraph('small', (b.day === 180 ? C.ui.wardLabel : C.ui.noteLabel).replace('{source}', b.sourceR), parent);
    const original = b.sourceR === '原文' && notes.find(([day]) => day === b.day && day < 180);
    paragraph('p', original ? original[1] : b.right + b.note, parent);
  }
  function chapter(b) {
    const part = paragraph('article','');
    paragraph('small',stamp(b),part);
    paragraph('h3',b.title,part);
    paragraph('p',b.guide,part,'comment');
    passage(b,part);
    paragraph('h4',C.ui.originalExcerpt,part);
    b.refs.forEach(n => excerpt(n,part,b));
  }
  function showPage(index, selected = state.beat) {
    const b = beats[selected];
    pages.replaceChildren();
    tabs.forEach((tab,i) => tab.setAttribute('aria-pressed',String(i===index)));
    $('tabs').hidden = index > 3;
    put('reader-title', [C.ui.readerTitleSummary, C.ui.readerTitleScript][index-4] || C.ui.readerTitleDefault);
    put('reader-foot', state.phase === 'ended' ? C.ui.readerFootEnded : C.ui.readerFootCurrent.replace('{day}', state.day).replace('{age}', year(state.day)));
    if (index === 0) {
      if (selected !== state.beat) {
        const back = paragraph('button', C.ui.backToNow);
        back.onclick = () => showPage(0);
      }
      chapter(b);
    } else if (index === 1) {
      const people = C.guide.people.filter(p => p.minDay <= state.day).map(p => [p.name, p.desc]);
      people.forEach(([name,desc]) => { paragraph('h4',name); paragraph('p',desc); });
    } else if (index === 2) {
      paragraph('p',C.guide.timelineIntro);
      beats.forEach((beat,i) => {
        if (beat.day > state.day) return;
        const row = paragraph('button','',pages,'row');
        paragraph('span','第 '+beat.day+' 天',row);
        paragraph('span','约 '+year(beat.day)+' 岁',row);
        paragraph('span',beat.title,row);
        if (i===state.beat) row.setAttribute('aria-current','step');
        row.onclick = () => {showPage(0,i);pages.focus();};
      });
    } else if (index === 3) {
      paragraph('p',C.guide.originalIntro);
      sections.forEach((_,i) => excerpt(i+1,pages));
    } else if (index === 4) {
      pages.append($('synopsis').content.cloneNode(true));
    } else {
      paragraph('p',C.guide.scriptIntro);
      beats.forEach(beat => {
        const item = paragraph('article','',pages,'script-item');
        paragraph('small', stamp(beat),item);
        paragraph('h3',beat.title,item);
        passage(beat,item);
        paragraph('p',beat.guide,item,'comment');
        if (beat.day===180) paragraph('blockquote', C.source.scriptEndingQuote, item);
        beat.refs.forEach(n => excerpt(n,item,beat));
      });
      paragraph('h4','关于这池水');
      paragraph('p',C.guide.aboutWater);
    }
    if ((index===2 || index===3) && state.day<180) paragraph('small',C.guide.locked,pages,'locked');
    pages.scrollTop = 0;
    if (index===2) pages.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  }
  function openReader(index) {
    if (reader.open) return;
    release();
    if (state.phase==='ended') pausedEnding=performance.now();
    showPage(index);
    reader.showModal();
    // Force the off-screen position to be painted before starting the slide.
    reader.getBoundingClientRect();
    reader.classList.add('visible');
  }
  function closeReader() {
    if (closing || !reader.open) return;
    closing = true;
    reader.classList.remove('visible');
    setTimeout(() => {
      if (pausedEnding!==null) state.endedAt += performance.now()-pausedEnding;
      pausedEnding=null;
      reader.close();
      closing=false;
      if (state.phase!=='ended') stage.focus({preventScroll:true});
    }, reduced.matches ? 0 : 300);
  }
  $('guide-open').onclick = () => openReader(0);
  $('summary').onclick = () => openReader(4);
  $('script').onclick = () => openReader(5);
  tabs.forEach((tab,i) => tab.onclick=()=>showPage(i));
  $('close').onclick = closeReader;
  reader.addEventListener('cancel',e=>{ e.preventDefault(); closeReader(); });
  reader.addEventListener('click',e=>{
    if (e.target===reader && e.clientX < reader.getBoundingClientRect().left) closeReader();
  });

  function restart() {
    Object.assign(state,{phase:'ready', elapsed:0, startedAt:null, beat:-1, pointer:null,key:null});
    stage.className='';
    $('pair').hidden=$('final').hidden=true;
    $('panes').hidden=false;
    $('final').scrollTop=0;
    put('hold-state',C.experience.holdStateInitial);
    put('cancellation',C.experience.cancellationInitial);
    render(0);
    resizeWater();
    stage.focus({preventScroll:true});
  }
  $('restart').onclick = restart;

  const style = stage.style;
  function split(first) {
    style.setProperty('--first', first+'%');
  }
  function render(ms) {
    const day = Math.floor(ms * 3 / 1000);
    const age = 17 + Math.floor(ms / 1000);
    state.day = day;
    const p = ms/duration, curve = .32*p + .68*smooth(p);
    split(reduced.matches ? 50 : 72 - 34*curve);
    style.setProperty('--light',curve);
    put('age',age);
    put('day',day);
    put('elapsed',(Math.floor(ms/100)/10).toFixed(1).padStart(4,'0'));
    $('progress').style.transform='scaleX('+p+')';
    const idx=beats.findIndex(b=>b.day>day);
    const next=(idx<0 ? beats.length : idx)-1;
    if (next === state.beat) return;
    const b=beats[next];
    document.querySelectorAll('.words').forEach((box,i)=>{
      const animate = state.phase==='holding' && !reduced.matches;
      const previous = animate && box.cloneNode(true);
      box.querySelector('p').textContent = i ? b.right : b.left;
      box.querySelector('small').textContent = i ? b.note : b.detail;
      if (animate) {
        previous.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
        previous.className='leaving';
        previous.setAttribute('aria-hidden','true');
        box.after(previous);
        previous.animate([{opacity:1},{opacity:0,transform:'translateY(-5px)'}],150).onfinish=()=>previous.remove();
        box.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:245,delay:90,fill:'backwards',easing:'ease-out'});
      }
    });
    state.beat=next;
  }
  function advance(now) {
    if (state.startedAt===null) return;
    const ms = Math.min(duration,state.elapsed + Math.max(0,now-state.startedAt));
    if (ms===duration) finish(now);
    else render(ms);
  }
  function start() {
    if (state.phase==='ended'||reader.open||state.startedAt!==null) return;
    state.startedAt=performance.now();
    state.phase='holding';
    stage.classList.add('holding');
    put('hold-state',C.ui.holdHolding);
    put('cancellation',C.ui.cancellationHolding);
    settle(state.startedAt);
  }
  function clearInput() {
    const id=state.pointer;
    state.pointer=state.key=null;
    if (id!==null && stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
  }
  function release(e) {
    clearInput();
    if (state.startedAt===null) return;
    const now=performance.now();
    state.elapsed=Math.min(duration,state.elapsed+now-state.startedAt);
    state.startedAt=null;
    if (state.elapsed===duration) return finish(now);
    state.phase='paused';
    stage.classList.remove('holding');
    render(state.elapsed);
    stage.querySelectorAll('.leaving').forEach(el=>el.remove());
    stage.querySelectorAll('.words').forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
    put('hold-state',C.ui.holdPaused);
    put('cancellation',C.ui.cancellationPaused);
    ripple(now,e);
  }
  stage.addEventListener('pointerdown', e=>{
    if (reader.open || state.phase==='ended' || e.target.closest('button:not(#hold)') ||
        e.button!==0 || state.startedAt!==null) return;
    e.preventDefault();
    stage.focus({preventScroll:true});
    state.pointer=e.pointerId;
    stage.setPointerCapture(e.pointerId);
    start();
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture','pointermove']) {
    stage.addEventListener(type,e=>{
      if (e.pointerId!==state.pointer) return;
      if (type!=='pointermove' || e.clientX<0 || e.clientY<0 || e.clientX>=innerWidth || e.clientY>=innerHeight) release(e);
    });
  }
  stage.addEventListener('contextmenu',e=>{ if(state.phase!=='ended') e.preventDefault(); });
  stage.addEventListener('keydown', e=>{
    if (reader.open || state.phase==='ended' || e.target.closest('button:not(#hold)')) return;
    if (!['Space','Enter'].includes(e.code)) return;
    e.preventDefault();
    if (e.repeat || state.startedAt!==null) return;
    state.key=e.code;
    start();
  });
  window.addEventListener('keyup', e=>{ if(e.code===state.key) release(); });
  window.addEventListener('blur',()=>release());
  window.addEventListener('pagehide',()=>release());
  document.addEventListener('visibilitychange',()=>{if(document.hidden) release();});

  function finish(now) {
    state.phase='ended';
    state.elapsed=duration;
    state.startedAt=null;
    state.endedAt=now;
    clearInput();
    render(duration);
    stage.className='ending';
    $('pair').hidden=false;
    put('signed',C.ui.signed.replace('{mother}', $('mother-name').value.trim()).replace('{son}', $('son-name').value.trim()));
    calm();
    ending(now);
  }
  function ending(now) {
    const ms=now-state.endedAt;
    const p=reduced.matches ? Number(ms>=5500) : smooth(clamp((ms-3500)/2000));
    const first=reduced.matches?50:38;
    split(first*(1-p));
    style.setProperty('--wife', (first/2+(50-first/2)*p)+'%');
    style.setProperty('--mother', (50+first/2*(1-p))+'%');
    style.setProperty('--fade',1-clamp((p-.48)/.52));
    if(ms<7000) return;
    $('panes').hidden=$('pair').hidden=true;
    $('final').hidden=false;
    stage.classList.add('complete');
    $('ending-title').focus({preventScroll:true});
  }
  function frame(now) {
    if (!reader.open) {
      if (state.phase==='holding') advance(now);
      if (state.phase==='ended') {
        if ($('final').hidden) ending(now);
      } else waterFrame(now);
    }
    requestAnimationFrame(frame);
  }
  reduced.addEventListener('change',()=>{
    if (state.phase==='entry') return;
    if (state.phase==='ready'||state.phase==='paused') render(state.elapsed);
    resizeWater();
  });

  // A small ink landscape for the paper cover, and a cached still surface for the pool.
  function randomStream(seed) {
    return () => (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  }
  function landscape() {
    const c=$('etching').getContext('2d'), rand=randomStream(82);
    c.fillStyle='#be7547';
    c.beginPath(); c.arc(861,87,42,0,Math.PI*2); c.fill();
    for(let i=0;i<4;i++) {
      let noise=0;
      c.beginPath(); c.moveTo(0,177);
      for(let x=0;x<=1200;x+=2) {
        noise=noise*.93+rand()*5-2.5;
        const peak= (24+19*Math.sin(x*.014+i*4)+13*Math.cos(x*.023+i*5)+6*Math.sin(x*.06)+noise);
        const bank= Math.max(0,1-Math.abs(x-610+i*55)/255) + Math.max(0,(x-920+i*28)/220);
        c.lineTo(x,176-(peak+68-i*14)*bank);
      }
      c.lineTo(1200,177);c.fillStyle=['#a5b7a982','#7492859c','#496e65ac','#284f4ad4'][i];c.fill();
    }
    for(let i=0;i<4500;i++) {
      const x=rand()*1200, d=rand()**2;
      c.fillStyle=Math.abs(x-860)<rand()*52 ? '#be7547' : '#255453';
      c.globalAlpha=rand()*.32*(1-d);
      c.fillRect(x,178+d*162,rand()*(26+d*67),1+rand()*2);
    }
    c.globalAlpha=1;
    for(let j=1;j<=6;j++) {
      c.beginPath();c.ellipse(850,244,34*j,4*j,0,0,2*Math.PI);
      c.strokeStyle='rgba(38,72,65,'+(.56-j*.064)+')'; c.stroke();
    }
  }
  landscape();
  const canvas=$('water'), ctx=canvas.getContext('2d');
  const base=document.createElement('canvas'), bg=base.getContext('2d');
  let w,h,drop,quiet=false,settling=null,lastFrame=-Infinity,glints=[];
  function resizeWater() {
    if(stage.hidden) return;
    w=stage.clientWidth; h=stage.clientHeight;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=base.width=Math.round(w*dpr);
    canvas.height=base.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    bg.setTransform(dpr,0,0,dpr,0,0);
    const rand=randomStream(12);
    const grad=bg.createLinearGradient(0,0,0,h);
    ['#0c292e','#315954','#244c48','#103638','#061f28'].forEach((v,i)=>grad.addColorStop(i/4,v));
    bg.fillStyle=grad;
    bg.fillRect(0,0,w,h);
    const glow=bg.createRadialGradient(w*.35,h*.25,0,w*.35,h*.25,w*.8);
    glow.addColorStop(0,'#9baf861e');glow.addColorStop(1,'#02192477');
    bg.fillStyle=glow; bg.fillRect(0,0,w,h);
    for(let i=0;i<w*h/28;i++) {
      bg.fillStyle=i%2?'#aac9b5':'#021a23';
      bg.globalAlpha=rand()*.057;
      bg.fillRect(rand()*w,rand()*h,rand()**6*24+1,rand()+.4);
    }
    bg.globalAlpha=1;
    glints=Array.from({length:Math.ceil(w*1.1)},()=>[rand()*w,rand(),rand()*6.28,rand()]);
    if(['ended','holding'].includes(state.phase)) calm();
    else {
      drop={x:w*.49,y:h*.59,at:performance.now()-2150};
      quiet=false; lastFrame=-Infinity; waterFrame(performance.now());
    }
  }
  function calm() {
    settling=null;quiet=true;
    ctx.drawImage(base,0,0,w,h);
  }
  function settle(now) {
    if (reduced.matches) return calm();
    settling=now;lastFrame=-Infinity;
  }
  function ripple(now,e) {
    drop={x:e?.clientX??w/2,y:e?.clientY??h*.7,at:now};
    quiet=false;settling=null;lastFrame=-Infinity;
    waterFrame(now);
  }
  function wave(x,y,r,stretch,t,alpha,sharp) {
    // Uneven wave fronts, each crest paired with a shadow on the near side.
    const steps=Math.max(42,Math.ceil(r*.53));
    const path=new Path2D();
    for(let i=0;i<=steps;i++) {
      const a=i/steps*Math.PI*2;
      const wobble=Math.sin(5*a+t)*.021 + Math.cos(a*8-t*1.4)*.009 + Math.sin(17*a+t)*.004;
      const v=r*(1+wobble);
      path.lineTo(x+Math.cos(a)*v,y+Math.sin(a)*v*stretch);
    }
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.lineWidth=sharp?1.4:1;
    ctx.strokeStyle='#c2dfc9';ctx.stroke(path);
    ctx.translate(0,2+stretch);
    ctx.strokeStyle='#001923';ctx.lineWidth=sharp?2.8:1.9;ctx.stroke(path);
    ctx.restore();
  }
  function waterFrame(now) {
    if(quiet) return;
    const fading=settling!==null;
    const amp=fading ? 1-smooth(clamp((now-settling)/150)) : 1;
    if(amp<=0) return calm();
    if(now-lastFrame<(fading?10:31)) return;
    lastFrame=now;
    const t=reduced.matches?2:Math.max(0,(now-drop.at)/1000);
    ctx.drawImage(base,0,0,w,h);
    const back=amp*clamp(t*1.6);
    for(const [x,y,a,l] of glints) {
      const z=y*y;
      ctx.globalAlpha=back*(.012+.14*Math.pow(.5+.5*Math.sin(t*1.5+a*3),5))*(1-z);
      ctx.fillStyle=l>.4?'#b9daca':'#03171b';
      ctx.fillRect(x+Math.cos(t+a)*5,h*(.05+.95*z)+Math.sin(a+t)*z*3,2+l*l*(8+z*46),.55+z*1.1);
    }
    ctx.globalAlpha=1;
    const scale=Math.max(w*.65,h*.78);
    for(const [x,y,k,tilt] of [[.28,.29,.47,.22],[.79,.65,.71,.36],[.43,.93,.6,.48]]) {
      for(let i=0;i<9;i++) {
        const p=(i/9+t*.049+k)%1;
        wave(w*x,h*y,p*scale*k,tilt,t*.54+i,back*Math.sin(Math.PI*p)*(i%3?.061:.125),false);
      }
    }
    for(let i=0;i<6;i++) {
      const elapsed=t-i*.135;
      if(elapsed<0||elapsed>4) continue;
      const r=6+Math.pow(elapsed,.77)*Math.min(190,w*.32);
      wave(drop.x,drop.y,r,.46,t*.8+i,amp*.44*(1-elapsed/4)**2*(1-i*.11),true);
    }
    if (reduced.matches) quiet=true;
  }
  window.addEventListener('resize',resizeWater);
})();
