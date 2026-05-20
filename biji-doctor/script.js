const MOCK_REPORT = {
  platform: "小红书",
  niche: "护肤",
  problem: "流量差",
  original: `换季脸又红又痒😭 敏感肌真的太难了！
试了好多面霜都刺痛，直到闺蜜安利这款修护霜——
质地像酸奶一样，涂上去凉凉的很舒服，
三天 redness 就退了不少！姐妹们冲！
#敏感肌护肤 #修护屏障 #换季必备`,
  summary: "标题缺乏钩子，开篇情绪宣泄替代了用户痛点共鸣，导致完播率低、互动弱，自然流量难以起量。",
  titles: [
    "换季脸红发痒？敏感肌踩坑半年只留这一支",
    "不是广告｜烂脸3个月我只推这款修护霜",
    "敏感肌姐妹先看这个：屏障没修好别乱上功效品"
  ],
  rewrite: `换季脸红发痒？敏感肌别乱试面霜。

我踩坑半年，最后只留这一支修护霜：
酸奶质地、上脸微凉不刺痛，屏障稳了才敢化妆。

自用 3 天泛红明显变淡，不是广告，是怕你们再烂脸。

敏感肌姐妹：先修护、再功效，别本末倒置。`,
  goldenQuotes: ["先修护、再功效", "不是广告，是怕你们再烂脸", "酸奶质地、上脸微凉"],
  tags: ["#敏感肌护肤", "#修护屏障", "#换季护肤", "#敏感肌推荐", "#护肤避坑", "#屏障修复", "#换季必备"],
  analysis: [
    { title: "痛点前置", desc: "把「太难了😭」改成痛点问句，3 秒留住划走的人，完播率提升明显。" },
    { title: "情绪共鸣", desc: "「踩坑半年」让读者产生代入感，比直接推产品更真实可信。" },
    { title: "去营销感", desc: "删掉「姐妹们冲」，换成「不是广告」，反而降低了硬广嫌疑。" },
    { title: "行动指令", desc: "「先修护、再功效」给出具体方法论，读者有动力收藏转发。" },
    { title: "结构清晰", desc: "踩坑→单品→体验→建议，符合小红书「真实分享」爆款叙事节奏。" }
  ],
  publish: [
    { icon: "🕐", label: "最佳发布时间", value: "工作日 19:00–21:00，周末 10:00–12:00 流量高峰期发布" },
    { icon: "🎨", label: "封面配色建议", value: "米白底色 + 墨绿文字，避免大红大紫，温和色调更符合护肤赛道调性" },
    { icon: "📐", label: "封面构图", value: "产品居中特写，左上角手写感标注「亲测」「3天有效」增加真实感" },
    { icon: "🔁", label: "互动引导", value: "正文末尾加「你们用过吗？评论区说说」，主动触发互动提升权重" }
  ],
  score: 72
};

const LOADING_STEPS_DIAGNOSE = [
  "正在分析标题吸引力...",
  "检测封面文案痛点...",
  "对比同赛道爆款结构...",
  "提取高互动关键词...",
  "生成 3 版改写方案...",
  "优化标签与发布时机..."
];

const LOADING_STEPS_VIRAL = [
  "分析平台算法偏好...",
  "提取爆款内容结构...",
  "匹配赛道黄金钩子...",
  "生成多版本文案...",
  "优化情绪共鸣点...",
  "添加互动引导结尾..."
];

const state = {
  platform: "小红书",
  niche: "护肤",
  problem: "流量差",
  style: "干货分享",
  mode: "viral"
};
let lastInput = "";
let currentReport = null;

// ── Chip Selection (delegated) ─────────────────────────────
document.getElementById("chip-filters").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const group = chip.dataset.group;
  document.querySelectorAll(`.chip[data-group="${group}"]`).forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  state[group] = chip.dataset.value;
  updateAccordionValues();
  updateDiagnoseLabel();
});

function updateAccordionValues() {
  const map = {
    "val-platform": state.platform,
    "val-niche": state.niche,
    "val-problem": state.problem,
    "val-style": state.style
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

// ── Accordion ───────────────────────────────────────────────
document.querySelectorAll(".chip-accordion-head").forEach(head => {
  head.addEventListener("click", () => {
    const panel = head.closest(".chip-accordion");
    const willOpen = !panel.classList.contains("open");
    document.querySelectorAll(".chip-accordion").forEach(p => {
      p.classList.remove("open");
      p.querySelector(".chip-accordion-head").setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      panel.classList.add("open");
      head.setAttribute("aria-expanded", "true");
      setWorkflowStep(2);
    }
  });
});

function setWorkflowStep(step) {
  document.querySelectorAll(".wf-step").forEach((el, i) => {
    el.classList.toggle("active", i + 1 === step);
  });
}

function updateDiagnoseLabel() {
  const el = document.getElementById("diagnose-label");
  if (state.mode === "viral") {
    el.textContent = `正在为【${state.platform} · ${state.niche} · ${state.style}】生成爆款文案`;
  } else {
    el.textContent = `正在为【${state.platform} · ${state.niche} · ${state.problem}】诊断`;
  }
}

// ── Mode Tabs ───────────────────────────────────────────────
document.querySelectorAll(".mode-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const mode = tab.dataset.mode;
    if (state.mode === mode) return;
    state.mode = mode;

    document.querySelectorAll(".mode-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const homeEl = document.getElementById("screen-home");
    homeEl.classList.remove("mode-diagnose", "mode-viral");
    homeEl.classList.add(`mode-${mode}`);

    updateDiagnoseLabel();
    updateActionButton();
    updatePlaceholder();
  });
});

function updateActionButton() {
  const btn = document.getElementById("btn-diagnose");
  btn.textContent = state.mode === "viral" ? "立即生成" : "立即诊断";
}

function updatePlaceholder() {
  const textarea = document.getElementById("note-input");
  textarea.placeholder = state.mode === "viral"
    ? "输入创作主题或关键词，例如：防晒霜、夏日穿搭、副业攻略…"
    : "把笔记原文粘贴到这里，一键诊断问题并改写…";
}

// ── Character Count ─────────────────────────────────────────
const noteInput = document.getElementById("note-input");
const charCount = document.getElementById("char-count");

noteInput.addEventListener("input", () => {
  charCount.textContent = `${noteInput.value.length} 字`;
  if (noteInput.value.trim()) setWorkflowStep(1);
});

noteInput.addEventListener("focus", () => setWorkflowStep(1));

// ── Screen Nav ──────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ── Diagnose / Generate Button ──────────────────────────────
document.getElementById("btn-diagnose").addEventListener("click", () => {
  const input = noteInput.value.trim();
  if (state.mode === "diagnose" && !input) {
    showToast("请先粘贴笔记内容");
    noteInput.focus();
    return;
  }
  lastInput = input || state.niche;
  setWorkflowStep(3);
  runLoading();
});

// ── Loading ─────────────────────────────────────────────────
function runLoading() {
  showScreen("screen-loading");
  const steps = state.mode === "viral" ? LOADING_STEPS_VIRAL : LOADING_STEPS_DIAGNOSE;
  const titleEl = document.getElementById("loading-title");
  if (titleEl) titleEl.textContent = state.mode === "viral" ? "创作生成中" : "深度诊断中";

  const stepEl = document.getElementById("loading-step");
  const fillEl = document.getElementById("progress-fill");
  let i = 0;
  stepEl.classList.remove("show");
  fillEl.style.width = "0%";

  const timer = setInterval(() => {
    if (i < steps.length) {
      stepEl.classList.remove("show");
      setTimeout(() => {
        stepEl.textContent = steps[i];
        stepEl.classList.add("show");
      }, 50);
      fillEl.style.width = `${Math.round(((i + 1) / steps.length) * 100)}%`;
      i++;
    } else {
      clearInterval(timer);
      setTimeout(() => {
        if (state.mode === "viral") {
          renderViralReport();
        } else {
          renderReport();
        }
      }, 400);
    }
  }, 650);
}

// ── Animate Score Ring ──────────────────────────────────────
function animateScore(score) {
  const circumference = 314;
  const offset = circumference - (score / 100) * circumference;
  document.getElementById("score-num").textContent = score;
  const arc = document.getElementById("score-arc");
  arc.style.transition = "none";
  arc.style.strokeDashoffset = circumference;
  setTimeout(() => {
    arc.style.transition = "stroke-dashoffset 1s ease";
    arc.style.strokeDashoffset = offset;
  }, 100);
}

// ── Render Diagnose Report ──────────────────────────────────
function renderReport() {
  const data = {
    ...MOCK_REPORT,
    original: lastInput || MOCK_REPORT.original,
    platform: state.platform,
    niche: state.niche,
    problem: state.problem
  };
  currentReport = { ...data, mode: "diagnose" };

  const reportEl = document.getElementById("screen-report");
  reportEl.classList.remove("mode-diagnose", "mode-viral");
  reportEl.classList.add("mode-diagnose");
  document.getElementById("report-title").textContent = "诊断报告";
  document.getElementById("score-label-svg").textContent = "诊断分";

  animateScore(data.score);

  // Summary
  document.getElementById("meta-tags").innerHTML =
    `<span class="meta-tag">${data.platform}</span><span class="meta-tag">${data.niche}</span><span class="meta-tag">${data.problem}</span>`;
  document.getElementById("report-summary").textContent = data.summary;

  // Titles
  document.getElementById("report-titles").innerHTML = data.titles.map((t, i) => `
    <div class="title-item">
      <span class="title-num">${i + 1}</span>
      <span class="title-text">${t}</span>
      <button class="btn-copy-single" data-copy="${encodeURIComponent(t)}">📋</button>
    </div>
  `).join("");

  // Rewrite
  document.getElementById("report-rewrite").textContent = data.rewrite;

  // Quotes
  document.getElementById("report-quotes").innerHTML = data.goldenQuotes
    .map(q => `<span class="quote">${q}</span>`).join("");

  // Tags
  document.getElementById("report-tags").innerHTML = data.tags
    .map(t => `<span class="tag-item">${t}</span>`).join("");

  // Analysis
  document.getElementById("report-analysis").innerHTML = data.analysis.map((a, i) => `
    <div class="analysis-item">
      <span class="analysis-num">${i + 1}</span>
      <div><h4>${a.title}</h4><p>${a.desc}</p></div>
    </div>
  `).join("");

  // Publish
  const publishEl = document.getElementById("report-publish");
  publishEl.style.whiteSpace = "normal";
  publishEl.innerHTML = data.publish.map(p => `
    <div class="publish-row">
      <span class="publish-icon">${p.icon}</span>
      <div class="publish-text"><strong>${p.label}</strong>${p.value}</div>
    </div>
  `).join("");

  saveHistory({ ...data, mode: "diagnose" });
  showScreen("screen-report");

  // Bind single-copy buttons
  document.querySelectorAll(".btn-copy-single").forEach(btn => {
    btn.addEventListener("click", () => {
      copyText(decodeURIComponent(btn.dataset.copy));
    });
  });
}

// ── Build Viral Data ────────────────────────────────────────
function buildViralData(rawKeyword) {
  const keyword = rawKeyword || state.niche;
  const niche = state.niche;
  const platform = state.platform;

  const copies = [
    {
      label: "方案A · 痛点驱动",
      text: `你以为${keyword}只要买贵的就行了吗？

错！我踩过的坑你不要再踩——

以前花了多少冤枉钱：
→ 跟风买了根本不适合自己的
→ 被标题骗了，效果一般般
→ 退货麻烦，忍着用了大半年

直到搞清楚这几点，才算真正入门：
① 先搞清楚自己的需求
② 不看噱头看实际效果
③ 同类产品货比三家

现在只想说：真心省钱又有效。
姐妹们学起来，别再走弯路了！`
    },
    {
      label: "方案B · 干货攻略",
      text: `${keyword}保姆级攻略来了！（建议收藏）

很多人问我怎么选怎么用，
今天一次性说清楚👇

【选择篇】
✅ 先明确自己的需求和预算
✅ 对比 3 个以上品牌再下手
✅ 看真实用户评价，不看广告

【使用篇】
✅ 循序渐进，不要贪多求快
✅ 坚持记录效果，方便后续调整
✅ 遇到问题及时复盘

【避坑篇】
❌ 不要盲目跟风买网红款
❌ 不要因为便宜就降低标准
❌ 不要忽视自身实际情况

坚持做到这些，效果不会差！`
    },
    {
      label: "方案C · 情感共鸣",
      text: `说说我和${keyword}的故事…

一开始接触的时候，完全是个小白。
买了好几款，踩了好多坑，
有段时间真的怀疑是不是自己的问题。

后来认识了一个懂行的朋友，
她帮我分析了一下，才发现：
问题不在产品，在于没找到适合自己的那款。

从那以后，我开始认真研究、
慢慢摸索出了适合自己的方式，
效果真的很明显！

想起当初那个不知所措的自己，
真希望能早点看到这些经验分享。

所以今天把这些告诉你，
少走弯路，比什么都重要。💚`
    }
  ];

  const tags = [
    `#${niche}干货`,
    `#${niche}推荐`,
    `#${niche}攻略`,
    `#${niche}分享`,
    `#爆款文案`,
    `#${platform}创作`,
    `#避坑指南`,
    `#干货合集`,
    `#真实测评`,
    `#内容创作`
  ];

  const publish = [
    { icon: "🕐", label: "最佳发布时间", value: "工作日 19:00–21:00，周末 10:00–12:00 流量高峰期" },
    { icon: "📈", label: "起号建议", value: "连续 7 天发布同赛道内容，触发平台推荐机制，快速积累精准粉丝" },
    { icon: "💬", label: "互动引导", value: "结尾固定加「你有类似经历吗？评论区聊聊」，主动触发互动" },
    { icon: "🔄", label: "内容矩阵", value: "每篇图文可改编为 30 秒短视频脚本，同步多平台，一稿多用" }
  ];

  return { keyword, copies, tags, publish, score: 88 };
}

// ── Render Viral Report ─────────────────────────────────────
function renderViralReport() {
  const kw = lastInput || state.niche;
  const data = buildViralData(kw);
  currentReport = {
    mode: "viral",
    keyword: kw,
    platform: state.platform,
    niche: state.niche,
    style: state.style,
    copies: data.copies,
    tags: data.tags,
    publish: data.publish,
    score: data.score
  };

  const reportEl = document.getElementById("screen-report");
  reportEl.classList.remove("mode-diagnose", "mode-viral");
  reportEl.classList.add("mode-viral");
  document.getElementById("report-title").textContent = "爆款文案";
  document.getElementById("score-label-svg").textContent = "爆款分";

  animateScore(data.score);

  // Params
  document.getElementById("viral-meta-tags").innerHTML =
    `<span class="meta-tag">${state.platform}</span><span class="meta-tag">${state.niche}</span><span class="meta-tag">${state.style}</span>`;
  const kwDisplay = document.getElementById("viral-keyword-display");
  kwDisplay.innerHTML = "";
  const kwBadge = document.createElement("span");
  kwBadge.className = "keyword-badge";
  kwBadge.textContent = `主题：${kw}`;
  kwDisplay.appendChild(kwBadge);

  // Copies
  const copiesEl = document.getElementById("report-viral-copies");
  copiesEl.innerHTML = data.copies.map((copy, i) => `
    <div class="viral-copy-item">
      <div class="viral-copy-header">
        <span class="viral-copy-label">${copy.label}</span>
        <button class="btn-copy-single" data-copy="${encodeURIComponent(copy.text)}">📋 复制</button>
      </div>
      <div class="viral-copy-text" data-text-idx="${i}"></div>
    </div>
  `).join("");
  copiesEl.querySelectorAll(".viral-copy-text").forEach((el, i) => {
    el.textContent = data.copies[i].text;
  });

  // Tags
  document.getElementById("report-viral-tags").innerHTML = data.tags
    .map(t => `<span class="tag-item">${t}</span>`).join("");

  // Publish
  const viralPublishEl = document.getElementById("report-viral-publish");
  viralPublishEl.style.whiteSpace = "normal";
  viralPublishEl.innerHTML = data.publish.map(p => `
    <div class="publish-row">
      <span class="publish-icon">${p.icon}</span>
      <div class="publish-text"><strong>${p.label}</strong>${p.value}</div>
    </div>
  `).join("");

  saveHistory({
    platform: state.platform,
    niche: state.niche,
    problem: state.style,
    original: kw,
    report: currentReport
  });
  showScreen("screen-report");

  document.querySelectorAll(".btn-copy-single").forEach(btn => {
    btn.addEventListener("click", () => {
      copyText(decodeURIComponent(btn.dataset.copy));
    });
  });
}

// ── Copy ────────────────────────────────────────────────────
function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast()).catch(() => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast();
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg || "已复制到剪贴板";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("copy-rewrite").addEventListener("click", () => {
  if (currentReport && currentReport.rewrite) copyText(currentReport.rewrite);
});

document.getElementById("copy-titles").addEventListener("click", () => {
  if (currentReport && currentReport.titles) copyText(currentReport.titles.join("\n"));
});

document.getElementById("copy-tags").addEventListener("click", () => {
  if (currentReport && currentReport.tags) copyText(currentReport.tags.join(" "));
});

document.getElementById("copy-viral-tags").addEventListener("click", () => {
  if (currentReport && currentReport.tags) copyText(currentReport.tags.join(" "));
});

// ── Back / Re-diagnose ──────────────────────────────────────
document.getElementById("btn-back").addEventListener("click", () => {
  showScreen("screen-home");
  const homeEl = document.getElementById("screen-home");
  homeEl.classList.remove("mode-diagnose", "mode-viral");
  homeEl.classList.add(`mode-${state.mode}`);
  if (lastInput) {
    noteInput.value = lastInput;
    charCount.textContent = `${lastInput.length} 字`;
  }
  updateActionButton();
  updatePlaceholder();
});

// ── History ─────────────────────────────────────────────────
const HISTORY_KEY = "note_doctor_history";

function saveHistory(data) {
  const history = getHistory();
  const entry = {
    id: Date.now(),
    platform: data.platform,
    niche: data.niche,
    problem: data.problem,
    original: data.original,
    report: data.report || data
  };
  history.unshift(entry);
  if (history.length > 5) history.splice(5);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function openHistory() {
  const list = document.getElementById("history-list");
  const history = getHistory();
  if (history.length === 0) {
    list.innerHTML = '<div class="history-empty">暂无历史记录</div>';
  } else {
    list.innerHTML = history.map(entry => `
      <div class="history-item" data-id="${entry.id}">
        <div class="history-item-meta">
          <span class="history-tag">${entry.platform}</span>
          <span class="history-tag">${entry.niche}</span>
          <span class="history-tag">${entry.problem}</span>
        </div>
        <div class="history-item-preview">${entry.original}</div>
      </div>
    `).join("");
    list.querySelectorAll(".history-item").forEach(item => {
      item.addEventListener("click", () => {
        const id = Number(item.dataset.id);
        const entry = getHistory().find(h => h.id === id);
        if (entry) {
          closeHistory();
          lastInput = entry.original;
          state.platform = entry.platform;
          state.niche = entry.niche;
          state.problem = entry.problem;
          currentReport = entry.report;
          noteInput.value = entry.original;
          charCount.textContent = `${entry.original.length} 字`;

          const reportMode = entry.report && entry.report.mode;
          if (reportMode === "viral") {
            state.mode = "viral";
            state.style = entry.report.style || "干货分享";
            updateDiagnoseLabel();
            renderViralReport();
          } else {
            state.mode = "diagnose";
            updateDiagnoseLabel();
            renderReport();
          }
        }
      });
    });
  }
  document.getElementById("history-panel").classList.add("open");
  document.getElementById("history-overlay").classList.add("show");
}

function closeHistory() {
  document.getElementById("history-panel").classList.remove("open");
  document.getElementById("history-overlay").classList.remove("show");
}

document.getElementById("btn-history").addEventListener("click", openHistory);
document.getElementById("btn-history-report").addEventListener("click", openHistory);
document.getElementById("history-close").addEventListener("click", closeHistory);
document.getElementById("history-overlay").addEventListener("click", closeHistory);

// ── Init ────────────────────────────────────────────────────
noteInput.value = "";
charCount.textContent = "0 字";
updateAccordionValues();
updateDiagnoseLabel();
updateActionButton();
updatePlaceholder();
setWorkflowStep(1);
