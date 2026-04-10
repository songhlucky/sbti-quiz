const questions = [
  { q: "上班第一件事你会？", a: ["打开电脑假装工作", "先摸鱼刷手机", "冲去接咖啡续命"], d: ["F","F","B"] },
  { q: "老板突然走近，你会？", a: ["光速切工作页面", "淡定继续摸鱼", "假装思考工作难题"], d: ["F","F","J"] },
  { q: "开会时你通常？", a: ["奋笔疾书摸鱼画小人", "认真记笔记", "低头玩手机"], d: ["F","J","F"] },
  { q: "带薪如厕你会？", a: ["带手机蹲到腿麻", "速战速决", "顺便摸鱼刷视频"], d: ["F","J","F"] },
  { q: "同事约你摸鱼，你会？", a: ["立刻加入摸鱼搭子", "假装工作婉拒", "犹豫后偷偷加入"], d: ["F","J","F"] },
  { q: "下班时间点到了，你会？", a: ["秒冲出门", "等老板走再走", "留下来假装加班"], d: ["F","B","J"] },
  { q: "工作摸鱼被抓，你会？", a: ["狡辩在离线思考", "尴尬道歉", "淡定说在查资料"], d: ["F","J","F"] },
  { q: "你上班的精神支柱是？", a: ["干饭", "摸鱼", "下班"], d: ["S","F","B"] },
  { q: "同事吐槽工作，你会？", a: ["一起疯狂吐槽", "默默听着", "劝其认真工作"], d: ["S","B","J"] },
  { q: "老板布置紧急任务，你会？", a: ["拖延到最后一刻", "立刻开始做", "假装没看见"], d: ["F","J","F"] },
  { q: "你上班的摸鱼装备是？", a: ["手机", "耳机", "平板电脑"], d: ["F","B","F"] },
  { q: "同事卷王加班，你会？", a: ["嗤之以鼻准时走", "被迫一起卷", "内心毫无波澜"], d: ["F","J","B"] },
  { q: "上班犯困你会？", a: ["偷偷打盹", "喝咖啡提神", "摸鱼清醒一下"], d: ["F","J","F"] },
  { q: "团队聚餐你会？", a: ["积极干饭不说话", "社恐躲角落", "活跃气氛担当"], d: ["S","S","S"] },
  { q: "工作出错你会？", a: ["疯狂甩锅", "主动承认", "假装不知道"], d: ["F","J","B"] },
  { q: "你上班的摸鱼频率？", a: ["全天摸鱼", "偶尔摸鱼", "从不摸鱼"], d: ["F","B","J"] },
  { q: "老板画大饼，你会？", a: ["左耳进右耳出", "热血沸腾", "表面迎合内心吐槽"], d: ["B","J","F"] },
  { q: "上班路上你在想？", a: ["今天怎么摸鱼", "今天吃什么", "今天要完成的工作"], d: ["F","S","J"] },
  { q: "同事借东西不还，你会？", a: ["直接索要", "默默忍受", "再也不借"], d: ["S","B","F"] },
  { q: "你上班的状态是？", a: ["班味入脑只想躺", "精神饱满认真干", "半摸鱼半工作"], d: ["B","J","F"] },
  { q: "开会被点名发言，你会？", a: ["胡编乱造凑字数", "从容表达观点", "紧张说不出话"], d: ["F","J","S"] },
  { q: "带薪摸鱼最高境界是？", a: ["老板以为你在工作", "光明正大摸鱼", "边摸鱼边完成工作"], d: ["F","F","J"] },
  { q: "你上班的咖啡摄入量？", a: ["一天三杯起步", "偶尔喝", "从不喝"], d: ["J","B","F"] },
  { q: "同事八卦，你会？", a: ["冲在吃瓜第一线", "默默听不参与", "反感远离八卦"], d: ["S","S","B"] },
  { q: "加班没有加班费，你会？", a: ["坚决拒绝加班", "无奈接受", "摸鱼式加班"], d: ["F","J","F"] },
  { q: "你工位的风格是？", a: ["跑路风", "精装风", "极简风"], d: ["F","J","B"] },
  { q: "你上班的电脑壁纸是？", a: ["摸鱼相关表情包", "励志工作语录", "风景美图"], d: ["F","J","B"] },
  { q: "老板批评你，你会？", a: ["内心疯狂吐槽", "虚心接受", "当场反驳"], d: ["F","J","B"] },
  { q: "上班摸鱼最安全的地方是？", a: ["卫生间", "茶水间", "自己工位"], d: ["F","S","B"] },
  { q: "你对上班的态度是？", a: ["打工只为赚窝囊费", "热爱工作实现价值", "无所谓混日子"], d: ["B","J","B"] }
];

const personalities = {
  F_top:  { emoji:"🐟", name:"摸鱼王者", sub:"F维度断层第一 · 摸鱼技能MAX", color:"#f5c542",
    desc:"你就是传说中的摸鱼天花板！上班第一秒切进摸鱼模式，下班铃响秒冲出门。老板面前演技拉满，背地里花式摸鱼从不翻车。你的座右铭：上班是不可能上班的，摸鱼才是正经事。" },
  F_S:    { emoji:"🤝", name:"摸鱼搭子头子", sub:"摸鱼+社交双修", color:"#4ecdc4",
    desc:"你不仅自己摸鱼，还主动拉着同事一起摸鱼。茶水间唠嗑、卫生间交流，你是摸鱼界的社交达人。组织团建？不如组织团摸！" },
  F_B:    { emoji:"🎨", name:"摸鱼艺术家", sub:"佛系摸鱼 · 低调大师", color:"#a78bfa",
    desc:"你摸鱼从不张扬，堪称隐蔽式摸鱼的教科书。带薪如厕蹲到腿麻、工位假装思考实则发呆……你把摸鱼变成了一种行为艺术，优雅且不被发现。" },
  F_J:    { emoji:"🎭", name:"戏精打工人", sub:"表面敬业 · 内心摸鱼", color:"#ff6b6b",
    desc:"你是职场最强演技派！光速切屏、狡辩\"我在离线思考\"、假装加班实则摸鱼——你演的敬业连老板都信了。戏精附体，摸鱼界的奥斯卡影帝/影后！" },
  J_top:  { emoji:"👑", name:"职场卷王之王", sub:"J维度断层第一 · 卷到飞起", color:"#ff6b6b",
    desc:"你是卷到没朋友的存在！主动加班、认真记笔记、紧急任务立刻开干。别人在摸鱼，你在内卷；别人在内卷，你已经卷完了。你就是办公室永动机！" },
  J_B:    { emoji:"🐂", name:"老黄牛打工人", sub:"敬业踏实 · 佛系不争", color:"#4ecdc4",
    desc:"你踏踏实实完成工作，不邀功不抱怨。心态稳如老狗，不跟风内卷也不摸鱼摆烂。老板最喜欢的那种员工——可惜加薪从来轮不到你。" },
  J_S:    { emoji:"🎤", name:"职场气氛组", sub:"敬业又会玩 · 快乐工作", color:"#f5c542",
    desc:"你工作认真但绝不无聊！聚餐你是气氛担当，会议你是观点输出王。你用事实证明：认真工作和快乐生活完全不矛盾。" },
  J_Flow: { emoji:"⚡", name:"准时下班战神", sub:"高效工作 · 到点就走", color:"#4ecdc4",
    desc:"你工作认真但绝不加班！效率拉满，到点走人，一秒不多待。别人还在假装加班，你已经在地铁上了。你是打工人心中的白月光！" },
  S_top:  { emoji:"🍉", name:"八卦吃瓜冠军", sub:"S维度断层第一 · 社交之王", color:"#4ecdc4",
    desc:"哪里有瓜哪里就有你！办公室八卦你第一个知道，同事吐槽你冲在最前面，聚餐你全场最佳。你不是在吃瓜，就是在赶往吃瓜的路上。" },
  S_F:    { emoji:"😎", name:"摸鱼气氛组", sub:"社交+摸鱼 · 快乐至上", color:"#f5c542",
    desc:"你爱社交爱八卦也爱摸鱼，擅长在社交中摸鱼，约上搭子一起带薪聊天。你是办公室轻松氛围的缔造者，快乐才是第一生产力。" },
  S_B:    { emoji:"🫣", name:"职场社恐达人", sub:"内心吃瓜 · 身体社恐", color:"#a78bfa",
    desc:"你内心渴望社交、爱听八卦，但不主动参与，默默吃瓜。聚餐躲角落是基本操作，被cue到发言全身僵硬。你就是那个看八卦从不评论的神秘人。" },
  S_J:    { emoji:"🍱", name:"干饭一级选手", sub:"社交围绕干饭 · 敬业又会吃", color:"#ff6b6b",
    desc:"你的社交核心围绕\"干饭\"！积极参与聚餐、干饭时话题滔滔不绝。同时不耽误本职工作，堪称敬业又会吃的六边形战士。" },
  B_top:  { emoji:"🧟", name:"班味入脑患者", sub:"B维度断层第一 · 极致摆烂", color:"#a78bfa",
    desc:"你对上班毫无热情，上班等于行尸走肉。\"班味\"已经渗透到你的灵魂深处，主打一个混日子。你的人生哲学：能不干就不干，干了也白干。" },
  B_F:    { emoji:"👻", name:"职场隐身人", sub:"佛系+摸鱼 · 存在感为零", color:"#4ecdc4",
    desc:"你佛系摆烂加偷偷摸鱼，存在感极低。不卷不闹，老板和同事都很少注意到你。你是办公室里最安全的摸鱼人——因为根本没人记得你在。" },
  B_J:    { emoji:"🙏", name:"电子祈福选手", sub:"佛系敬业 · 求不加班", color:"#f5c542",
    desc:"你心态佛系，不主动内卷，但会完成本职工作。上班主打\"求不加班、求不被批评、求准时下班\"。每天电子烧香，祈祷平安度过又一天。" },
  B_S:    { emoji:"🫠", name:"甩锅专业选手", sub:"佛系+社交观察者", color:"#ff6b6b",
    desc:"你心态佛系，不爱承担责任，工作出错就甩锅。擅长默默听八卦、不参与，避免惹麻烦。你是办公室的\"透明人\"，存在感低但求生欲极强。" }
};

const dimNames = { F: "摸鱼躺平", J: "敬业内卷", S: "职场社交", B: "佛系摆烂" };
const dimColors = { F: "#f5c542", J: "#ff6b6b", S: "#4ecdc4", B: "#a78bfa" };
const dimBg = { F: "rgba(245,197,66,.12)", J: "rgba(255,107,107,.12)", S: "rgba(78,205,196,.12)", B: "rgba(167,139,250,.12)" };

// per-question emoji for visual flair
const qEmojis = ["💻","👀","📋","🚽","🤫","🕐","😱","⛽","🗣️","🚨","📱","🏃","😴","🍽️","💥","📊","🥯","🚶","🤝","🧟","🎤","🥷","☕","🍉","⏰","🪑","🖥️","😤","🚻","💼"];

let current = 0;
let scores = { F: 0, J: 0, S: 0, B: 0 };
let answers = []; // track answers for back navigation

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function startQuiz() {
  current = 0;
  scores = { F: 0, J: 0, S: 0, B: 0 };
  answers = [];
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q = questions[current];
  const labels = ['A', 'B', 'C'];
  document.getElementById('progressFill').style.width = ((current / questions.length) * 100) + '%';
  document.getElementById('quizProgress').textContent = (current + 1) + ' / ' + questions.length;
  document.getElementById('quizDim').textContent = '';
  document.getElementById('qNum').textContent = 'Q' + (current + 1);
  document.getElementById('qEmoji').textContent = qEmojis[current] || '❓';
  document.getElementById('qText').textContent = q.q;

  // back button
  const backBtn = document.getElementById('btnBack');
  backBtn.disabled = current === 0;
  
  const optionsEl = document.getElementById('qOptions');
  optionsEl.innerHTML = '';
  q.a.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = '<span class="option-label">' + labels[i] + '</span><span class="option-text">' + text + '</span>';
    btn.addEventListener('click', () => selectOption(i));
    optionsEl.appendChild(btn);
  });
}

function selectOption(idx) {
  const q = questions[current];
  const dim = q.d[idx];
  scores[dim]++;
  answers[current] = idx; // record answer

  // highlight selected
  document.querySelectorAll('.option-btn').forEach((b, i) => {
    b.classList.toggle('selected', i === idx);
    b.style.pointerEvents = 'none';
  });

  // show dimension hint with colored toast
  const toast = '<span class="dim-toast" style="background:' + dimBg[dim] + ';color:' + dimColors[dim] + '">' + dimNames[dim] + ' +1</span>';
  document.getElementById('quizDim').innerHTML = toast;

  setTimeout(() => {
    current++;
    if (current >= questions.length) {
      showResult();
    } else {
      const body = document.getElementById('quizBody');
      body.classList.add('fade-out');
      setTimeout(() => {
        renderQuestion();
        body.classList.remove('fade-out');
        body.classList.add('fade-in');
        setTimeout(() => body.classList.remove('fade-in'), 300);
      }, 200);
    }
  }, 500);
}

function goBack() {
  if (current <= 0) return;
  // undo the previous answer
  current--;
  const prevIdx = answers[current];
  if (prevIdx !== undefined) {
    const dim = questions[current].d[prevIdx];
    scores[dim]--;
    answers[current] = undefined;
  }
  const body = document.getElementById('quizBody');
  body.classList.add('fade-in');
  renderQuestion();
  setTimeout(() => body.classList.remove('fade-in'), 300);
}

function getPersonality() {
  const dims = ['F', 'J', 'S', 'B'];
  const sorted = dims.slice().sort((a, b) => scores[b] - scores[a]);
  const top = sorted[0];
  const second = sorted[1];
  const topScore = scores[top];

  // Check for "断层第一" (≥18)
  if (topScore >= 18) {
    return personalities[top + '_top'];
  }

  // Special case: J top with F low → 准时下班战神
  if (top === 'J' && topScore >= 9 && topScore <= 11 && scores['F'] <= 8) {
    return personalities['J_Flow'];
  }

  // Standard: top + second
  const key = top + '_' + second;
  if (personalities[key]) {
    return personalities[key];
  }

  // fallback to top
  return personalities[top + '_top'];
}

function showResult() {
  const p = getPersonality();

  document.getElementById('rBlob1').style.background = p.color;
  document.getElementById('rBlob2').style.background = p.color;

  const maxScore = Math.max(scores.F, scores.J, scores.S, scores.B, 1);

  let html = '';
  html += '<div class="result-badge" style="background:' + p.color + '22;color:' + p.color + ';border:1px solid ' + p.color + '44">你的上班人格</div>';
  html += '<div class="result-emoji">' + p.emoji + '</div>';
  html += '<div class="result-type" style="color:' + p.color + '">' + p.name + '</div>';
  html += '<div class="result-subtitle">' + p.sub + '</div>';
  html += '<div class="result-desc">' + p.desc + '</div>';

  html += '<div class="score-section">';
  html += '<div class="score-title">四维分数</div>';
  const dims = [
    { key: 'F', label: '摸鱼躺平' },
    { key: 'J', label: '敬业内卷' },
    { key: 'S', label: '职场社交' },
    { key: 'B', label: '佛系摆烂' }
  ];
  dims.forEach(d => {
    const pct = (scores[d.key] / 30 * 100).toFixed(0);
    html += '<div class="score-item">';
    html += '<span class="score-label">' + d.label + '</span>';
    html += '<div class="score-bar-bg"><div class="score-bar-fill" data-width="' + pct + '" style="background:' + dimColors[d.key] + '"></div></div>';
    html += '<span class="score-val" style="color:' + dimColors[d.key] + '">' + scores[d.key] + '</span>';
    html += '</div>';
  });
  html += '</div>';

  html += '<button class="btn-restart" onclick="startQuiz()">🔄 再测一次</button>';

  document.getElementById('resultContent').innerHTML = html;
  showScreen('result');

  // animate bars
  setTimeout(() => {
    document.querySelectorAll('.score-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 100);
}
