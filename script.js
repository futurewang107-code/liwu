(() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // 元素引用
  const gate = $('#gate');
  const app = $('#app');
  const answerInput = $('#answer');
  const enterBtn = $('#enterBtn');
  const gateMsg = $('#gateMsg');

  const typewriterEl = $('#typewriter');
  const prevBtn = $('#prevBtn');
  const playBtn = $('#playBtn');
  const nextBtn = $('#nextBtn');
  const randomBtn = $('#randomBtn');
  const confettiCanvas = $('#confettiCanvas');

  // 工具函数
  const normalizeName = (s) => (s || '')
    .replace(/\s+/g, '')
    .replace(/[，,。.!！?？·•]/g, '')
    .trim();

  const correctAnswer = '曲云霄';

  // 祝福语库（可继续扩展）
  const blessings = [
    '曲云霄，欢迎来到山科大！新的校园，新的星河，愿你在每一堂课里都能发现小小的惊喜。',
    '大一是新的起点：不焦虑，慢慢来，把喜欢的事做成热爱的事，把热爱的事做到闪闪发光。',
    '愿你在图书馆的每一页纸背后，收获比成绩更大的自信与底气。',
    '早八也会有小确幸：比如一杯热奶茶、一道被你解开的题。',
    '新的同学，新的社团，愿每一次自我介绍，都换来一段温柔的缘分。',
    '山科大的风很干净，愿它把你的烦恼都吹散，只留下明亮和轻快。',
    '愿你和自己和解，不被比较裹挟，做独一无二的曲云霄。',
    '把生活过成花：有枝有叶，有香有色，也有雨有晴。',
    '学习像攀登，休息像打坐，向上但不内耗。',
    '愿你被温柔以待，也学会温柔待人，成为温柔本身。',
    '社团舞台灯光亮起时，愿你心中也亮起一盏小灯。',
    '课表排满不慌张，留一格给散步、夕阳和小卖部。',
    '愿你拥有“我可以慢一点，但我不放弃”的力量。',
    '每一次熬夜都要被第二天的好消息回抱。',
    '祝你期中期末都稳住，实验报告一次过，PPT临演超发挥。',
    '愿你在山科大的四季里，收藏很多有趣的风和暖心的朋友。',
    '把情绪交给运动，把目标写进日记，把期待藏在行动里。',
    '愿你以梦为马，不负韶华，也不负一日三餐和好觉。',
    '听到下课铃时，希望你想到的不是解脱，而是“又学会了一点点”。',
    '你是自己故事里最会发光的主角，慢慢来，光会更亮。',
    '愿你和早起和好，和困难握手，和幸运撞个满怀。',
    '如果世界对你皱眉，愿我们都对你眯眼笑。',
    '大一的每个选择都会开花，无论大小，认真就是魔法。',
    '愿你在公开课里听到新答案，也在自习室里找到旧自己。',
    '别怕起点普通，最耀眼的烟花也是从一点火星开始。',
    '祝你寝室长长久久，友谊黏黏糯糯，像拉丝的芝士。',
    '愿你有好胃口、好睡眠、好心情，三好学生从生活开始。',
    '把“我不行吧”换成“我试试看”，好运就会开始排队。',
    '愿你的课设不“设卡”，代码不“报错”，思路清清爽爽。',
    '在山科大的操场上，愿你每一次呼吸都吸进甜甜的自由。',
    '愿你偶尔想家时，能被一通电话、一碗热汤暖到。',
    '愿你对自己足够诚实，对世界保持好奇，对未来大胆热爱。',
    '祝你逢考必中，逢吃不胖，逢人遇良，逢事顺意。',
    '愿你在晨读的风里，和梦想打个招呼：“早安，今天也要加油呀。”',
    '愿你有耐心啃完厚书，也有勇气改掉坏习惯。',
    '和优秀的人做朋友，也别忘了和温柔的人常联系。',
    '愿你的每一步都踩在自信上，走向更辽阔的自己。',
    '如果焦虑来敲门，就请它喝杯水，然后和它说再见。',
    '愿你被老师记住是因为灵光一现，被同学记住是因为善良可爱。',
    '考试像打怪，愿你手握满级“冷静”和“认真”的武器。',
    '愿你的眼睛永远亮晶晶，里面装着日落、星河和小骄傲。',
    '祝你拿下想加入的社团、想追的技能和想看的风景。',
    '愿你所念皆如愿，所行化坦途，所遇皆温暖。',
    '“曲云霄”这个名字，适合写在奖状上，也适合被人温柔地念。',
    '愿你在大一收获“靠谱”与“松弛”，把日子过成软软的云朵。',
    '当你觉得累时，别忘了回头看看已经走了多远，给自己点个赞。',
    '愿你心里有丘壑，眉目不失温柔。',
    '新朋友会来，旧朋友常在，愿你的朋友圈越走越暖。',
    '祝你每天都能遇到一件小小的开心事，然后把它放进口袋里。'
  ];

  // 打字机效果
  let cursorBlink = '<span class="cursor"></span>';
  let currentIndex = 0;
  let playing = false;
  let playTimer = null;

  const typeText = async (text) => {
    typewriterEl.innerHTML = '';
    const speed = 26; // 每个字符速度
    for (let i = 0; i < text.length; i++) {
      typewriterEl.innerHTML = text.slice(0, i + 1) + cursorBlink;
      await sleep(speed + Math.random() * 30);
    }
    typewriterEl.innerHTML = text; // 打完后去掉光标
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const showBlessing = async (idx) => {
    currentIndex = (idx + blessings.length) % blessings.length;
    const text = blessings[currentIndex];
    await typeText(text);
  };

  const next = () => showBlessing(currentIndex + 1);
  const prev = () => showBlessing(currentIndex - 1);
  const randomOne = () => showBlessing(Math.floor(Math.random() * blessings.length));

  const togglePlay = () => {
    if (playing) {
      playing = false;
      playBtn.textContent = '自动播放';
      clearInterval(playTimer);
      playTimer = null;
    } else {
      playing = true;
      playBtn.textContent = '暂停';
      // 先立即下一条，再每隔一段时间切换
      next();
      playTimer = setInterval(next, 4600);
    }
  };

  // 彩带/纸屑效果（轻量实现）
  const confetti = (() => {
    const ctx = confettiCanvas.getContext('2d');
    let W, H, particles = [], running = false;
    const colors = ['#ff9bd2', '#ffd580', '#9be7ff', '#b3ffcc', '#ff7ac6'];

    const resize = () => {
      W = confettiCanvas.width = window.innerWidth;
      H = confettiCanvas.height = window.innerHeight;
    };

    const rand = (min, max) => Math.random() * (max - min) + min;

    const create = (count = 160) => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: rand(0, W),
          y: rand(-H, 0),
          w: rand(6, 12),
          h: rand(8, 18),
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: rand(1.2, 2.2),
          rot: rand(0, Math.PI),
          rSpeed: rand(-0.06, 0.06),
          sway: rand(0.6, 1.4),
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.y += p.speed;
        p.x += Math.sin(p.y * 0.02) * p.sway;
        p.rot += p.rSpeed;
        if (p.y > H + 20) {
          p.y = -10; p.x = rand(0, W);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
        ctx.restore();
      });
    };

    const loop = () => {
      if (!running) return;
      draw();
      requestAnimationFrame(loop);
    };

    const start = (duration = 2400) => {
      resize();
      create();
      if (!running) {
        running = true; loop();
      }
      setTimeout(() => { running = false; ctx.clearRect(0,0,W,H); }, duration);
    };

    window.addEventListener('resize', resize);
    resize();

    return { start };
  })();

  // 点击飘爱心
  const heartColors = ['#ff7ac6', '#ff9bd2', '#f87171', '#fbbf24', '#34d399', '#93c5fd'];
  const spawnHeart = (x, y) => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.color = heartColors[Math.floor(Math.random()*heartColors.length)];
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
  };

  document.addEventListener('click', (e) => {
    // 避免按钮点击导致过多爱心，可添加白名单判断，这里全局可爱即可
    spawnHeart(e.clientX, e.clientY);
  });

  // 入口验证
  const tryEnter = () => {
    const ans = normalizeName(answerInput.value);
    if (!ans) {
      gateMsg.textContent = '先写下你心里的那个答案呀～';
      shake(gate);
      return;
    }
    if (ans === correctAnswer) {
      gateMsg.textContent = '';
      gate.classList.add('hidden');
      app.classList.remove('hidden');
      app.setAttribute('aria-hidden', 'false');
      // 欢迎彩带
      confetti.start(2600);
      // 初次显示一条祝福
      showBlessing(0);
    } else {
      gateMsg.textContent = '小提示：答案是“三个字的中文名”，再想想～';
      shake(gate);
    }
  };

  const shake = (el) => {
    el.classList.remove('shake');
    void el.offsetWidth; // 触发重绘，使动画可重复
    el.classList.add('shake');
  };

  // 事件绑定
  enterBtn.addEventListener('click', tryEnter);
  answerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tryEnter();
  });

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);
  randomBtn.addEventListener('click', () => {
    playing && togglePlay();
    randomOne();
  });
  playBtn.addEventListener('click', togglePlay);

  // 可访问性：初始聚焦输入框
  window.addEventListener('DOMContentLoaded', () => {
    answerInput.focus();
  });
})();
