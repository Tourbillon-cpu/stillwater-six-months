(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = $('experience'), reader = $('reader'), pages = $('pages');
  const duration = 60000;
  // Day anchors select a passage. The two clocks never interpolate between passages.
  const beats = [
    [0,"第一个冬天","你睡过了最爱的冬天。醒来时，窗外的杜鹃花开了。","你试着把手指伸进那池水。","刚才还跟我约好去吃螃蟹呢。你一闭眼，电极就亮了。","我握着你的手，听你数到蟹饼。","儿子在记忆里醒来，以为病治好了。现实里他刚闭上眼，母亲还坐在床边。两个人都看过医院门口的那池水，只有剧本里的儿子能走过去，伸手试试水温。",[1,18,20],"改写","改写"],
    [3,"复健","你的小腿撑得起那双 AJ 了。回到球场，头一球就是个三不沾。","校服穿在身上，晃晃荡荡。","你刚完成复健，一定急着想去打篮球，我握着你枯槁的手臂，帮你摆出投篮的姿势。","","卧床五年，他成了另一本花名册上的借读生。重新练习伸手时，他像只迎风展翅的白鹳幼鸟。球场上他能自己抬起手了。病房里，母亲托起他的胳膊，替他做了一遍投篮的动作。",[1,3,20,21],"改写","原文"],
    [13,"博洛尼亚","圣卢卡大教堂的拱廊下，短发姑娘踮起脚尖，先吻了你。","你们牵着手在连廊里跑起来。","你要紧紧攥着那个女孩的手，这辈子不要放开。","她是你一生遇见过最温柔善良的人。","大学时陪他在海边喝啤酒的姑娘，后来和他分开了。博洛尼亚的毕业聚会上，《在燃烧的房间慢舞》响起来，吻他的是那个笑起来眼眉弯弯的短发姑娘，也是他后来的妻子。病床边，母亲也正攥着他的手。",[5,7,9,21],"改写","原文"],
    [25,"女儿的小手","大女儿出生了。你嫌爬行垫难看，家里倒是铺得满满的。","她长得真快，跟气球充气似的。","恭喜大女儿出生！来，用手掌最柔软的地方来摸摸她的小手吧，就这里，痒吗？","","当年护士把儿子放进母亲怀里，她觉得他像块湿润的棉花糖。现在，儿子也当上爸爸了。坐在病床边的母亲摸摸他的手，猜他这会儿正摸着女儿的小手。",[2,11,21],"改写","原文"],
    [42,"周末的麻将","小儿子上了幼儿园。你换了份清闲的工作，周末还打打麻将。","妻子在小区附近开了家早教机构。","你年纪也不小了，工作要适度，注意身体，但是麻将还是可以偶尔打打。","","第一个女儿之后，他们又有了一个女儿和一个儿子。妻子教小朋友用英语认颜色，他做起了咨询项目。母亲本来正叮嘱他少操劳，写着写着，又单给麻将开了个口子。",[11,13,21],"改写","原文"],
    [60,"落灰的画笔","你翻出一张画，粉红色的向日葵。那是妻子和女儿合画的。","画笔原先是你的。","你那套画笔还在不在？小时候一进屋就关门，我还当你在写作业呢。","","儿子十二岁时常把自己锁在房里画画。后来他学了经济学，读完博士，画笔搁下了。小说写过妻子和女儿用他的画笔画向日葵。这里添了一次翻看旧画的下午，病床边的话也添在这一天。",[6,11],"补写","补写"],
    [72,"一家人的车","你开着蓝色的车去城郊买东西。后排坐满了，三个孩子挤在一起。","你们的第一辆车是明黄色的。","当初就两个人，买辆小黄车够了。现在带这么一大家子，你倒给我算算怎么坐？","","两人刚成家时都爱看《憨豆先生》，特意买了辆明黄色的旧 MINI。后来周末全家去购物，车已经换成了蓝色的 MPV。母亲把自己喜欢的电影也写进了他们的小家。",[11,13,21],"改写","补写"],
    [84,"生日那支曲子","你在车里听完一首门德尔松。楼上的灯关着，你知道他们在等你。","四十五岁，樱桃栗子蛋糕。","不过这次生日我替你安排好了，听完曲子就上楼去吧。","嗨，我等了好久！","家人躲在门后准备给他一个惊喜。他连蛋糕的口味都猜到了，进门时还是把他们挨个抱起来。母亲在病房里等得更久。第 21 节从第 42 天一下跳到了第 84 天。",[13,21],"改写","原文"],
    [86,"小区门口","你看着大女儿坐的车拐过街角，觉得自己摔在地上，碎成了三片。","大学离家一千五百千米。","对不起，你的女儿会离开你，但不是永远。没事，我挽着你呢，你不会摔碎成三块的。","","大女儿独自去外地上大学。妻子在小区门口挽着他，什么也没说。病床旁的母亲用了同一个动作安慰他。送完女儿，他才想起，自己已经很久没跟母亲联络了。",[15,21],"改写","原文"],
    [97,"雪里的葬礼","母亲的葬礼散了。你捧着骨灰盒，妻子给你撑着伞，外面在下雪。","“妈爱吃什么呢？”妻子问。","对不起，我也会离开你。我离开之后，你才能真正变得……自由。或许吧。","我就在陵园最显眼的地方等你。","这场葬礼也是母亲写进剧本的。她想，自己走了，儿子也许就能少一份牵挂。病房里，她还坐在床边，握着儿子的手。她看不见他的记忆，只能看着时间，猜他是不是已经走到了雪地里。",[17,20,21],"改写","原文"],
    [105,"调色盘","退休以后，你总算又拿起了画笔。孙子孙女把颜料搅成一团浆糊。","这回，谁也别想画成了。","退休意味着不用工作就可以拿钱了，岂不是超棒的事情吗？","","年轻时没空画的画，退休后终于有时间画了，偏偏小孩子又来捣乱。儿子在剧本里已经送走了母亲。病房这边，她照旧跟他说话，替他算起了退休这笔账。",[19,21],"改写","原文"],
    [117,"老花镜","你戴上老花镜，把手机举远了些。新添的那些玩意儿，随它去吧。","你还是喜欢看孩子们调颜色。","我想，不要癌症，不要中风，不要意外，那就小小地摔一跤吧，我拽着你，不会很疼的。","","儿子手里还拿着手机，日子照旧。母亲已经在琢磨该怎样写最后一段了。她想让他少受一点疼，连伸手拽他一下都想到了。这一跤还只在她的设想里。",[19,21],"改写","原文"],
    [129,"再切一块","你六十岁了。桌上还是樱桃栗子蛋糕，你偷偷把盘子往前推了推。","这一块，得避开孩子们的眼睛。","六十岁生日快乐！蜡烛慢慢吹，别呛着。行了行了，妈给你切。","","四十五岁生日那天，他准备暂时忘记医生的嘱托，多吃两块蛋糕。这里借了那次生日的口味，给他又过了一回生日。原文没有第 129 天的批注，这几句是替母亲添的。",[13,19],"补写","补写"],
    [150,"那片海","你还开得动车。你带妻子去看南方的那片海，又潮湿，又热。","那片海的颜色，你一直没忘。","你现在是什么样子呢？头发白了吧，背还直不直？","生下来时，你像块湿润的棉花糖。","年轻时他在南方读大学，离开时只想离那片灰绿的海远一点。这里替他安排了一次重游。母亲记得他刚生下来的模样，至于六十多岁长什么样，她得靠自己想了。",[2,5,7,19],"补写","补写"],
    [165,"轮椅","妻子说哪天得买个轮椅，推着你走，省得你不服老，到处乱跑。","你七十多岁了，还要自己开车。","你十几岁那会儿，我一问出去走走吗，你就说不去。现在倒好，谁拦得住你。","","患病第四年，母亲问他要不要出去走走，儿子连出门都不肯了。剧本里他到了七十多岁，妻子也说起轮椅，嫌他太爱往外跑。两段话隔了大半辈子，病房里说话的人仍是母亲。",[12,19],"改写","补写"],
    [177,"台阶","七十六岁生日刚过，你在湿滑的台阶上摔了一跤，股骨骨折。","你想起了十几岁卧床的日子。","躺得难受了吧？我给你挪挪胳膊。别怕，妈一直握着你的手呢。","","直到七十六岁，他才在剧本里摔了这一跤。躺在床上，他想起少年时也曾这样动弹不得，中间却多出了六十年能自由走动的日子。第 177 天按年龄折算，原文没有这天的批注。",[19,20,21],"改写","补写"],
    [180,"怀抱","你在她的怀抱中，慢慢、慢慢地闭上眼睛，平静得如同一方无波的水面。","","你在我的怀抱中，慢慢、慢慢地闭上眼睛，平静得如同一方无波的水面。","","剧本里，七十七岁的儿子在妻子怀里闭上眼睛。病房里，这个十七岁的孩子还在母亲怀里。第 22 节的“她”到了第 23 节换成了“我”。最后，母亲又说起他刚出生时许过的愿望。",[19,21,22,23,24],"原文","原文"]
  ].map(([day,title,left,detail,right,note,guide,refs,sourceL,sourceR]) =>
    ({day,title,left,detail,right,note,guide,refs,sourceL,sourceR}));
  // First visible day, section title, verbatim excerpt. Section 21 unlocks by date.
  const sections = [
    [0,"止水雕塑","以最高每秒500次的脉冲抵消水面即将产生的波动，打造出世界上最平静的一池水。"],
    [0,"出生","护士把襁褓放在我怀中，他那么小，那么粉红，那么柔软，像一块湿润的棉花糖。"],
    [3,"回到学校","你再次捧起心爱的篮球，投出了“三不沾”没有人笑话你，因为当时的玩伴早已各奔东西，你是另一本高中花名册上从未出现的那个借读生。"],
    [0,"当了母亲以后","创作对我来说成为一件奢侈品。一天的时间被哭声分割成上百个碎片，我无法入睡，难以思考。"],
    [6,"海边的姑娘","甚至你感觉到幸福的这个瞬间，是否只是为了说服自己爱上这个瞬间而编造的幻觉？"],
    [0,"碎瓷片","他蹲在饮水机前收拾碎瓷片，瘦高的身体折成一个尖锐的三角形。"],
    [11,"留学的消息","干得好。母亲回复。\n你知道这是一句道别。"],
    [0,"确诊那天","我打了一大串字，然后一一删掉。"],
    [13,"拱廊下","你们拉着手在连廊中奔跑。\n博洛尼亚城区的连廊有四十二千米长。你们可以一直跑到人生的尽头。"],
    [0,"母子的约定","“不要离开我，妈妈。”他说。\n“不要舍不得我离开，妈妈。”他说。"],
    [20,"安家","你们在一座北方城市安顿下来，花几年时间筑好自己的小窝，用最爱的东西把窝填满。"],
    [0,"轮椅上的请求","“在我还能说话的时候，让我自己做决定，妈妈。”他说，“我有权做决定。”"],
    [42,"一家五口","小儿子上幼儿园之后，她在小区附近开了一家早教机构，教孩子们用英语读图画书上的每一种颜色。"],
    [0,"病友群的消息","我拨通SWAILS的电话。这通电话，将决定我们是前往地狱，还是炼狱。"],
    [86,"女儿离家","你忽然想起，很久没有跟母亲联络了。"],
    [0,"点头","他用尽全身力气，点了点头。"],
    [97,"雪中的告别","你捧着骨灰盒，她为你打着伞，你们走出殡仪馆，雪静静下着，远山罩着青烟，烟囱飞出的灰在雪花中间翻舞。"],
    [0,"合同","我在文本框里签下他和我的名字。"],
    [105,"晚年","你重新拾起画画的兴趣，可孙子孙女总是捣乱，把你的调色盘搞成一团浆糊。"],
    [0,"病床边","我看不见他的记忆，只能通过跳动的时间猜测他走到了哪一个场景。但无论走到哪里，我都会坐在这里，握着他的手，寸步不离。"],
    [2,"母亲的批注",""],
    [180,"她","你在她的怀抱中，慢慢、慢慢地闭上眼睛，平静得如同一方无波的水面。"],
    [180,"我","你在我的怀抱中，慢慢、慢慢地闭上眼睛，平静得如同一方无波的水面。"],
    [180,"出生时的愿望","希望你是我一生遇见过的最好的男人。"]
  ];
  const notes = [
    [2,"第2天早上，你该离开医院了，我拽着你，怕你跌倒在杜鹃花丛中。"],
    [3,"第3天，你刚完成复健，一定急着想去打篮球，我握着你枯槁的手臂，帮你摆出投篮的姿势。"],
    [4,"第4天，是高考结束的日子吧，你会喝酒，可别喝多了。"],
    [6,"第6天，拥抱一下吧。你要抱紧那个女孩，尽管并非一生所爱，她也是你一生中首次拥有的姑娘。你要从这里开始学会爱人，和被人爱。"],
    [11,"第11天，终于等到你研究生录取的消息，别忘记给我发条信息哦，或者，捏捏我的手作为回应。"],
    [13,"第13天，你要紧紧攥着那个女孩的手，这辈子不要放开，她是你一生遇见过最温柔善良的人，也是你后半生所有幸福的源泉。"],
    [20,"第20天，布置小家是我和你爸爸曾经最幸福的时刻，希望你们也能感受那种幸福。我把我喜欢过的漫画、电视剧、音乐和电影都交给你。"],
    [25,"第25天，恭喜大女儿出生！来，用手掌最柔软的地方来摸摸她的小手吧，就这里，痒吗？"],
    [29,"第29天，二女儿也很漂亮。不用挂念我，我一直陪着你呢。"],
    [33,"第33天，我的孙子出生啦！我真想看看他，看他的眼睛是不是和你一模一样。"],
    [42,"第42天，你年纪也不小了，工作要适度，注意身体，但是麻将还是可以偶尔打打。"],
    [84,"第84天，嗨，我等了好久！总觉得人到中年，没什么大事发生，才是最好的人生的样子。不过这次生日我替你安排好了，听完曲子就上楼去吧。"],
    [86,"第86天，对不起，你的女儿会离开你，但不是永远。没事，我挽着你呢，你不会摔碎成三块的。"],
    [97,"第97天，对不起，我也会离开你。我离开之后，你才能真正变得……自由。或许吧。你从小就有点儿路痴，我就在陵园最显眼的地方等你。"],
    [105,"第105天，退休意味着不用工作就可以拿钱了，岂不是超棒的事情吗？"],
    [111,"第111天，你也老了，我没那么老过，不知那是什么感觉。"],
    [117,"第117天，我想，不要癌症，不要中风，不要意外，那就小小地摔一跤吧，我拽着你，不会很疼的。"],
    [119,"第119天，以前我和你爸爸曾经说起过这个话题，如果我们能白头偕老，谁都不愿最后一个走。能在爱人的陪伴下死去，想想就觉得，是最好的结局了吧。"],
    [180,"第180天，不知道你对这样的人生是否满意，一路看来，或许显得平淡，可我编不出更好的剧本了。"]
  ];
  const state = {phase:'entry',elapsed:0,startedAt:null,pointer:null,key:null,beat:-1,day:0};
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = p => p * p * (3 - 2 * p);
  const year = day => 17 + Math.floor(day / 3);
  const stamp = b => '片段起点　/　第 ' + b.day + ' 天　·　约 ' + year(b.day) + ' 岁';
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
    if (confirmed === 3) $('form-status').textContent = valid ? '可以进入水面了。' : '请签下两个名字';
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
    paragraph('small', '剧本 · ' + b.sourceL, parent);
    paragraph('p', b.left + b.detail, parent);
    paragraph('small', (b.day === 180 ? '病房' : '母亲的批注') + ' · ' + b.sourceR, parent);
    const original = b.sourceR === '原文' && notes.find(([day]) => day === b.day && day < 180);
    paragraph('p', original ? original[1] : b.right + b.note, parent);
  }
  function chapter(b) {
    const part = paragraph('article','');
    paragraph('small',stamp(b),part);
    paragraph('h3',b.title,part);
    paragraph('p',b.guide,part,'comment');
    passage(b,part);
    paragraph('h4','原文节选',part);
    b.refs.forEach(n => excerpt(n,part,b));
  }
  function showPage(index, selected = state.beat) {
    const b = beats[selected];
    pages.replaceChildren();
    tabs.forEach((tab,i) => tab.setAttribute('aria-pressed',String(i===index)));
    $('tabs').hidden = index > 3;
    put('reader-title', ['故事梗概','完整剧本'][index-4] || '原文导读');
    put('reader-foot', state.phase === 'ended' ? '张冉《止水》　/　《科幻世界》2024 年第 5 期' :
      '当前第 ' + state.day + ' 天 · ' + year(state.day) + ' 岁　/　关上再按住继续');
    if (index === 0) {
      if (selected !== state.beat) {
        const back = paragraph('button','回到此刻 ↗');
        back.onclick = () => showPage(0);
      }
      chapter(b);
    } else if (index === 1) {
      const people = [
        ['儿子　/　你','十二岁确诊渐冻症，十七岁来到 SWAILS。剧本里那个能站起来、能去上学的“你”，就是病床上的儿子。'],
        ['母亲　/　我','编剧，签下了两个人的名字。你按住水面时，做的就是她在病房里做的事。她只能从电极旁的数字猜儿子过到了哪一天。'],
        ['父亲','儿子生病后，他离开了家。母亲偶尔会提起两人一起布置小家的时候。'],
        ['SWAILS　/　止水','小说里的公司和它的记忆程序。入口处那池静止的水是一座雕塑，靠最高每秒五百次的脉冲抵消波纹。儿子在程序里经历的事，他会当成真的。']
      ];
      if (state.day >= 13) people.splice(2,0,['妻子　/　她','博洛尼亚那个齐耳短发的姑娘。她先踮起脚尖吻了他。大学时和他在海边喝啤酒的姑娘是另一位。']);
      if (state.day >= 33) people.splice(3,0,['孩子们','两个女儿和一个小儿子。第 33 天，母亲说“我的孙子出生啦”，指的就是儿子家的第三个孩子。']);
      people.forEach(([name,desc]) => { paragraph('h4',name); paragraph('p',desc); });
    } else if (index === 2) {
      paragraph('p','病房过 3 天，记忆里过 1 年。年龄按网页时钟折算，取已满岁数。点开已读片段可以回看。');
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
      paragraph('p','原文按节选录。小标题为导读所加，第 21 节的批注按病房日期展开。');
      sections.forEach((_,i) => excerpt(i+1,pages));
    } else if (index === 4) {
      pages.append($('synopsis').content.cloneNode(true));
    } else {
      paragraph('p','网页双线剧本。日期和年龄按体验时钟换算，点开节号可对照小说。');
      beats.forEach(beat => {
        const item = paragraph('article','',pages,'script-item');
        paragraph('small', stamp(beat),item);
        paragraph('h3',beat.title,item);
        passage(beat,item);
        paragraph('p',beat.guide,item,'comment');
        if (beat.day===180) paragraph('blockquote','第180天，'+"不知道你对这样的人生是否满意，一路看来，或许显得平淡，可我编不出更好的剧本了。我不想你飞天遁地、上山下海，我不想你富甲一方又终日忙碌，我不想你成为名人，失去隐私，又不想你碌碌无为，穷困致死。\n我只想你当一个平平常常长大、恋爱、结婚、生子、工作、衰老的人。\n一个你本该可以成为的人。",item);
        beat.refs.forEach(n => excerpt(n,item,beat));
      });
      paragraph('h4','关于这池水');
      paragraph('p','确诊那天，母亲给丈夫打了一大段字，又一一删掉，回了一个“好”。读到这里，我想起那池每秒都在抵消波纹的水。');
    }
    if ((index===2 || index===3) && state.day<180) paragraph('small','后面的内容随阅读进度展开。',pages,'locked');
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
    put('hold-state','按住水面，握住他的手。');
    put('cancellation','水面有波纹');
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
    put('hold-state','你握着他的手。');
    put('cancellation','每秒 500 次抵消');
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
    put('hold-state','停在这里。再握住就接着走。');
    put('cancellation','波纹又回来了');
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
    put('signed',$('mother-name').value.trim()+'，陪 '+$('son-name').value.trim()+' 走到了这里。');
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
