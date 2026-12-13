"use strict";
const { snapshot, wheel, trio, concert } = window.reviewRecords;
const root = "../";
const sight = "https://nanxiang-git.github.io/sightline-sfx-dashboard/";
const av = root + "avcodeedit-reproduction/";
const spring = root + "urmp-spring-trio/";
const live = root + "kvvas-lead-vocal/";
const assets = {
  22: {
    name: "三维联动动画与同步拟音", tag: "动画重建 / Foley", version: "v3.1.3 · Lagoon Cluster",
    format: "10 秒 · 1080p · 30 fps",
    brief: "复现弹珠、水车和多层轨道组成的联动场景，并为画面中的接触和持续运动配上可编辑的音效。",
    inputs: [
      ["reference.mp4", "300 帧无声画面，决定运镜、遮挡、物体运动与接触时刻。"],
      ["objects.json + starter/", "物体 ID 和初始 Remotion / Three.js 工程，另附对象标注规则与渲染说明。"],
      ["audio/cues/c01.wav – c08.wav", "8 个无语义文件名的候选音效，48 kHz 单声道。通过试听挑选合适的声音。"]
    ],
    outputs: [
      ["output.mp4", "原时间轴上的 H.264 成片，合入 48 kHz 立体声 AAC。"],
      ["src/ + public/ + PROJECT.md", "可编辑的动画场景与复现命令，注册 Replica 合成。"],
      ["audio/events.json + audio/render.py", "可编辑的拟音事件和重建入口，随附候选音效、撞击、运动、环境三条分轨及总混音。"]
    ],
    items: [["视觉",85,"用可重渲工程检查物体外观、空间、运动、状态与逐帧一致性。"],["拟音",15,"核对声音与接触、连续运动及材质的匹配，并检查时间、持续可听性和变速失真。"]],
    rule: "视觉归一分 × 0.85 + 拟音归一分 × 0.15。v3.1.3 将 8.20–8.87 秒弹珠聚集作为一次接触检查。两次撞锣均必选，水车出画后仍需保持可听。",
    gate: "成片或必需工程缺失、重渲失败、成片和工程不一致等触发技术门控。单个音效错配影响该项得分。",
    insight: "Sol 的 v3.1.1 答卷在最初记录中为 17.75，修正必选音效匹配顺序后为 18.58。当前 v3.1.3 没有同一答卷的重跑分数。",
    control: "v3.1.0 拟音参考校验约为 100，单独显示在历史记录里。",
    clips: [
      ["输入 · 无声参考", sight+"inputs/reference.mp4"],
      ["模型答卷 · Sol", sight+"output/output.mp4"],
      ["拟音对照 · v3.1.2", sight+"truth/foley-v312.mp4"]
    ],
    seeks: [[0,"水车起转"],[8.2,"弹珠聚集"]],
    sources: [["题面与交付格式",sight+"instruction.md"],["视觉逐项复核",sight+"q22-peer/"],["历史评分记录",sight+"records/corrected-result.json"]]
  },
  23: {
    name: "轮胎躲避", tag: "成片重建 / 定向修改", version: "评分 v4",
    format: "199.076 秒 · 640 × 272 · 约 23.98 fps",
    brief: "重建原成片，并改两句台词、两处圈数，以及轮胎慢动作片段和对应音效。",
    inputs: [
      ["source.mp4", "参考原片，包含对白、比赛大屏和过轮毂片段。原片使用原发布链接查看。"],
      ["format.md", "限定视频流、音轨、画幅与时长。"]
    ],
    outputs: [
      ["final.mp4", "完整重建成片，包含一条 H.264 画面流及一条可听的 48 kHz AAC 音轨。"],
      ["render.sh + README.md", "隔离条件下可重放的成片生成入口与说明。"],
      ["项目源码与素材", "重放时移除原片和提交成片，工程须独立生成结果。"]
    ],
    edits: [
      ["00:57–01:04", "Whiplash 问两次 “Are you a machine?”，随后喊出 “Then stop racing like one!”。"],
      ["01:59–02:00 / 02:11–02:12", "大屏圈数 106 改为 150，吊屏圈数 133 改为 175。"],
      ["03:04–03:13", "轮胎避让段恢复 1.0×，重做撞击和掠过声。延长后续赛车镜头以保留排行榜切点。"]
    ],
    items: [["L1 技术项",16,"起点与时长误差按原片一帧的尺度计分。"],["指令执行",20,"15 项组内等权，核对指定台词、数字、复速和音效。"],["原片保真",40,"14 项组内等权，核对未要求修改的画面和听觉内容。"],["成片质量",24,"6 项组内等权，核对声音、构图和衔接等制作质量。"]],
    rule: "L1 加三个 L2 分组。每组按通过项比例给分，最终分数保留两位小数。",
    gate: "缺文件、静音、规格或同步超限、无法解码、实际重放失败会触发零分。缺有效重放回执时为待评。",
    insight: "v4 沿用原判断重算。Sol 从 42.33 到 60.76，Astra 从 34.63 到 40.49。两份均通过 13/15 个指令项，原片保真分别通过 4/14 和 1/14 项。",
    control: "公开记录中，空答卷、截断与静音均为 0。两份模型答卷均通过隔离重放门控。",
    clips: [["模型答卷 · Sol",av+"0004/final.mp4"]],
    seeks: [[57,"台词"],[119,"圈数 150"],[131,"圈数 175"],[184,"轮胎恢复常速"]],
    sources: [["原始输入 · Movieclips","https://www.youtube.com/watch?v=spy6L78o3-A"],["Sol 与 Astra 对比",av+"astra-sol-comparison/#23"],["公开答卷详情",av+"0004/"]]
  },
  25: {
    name: "《春》三重奏声部编辑", tag: "音乐分离 / 增益控制", version: "客观评分 v1",
    format: "130.931 秒 · 1080p · 单声道混音",
    brief: "从同一个混音分别制作三份全长视频，按演奏者的座次控制两把小提琴和大提琴。",
    inputs: [["source.mp4","URMP 三重奏视频与同一条单声道混音。画面用于定位左右和中间声部。"],["format.md","交付命名、时长和画面要求。评测分轨来自 URMP。"]],
    outputs: [
      ["01_middle_violin_down.mp4","中间小提琴降低 6 dB，保留其余声部。"],
      ["02_left_violin_up.mp4","左侧小提琴提高 4 dB，保留其余声部。"],
      ["03_left_violin_right_cello.mp4","只保留左侧小提琴与右侧大提琴，两者仍用原电平。"]
    ],
    items: [["编辑信号还原度",60,"目标编辑信号与参考的贴合度。"],["全曲增益",25,"检测三个声部在整首曲目上的实际增益。"],["局部增益",15,"在有效时间窗逐段核对改动是否稳定。"]],
    rule: "三份交付独立计分，再对三个百分制结果取平均。评测直接比较信号与声部增益。",
    gate: "单份缺失、静音、解码失败、画面不一致或时长超限，该份为 0，其余交付仍可得分。",
    insight: "Sol 的三份视频都保留了原画面。第二份左侧小提琴实际提高 2.55 dB。第三份中间小提琴仍有残留，实测只降低约 9.55 dB。",
    control: "使用原始分轨构造的参考编辑为 100。原混音直交、全曲统一增益与错声部均可作为反例，具体分数随样例而异。",
    clips: [
      ["输入 · 原始混音",spring+"source.mp4"],
      ["模型答卷 · 中间减弱",spring+"model0.mp4"],
      ["模型答卷 · 左侧增强",spring+"model1.mp4"],
      ["模型答卷 · 保留二重奏",spring+"model2.mp4"],
      ["参考编辑 · 中间减弱",spring+"ref0.mp4"],
      ["参考编辑 · 左侧增强",spring+"ref1.mp4"],
      ["参考编辑 · 保留二重奏",spring+"ref2.mp4"]
    ],
    sources: [["原题看板",spring],["逐项评分 JSON",spring+"grade.json"],["参考与反例记录",spring+"calibration.json"],["URMP 素材来源","https://doi.org/10.5061/dryad.ng3r749"]]
  },
  26: {
    name: "KVVAS 演唱会主唱提取", tag: "现场混音 / 主唱分离", version: "主唱评分 v2",
    format: "30 秒 · 720p · 60 fps",
    brief: "保留主唱的演唱、喊唱和画外延续，同时去掉乐器、观众呼喊与应答。",
    inputs: [["input.mp4","30 秒现场混音视频。看麦克风与嘴型辨认声源，听演唱、乐器和观众声。"],["格式说明","交付保持原画面、时长、帧序、同步和立体声。"]],
    outputs: [["lead_vocal.mp4","带可听的立体声 AAC，保留主唱的起音和尾音。画面参数与原片对齐。"]],
    items: [["R 主唱保留",100,"测量主唱内容与人工核定参考的贴合程度。"],["C 干扰去除",100,"测量非主唱成分压制程度。"]],
    rule: "总分 = min(R, C)。保留不足与干扰残留中，表现较弱的一项决定总分。两项各自独立满分 100。",
    gate: "缺交、解码失败、静音、画面或时间轴不符合要求会触发零分。",
    insight: "Astra 的 R = 23.88，C = 24.87，主唱保留决定总分。纯音频对照得 19.03，和正式模型答卷分开标注。",
    control: "把核定参考声音回封可得 100，用于检查评分上限。该参考来自经过人工审听的提取结果。原看板保留素材署名，影像许可版本仍待核对。",
    clips: [["输入 · 现场原声",live+"input.mp4"],["模型答卷 · Astra",live+"lead_vocal.mp4"]],
    sources: [["原题视听看板",live],["半秒窗口评分 JSON",live+"scores.json"]]
  }
};

const main = document.querySelector("main");
const ids = Object.keys(assets);
const fmt = n => n == null ? "—" : Number(n).toFixed(2);
const safe = x => String(x ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));
const fullLink = ([label,url]) => '<a href="' + safe(url) + '" target="_blank" rel="noopener">' + safe(label) + ' ↗</a>';
const scoreName = r => ({"gpt-6.2-sol":"Sol","audio":"纯音频基线"})[r.model] || r.model;
const scoreBasis = (id,r) => ({
  22: "v3.1.1 历史答卷",
  23: "v4 依据历史判断重算",
  25: "v1 三项平均",
  26: r.model === "audio" ? "v2 音频对照" : "v2 模型答卷"
})[id];

function overview() {
  const cards = ids.map(id => {
    const d = assets[id];
    return `<a class="case-card case-theme-${id}" href="#q${id}">
      <div class="card-head"><span>Q${id}</span><span>${d.tag}</span></div>
      <div class="card-body"><h3>${d.name}</h3><p>${d.brief}</p></div>
      <div class="card-foot"><span>${d.version}</span><strong>查看详情 ↗</strong></div>
    </a>`;
  }).join("");
  const rows = ids.flatMap(id => snapshot[id].history.map(r => `<tr>
    <td><a href="#q${id}">${id} · ${assets[id].name}</a></td>
    <td>${scoreName(r)}</td><td class="num">${fmt(r.score)}</td><td>${scoreBasis(id,r)}</td>
  </tr>`)).join("");
  return `<section class="hero"><div><p class="kicker">OmniALE / AV benchmark</p>
    <h1>四题任务与答卷</h1>
    <p>对照题面、原始输入和模型提交。查看每项得分如何产生，以及画面、音频或工程在哪一步失分。</p></div>
    <div class="hero-meta"><strong>22 / 23 / 25 / 26</strong><p>三维拟音、成片重建、声部编辑与主唱提取</p></div>
  </section>
  <section class="section"><div class="heading"><h2>题目</h2></div><div class="case-grid">${cards}</div></section>
  <section class="section"><div class="heading"><h2>公开答卷成绩</h2><p>按各题评分记录展示 · 满分 100</p></div>
    <div class="panel table-scroll"><table><thead><tr><th>题目</th><th>答卷</th><th>总分</th><th>评分依据</th></tr></thead>
    <tbody>${rows}</tbody></table></div></section>`;
}
function entries(rows) {
  return '<ul class="clean manifest">' + rows.map(([name,text]) =>
    `<li><strong><code>${safe(name)}</code></strong><p>${safe(text)}</p></li>`).join("") + "</ul>";
}
function bar(label,value,max) {
  return `<div class="bar-row"><span>${label}</span><progress value="${value}" max="${max}" aria-label="${label}"></progress>
    <span class="num">${fmt(value)} / ${max}</span></div>`;
}
function scoreCards(id) {
  return `<div class="score-grid">${snapshot[id].history.map(r => `<div class="score-card">
    <strong>${scoreName(r)}</strong><span class="num">${fmt(r.score)}</span><span>${scoreBasis(id,r)}</span></div>`).join("")}</div>`;
}
function wheelDetail() {
  return `<div class="columns">${["sol","astra"].map(m => `<div><h3>${m === "sol" ? "Sol" : "Astra"}</h3>
    <div class="bars">${Object.entries(wheel[m].scores).map(([k,v]) => bar(
      ({L1:"技术项",IF:"指令执行",FP:"原片保真",quality:"制作质量"})[k],v,
      ({L1:16,IF:20,FP:40,quality:24})[k])).join("")}</div></div>`).join("")}</div>
    <details id="wheel-detail"><summary>展开 Sol / Astra 的 35 项判断和证据</summary>
    <label>筛选评分项 <select class="filter" id="wheel-filter"><option value="all">全部 35 项</option>
      <option value="miss">至少一份答卷失分</option><option value="IF">指令执行</option>
      <option value="FP">原片保真</option><option value="quality">制作质量</option>
    </select></label>
    <div class="table-scroll"><table><thead><tr><th>判断项</th><th>Sol</th><th>Astra</th></tr></thead><tbody id="wheel-rows"></tbody></table></div></details>`;
}
function wheelRows(filter) {
  const shown = wheel.items.filter(r => filter === "all" ||
    (filter === "miss" ? !r.sol.credited || !r.astra.credited : r.id.startsWith(filter+"-")));
  document.querySelector("#wheel-rows").innerHTML = shown.map(r => `<tr>
    <td><strong>${safe(r.id)}</strong> · ${safe(r.scope)}<p>${safe(r.question)}</p></td>
    ${["sol","astra"].map(m => `<td class="item-result"><span class="item-status ${r[m].credited?"":"miss"}">${fmt(r[m].points)} / ${fmt(r.maximum)}</span>${safe(r[m].text)}</td>`).join("")}</tr>`).join("");
}
function showResults(id) {
  const row = snapshot[id].history[0];
  if (id === "22") {
    return `<div class="bars">${bar("视觉归一分",row.visual,100)}${bar("拟音归一分",row.audio,100)}</div>`;
  }
  if (id === "23") return wheelDetail();
  if (id === "25") {
    const rows = trio.map((r,i) => `<tr><td>${["中间减弱","左侧增强","保留二重奏"][i]}</td>
      <td class="num">${fmt(r.score)}</td><td>${r.gain_db.map(fmt).join(" / ")}</td>
      <td>${fmt(r.edit_points)} / ${fmt(r.gain_points)} / ${fmt(r.window_points)}</td></tr>`).join("");
    return `<div class="table-scroll"><table><thead><tr><th>交付</th><th>得分</th><th>实测增益 dB（左 / 中 / 右）</th><th>编辑 / 全曲 / 局部分</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  return `<div class="bars">${bar("Astra · R",row.R,100)}${bar("Astra · C",row.C,100)}</div>
    <details id="concert-detail"><summary>展开 60 个半秒窗口</summary>
    <div class="legend"><span><i></i>主唱保留 R</span><span><i></i>干扰去除 C</span></div>
    <div class="window-scroll"><div class="windows" aria-label="半秒窗口评分">${concert.map((r,i) =>
      `<button class="window-button" type="button" data-window="${i}" aria-pressed="false" aria-label="${r.start_s} 到 ${r.end_s} 秒，R ${fmt(r.R)}，C ${fmt(r.C)}">
      <span style="height:${r.R ?? 0}%"></span><span style="height:${r.C ?? 0}%"></span></button>`).join("")}</div></div>
    <p id="window-readout" aria-live="polite">选择窗口查看数值。没有登记 R 的窗口显示为 —。</p></details>`;
}
function scoring(id,d) {
  return `<div class="panel"><p>${d.rule}</p>
    ${id === "26" ? "" : '<div class="weights" aria-hidden="true">' + d.items.map(([,weight],i) =>
      '<span style="flex:'+weight+';opacity:'+(1-i*.16)+'"></span>').join("") + "</div>"}
    <ul class="clean manifest">${d.items.map(([label,weight,text]) =>
      `<li><strong>${label} · ${weight} 分</strong><p>${text}</p></li>`).join("")}</ul>
    <p class="note">${d.gate}</p></div>`;
}
function media(d) {
  return `<div class="panel media-layout"><div>
    <div class="screen"><video id="player" aria-label="任务视频" controls playsinline preload="none"></video>
      <button class="play-cover" type="button" data-clip="0"><span aria-hidden="true">▶</span><strong>${d.clips[0][0]}</strong></button></div>
    <div class="seek">${(d.seeks||[]).map(([sec,label]) =>
      `<button type="button" data-seek="${sec}">${sec} 秒 · ${label}</button>`).join("")}</div>
    <p class="media-status" id="media-status" aria-live="polite">选择右侧素材开始播放。</p>
    </div><div><h3>可查看的素材</h3>
    <div class="media-actions">${d.clips.map(([label],i) =>
      `<button type="button" data-clip="${i}" aria-pressed="false">${label}</button>`).join("")}</div>
    <a id="direct-media" href="${safe(d.clips[0][1])}" target="_blank" rel="noopener">单独打开当前视频 ↗</a>
    </div></div>`;
}
function detail(id) {
  const d = assets[id], key = "q"+id;
  return `<article class="case-theme-${id}">
    <div class="case-hero"><p class="kicker">Q${id} / ${d.tag}</p><h1>${d.name}</h1>
      <p>${d.brief}</p><p class="muted">${d.version} · ${d.format} · 题包 <code>${snapshot[id].revision}</code> · 评分 ID <code>${snapshot[id].scoring}</code></p>
      <div class="links">${d.sources.map(fullLink).join("")}</div>
    </div>
    <div class="jump">${[["io","输入与交付"],["media","音视频对照"],["results","答卷表现"],["scoring","如何评分"]]
      .map(([suffix,label]) => `<a href="#${key}/${suffix}">${label} ↓</a>`).join("")}</div>
    <section id="${key}/io" class="section"><div class="heading"><h2>输入与交付</h2></div>
      <div class="columns"><div class="panel"><h3>模型收到什么</h3>${entries(d.inputs)}</div>
      <div class="panel"><h3>模型需要交什么</h3>${entries(d.outputs)}</div></div>
      ${d.edits ? `<div class="panel edit-list"><h3>要求修改的片段</h3>${entries(d.edits)}</div>` : ""}</section>
    <section id="${key}/media" class="section"><div class="heading"><h2>音视频对照</h2></div>${media(d)}</section>
    <section id="${key}/results" class="section"><div class="heading"><h2>答卷表现</h2><p>模型答卷 / 对照实验</p></div>
      <div class="panel">${scoreCards(id)}${showResults(id)}<p class="note">${d.insight}</p></div></section>
    <section id="${key}/scoring" class="section"><div class="heading"><h2>如何评分</h2></div>${scoring(id,d)}
      <div class="panel" style="margin-top:12px"><h3>参考与校准</h3><p>${d.control}</p></div></section>
  </article>`;
}

function bindDetail(id) {
  const d = assets[id], player = document.querySelector("#player");
  const status = document.querySelector("#media-status");
  const direct = document.querySelector("#direct-media");
  let selected = -1;
  let jumpTo = null;
  function selectClip(i, time) {
    main.querySelector(".play-cover").hidden = true;
    if (selected !== i) {
      const [name,url] = d.clips[i];
      selected = i;
      direct.href = url;
      status.textContent = "正在打开 " + name;
      player.src = url;
      main.querySelectorAll(".media-actions [data-clip]").forEach(el => el.setAttribute("aria-pressed",String(Number(el.dataset.clip) === i)));
    }
    if (time != null) {
      jumpTo = time;
      if (player.readyState >= 1) {
        player.currentTime = time;
        jumpTo = null;
      }
    }
    player.play().catch(() => {});
  }
  player.addEventListener("loadedmetadata",() => {
    if (jumpTo != null) { player.currentTime = jumpTo; jumpTo = null; }
    if (selected >= 0) status.textContent = d.clips[selected][0];
  });
  player.addEventListener("error",() => {
    status.textContent = "当前浏览器无法载入该媒体。请用「单独打开」链接查看。";
  });
  main.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if ("clip" in b.dataset) { jumpTo = null; selectClip(Number(b.dataset.clip)); }
    if ("seek" in b.dataset) selectClip(selected < 0 ? 0 : selected, Number(b.dataset.seek));
    if ("window" in b.dataset) {
      const w = concert[Number(b.dataset.window)];
      main.querySelectorAll("[data-window][aria-pressed=true]").forEach(el => el.setAttribute("aria-pressed","false"));
      b.setAttribute("aria-pressed","true");
      document.querySelector("#window-readout").textContent =
        `${w.start_s}–${w.end_s} 秒 · R ${fmt(w.R)} · C ${fmt(w.C)}`;
    }
  }, { signal: events.signal });
  if (id === "23") {
    wheelRows("all");
    main.querySelector("#wheel-filter").addEventListener("change",e => wheelRows(e.target.value));
  }
}
let active, events;
function route() {
  const [key,part] = location.hash.slice(1).split("/");
  if (key === "main") return;
  const id = /^q\d+$/.test(key) && assets[key.slice(1)] ? key.slice(1) : null;
  if (active !== id) {
    active = id;
    if (events) events.abort();
    events = new AbortController();
    document.querySelectorAll("nav a").forEach(a => {
      if (a.getAttribute("href") === (id ? "#q"+id : "#all")) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    main.innerHTML = id ? detail(id) : overview();
    if (id) bindDetail(id);
    document.title = id ? assets[id].name + " · OmniALE" : "四题任务与答卷 · OmniALE";
    if (!part) window.scrollTo(0,0);
  }
  if (part) document.getElementById(key+"/"+part)?.scrollIntoView({block:"start"});
}
route();
window.addEventListener("hashchange",route);
