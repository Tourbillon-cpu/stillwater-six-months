(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const DURATION = 60000;            // 60 s of held time = 60 years = 180 ward days
  const START_LEFT = 72, END_LEFT = 38; // 左栏宽度：72% → 38%（手机为高度占比）
  const RIGHT_DIM_START = 0.55;      // 右栏亮度：0.55 → 1.0
  const LEFT_ALPHA_END = 0.72;       // 左栏亮度：1.0 → 0.72
  const ENDING_SIDE = 2700;          // 结尾：“她 / 我”并排停 2.7 秒
  const ENDING_EXPAND = 1500;        // 然后右栏扩到 100%

  // 节拍：t 为开始秒数；age / day 为这一刻的年龄与病房天数（两拍之间线性推进）。
  // 左栏据原文第 3–19 节改写；右栏主要取自原文第 21 节，第 0/129/150/177 天为补写。
  const BEATS = [
    { t: 0.0, age: 17, day: 0,
      left: '你错过了最爱的冬天。',
      leftNote: '你十七岁，渐冻症（ALS）第五年。身体被一点一点冻住，大脑却始终清醒。',
      right: '第 0 天。我在文本框里，签下你和我的名字。',
      rightNote: '我是一个编剧。接下来你要过的这一生，是我写给你的剧本。' },
    { t: 1.1, age: 18, day: 2,
      left: '你重新学会站立。高考结束那天，你第一次喝醉。',
      leftNote: '五年卧床之后，你像白鹳幼鸟迎着风展开翅膀。酒很难喝，你隐约记得。',
      right: '第 2 天，你该离开医院了，我拽着你，怕你跌倒在杜鹃花丛中。',
      rightNote: '第 4 天，是高考结束的日子吧，你会喝酒，可别喝多了。' },
    { t: 5.5, age: 21, day: 13,
      left: '你去了博洛尼亚，在圣卢卡大教堂的连廊下遇见她。',
      leftNote: '你们拉着手跑过四十二千米的连廊，像能一直跑到人生的尽头。',
      right: '第 13 天，你要紧紧攥着那个女孩的手，这辈子不要放开。',
      rightNote: '她是你一生遇见过最温柔善良的人，也是你后半生所有幸福的源泉。' },
    { t: 10.5, age: 25, day: 25,
      left: '你有了大女儿，又有了二女儿，再添了一个小儿子。',
      leftNote: '你学会了在半夜起床，把哭声听成日常。',
      right: '第 25 天，恭喜大女儿出生！第 29 天，二女儿也很漂亮。第 33 天，家里又添了一个孩子——我真想看看他，看他的眼睛是不是和你一模一样。',
      rightNote: '不用挂念我，我一直陪着你呢。' },
    { t: 15.0, age: 31, day: 42,
      left: '你三十一岁。上班、下班、接孩子，周末偶尔打打麻将。',
      leftNote: '她一直对你温柔体贴，你找不到任何不爱她的理由。',
      right: '第 42 天，你年纪也不小了，工作要适度，注意身体，但是麻将还是可以偶尔打打。',
      rightNote: '' },
    { t: 19.0, age: 45, day: 84,
      left: '四十五岁生日，樱桃栗子蛋糕。不久后，大女儿拎着行李箱去了很远的大学，你站在小区门口，觉得自己碎成了三片。',
      leftNote: '你想起，很久没有跟母亲联络了。',
      right: '第 84 天，嗨，我等了好久！人到中年，没什么大事发生，才是最好的人生的样子。不过这次生日我替你安排好了，听完曲子就上楼去吧。',
      rightNote: '第 86 天，对不起，你的女儿会离开你，但不是永远。没事，我挽着你呢，你不会摔碎成三块的。' },
    { t: 24.5, age: 49, day: 97,
      left: '母亲走了。葬礼不隆重，雪静静下着。你捧着骨灰盒，想起她说过，她会在陵园最显眼的地方等你。',
      leftNote: '骨灰盒很轻。她为你打着伞，雪落在伞上，没有声音。',
      right: '第 97 天，对不起，我也会离开你。我离开之后，你才能真正变得……自由。或许吧。',
      rightNote: '你从小就有点儿路痴，我就在陵园最显眼的地方等你。' },
    { t: 30.5, age: 52, day: 105,
      left: '你退休了。提笼架鸟，含饴弄孙，重新拾起画画。日子慢下来。',
      leftNote: '孙子孙女总来捣乱，把你的调色盘搞成一团浆糊。',
      right: '第 105 天，退休意味着不用工作就可以拿钱了，岂不是超棒的事情吗？',
      rightNote: '第 111 天，你也老了，我没那么老过，不知那是什么感觉。' },
    { t: 35.0, age: 56, day: 117,
      left: '你在湿滑的台阶上轻轻摔了一跤。她伸手拽住了你。你们说，要白头偕老。',
      leftNote: '还好，只是轻轻的一跤。她一直拽着你。',
      right: '第 117 天，我想，不要癌症，不要中风，不要意外，那就小小地摔一跤吧，我拽着你，不会很疼的。',
      rightNote: '第 119 天，能在爱人的陪伴下死去，想想就觉得，是最好的结局了吧。' },
    { t: 40.5, age: 60, day: 129,
      left: '你六十岁。周末的早晨，你泡一壶茶，把画架支在阳台上。',
      leftNote: '血压有点高，老花眼更重了。烟还是没戒——医生说，少抽两根反而稳妥。',
      right: '第 129 天，六十岁生日快乐。六十岁是个好年纪，不用再急着去哪里了。',
      rightNote: '你泡茶的时候，我就在旁边坐着。慢慢来，我陪着你。' },
    { t: 46.0, age: 67, day: 150,
      left: '你六十七岁。你还开得动车，带她去看很远的风景，海边的风很咸。',
      leftNote: '她说，等哪天你走不动了，就买个轮椅推着你，省得你不服老，到处乱跑。',
      right: '第 150 天，我看过你很多样子了：十七岁、三十岁、五十岁。可我还是最喜欢你笑起来的样子，和小时候一模一样。',
      rightNote: '镜头拉远一点，再远一点。让我好好看看你。' },
    { t: 51.5, age: 76, day: 177,
      left: '七十六岁生日刚过，你在湿滑的台阶上真的摔了一跤，股骨骨折。',
      leftNote: '你窝在床上，想起年少时患病的场景。两下相较，也就释怀了——毕竟中间多出六十年自由的时光。',
      right: '第 177 天，你离终点只剩三天了。',
      rightNote: '别怕。我还在，一直握着你的手呢。' }
  ];
  const END_POINT = { t: 60, age: 77, day: 180 };

  const state = { phase: 'entry', elapsed: 0, startedAt: null, pointer: null, key: null, beat: -1, endedAt: 0, endStage: '' };
  const experience = $('experience');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- entry: consent + signatures ---------------- */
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
      $('form-status').textContent = `已确认 · ${confirmed} / 3`;
      if (confirmed < 3) {
        confirmButtons[confirmed].disabled = false;
        confirmButtons[confirmed].focus({ preventScroll: true });
      } else {
        $('signatures').disabled = false;
        $('form-status').textContent = '请签下两个名字';
        $('son-name').focus();
      }
    });
  });
  function validateNames() {
    const valid = confirmed === 3 && $('son-name').value.trim() && $('mother-name').value.trim();
    $('enter').disabled = !valid;
    if (confirmed === 3) $('form-status').textContent = valid ? '两个名字，一段共同的时间。' : '请签下两个名字';
  }
  $('son-name').addEventListener('input', validateNames);
  $('mother-name').addEventListener('input', validateNames);
  $('consent-form').addEventListener('submit', event => {
    event.preventDefault();
    validateNames();
    if ($('enter').disabled) return;
    $('entry').hidden = true;
    experience.hidden = false;
    document.querySelector('meta[name="theme-color"]').content = '#102e2e';
    state.phase = 'ready';
    state.elapsed = 0;
    state.beat = -1;
    resizeWater();
    updateTime(0);
    applyLayout(0, null);
    experience.focus({ preventScroll: true });
    requestAnimationFrame(frame);
  });

  /* ---------------- time → beats, ages, days ---------------- */
  function beatIndexAt(t) {
    let index = 0;
    for (let k = 0; k < BEATS.length; k++) if (BEATS[k].t <= t + 1e-9) index = k;
    return index;
  }
  function updateBeat(index) {
    if (index === state.beat) return;
    state.beat = index;
    const b = BEATS[index];
    $('left-text').textContent = b.left;
    $('left-detail').textContent = b.leftNote || '';
    $('right-text').textContent = b.right;
    $('right-detail').textContent = b.rightNote || '';
    document.querySelectorAll('.pane-inner').forEach(el => {
      el.classList.remove('arrive');
      void el.offsetWidth;
      el.classList.add('arrive');
    });
  }
  function updateTime(elapsed) {
    const t = Math.min(DURATION, Math.max(0, elapsed)) / 1000;
    const index = beatIndexAt(t);
    const a = BEATS[index];
    const b = index + 1 < BEATS.length ? BEATS[index + 1] : END_POINT;
    const u = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
    const age = Math.min(77, Math.floor(a.age + (b.age - a.age) * u + 1e-6));
    const day = Math.min(180, Math.floor(a.day + (b.day - a.day) * u + 1e-6));
    $('age').textContent = age;
    $('day').textContent = day;
    $('ratio').textContent = `第 ${day} 天 ↔ ${age} 岁`;
    $('elapsed').textContent = (t).toFixed(1).padStart(4, '0');
    $('progress').style.transform = `scaleX(${Math.min(1, elapsed / DURATION)})`;
    updateBeat(index);
  }

  /* ---------------- dynamic split (rAF-driven CSS variables, no transition) ---------------- */
  function applyLayout(progress, ending) {
    const p = Math.min(1, Math.max(0, progress));
    const calm = reduced.matches;
    let first, rightDim, leftAlpha;
    if (ending) {
      const base = calm ? 50 : END_LEFT;
      first = base * (1 - ending.expand);
      rightDim = 1;
      leftAlpha = 1;
      experience.style.setProperty('--left-exit', (1 - ending.expand).toFixed(4));
    } else {
      first = calm ? 50 : START_LEFT + (END_LEFT - START_LEFT) * p;
      rightDim = calm ? 0.78 + 0.22 * p : RIGHT_DIM_START + (1 - RIGHT_DIM_START) * p;
      leftAlpha = calm ? 1 : 1 - (1 - LEFT_ALPHA_END) * p;
    }
    experience.style.setProperty('--first', first.toFixed(3) + '%');
    experience.style.setProperty('--second', (100 - first).toFixed(3) + '%');
    experience.style.setProperty('--right-dim', rightDim.toFixed(3));
    experience.style.setProperty('--left-alpha', leftAlpha.toFixed(3));
  }

  /* ---------------- hold / release ---------------- */
  function elapsedAt(now) {
    return Math.min(DURATION, state.elapsed + (state.startedAt === null ? 0 : now - state.startedAt));
  }
  function startHold() {
    if (state.phase === 'entry' || state.phase === 'ended' || state.startedAt !== null) return;
    state.startedAt = performance.now();
    state.phase = 'holding';
    experience.classList.add('holding');
    $('hold-state').textContent = '你握着他的手。两条线一起向前。';
    $('cancellation').textContent = '每秒 500 次抵消';
    drawWater(0, true);
  }
  function stopHold() {
    if (state.startedAt === null) return;
    const now = performance.now();
    const elapsed = elapsedAt(now);
    state.startedAt = null;
    if (elapsed >= DURATION) { finish(now); return; }
    state.elapsed = elapsed;
    state.phase = 'paused';
    experience.classList.remove('holding');
    $('hold-state').textContent = '时间停在这里。再握住，就从这里继续。';
    $('cancellation').textContent = '波纹正在回来';
    updateTime(state.elapsed);
    applyLayout(state.elapsed / DURATION, null);
  }
  function releaseAll() {
    const pointer = state.pointer;
    state.pointer = null;
    state.key = null;
    stopHold();
    if (pointer !== null && experience.hasPointerCapture && experience.hasPointerCapture(pointer)) {
      try { experience.releasePointerCapture(pointer); } catch (_) { /* ignore */ }
    }
  }
  experience.addEventListener('pointerdown', event => {
    if (state.phase === 'ended' || state.phase === 'entry' || event.button !== 0 || state.pointer !== null) return;
    event.preventDefault();
    state.pointer = event.pointerId;
    try { experience.setPointerCapture(event.pointerId); } catch (_) { /* ignore */ }
    startHold();
  });
  experience.addEventListener('pointerup', event => {
    if (event.pointerId === state.pointer) releaseAll();
  });
  experience.addEventListener('pointercancel', releaseAll);
  experience.addEventListener('lostpointercapture', event => {
    if (event.pointerId === state.pointer) releaseAll();
  });
  experience.addEventListener('pointermove', event => {
    if (event.pointerId === state.pointer && (event.clientX < 0 || event.clientY < 0 || event.clientX > innerWidth || event.clientY > innerHeight)) releaseAll();
  });
  experience.addEventListener('contextmenu', event => { if (state.phase !== 'ended') event.preventDefault(); });
  window.addEventListener('keydown', event => {
    if (state.phase === 'entry' || state.phase === 'ended') return;
    if ($('script-dialog').open) return;
    if (event.code !== 'Space' && event.code !== 'Enter') return;
    if (event.target && /^(INPUT|TEXTAREA)$/.test(event.target.tagName)) return;
    event.preventDefault();
    if (event.repeat || state.key !== null) return;
    state.key = event.code;
    startHold();
  });
  window.addEventListener('keyup', event => {
    if (event.code === state.key) { event.preventDefault(); releaseAll(); }
  });
  window.addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });
  window.addEventListener('pagehide', releaseAll);

  /* ---------------- ending ---------------- */
  function finish(now) {
    if (state.phase === 'ended') return;
    const pointer = state.pointer;
    state.pointer = null;
    state.key = null;
    if (pointer !== null && experience.hasPointerCapture && experience.hasPointerCapture(pointer)) {
      try { experience.releasePointerCapture(pointer); } catch (_) { /* ignore */ }
    }
    state.elapsed = DURATION;
    state.startedAt = null;
    state.phase = 'ended';
    state.endedAt = now;
    state.endStage = 'side';
    experience.classList.remove('holding');
    experience.classList.add('is-ending');
    $('hold-area').hidden = true;
    $('water-footer').hidden = true;
    $('progress').parentElement.hidden = true;
    updateTime(DURATION);
    const son = $('son-name').value.trim() || '他';
    const mother = $('mother-name').value.trim() || '她';
    $('signed').textContent = `${mother}，陪 ${son} 走到了这里。`;
    applyLayout(1, { expand: 0 });
    drawWater(0, true);
  }
  function updateEnding(now) {
    const e = now - state.endedAt;
    if (e < ENDING_SIDE) {
      applyLayout(1, { expand: 0 });
    } else if (e < ENDING_SIDE + ENDING_EXPAND) {
      const u = (e - ENDING_SIDE) / ENDING_EXPAND;
      const ex = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      applyLayout(1, { expand: ex });
    } else if (state.endStage !== 'final') {
      state.endStage = 'final';
      applyLayout(1, { expand: 1 });
      experience.classList.add('is-final');
      $('ending-final').hidden = false;
      $('ending-title').focus({ preventScroll: true });
    }
  }
  function restart() {
    experience.classList.remove('is-ending', 'is-final', 'holding');
    $('ending-final').hidden = true;
    $('ending-final').scrollTop = 0;
    $('hold-area').hidden = false;
    $('water-footer').hidden = false;
    $('progress').parentElement.hidden = false;
    $('hold-state').textContent = '按住，握住他的手。';
    $('cancellation').textContent = '波纹正在回来';
    state.phase = 'ready';
    state.elapsed = 0;
    state.startedAt = null;
    state.pointer = null;
    state.key = null;
    state.endedAt = 0;
    state.endStage = '';
    state.beat = -1;
    wasStill = false;
    updateTime(0);
    applyLayout(0, null);
    experience.focus({ preventScroll: true });
  }
  $('restart').addEventListener('click', restart);

  /* ---------------- script dialog ---------------- */
  function buildScript() {
    const list = $('script-list');
    const add = (day, age, line, note, annot, annotNote, cls) => {
      const li = document.createElement('li');
      if (cls) li.className = cls;
      const time = document.createElement('time');
      time.innerHTML = `第 ${day} 天<small>${age} 岁</small>`;
      const box = document.createElement('div');
      const p1 = document.createElement('p');
      p1.className = 'script-line';
      p1.textContent = line;
      box.append(p1);
      if (note) {
        const p = document.createElement('p');
        p.className = 'script-sub';
        p.textContent = note;
        box.append(p);
      }
      const ann = document.createElement('p');
      ann.className = 'script-annot';
      const tag = document.createElement('b');
      tag.textContent = '批注';
      ann.append(tag, document.createTextNode(annot));
      box.append(ann);
      if (annotNote) {
        const p = document.createElement('p');
        p.className = 'script-annot script-annot-sub';
        p.textContent = annotNote;
        box.append(p);
      }
      li.append(time, box);
      list.append(li);
    };
    BEATS.forEach(b => add(b.day, b.age, b.left, b.leftNote, b.right, b.rightNote));
    add(180, 77,
      '你在她的怀抱中，慢慢、慢慢地闭上眼睛，平静得如同一方无波的水面。', '',
      '第 180 天，不知道你对这样的人生是否满意……我只想你当一个平平常常长大、恋爱、结婚、生子、工作、衰老的人。一个你本该可以成为的人。',
      '你在我的怀抱中，慢慢、慢慢地闭上眼睛，平静得如同一方无波的水面。', 'script-last');
  }
  buildScript();
  $('read-script').addEventListener('click', () => $('script-dialog').showModal());
  $('close-script').addEventListener('click', () => $('script-dialog').close());
  $('script-dialog').addEventListener('click', event => {
    if (event.target === $('script-dialog')) {
      const box = $('script-dialog').getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) $('script-dialog').close();
    }
  });

  /* ---------------- water (Canvas 2D) ----------------
     The drawing is a visual interpretation: 500 cancellations per second is a literary image,
     not a claim that the browser simulates 500 physical wave updates per second. */
  const canvas = $('water');
  const ctx = canvas.getContext('2d');
  const base = document.createElement('canvas');
  const baseCtx = base.getContext('2d');
  let w = 0, h = 0, dpr = 1, lastDraw = -1000, wasStill = false;

  function resizeWater() {
    if (experience.hidden) return;
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = base.width = Math.round(w * dpr);
    canvas.height = base.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const light = baseCtx.createRadialGradient(w * .47, h * .41, 0, w * .5, h * .5, Math.max(w, h) * .75);
    light.addColorStop(0, '#4a6458');
    light.addColorStop(.28, '#304f47');
    light.addColorStop(.6, '#153737');
    light.addColorStop(1, '#061e29');
    baseCtx.fillStyle = light; baseCtx.fillRect(0, 0, w, h);
    // Fixed grain makes the surface tactile without movement while the hand holds.
    let seed = 41;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < w * h / 20; i++) {
      baseCtx.fillStyle = `rgba(208,222,184,${rand() * .035})`;
      baseCtx.fillRect(rand() * w, rand() * h, 1, 1);
    }
    wasStill = false;
    drawWater(performance.now() / 1000, state.phase === 'holding' || state.phase === 'ended');
  }
  function drawWater(t, still) {
    if (!w || !ctx) return;
    ctx.drawImage(base, 0, 0, w, h);
    if (still) { wasStill = true; return; }
    wasStill = false;
    if (reduced.matches) t = 3;
    const cx = w * .5, cy = h * .51;
    const scale = Math.max(w * .63, h * .62);
    const motion = t * .045;
    // Fine, irregular contour rings: slow outward waves, with broken light on crests.
    for (let ring = 0; ring < 49; ring++) {
      const phase = ((ring / 49 + motion) % 1);
      const radius = 35 + phase * scale;
      const envelope = Math.sin(phase * Math.PI);
      ctx.beginPath();
      for (let step = 0; step <= 180; step++) {
        const a = step / 180 * Math.PI * 2;
        const distortion = Math.sin(a * 5 + t * .17 + ring * .15) * 2.8 + Math.sin(a * 9 - t * .11) * 1.4;
        const r = radius + distortion;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * .48;
        if (step === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(188,210,175,${envelope * (ring % 4 === 0 ? .19 : .065)})`;
      ctx.lineWidth = ring % 4 === 0 ? .85 : .55;
      ctx.stroke();
      if (ring % 3 === 0) {
        ctx.beginPath();
        ctx.ellipse(cx, cy + 2.3, radius + 1, radius * .48, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(1,24,29,${envelope * .18})`;
        ctx.lineWidth = 2; ctx.stroke();
      }
    }
  }
  function frame(now) {
    if (state.phase === 'entry') return;
    if (state.phase === 'holding') {
      const elapsed = elapsedAt(now);
      if (elapsed >= DURATION) {
        finish(now);
      } else {
        updateTime(elapsed);
        applyLayout(elapsed / DURATION, null);
      }
    } else if (state.phase === 'ended') {
      updateEnding(now);
    } else {
      applyLayout(state.elapsed / DURATION, null);
    }
    const still = state.phase === 'holding' || state.phase === 'ended';
    if (still) {
      if (!wasStill) drawWater(0, true);
    } else if (now - lastDraw > (reduced.matches ? 500 : 32)) {
      drawWater(now / 1000, false);
      lastDraw = now;
    }
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resizeWater);
  if (reduced.addEventListener) reduced.addEventListener('change', () => applyLayout(state.elapsed / DURATION, state.phase === 'ended' ? { expand: state.endStage === 'final' ? 1 : 0 } : null));

  // Test hook (used by verification_v2/check.mjs): move held time without holding.
  window.__still = {
    state,
    seek(seconds) {
      if (state.phase === 'holding' || state.phase === 'ended') return false;
      state.elapsed = Math.max(0, Math.min(DURATION, seconds * 1000));
      state.phase = state.elapsed > 0 ? 'paused' : 'ready';
      updateTime(state.elapsed);
      applyLayout(state.elapsed / DURATION, null);
      return true;
    }
  };
})();
