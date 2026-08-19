const desktop = window.anEgg;
const STORAGE_KEY = "an-egg-state-v2";
const CREATOR_CODE = "SYC20011223";

const PETS = [
  { id: 1, name: "烟花蛋", price: 160 },
  { id: 2, name: "暖阳蛋", price: 180 },
  { id: 3, name: "酷酷蛋", price: 200 },
  { id: 4, name: "月光蛋", price: 220 },
  { id: 5, name: "花花蛋", price: 240 },
  { id: 6, name: "红裙蛋", price: 260 },
  { id: 7, name: "星夜蛋", price: 280 },
  { id: 8, name: "麦克风蛋", price: 300 },
  { id: 9, name: "水晶蛋", price: 320 },
];

const ITEMS = [
  { id: "food-1", type: "food", name: "草莓蛋糕", price: 12, message: "甜甜的，今天也要对自己好一点。" },
  { id: "food-2", type: "food", name: "小笼包", price: 18, message: "小心烫！幸福正在冒热气。" },
  { id: "food-3", type: "food", name: "纯牛奶", price: 0, message: "干杯。我们又积攒了一点勇气。" },
  { id: "food-4", type: "food", name: "笑脸蛋", price: 10, message: "原来蛋也可以吃蛋？先笑一下吧。" },
  { id: "food-5", type: "food", name: "香草冰淇淋", price: 16, message: "慢一点吃，快乐不会融化得那么快。" },
  { id: "food-6", type: "food", name: "暖暖拉面", price: 24, message: "热气把今天的疲惫吹散啦。" },
  { id: "food-7", type: "food", name: "牛角包", price: 14, message: "咔嚓一口，给今天加一点松脆。" },
  { id: "food-8", type: "food", name: "焦糖布丁", price: 18, message: "晃一晃，烦恼也跟着溜走了。" },
  { id: "food-9", type: "food", name: "黄瓜寿司", price: 20, message: "清清爽爽，继续向前。" },
  { id: "food-10", type: "food", name: "三文鱼寿司", price: 28, message: "今天的能量已经补满。" },
  { id: "prop-1", type: "prop", name: "紫色耳机", price: 35, message: "戴好耳机，总有人与我同舞。" },
  { id: "prop-2", type: "prop", name: "小画架", price: 40, message: "随便画一笔，也是一种答案。" },
  { id: "prop-3", type: "prop", name: "拍立得", price: 45, message: "咔嚓，把这一秒放进收藏夹。" },
  { id: "prop-4", type: "prop", name: "白色麦克风", price: 50, message: "轮到你唱啦。声音再小也值得被听见。" },
  { id: "prop-5", type: "prop", name: "应援棒", price: 55, message: "亮起来！我在这里为你应援。" },
  { id: "prop-6", type: "prop", name: "歌词本", price: 0, message: "有花就开，有歌就唱。" },
  { id: "prop-7", type: "prop", name: "纪念票", price: 30, message: "这一刻已检票入场，永久有效。" },
  { id: "prop-8", type: "prop", name: "紫色吉他", price: 70, message: "不合拍也没问题，弹自己的节奏。" },
  { id: "prop-9", type: "prop", name: "黑胶唱片", price: 60, message: "唱针落下，蛋岛的夜晚开始了。" },
];

const RECORDS = [
  { id: "pure-sister", name: "纯妹妹", price: 0, image: "../assets/records/pure-sister.jpg" },
  { id: "dear-friend", name: "Dear Friend", price: 90, image: "../assets/records/dear-friend.jpg" },
  { id: "time-and-light", name: "多少的光阴", price: 110, image: "../assets/records/time-and-light.jpg" },
  { id: "light-wave", name: "光波", price: 130, image: "../assets/records/light-wave.jpg" },
  { id: "something-better", name: "还有什么更好的", price: 150, image: "../assets/records/something-better.jpg" },
  { id: "jun", name: "君", price: 170, image: "../assets/records/jun.jpg" },
  { id: "sunflower-at-night", name: "向日葵朝着夜", price: 190, image: "../assets/records/sunflower-at-night.jpg" },
];

const QUOTES = [
  {"text": "dear friend 昨晚梦见你 我唱着一首歌", "source": "《dear friend》"},
  {"text": "世界的绮丽在我们眼前绽开 可能性是无限 眼睛是万花筒", "source": "《dear friend》"},
  {"text": "追逐着斑斓 追逐着幻觉 追逐着沮丧 追逐着希望 你我就是绮丽", "source": "《dear friend》"},
  {"text": "想起你我相遇之日 还宛若孩童呢", "source": "《dear friend》"},
  {"text": "谁去明天遇见我 别让今天叫住我了", "source": "《珠玉》"},
  {"text": "珠玉早沉浮在泥沙", "source": "《珠玉》"},
  {"text": "Embraced by love 听见你的气息 这世界琐碎的东西 平凡的事情 遇见你 满是新意", "source": "《爱里》"},
  {"text": "也许 每个误会都暗藏了风景 环绕过你的四季 懂得什么最该珍惜", "source": "《爱里》"},
  {"text": "被爱的人爱着 幸福让人眩晕", "source": "《爱里》"},
  {"text": "来得好着急 都不得已 一路有错过 越不能停", "source": "《光波》"},
  {"text": "走得多揪心 霜就有多清 好在有错过 认得伤心", "source": "《光波》"},
  {"text": "任旅途多花意 也牵着荆棘相许 盼着破碎长成私语 暗里轻盈", "source": "《光波》"},
  {"text": "谁愿未风先雨 谁在雨过天晴", "source": "《光波》"},
  {"text": "绕起我们的光波 不闪不躲 哪怕不安里 也有辽阔", "source": "《光波》"},
  {"text": "初见你的小山坡 烟火不算多", "source": "《光波》"},
  {"text": "光是遇见过 已是最美丽的诗歌", "source": "《光波》"},
  {"text": "谁说黑不分明 谁说水不悬停 夺眶的除了泪 还有生的肯定", "source": "《光波》"},
  {"text": "亲爱的你躲在哪里发呆 有什么心事还无法释怀", "source": "《永不失联的爱》"},
  {"text": "每一片与众不同的云彩，都需要找到天空去存在", "source": "《永不失联的爱》"},
  {"text": "你给我这一辈子都不想失联的爱，相信爱的征途就是星辰大海", "source": "《永不失联的爱》"},
  {"text": "落了泪 就升繁花 大地铺满 毫无征兆的百感交集 在暖冬 冷夏", "source": "《还有什么更好的》"},
  {"text": "还有什么更好的", "source": "《还有什么更好的》"},
  {"text": "何必心存侥幸 何必太羞耻 犹犹豫豫会老的", "source": "《我表示理解》"},
  {"text": "我表示理解 哪怕有眼泪找不着北", "source": "《我表示理解》"},
  {"text": "我们不清不楚的感动 眼眶红过就有始有终", "source": "《我表示理解》"},
  {"text": "妈妈说拥有爱 当然就很好 没有又能怎么呢", "source": "《我表示理解》"},
  {"text": "只要 亲吻一分钟 就昏迷一分钟", "source": "《我表示理解》"},
  {"text": "如果还没到时候 现在就是时候 哪有什么 从前以后", "source": "《我表示理解》"},
  {"text": "鼻子耳朵眼睛 自己会思考 没有什么想不通", "source": "《我表示理解》"},
  {"text": "我管不住我不期待 管不住自己不愉快 管不住自己一想到你 就惊天又动 地地想到爱", "source": "《我管不住我自己》"},
  {"text": "其实天地都还在 其实谁都没走开 爱猜谜的人才摇摆", "source": "《我管不住我自己》"},
  {"text": "可是你一笑得无害又无赖 我明明还算清楚的脑袋 又在瞒天过海 忍不住 想一些未来", "source": "《我管不住我自己》"},
  {"text": "只是空气渐冷的时候 我会想到你 再想到我不能", "source": "《假如我们还爱着》"},
  {"text": "绝口不提 故事的最后 还是差一点 还是没有实现", "source": "《假如我们还爱着》"},
  {"text": "假如你还爱着我 爱有多好呢 你会赶在日暮之前 回到我身边", "source": "《假如我们还爱着》"},
  {"text": "假如我还爱着你 我又说远了", "source": "《假如我们还爱着》"},
  {"text": "谁也不许太可怜 我们的相处 已经还给时间", "source": "《假如我们还爱着》"},
  {"text": "有一生相处 我们还有时间", "source": "《假如我们还爱着》"},
  {"text": "有声音突然在我脑海里面", "source": "《向日葵朝着夜》"},
  {"text": "蔚蓝的天我要飞得很远 飞到盼望的人看不见", "source": "《向日葵朝着夜》"},
  {"text": "幸好我们的心拧成一片一片一片", "source": "《向日葵朝着夜》"},
  {"text": "明年的向日葵请你晚开一点 这样我才有时间朝着夜追", "source": "《向日葵朝着夜》"},
  {"text": "也许是晚出生的我这么 不会交际 不会热情 聊天不会", "source": "《向日葵朝着夜》"},
  {"text": "随着命运挑战挑战我 然后花就开到一样多", "source": "《向日葵朝着夜》"},
  {"text": "应该炫耀我们手指上 长了茧", "source": "《向日葵朝着夜》"},
  {"text": "潜入了大海里 我笑着看着你", "source": "《爱我的时候》"},
  {"text": "这是我的决定 决定把我们变成美好的记忆", "source": "《爱我的时候》"},
  {"text": "争吵时我都不会走 我不会放开你的手", "source": "《爱我的时候》"},
  {"text": "是夜晚太安静 让我又想到你", "source": "《爱我的时候》"},
  {"text": "有一种世界 景色 俨然那么美", "source": "《七彩光》"},
  {"text": "有一种原谅 不为 黑白而生长", "source": "《七彩光》"},
  {"text": "啊 叹息着明媚 啊 空无着生辉", "source": "《七彩光》"},
  {"text": "总有人在乎 总有人羡慕 总有人与我同舞", "source": "《在夜里跳舞》"},
  {"text": "一场美梦对不对 一句可惜会不会 其实没什么可贵", "source": "《在夜里跳舞》"},
  {"text": "永远都记得 最初的自己 相信去爱 只需要有勇气", "source": "《多少的光阴》"},
  {"text": "骄傲的 日夜驻守 用心追赶天晴", "source": "《多少的光阴》"},
  {"text": "多少的光阴 成全了潮汐的呓语 饱受着 却沧桑不起", "source": "《多少的光阴》"},
  {"text": "爱 要多少遗憾 来澄清 人 陪回忆 纠缠着前行", "source": "《多少的光阴》"},
  {"text": "哪怕在 背影里 追着最初的自己 总会在 盼望里 牵起最初的自己", "source": "《多少的光阴》"},
  {"text": "我穿越汹涌的人海 我穿过云层里的山脉", "source": "《另一种答案》"},
  {"text": "我不想在岸边等待 我泳进你眼睛里的海", "source": "《另一种答案》"},
  {"text": "你没说的 我都明白 只要你回头我就一直在", "source": "《另一种答案》"},
  {"text": "让整个世界都听到我们的存在", "source": "《另一种答案》"},
  {"text": "暖风吹 不识愁滋味 百转千回 怪陶醉", "source": "《纯妹妹》"},
  {"text": "天怪乖 地怪乖 可爱可爱 有花就开", "source": "《纯妹妹》"},
  {"text": "好明媚 没寐美玫眉 行云伴流水 配一对", "source": "《纯妹妹》"},
  {"text": "人的成长 不过就是 用心交换阵痛一场", "source": "《分身》"},
  {"text": "别让心底的柔软坚强 让该原谅的都被原谅", "source": "《分身》"},
  {"text": "事事无常 你来我往 就当做一场人生课堂 别遮住善意的光 别被分身隐藏", "source": "《分身》"},
  {"text": "我们交换吧 姓氏背后的辽阔", "source": "《还你茉莉》"},
  {"text": "借我借我 你的沙丘 我采茉莉还给你", "source": "《还你茉莉》"},
  {"text": "相信风 有风的曲折 尘埃有 它的骨骼", "source": "《还你茉莉》"},
  {"text": "不在意 多远距离 手有花香 就有邂逅", "source": "《还你茉莉》"},
  {"text": "各有杰作各有平仄 不押韵也没关系 各有涟漪各有花火 不合拍也没问题", "source": "《还你茉莉》"},
  {"text": "冬天路过 谁的河流 一样一样 会结冰", "source": "《还你茉莉》"},
  {"text": "就让我 让我听见你 借给我你的潮汐", "source": "《还你茉莉》"},
];

const PET_PHRASES = [
  "谁去明天遇见我，别让今天叫住我了。",
  "珠玉早沉浮在泥沙。",
  "被爱的人爱着，幸福让人眩晕。",
  "谁愿未风先雨，谁在雨过天晴。",
  "光是遇见过，已是最美丽的诗歌。",
  "每一片与众不同的云彩，都需要找到天空去存在。",
  "我表示理解，哪怕有眼泪找不着北。",
  "鼻子耳朵眼睛，自己会思考，没有什么想不通。",
  "其实天地都还在，其实谁都没走开。",
  "有一生相处，我们还有时间。",
  "幸好我们的心拧成一片一片一片。",
  "应该炫耀我们手指上长了茧。",
  "这是我的决定，决定把我们变成美好的记忆。",
  "总有人在乎，总有人羡慕，总有人与我同舞。",
  "永远都记得最初的自己，相信去爱只需要有勇气。",
  "你没说的我都明白，只要你回头我就一直在。",
  "天怪乖，地怪乖，可爱可爱，有花就开。",
  "人的成长，不过就是用心交换阵痛一场。",
  "别遮住善意的光。",
  "相信风有风的曲折，尘埃有它的骨骼。",
  "手有花香，就有邂逅。",
  "不押韵也没关系，不合拍也没问题。",
  "我们交换吧，姓氏背后的辽阔。",
  "就让我听见你，借给我你的潮汐。",
];

const MOOD_PHRASES = {
  tired: ["辛苦啦。先歇一会儿，慢慢来。", "今天已经走了很远，可以喘口气。", "累的时候，也有人陪你安静坐着。"],
  anxious: ["深呼吸。先把眼前的一小步做好。", "别急，明天会来，今天也会过去。", "你回头时，我会一直在。"],
  happy: ["太好啦！把这份开心多留一会儿。", "有花就开，有快乐就大声笑。", "今天的你亮晶晶的。"],
};

const DEFAULT_STATE = {
  version: 2,
  adopted: false,
  eggColor: "cream",
  adoptionChoices: [],
  petId: 1,
  unlockedPets: [],
  milk: 30,
  milkHistory: [],
  unlockedItems: ["food-3", "prop-6"],
  unlockedRecords: ["pure-sister"],
  creatorMode: false,
  tasks: [],
  focus: { status: "idle", duration: 25, remainingMs: 1500000, endAt: null, sessionId: null, rewardedSessions: [], task: "" },
  vocab: { cleared: [], currentLevel: 0, dailyReplay: { date: "", count: 0 } },
  settings: { autoLaunch: false, alwaysOnTop: true, petSize: "small" },
  petPosition: null,
  lastDailyInteraction: null,
};

let state;
let selectedEgg = null;
let inventoryTab = "food";
let studyTab = "focus";
let selectedFrame = "1";
let selectedPolaroidPet = 1;
let photoImage = null;
let focusTimer = null;
let reminderTimer = null;
let toastTimer = null;
let vocabPairs = [];
let vocabSelectedEnglish = null;
let vocabSelectedChinese = null;
let vocabMatched = new Set();
let vocabSessionComplete = false;

const byId = (id) => document.getElementById(id);
const petSource = (id) => `../assets/pets/pet-${id}.png`;
const itemSource = (id) => `../assets/items/${id}.png`;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function normalizeState(value) {
  const source = value && typeof value === "object" ? value : {};
  const focus = { ...DEFAULT_STATE.focus, ...(source.focus || {}) };
  const vocab = { ...DEFAULT_STATE.vocab, ...(source.vocab || {}) };
  vocab.cleared = Array.isArray(vocab.cleared) ? vocab.cleared : [];
  vocab.dailyReplay = { ...DEFAULT_STATE.vocab.dailyReplay, ...(vocab.dailyReplay || {}) };
  const adoptedPet = Number(source.petId) || 1;
  let unlockedPets = Array.isArray(source.unlockedPets) ? source.unlockedPets.map(Number) : [];
  if (source.adopted && !unlockedPets.includes(adoptedPet)) unlockedPets.push(adoptedPet);
  const tasks = Array.isArray(source.tasks) ? source.tasks.map((task) => ({
    id: task.id || crypto.randomUUID(),
    title: String(task.title || "未命名小事"),
    date: task.date || todayKey(),
    time: task.time || "12:00",
    completed: Boolean(task.completed),
    notified: Boolean(task.notified),
    milkRewarded: Boolean(task.milkRewarded),
    completedAt: task.completedAt || null,
  })) : [];
  return {
    ...clone(DEFAULT_STATE),
    ...source,
    version: 2,
    petId: adoptedPet,
    adoptionChoices: Array.isArray(source.adoptionChoices) ? source.adoptionChoices.map(Number).filter((id) => id >= 1 && id <= PETS.length).slice(0, 3) : [],
    unlockedPets: [...new Set(unlockedPets)].filter((id) => id >= 1 && id <= PETS.length),
    unlockedItems: [...new Set(Array.isArray(source.unlockedItems) ? source.unlockedItems : DEFAULT_STATE.unlockedItems)],
    unlockedRecords: [...new Set(Array.isArray(source.unlockedRecords) ? source.unlockedRecords : DEFAULT_STATE.unlockedRecords)],
    milk: Math.max(0, Number(source.milk ?? DEFAULT_STATE.milk) || 0),
    milkHistory: Array.isArray(source.milkHistory) ? source.milkHistory.slice(-80) : [],
    tasks,
    focus,
    vocab,
    settings: { ...DEFAULT_STATE.settings, ...(source.settings || {}) },
  };
}

async function loadState() {
  if (desktop) {
    try { return normalizeState(await desktop.getState()); } catch { /* use local backup */ }
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("an-egg-state");
    return normalizeState(JSON.parse(saved || "null"));
  } catch { return normalizeState(null); }
}

async function persistState() {
  state.version = 2;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (desktop) {
    try { await desktop.saveState(state); } catch { showToast("本地记录已保存，桌面同步暂时失败"); }
  }
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function setupSplash() {
  const splash = byId("app-splash");
  if (!splash) return;
  window.setTimeout(() => {
    splash.classList.add("is-leaving");
    window.setTimeout(() => splash.remove(), 360);
  }, 1450);
}

function setupAmbientMusic() {
  const button = byId("music-toggle");
  if (!button) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    button.disabled = true;
    button.title = "当前环境暂不支持轻音乐";
    return;
  }

  const notes = [261.63, 329.63, 392, 440, 392, 329.63];
  let context = null;
  let master = null;
  let timer = null;
  let noteIndex = 0;

  const playNote = () => {
    if (!context || !master) return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(notes[noteIndex % notes.length], now);
    noteIndex += 1;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.22, now + 0.08);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
    oscillator.connect(envelope);
    envelope.connect(master);
    oscillator.start(now);
    oscillator.stop(now + 1.1);
  };

  const setButtonState = (playing) => {
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", playing ? "暂停蛋岛轻音乐" : "播放蛋岛轻音乐");
  };

  const stop = async () => {
    if (timer) window.clearInterval(timer);
    timer = null;
    setButtonState(false);
    const closingContext = context;
    context = null;
    master = null;
    if (closingContext && closingContext.state !== "closed") await closingContext.close();
  };

  const start = async () => {
    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = 0.035;
    master.connect(context.destination);
    await context.resume();
    playNote();
    timer = window.setInterval(playNote, 1250);
    setButtonState(true);
  };

  button.addEventListener("click", async () => {
    try {
      if (timer) await stop();
      else await start();
    } catch {
      await stop();
      showToast("轻音乐暂时没有播放成功");
    }
  });
  window.addEventListener("beforeunload", () => { void stop(); }, { once: true });
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function shuffle(list) {
  const copyList = [...list];
  for (let index = copyList.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [copyList[index], copyList[target]] = [copyList[target], copyList[index]];
  }
  return copyList;
}

function canUsePet(id) {
  return state.creatorMode || state.unlockedPets.includes(Number(id));
}

function canUseItem(id) {
  return state.creatorMode || state.unlockedItems.includes(id);
}

function addMilk(amount, reason) {
  const value = Number(amount);
  if (!value) return;
  state.milk = Math.max(0, state.milk + value);
  state.milkHistory.push({ id: crypto.randomUUID(), amount: value, reason, at: new Date().toISOString() });
  state.milkHistory = state.milkHistory.slice(-80);
  renderMilk();
}

function spendMilk(amount, reason) {
  if (state.creatorMode) return true;
  if (state.milk < amount) {
    showToast(`还差 ${amount - state.milk} 点纯牛奶`);
    return false;
  }
  addMilk(-amount, reason);
  return true;
}

function renderMilk() {
  byId("milk-balance").textContent = String(state.milk);
  const history = byId("milk-history");
  if (!history) return;
  const records = [...state.milkHistory].reverse().slice(0, 12);
  history.innerHTML = records.length ? records.map((entry) => {
    const date = new Date(entry.at);
    const time = Number.isNaN(date.getTime()) ? "" : `${date.getMonth() + 1}.${date.getDate()} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    return `<div class="history-row"><span>${escapeHtml(entry.reason)} · ${time}</span><strong class="${entry.amount > 0 ? "is-plus" : "is-minus"}">${entry.amount > 0 ? "+" : ""}${entry.amount}</strong></div>`;
  }).join("") : '<p class="history-empty">第一滴纯牛奶，正在路上。</p>';
}

function escapeHtml(value) {
  const node = document.createElement("span");
  node.textContent = String(value);
  return node.innerHTML;
}

function setupNavigation() {
  const navigate = (viewName) => {
    document.querySelectorAll(".view").forEach((view) => {
      const active = view.id === `view-${viewName}`;
      view.classList.toggle("is-active", active);
      view.hidden = !active;
    });
    document.querySelectorAll(".nav-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === viewName));
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewName === "polaroid") drawPolaroid();
    if (viewName === "island") renderIsland();
    if (viewName === "settings") renderSettings();
    if (viewName === "study" && studyTab === "vocab") requestAnimationFrame(drawVocabLines);
  };
  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.view)));
  document.querySelectorAll("[data-nav]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.nav)));
}

function randomAdoptionChoices() {
  return shuffle(PETS.map((pet) => pet.id)).slice(0, 3);
}

function setupAdoption() {
  const onboarding = byId("onboarding");
  if (state.adopted) {
    onboarding.hidden = true;
    return;
  }
  onboarding.hidden = false;
  if (state.adoptionChoices.length !== 3) {
    state.adoptionChoices = randomAdoptionChoices();
    persistState();
  }
  const colors = [
    { id: "cream", label: "奶白色", face: "˙ ᵕ ˙" },
    { id: "yellow", label: "淡黄色", face: "˙ ◡ ˙" },
    { id: "purple", label: "淡紫色", face: "˙ ꒳ ˙" },
  ];
  byId("egg-choices").innerHTML = colors.map((color, index) => `<button class="egg-option" type="button" data-egg="${color.id}" data-pet="${state.adoptionChoices[index]}" role="radio" aria-checked="false"><span class="egg-shape egg-${color.id}">${color.face}</span><strong>${color.label}</strong><small>里面有一位神秘伙伴</small></button>`).join("");
  document.querySelectorAll(".egg-option").forEach((button) => button.addEventListener("click", () => {
    selectedEgg = { color: button.dataset.egg, petId: Number(button.dataset.pet) };
    document.querySelectorAll(".egg-option").forEach((entry) => {
      const selected = entry === button;
      entry.classList.toggle("is-selected", selected);
      entry.setAttribute("aria-checked", String(selected));
    });
    byId("adopt-button").disabled = false;
  }));
  byId("adopt-button").addEventListener("click", () => {
    if (!selectedEgg) return;
    byId("hatched-pet").src = petSource(selectedEgg.petId);
    byId("hatch-message").textContent = `${PETS[selectedEgg.petId - 1].name}破壳啦。今天开始，一起把小事慢慢孵化。`;
    byId("egg-choices").hidden = true;
    byId("adopt-button").hidden = true;
    byId("hatch-reveal").hidden = false;
  });
  byId("enter-app-button").addEventListener("click", async () => {
    state.adopted = true;
    state.eggColor = selectedEgg.color;
    state.petId = selectedEgg.petId;
    state.unlockedPets = [selectedEgg.petId];
    selectedPolaroidPet = selectedEgg.petId;
    addMilk(0, "");
    await persistState();
    onboarding.hidden = true;
    renderAll();
    if (desktop) desktop.celebrate("你好。今天开始，一起生活吧。");
    showToast("领养成功 · 初始纯牛奶 30");
  });
}

function renderDailyQuote() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const day = Math.floor((new Date() - start) / 86400000);
  const quote = QUOTES[day % QUOTES.length];
  const quoteText = byId("daily-quote");
  const quoteSource = byId("daily-quote-source");
  if (quoteText) quoteText.textContent = quote.text;
  if (quoteSource) quoteSource.textContent = quote.source;
}

function renderPetEverywhere() {
  const source = petSource(state.petId);
  ["stage-pet-image", "island-pet", "focus-pet"].forEach((id) => {
    const element = byId(id);
    if (element) element.src = source;
  });
  selectedPolaroidPet = canUsePet(selectedPolaroidPet) ? selectedPolaroidPet : state.petId;
  renderPolaroidPets();
}

function setupPetInteraction() {
  const stage = byId("stage-pet");
  const container = byId("pet-stage");
  let drag = null;
  stage.addEventListener("pointerdown", (event) => {
    drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, left: stage.offsetLeft, top: stage.offsetTop, moved: false };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    const x = Math.max(stage.offsetWidth / 2, Math.min(container.clientWidth - stage.offsetWidth / 2, drag.left + dx));
    const y = Math.max(50, Math.min(container.clientHeight - stage.offsetHeight, drag.top + dy));
    stage.style.left = `${x}px`;
    stage.style.top = `${y}px`;
  });
  const finish = async () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    if (!moved) await interactWithPet(pick(PET_PHRASES));
  };
  stage.addEventListener("pointerup", finish);
  stage.addEventListener("pointercancel", finish);
  stage.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      interactWithPet(pick(PET_PHRASES));
    }
  });
  document.querySelectorAll("[data-mood]").forEach((button) => button.addEventListener("click", () => interactWithPet(pick(MOOD_PHRASES[button.dataset.mood]), true)));
}

async function interactWithPet(message, mood = false) {
  byId("speech-bubble").textContent = message;
  const stage = byId("stage-pet");
  stage.animate([{ transform: "translateX(-50%) translateY(0) scale(1)" }, { transform: "translateX(-50%) translateY(-12px) scale(1.04)" }, { transform: "translateX(-50%) translateY(0) scale(1)" }], { duration: 520 });
  if (state.lastDailyInteraction !== todayKey()) {
    state.lastDailyInteraction = todayKey();
    addMilk(3, "今日首次互动");
    await persistState();
    showToast("陪伴 +3 纯牛奶");
  } else if (mood) {
    await persistState();
  }
}

function setupTasks() {
  const dateInput = byId("task-date-input");
  const timeInput = byId("task-time-input");
  dateInput.value = todayKey();
  const nextHour = new Date(Date.now() + 3600000);
  timeInput.value = `${String(nextHour.getHours()).padStart(2, "0")}:${String(nextHour.getMinutes()).padStart(2, "0")}`;
  byId("task-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = byId("task-title-input").value.trim();
    if (!title) return;
    state.tasks.push({ id: crypto.randomUUID(), title, date: dateInput.value, time: timeInput.value, completed: false, notified: false, milkRewarded: false, completedAt: null });
    byId("task-title-input").value = "";
    await persistState();
    renderTasks();
    showToast("小事已经放进蛋里");
  });
  reminderTimer = setInterval(checkBrowserReminders, 15000);
}

function checkBrowserReminders() {
  if (desktop) return;
  const now = Date.now();
  let changed = false;
  state.tasks.forEach((task) => {
    if (task.completed || task.notified) return;
    const due = new Date(`${task.date}T${task.time}:00`).getTime();
    if (Number.isFinite(due) && due <= now) {
      task.notified = true;
      changed = true;
      showToast(`该去完成「${task.title}」啦`);
      byId("speech-bubble").textContent = `该去完成「${task.title}」啦。`;
    }
  });
  if (changed) persistState();
}

function renderTasks() {
  const list = byId("task-list");
  const today = todayKey();
  const completedToday = state.tasks.filter((task) => task.completed && (task.completedAt || "").startsWith(today)).length;
  byId("complete-count").textContent = String(completedToday);
  byId("task-total-count").textContent = String(state.tasks.length);
  if (!state.tasks.length) {
    list.innerHTML = '<p class="task-empty">蛋里还是空空的。<br/>放进一件想完成的小事吧。</p>';
    return;
  }
  list.innerHTML = [...state.tasks].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)).map((task) => {
    const due = new Date(`${task.date}T${task.time}:00`).getTime();
    const overdue = !task.completed && Number.isFinite(due) && due < Date.now();
    return `<article class="task-row ${task.completed ? "is-done" : ""}" data-task-id="${task.id}"><button class="task-check" type="button" aria-label="${task.completed ? "标记为未完成" : "完成这件小事"}">${task.completed ? "✓" : ""}</button><div><strong class="task-name">${escapeHtml(task.title)}</strong><div class="task-meta ${overdue ? "task-due" : ""}">${escapeHtml(task.date)} · ${escapeHtml(task.time)}${overdue ? " · 到时间啦" : ""}</div></div><span class="task-milk">${task.milkRewarded ? "已得 +5" : "完成 +5"}</span><button class="task-delete" type="button" aria-label="删除">×</button></article>`;
  }).join("");
  list.querySelectorAll(".task-row").forEach((row) => {
    const task = state.tasks.find((entry) => entry.id === row.dataset.taskId);
    row.querySelector(".task-check").addEventListener("click", async () => {
      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      if (task.completed && !task.milkRewarded) {
        task.milkRewarded = true;
        addMilk(5, `完成：${task.title}`);
        if (desktop) desktop.celebrate("今天又孵化了一点勇敢。");
        showToast("小事完成 · +5 纯牛奶");
      }
      await persistState();
      renderTasks();
    });
    row.querySelector(".task-delete").addEventListener("click", async () => {
      state.tasks = state.tasks.filter((entry) => entry.id !== task.id);
      await persistState();
      renderTasks();
    });
  });
}

function setupIsland() {
  document.querySelectorAll("[data-inventory-tab]").forEach((button) => button.addEventListener("click", () => {
    inventoryTab = button.dataset.inventoryTab;
    document.querySelectorAll("[data-inventory-tab]").forEach((entry) => {
      const active = entry === button;
      entry.classList.toggle("is-active", active);
      entry.setAttribute("aria-selected", String(active));
    });
    renderInventory();
  }));
}

function renderIsland() {
  byId("island-pet").src = petSource(state.petId);
  renderRecords();
  renderInventory();
}

function renderRecords() {
  byId("record-grid").innerHTML = RECORDS.map((record) => {
    const unlocked = state.creatorMode || state.unlockedRecords.includes(record.id);
    return `<button class="record-card ${unlocked ? "" : "is-locked"}" type="button" data-record-id="${record.id}"><span class="record-disc"><img src="${record.image}" alt="${escapeHtml(record.name)}唱片"/></span><small>${unlocked ? escapeHtml(record.name) : `解锁 ${record.price}`}</small></button>`;
  }).join("");
  document.querySelectorAll("[data-record-id]").forEach((button) => button.addEventListener("click", async () => {
    const record = RECORDS.find((entry) => entry.id === button.dataset.recordId);
    if (!canUseRecord(record.id)) {
      if (!spendMilk(record.price, `解锁唱片：${record.name}`)) return;
      state.unlockedRecords.push(record.id);
      await persistState();
      renderRecords();
    }
    byId("island-message").textContent = `已把《${record.name}》放上唱片墙。`;
  }));
}

function canUseRecord(id) {
  return state.creatorMode || state.unlockedRecords.includes(id);
}

function renderInventory() {
  const entries = ITEMS.filter((item) => item.type === inventoryTab);
  byId("inventory-grid").innerHTML = entries.map((item) => {
    const unlocked = canUseItem(item.id);
    return `<button class="item-card ${unlocked ? "" : "is-locked"}" type="button" data-item-id="${item.id}"><img src="${itemSource(item.id)}" alt="${escapeHtml(item.name)}"/><strong>${escapeHtml(item.name)}</strong><small>${unlocked ? (item.type === "food" ? "喂给它" : "一起玩") : `${item.price} 纯牛奶`}</small></button>`;
  }).join("");
  byId("inventory-grid").querySelectorAll("[data-item-id]").forEach((button) => button.addEventListener("click", async () => {
    const item = ITEMS.find((entry) => entry.id === button.dataset.itemId);
    if (!canUseItem(item.id)) {
      if (!spendMilk(item.price, `解锁：${item.name}`)) return;
      state.unlockedItems.push(item.id);
      await persistState();
      renderInventory();
      showToast(`${item.name} 已永久放进背包`);
    }
    useIslandItem(item);
  }));
}

function useIslandItem(item) {
  const effect = byId("island-item-effect");
  effect.src = itemSource(item.id);
  effect.hidden = false;
  effect.getAnimations().forEach((animation) => animation.cancel());
  effect.animate([{ transform: "scale(.2) rotate(-15deg)", opacity: 0 }, { transform: "scale(1.08) rotate(3deg)", opacity: 1 }, { transform: "scale(1)", opacity: 1 }], { duration: 600 });
  byId("island-message").textContent = item.message;
  const particles = byId("island-particles");
  particles.innerHTML = Array.from({ length: 7 }, (_, index) => `<span class="particle" style="left:${39 + Math.random() * 24}%;top:${31 + Math.random() * 20}%;animation-delay:${index * 45}ms">${item.type === "food" ? "♡" : "✦"}</span>`).join("");
  setTimeout(() => { effect.hidden = true; particles.innerHTML = ""; }, 2600);
}

function setupStudy() {
  document.querySelectorAll("[data-study-tab]").forEach((button) => button.addEventListener("click", () => {
    studyTab = button.dataset.studyTab;
    document.querySelectorAll("[data-study-tab]").forEach((entry) => {
      const active = entry === button;
      entry.classList.toggle("is-active", active);
      entry.setAttribute("aria-selected", String(active));
    });
    byId("study-focus").hidden = studyTab !== "focus";
    byId("study-vocab").hidden = studyTab !== "vocab";
    if (studyTab === "vocab") requestAnimationFrame(drawVocabLines);
  }));
  document.querySelectorAll("[data-duration]").forEach((button) => button.addEventListener("click", async () => {
    if (state.focus.status === "running") return;
    state.focus.duration = Number(button.dataset.duration);
    state.focus.remainingMs = state.focus.duration * 60000;
    state.focus.status = "idle";
    document.querySelectorAll("[data-duration]").forEach((entry) => entry.classList.toggle("is-selected", entry === button));
    await persistState();
    renderFocus();
  }));
  byId("focus-start").addEventListener("click", toggleFocus);
  byId("focus-reset").addEventListener("click", resetFocus);
  setupVocab();
}

function focusReward(duration) {
  if (duration >= 45) return 25;
  if (duration >= 25) return 15;
  return 5;
}

async function toggleFocus() {
  if (state.focus.status === "running") {
    state.focus.remainingMs = Math.max(0, state.focus.endAt - Date.now());
    state.focus.status = "paused";
    state.focus.endAt = null;
    clearInterval(focusTimer);
    await persistState();
    renderFocus();
    return;
  }
  const previousStatus = state.focus.status;
  if (state.focus.remainingMs <= 0 || previousStatus === "finished") state.focus.remainingMs = state.focus.duration * 60000;
  state.focus.status = "running";
  state.focus.task = byId("focus-task-input").value.trim();
  if (previousStatus !== "paused" || !state.focus.sessionId) state.focus.sessionId = crypto.randomUUID();
  state.focus.endAt = Date.now() + state.focus.remainingMs;
  await persistState();
  runFocusTimer();
  renderFocus();
}

async function resetFocus() {
  clearInterval(focusTimer);
  state.focus.status = "idle";
  state.focus.remainingMs = state.focus.duration * 60000;
  state.focus.endAt = null;
  state.focus.sessionId = null;
  await persistState();
  renderFocus();
}

function runFocusTimer() {
  clearInterval(focusTimer);
  focusTimer = setInterval(async () => {
    if (state.focus.status !== "running") return;
    state.focus.remainingMs = Math.max(0, state.focus.endAt - Date.now());
    renderFocus();
    if (state.focus.remainingMs <= 0) await completeFocus();
  }, 500);
}

async function completeFocus() {
  clearInterval(focusTimer);
  const sessionId = state.focus.sessionId || crypto.randomUUID();
  state.focus.status = "finished";
  state.focus.remainingMs = 0;
  state.focus.endAt = null;
  if (!state.focus.rewardedSessions.includes(sessionId)) {
    const reward = focusReward(state.focus.duration);
    state.focus.rewardedSessions.push(sessionId);
    state.focus.rewardedSessions = state.focus.rewardedSessions.slice(-40);
    addMilk(reward, `${state.focus.duration} 分钟专注孵化`);
    showToast(`专注完成 · +${reward} 纯牛奶`);
    if (desktop) desktop.celebrate("专注完成。今天又孵化了一点勇敢。");
  }
  await persistState();
  renderFocus();
}

function reconcileFocus() {
  if (state.focus.status !== "running") return;
  const remaining = Number(state.focus.endAt) - Date.now();
  state.focus.remainingMs = Math.max(0, remaining);
  if (remaining <= 0) completeFocus();
  else runFocusTimer();
}

function renderFocus() {
  const remaining = state.focus.status === "running" ? Math.max(0, state.focus.endAt - Date.now()) : state.focus.remainingMs;
  const seconds = Math.ceil(remaining / 1000);
  byId("focus-time").textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  byId("focus-task-input").value = state.focus.task || byId("focus-task-input").value;
  const egg = byId("focus-egg");
  egg.classList.toggle("is-running", state.focus.status === "running" || state.focus.status === "paused");
  egg.classList.toggle("is-complete", state.focus.status === "finished");
  byId("focus-start").textContent = state.focus.status === "running" ? "暂停一下" : (state.focus.status === "paused" ? "继续孵化" : "开始孵化");
  byId("focus-label").textContent = state.focus.status === "running" ? "正在孵化" : state.focus.status === "paused" ? "暂时停一停" : state.focus.status === "finished" ? "破壳成功" : "准备孵化";
  byId("focus-status").textContent = state.focus.status === "finished" ? "完成啦。你安静坐下来的每一分钟都算数。" : state.focus.status === "running" ? `正在陪你专注${state.focus.task ? `：${state.focus.task}` : ""}` : "选择一段时间，让它陪你安静坐一会儿。";
  document.querySelectorAll("[data-duration]").forEach((button) => button.classList.toggle("is-selected", Number(button.dataset.duration) === state.focus.duration));
}

function setupVocab() {
  const levels = window.AN_EGG_VOCAB_LEVELS || [];
  const select = byId("vocab-level-select");
  select.innerHTML = levels.map((level, index) => `<option value="${index}">第 ${index + 1} 关${state.vocab.cleared.includes(index) ? " ✓" : ""}</option>`).join("");
  select.value = String(Math.min(state.vocab.currentLevel, Math.max(0, levels.length - 1)));
  select.addEventListener("change", async () => {
    state.vocab.currentLevel = Number(select.value);
    await persistState();
    startVocabLevel();
  });
  byId("vocab-restart").addEventListener("click", startVocabLevel);
  startVocabLevel();
}

function startVocabLevel() {
  const levels = window.AN_EGG_VOCAB_LEVELS || [];
  const level = levels[state.vocab.currentLevel];
  const words = Array.isArray(level) ? level : (level?.words || []);
  vocabPairs = words.map((word, index) => ({
    en: word.en || word.word,
    zh: word.zh || word.meaning,
    id: `${state.vocab.currentLevel}-${index}`,
  }));
  vocabMatched = new Set();
  vocabSelectedEnglish = null;
  vocabSelectedChinese = null;
  vocabSessionComplete = false;
  renderVocab();
  byId("vocab-feedback").textContent = "先点一个英文，再点它的中文意思。";
}

function renderVocab() {
  byId("vocab-english").innerHTML = shuffle(vocabPairs).map((pair) => `<button class="word-button ${vocabMatched.has(pair.id) ? "is-matched" : ""}" type="button" data-word-kind="en" data-pair-id="${pair.id}">${escapeHtml(pair.en)}</button>`).join("");
  byId("vocab-chinese").innerHTML = shuffle(vocabPairs).map((pair) => `<button class="word-button ${vocabMatched.has(pair.id) ? "is-matched" : ""}" type="button" data-word-kind="zh" data-pair-id="${pair.id}">${escapeHtml(pair.zh)}</button>`).join("");
  document.querySelectorAll("[data-word-kind]").forEach((button) => button.addEventListener("click", () => selectVocabButton(button)));
  byId("vocab-progress").textContent = `${vocabMatched.size} / ${vocabPairs.length}`;
  requestAnimationFrame(drawVocabLines);
}

function selectVocabButton(button) {
  if (button.classList.contains("is-matched")) return;
  const kind = button.dataset.wordKind;
  const previous = kind === "en" ? vocabSelectedEnglish : vocabSelectedChinese;
  if (previous) previous.classList.remove("is-selected");
  button.classList.add("is-selected");
  if (kind === "en") vocabSelectedEnglish = button;
  else vocabSelectedChinese = button;
  if (!vocabSelectedEnglish || !vocabSelectedChinese) return;
  if (vocabSelectedEnglish.dataset.pairId === vocabSelectedChinese.dataset.pairId) {
    vocabMatched.add(vocabSelectedEnglish.dataset.pairId);
    vocabSelectedEnglish.classList.add("is-matched");
    vocabSelectedChinese.classList.add("is-matched");
    vocabSelectedEnglish.classList.remove("is-selected");
    vocabSelectedChinese.classList.remove("is-selected");
    vocabSelectedEnglish = null;
    vocabSelectedChinese = null;
    byId("vocab-progress").textContent = `${vocabMatched.size} / ${vocabPairs.length}`;
    byId("vocab-feedback").textContent = "连上啦。继续下一组。";
    drawVocabLines();
    if (vocabMatched.size === vocabPairs.length && !vocabSessionComplete) completeVocabLevel();
  } else {
    const wrong = [vocabSelectedEnglish, vocabSelectedChinese];
    wrong.forEach((entry) => entry.classList.add("is-wrong"));
    byId("vocab-feedback").textContent = "这条线没有牵对，再看一眼。";
    setTimeout(() => wrong.forEach((entry) => entry.classList.remove("is-wrong", "is-selected")), 420);
    vocabSelectedEnglish = null;
    vocabSelectedChinese = null;
  }
}

function drawVocabLines() {
  const board = byId("vocab-board");
  const svg = byId("vocab-lines");
  if (!board || board.hidden || !board.offsetWidth) return;
  const boardRect = board.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
  svg.innerHTML = [...vocabMatched].map((id) => {
    const en = board.querySelector(`[data-word-kind="en"][data-pair-id="${id}"]`);
    const zh = board.querySelector(`[data-word-kind="zh"][data-pair-id="${id}"]`);
    if (!en || !zh) return "";
    const a = en.getBoundingClientRect();
    const b = zh.getBoundingClientRect();
    return `<line x1="${a.right - boardRect.left}" y1="${a.top + a.height / 2 - boardRect.top}" x2="${b.left - boardRect.left}" y2="${b.top + b.height / 2 - boardRect.top}"/>`;
  }).join("");
}

async function completeVocabLevel() {
  vocabSessionComplete = true;
  const level = state.vocab.currentLevel;
  const firstClear = !state.vocab.cleared.includes(level);
  let reward = firstClear ? 8 : 1;
  if (firstClear) state.vocab.cleared.push(level);
  else {
    if (state.vocab.dailyReplay.date !== todayKey()) state.vocab.dailyReplay = { date: todayKey(), count: 0 };
    if (state.vocab.dailyReplay.count >= 5) reward = 0;
    else state.vocab.dailyReplay.count += 1;
  }
  if (reward) addMilk(reward, `词汇第 ${level + 1} 关${firstClear ? "通关" : "复习"}`);
  byId("vocab-feedback").textContent = reward ? `全部连对！获得 ${reward} 点纯牛奶。` : "全部连对！今天的复习奖励已经领满。";
  showToast(reward ? `词汇通关 · +${reward} 纯牛奶` : "闯关成功");
  await persistState();
  setupVocabOptionsOnly();
  if (desktop) desktop.celebrate("词汇闯关成功。又积攒了一点纯牛奶。");
}

function setupVocabOptionsOnly() {
  const select = byId("vocab-level-select");
  const levels = window.AN_EGG_VOCAB_LEVELS || [];
  select.innerHTML = levels.map((level, index) => `<option value="${index}">第 ${index + 1} 关${state.vocab.cleared.includes(index) ? " ✓" : ""}</option>`).join("");
  select.value = String(state.vocab.currentLevel);
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

function drawImageCover(context, image, x, y, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  context.save(); context.beginPath(); context.rect(x, y, width, height); context.clip();
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight); context.restore();
}

function drawImageContain(context, image, x, y, width, height) {
  const scale = Math.min(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function drawPlaceholder(context, box) {
  context.fillStyle = "#d8d1c6"; context.fillRect(box.x, box.y, box.width, box.height);
  context.strokeStyle = "#857e73"; context.lineWidth = 3; context.setLineDash([14, 12]); context.strokeRect(box.x + 18, box.y + 18, box.width - 36, box.height - 36); context.setLineDash([]);
  context.fillStyle = "#625d55"; context.textAlign = "center"; context.font = '34px "AnEggHand", sans-serif'; context.fillText("上传一张今天的照片", box.x + box.width / 2, box.y + box.height / 2);
}

function drawRecord(context, x, y, radius) {
  const gradient = context.createRadialGradient(x, y, 10, x, y, radius); gradient.addColorStop(0, "#272521"); gradient.addColorStop(.18, "#11110f"); gradient.addColorStop(.19, "#31302c"); gradient.addColorStop(1, "#11110f");
  context.fillStyle = gradient; context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fill(); context.strokeStyle = "rgba(255,255,255,.13)"; context.lineWidth = 2;
  for (let ring = .28; ring < .94; ring += .08) { context.beginPath(); context.arc(x, y, radius * ring, 0, Math.PI * 2); context.stroke(); }
  context.fillStyle = "#d9cfe8"; context.beginPath(); context.arc(x, y, radius * .22, 0, Math.PI * 2); context.fill(); context.fillStyle = "#f4f0e7"; context.beginPath(); context.arc(x, y, 7, 0, Math.PI * 2); context.fill();
}

function drawStar(context, x, y, radius) {
  context.save(); context.translate(x, y); context.rotate(-.15); context.beginPath();
  for (let point = 0; point < 10; point += 1) { const angle = -Math.PI / 2 + point * Math.PI / 5; const size = point % 2 === 0 ? radius : radius * .45; const px = Math.cos(angle) * size; const py = Math.sin(angle) * size; if (!point) context.moveTo(px, py); else context.lineTo(px, py); }
  context.closePath(); context.fillStyle = "#cfc1ea"; context.fill(); context.strokeStyle = "#292720"; context.lineWidth = 3; context.stroke(); context.restore();
}

function fitCaption(context, text, maxWidth) {
  let size = 44;
  while (size > 24) { context.font = `${size}px "AnEggHand", "Microsoft YaHei", sans-serif`; if (context.measureText(text).width <= maxWidth) break; size -= 1; }
}

async function drawPolaroid() {
  const canvas = byId("polaroid-canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const caption = byId("caption-input").value.trim() || "今天也孵化了一点勇敢";
  const petImage = await loadImage(petSource(selectedPolaroidPet)).catch(() => null);
  await document.fonts?.ready;
  context.clearRect(0, 0, canvas.width, canvas.height); context.fillStyle = "#e9e4da"; context.fillRect(0, 0, canvas.width, canvas.height);
  let photoBox; let cardBox;
  if (selectedFrame === "1") { drawRecord(context, 190, 520, 235); cardBox = { x: 245, y: 70, w: 610, h: 955 }; }
  else if (selectedFrame === "2") { cardBox = { x: 75, y: 70, w: 750, h: 950 }; }
  else { cardBox = { x: 90, y: 55, w: 720, h: 980 }; }
  context.fillStyle = "rgba(41,39,32,.12)"; context.fillRect(cardBox.x + 14, cardBox.y + 16, cardBox.w, cardBox.h); context.fillStyle = "#fffefa"; context.fillRect(cardBox.x, cardBox.y, cardBox.w, cardBox.h);
  if (selectedFrame === "3") drawStar(context, 105, 112, 75);
  if (selectedFrame === "2") { context.save(); context.translate(450, 74); context.rotate(.06); context.fillStyle = "rgba(199,185,226,.88)"; context.fillRect(-90, -24, 180, 58); context.restore(); }
  photoBox = { x: cardBox.x + 48, y: cardBox.y + 70, width: cardBox.w - 96, height: 610 };
  if (photoImage) drawImageCover(context, photoImage, photoBox.x, photoBox.y, photoBox.width, photoBox.height); else drawPlaceholder(context, photoBox);
  const petBox = { x: cardBox.x + cardBox.w - 210, y: photoBox.y + photoBox.height - 190, width: 190, height: 190 };
  if (petImage) drawImageContain(context, petImage, petBox.x, petBox.y, petBox.width, petBox.height);
  const captionX = cardBox.x + 50; const captionY = cardBox.y + cardBox.h - 155; const captionWidth = cardBox.w - 100;
  context.fillStyle = "#292720"; context.textAlign = "left"; fitCaption(context, caption, captionWidth); context.fillText(caption, captionX, captionY);
  context.fillStyle = "#777267"; context.font = '21px "AnEggHand", sans-serif'; context.fillText(`AN EGG DAILY  ·  ${todayKey().replaceAll("-", ".")}`, captionX, captionY + 54);
}

function renderPolaroidPets() {
  const container = byId("polaroid-pets");
  if (!container) return;
  const available = PETS.filter((pet) => canUsePet(pet.id));
  container.innerHTML = available.map((pet) => `<button class="pet-option ${pet.id === selectedPolaroidPet ? "is-selected" : ""}" type="button" data-polaroid-pet="${pet.id}" title="${pet.name}"><img src="${petSource(pet.id)}" alt="${pet.name}"/></button>`).join("");
  container.querySelectorAll("[data-polaroid-pet]").forEach((button) => button.addEventListener("click", () => {
    selectedPolaroidPet = Number(button.dataset.polaroidPet);
    renderPolaroidPets(); drawPolaroid();
  }));
}

function setupPolaroid() {
  byId("photo-input").addEventListener("change", (event) => {
    const file = event.target.files?.[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = () => { const image = new Image(); image.onload = () => { photoImage = image; drawPolaroid(); showToast("照片已经放进来啦"); }; image.src = reader.result; }; reader.readAsDataURL(file);
  });
  document.querySelectorAll("[data-frame]").forEach((button) => button.addEventListener("click", () => {
    selectedFrame = button.dataset.frame; document.querySelectorAll("[data-frame]").forEach((entry) => entry.classList.toggle("is-selected", entry === button)); drawPolaroid();
  }));
  byId("caption-input").addEventListener("input", drawPolaroid);
  byId("export-button").addEventListener("click", async () => {
    await drawPolaroid(); const dataUrl = byId("polaroid-canvas").toDataURL("image/png");
    if (desktop) { const result = await desktop.saveImage(dataUrl); if (result?.saved) showToast("纪念卡已保存"); return; }
    const link = document.createElement("a"); link.download = `an-egg-${todayKey()}.png`; link.href = dataUrl; link.click(); showToast("纪念卡已导出");
  });
}

function setupSettings() {
  const autoLaunch = byId("auto-launch-toggle");
  const alwaysOnTop = byId("always-on-top-toggle");
  autoLaunch.addEventListener("change", async () => { state.settings.autoLaunch = autoLaunch.checked; if (desktop) await desktop.setAutoLaunch(autoLaunch.checked); await persistState(); showToast(autoLaunch.checked ? "已开启开机启动" : "已关闭开机启动"); });
  alwaysOnTop.addEventListener("change", async () => { state.settings.alwaysOnTop = alwaysOnTop.checked; if (desktop) await desktop.setAlwaysOnTop(alwaysOnTop.checked); await persistState(); });
  byId("pet-size-select").addEventListener("change", async (event) => { state.settings.petSize = event.target.value; if (desktop?.setPetSize) await desktop.setPetSize(event.target.value); await persistState(); showToast("桌宠大小已调整"); });
  byId("creator-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (byId("creator-code").value.trim().toUpperCase() !== CREATOR_CODE) { showToast("兑换码没有对上"); return; }
    state.creatorMode = true; byId("creator-code").value = ""; await persistState(); renderAll(); showToast("创作者通行证已开启 · 全部内容可试用");
  });
  byId("creator-exit").addEventListener("click", async () => {
    state.creatorMode = false;
    if (!state.unlockedPets.includes(state.petId)) state.petId = state.unlockedPets[0] || 1;
    await persistState(); renderAll(); showToast("已回到正常解锁进度");
  });
  byId("exit-app-button").addEventListener("click", async () => {
    if (!desktop?.quitApp) {
      showToast("网页版请直接关闭浏览器标签页");
      return;
    }
    await desktop.quitApp();
  });
  byId("reset-app-button").addEventListener("click", async () => {
    const confirmed = window.confirm("重置后会清空日程、纯牛奶、解锁内容、专注记录和设置，并重新进入三颗蛋的领养流程。\n\n确定继续吗？");
    if (!confirmed) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("an-egg-state");
    if (desktop?.resetApp) await desktop.resetApp();
    window.location.reload();
  });
}

function renderSettings() {
  byId("auto-launch-toggle").checked = Boolean(state.settings.autoLaunch);
  byId("always-on-top-toggle").checked = state.settings.alwaysOnTop !== false;
  byId("pet-size-select").value = state.settings.petSize || "small";
  byId("desktop-note").textContent = desktop ? "这些设置会立即同步到 Windows 桌宠和系统托盘。" : "网页版会保留偏好；Windows 版可常驻最上层并开机启动。";
  const usableCount = state.creatorMode ? PETS.length : state.unlockedPets.length;
  byId("pet-unlock-count").textContent = `${usableCount} / ${PETS.length}${state.creatorMode ? " · 试用" : ""}`;
  byId("settings-pets").innerHTML = PETS.map((pet) => {
    const unlocked = canUsePet(pet.id);
    return `<button class="pet-collect-card ${unlocked ? "" : "is-locked"} ${pet.id === state.petId ? "is-selected" : ""}" type="button" data-pet-id="${pet.id}"><img src="${petSource(pet.id)}" alt="${pet.name}"/><strong>${pet.name}</strong><small>${unlocked ? (pet.id === state.petId ? "正在陪你" : "点击换上") : `${pet.price} 纯牛奶`}</small></button>`;
  }).join("");
  byId("settings-pets").querySelectorAll("[data-pet-id]").forEach((button) => button.addEventListener("click", async () => {
    const pet = PETS.find((entry) => entry.id === Number(button.dataset.petId));
    if (!canUsePet(pet.id)) {
      if (!spendMilk(pet.price, `解锁角色：${pet.name}`)) return;
      state.unlockedPets.push(pet.id);
      showToast(`${pet.name} 已永久解锁`);
    }
    state.petId = pet.id; selectedPolaroidPet = pet.id; await persistState(); renderAll();
  }));
  const status = document.querySelector(".creator-status");
  status.classList.toggle("is-active", state.creatorMode);
  byId("creator-status-text").textContent = state.creatorMode ? "已开启 · 全部可试用" : "未开启";
  byId("creator-exit").hidden = !state.creatorMode;
  renderMilk();
}

function renderAll() {
  renderMilk(); renderDailyQuote(); renderPetEverywhere(); renderTasks(); renderIsland(); renderFocus(); renderSettings();
}

function setupDates() {
  const now = new Date();
  byId("footer-date").textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
}

async function bootstrap() {
  setupSplash();
  state = await loadState();
  selectedPolaroidPet = state.petId;
  setupDates(); setupAmbientMusic(); setupNavigation(); setupAdoption(); setupPetInteraction(); setupTasks(); setupIsland(); setupStudy(); setupPolaroid(); setupSettings();
  reconcileFocus(); renderAll(); checkBrowserReminders();
  window.addEventListener("resize", () => { if (studyTab === "vocab") drawVocabLines(); });
  if (desktop) {
    desktop.onState((nextState) => {
      const next = normalizeState(nextState);
      if (JSON.stringify(next) === JSON.stringify(state)) return;
      state = next; renderAll();
    });
    desktop.onReminder((message) => { showToast(message); byId("speech-bubble").textContent = message; });
    desktop.onCelebrate((message) => showToast(message));
  }
}

bootstrap();
