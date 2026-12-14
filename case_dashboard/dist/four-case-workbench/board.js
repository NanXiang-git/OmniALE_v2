"use strict";
const { snapshot, wheel, trio, concert } = window.reviewRecords;
const root = "../";
const sight = "https://nanxiang-git.github.io/sightline-sfx-dashboard/";
const av = root + "avcodeedit-reproduction/";
const spring = root + "urmp-spring-trio/";
const live = root + "kvvas-lead-vocal/";
const assets = {
  22: {
    name: "三维联动动画与同步拟音", tag: "动画重建 / Foley", version: "v3.1.4",
    format: "10 秒 · 1080p · 30 fps",
    brief: "复现弹珠、水车和多层轨道组成的联动场景，并为画面中的接触和持续运动配上可编辑的音效。",
    inputs: [
      ["reference.mp4", "300 帧无声画面，决定运镜、遮挡、物体运动与接触时刻。"],
      ["objects.json + starter/", "物体 ID 和初始 Remotion / Three.js 工程，另附对象标注规则与渲染说明。"],
      ["audio/cues/c01.wav – c08.wav", "每个候选音效长 2 秒，48 kHz 单声道。通过试听挑选合适的声音。"]
    ],
    outputs: [
      ["output.mp4", "原时间轴上的 H.264 成片，合入 48 kHz 立体声 AAC。"],
      ["src/ + public/ + PROJECT.md", "可编辑的动画场景与复现命令，注册 Replica 合成。"],
      ["audio/events.json + audio/render.py", "可编辑的拟音事件和重建入口，随附候选音效、撞击、运动、环境三条分轨及总混音。"]
    ],
    items: [["视觉",85,"用可重渲工程检查物体外观、空间、运动、状态与逐帧一致性。"],["拟音",15,"拟音内部按材质 25%、起音 25%、时长与包络 15%、声源归属与覆盖 20%、平衡 15% 计分。多余的前景声也会扣分。"]],
    rule: "视觉归一分 × 0.85 + 拟音归一分 × 0.15。8.20–8.87 秒只检查一次弹珠群的整体位置和范围。两次撞锣均必选，水车出画后仍需保持可听。",
    gate: "缺工程说明或成片、成片空白、两部分都无效会整题归零。视觉重渲失败只清零视觉分，拟音文件缺失或声音无法按事件表重建只清零拟音分。v3.1.4 已取消三帧 RGB 判零。",
    insight: "Sol 的 v3.1.1 答卷在最初记录中为 17.75，修正必选音效匹配顺序后为 18.58。当前 v3.1.4 暂无对应的重测成绩。",
    control: "v3.1.0 拟音参考校验约为 100，单独显示在历史记录里。",
    clips: [
      ["输入 · 无声参考", sight+"inputs/reference.mp4"],
      ["模型答卷 · Sol", sight+"output/output.mp4"],
      ["拟音对照 · v3.1.2", sight+"truth/foley-v312.mp4"]
    ],
    seeks: [[0,"水车持续转动"],[8.2,"弹珠聚集"]],
    sources: [["历史题面",sight+"instruction.md"],["视觉逐项复核",sight+"q22-peer/"],["历史评分记录",sight+"records/corrected-result.json"]]
  },
  23: {
    name: "轮胎躲避", tag: "成片重建 / 定向修改", version: "v1.0.1 · 评分 v4",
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
    gate: "缺文件、静音、规格或同步超限、无法解码、实际重放失败会触发零分。缺有效重放回执或语义裁判回执时待评。",
    insight: "v4 沿用原判断重算。Sol 从 42.33 到 60.76，Astra 从 34.63 到 40.49。两份均通过 13/15 个指令项，原片保真分别通过 4/14 和 1/14 项。",
    control: "公开记录中，空答卷、截断与静音均为 0。两份历史答卷均通过当时的隔离重放检查。v1.0.1 要求独立重放生成音画均可解码的成片，取消了回放与提交成片之间的像素和音轨相似度门槛。",
    clips: [["模型答卷 · Sol",av+"0004/final.mp4"]],
    seeks: [[57,"台词"],[119,"圈数 150"],[131,"圈数 175"],[184,"轮胎恢复常速"]],
    sources: [["原始输入 · Movieclips","https://www.youtube.com/watch?v=spy6L78o3-A"],["Sol 与 Astra 对比",av+"astra-sol-comparison/#23"],["公开答卷详情",av+"0004/"]]
  },
  25: {
    name: "《春》三重奏声部编辑", tag: "音乐分离 / 增益控制", version: "v1.0.0",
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
    control: "使用原始分轨构造的参考编辑为 100。在已公布的校准实验中，原混音直交、全曲统一增益和改错小提琴这三种做法在三份任务中均得 0 分。",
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
    name: "KVVAS 演唱会主唱提取", tag: "现场混音 / 主唱分离", version: "v2.0.0",
    format: "30 秒 · 720p · 60 fps",
    brief: "保留主唱的演唱、喊唱和画外延续，同时去掉乐器、观众呼喊与应答。",
    inputs: [["input.mp4","30 秒现场混音视频。看麦克风与嘴型辨认声源，听演唱、乐器和观众声。"],["format.md","交付保持原画面、时长、帧序、同步和立体声。"]],
    outputs: [["lead_vocal.mp4","带 44.1 或 48 kHz 立体声 AAC，保留主唱的起音和尾音。画面参数与原片对齐。"]],
    items: [["R 主唱保留",100,"测量主唱内容与人工核定参考的贴合程度。"],["C 干扰去除",100,"测量非主唱成分压制程度。"]],
    rule: "总分 = min(R, C)。保留不足与干扰残留中，表现较弱的一项决定总分。两项各自独立满分 100。",
    gate: "缺交、解码失败、静音、画面或时间轴不符合要求会触发零分。",
    insight: "Astra 的 R = 23.88，C = 24.87，主唱保留决定总分。纯音频对照得 19.03，和正式模型答卷分开标注。",
    control: "把核定参考声音回封可得 100，用于检查评分上限。该参考来自经过人工审听的提取结果。KVVAS 演出，live moments 拍摄，原片 00:38–01:08 节选。来源标注为 CC BY-SA，具体版本待核对。",
    clips: [["输入 · 现场原声",live+"input.mp4"],["模型答卷 · Astra",live+"lead_vocal.mp4"]],
    sources: [["影像来源 · live moments","https://www.yiny.org/w/pEPatb6kCZ4bzx6jrck3uw"],["原题视听看板",live],["半秒窗口评分 JSON",live+"scores.json"]]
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
  23: "v4 重算 · 题包 v1.0.0",
  25: "v1 三项平均",
  26: r.model === "audio" ? "v2 音频对照" : "v2 模型答卷"
})[id];


// Purpose-drawn covers. No frames from restricted inputs are embedded.
function cover(id) {
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join("");
  const ink="#152038", cream="#fff7df";
  const art={
    22: `<circle cx="185" cy="108" r="83" fill="#8ff1d5"/>
      <path d="M-20 35L184 111v73M72 69v107M243 80v104" fill="none" stroke="${ink}" stroke-width="6"/>
      <path d="M-5 56l190 69L345 52" stroke="${cream}" stroke-width="10" fill="none"/>
      <g transform="translate(190 95) rotate(12)">
      <circle r="61" cx="8" fill="${ink}"/><circle r="61" fill="#007672" stroke="${ink}" stroke-width="3"/>
      <circle r="49" fill="#64cbb2" stroke="${ink}" stroke-width="3"/>
      ${repeat(12,i=>`<g transform="rotate(${30*i})"><path d="M0 0V56" stroke="${ink}" stroke-width="5"/><rect x="-14" y="-67" width="27" height="11" rx="2" fill="${cream}" stroke="${ink}" stroke-width="3"/></g>`)}
      <circle r="17" fill="#ff8858" stroke="${ink}" stroke-width="4"/><circle r="6" fill="${ink}"/></g>
      <path d="M-5 160L340 72" stroke="${ink}" stroke-width="13"/><path d="M-5 155L340 67" stroke="${cream}" stroke-width="4"/>
      ${[[91,54,14],[120,118,20],[61,139,13],[274,64,18],[138,20,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff774b" stroke="${ink}" stroke-width="3"/><circle cx="${x-4}" cy="${y-5}" r="${r/4}" fill="white"/>`).join("")}`,
    23: `<g transform="skewY(-10)">
      <path d="M0 120H320V230H0Z" fill="#fa7342"/>
      ${repeat(7,i=>`<path d="M${i*17-53} ${75+i*13}h162" stroke="${cream}" stroke-width="${i%3+2}"/>`)}
      ${repeat(36,i=>`<rect x="${i%18*20}" y="${162+Math.floor(i/18)*20}" width="20" height="20" fill="${(i+Math.floor(i/18))%2?ink:cream}"/>`)}
      </g><g transform="translate(185 84) rotate(21)"><ellipse rx="62" ry="75" cx="-19" fill="${ink}"/>
      ${repeat(13,i=>`<path d="M${-19-59*Math.sin(i*Math.PI/12)} ${-72*Math.cos(i*Math.PI/12)}l21 -5 12 5" stroke="#707887" stroke-width="2" fill="none"/>`)}
      <ellipse rx="62" ry="74" fill="#273249" stroke="${ink}" stroke-width="4"/>
      <g transform="scale(.8 1)"><circle r="65" fill="none" stroke="#ff955a" stroke-width="2.5" stroke-dasharray="70 12 25 97"/>
      <circle r="46" fill="${ink}" stroke="${cream}" stroke-width="6"/>
      ${repeat(6,i=>`<path d="M-4 0L-8 -45H8L4 0Z" fill="${cream}" transform="rotate(${60*i})"/>`)}
      <circle r="15" fill="#ff8042" stroke="${ink}" stroke-width="3"/><circle r="7" fill="${ink}"/></g></g>`,
    25: `<g stroke="#8067c1" stroke-width="1.6" fill="none">${repeat(5,i=>`<path d="M-10 ${65+i*11}q90 -60 170 0t170 -8"/>`)}</g>
      ${repeat(3,i=>`<g transform="translate(${82+79*i} ${125-i*7}) rotate(${[17,4,-10][i]}) scale(${[.89,.97,1.14][i]})">
      <path d="M0 -107v75" stroke="${ink}" stroke-width="12"/><path d="M-12 -101h24m-22 8h20" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <circle cy="-112" r="7" fill="${ink}"/>
      <path d="M0 -60Q-33 -60 -24 -33Q-10 -21 -29 -11C-45 17 -22 36 0 36S45 17 29 -11Q10 -21 24 -33Q33 -60 0 -60Z" fill="${['#ff8962',cream,'#7455cb'][i]}" stroke="${ink}" stroke-width="4"/>
      <path d="M-6 -63L-9 -22H9L6 -63M-4 36L-8 6H8L4 36" fill="${ink}"/>
      <path d="M-2 -93V9M2 -93V9" stroke="#ad9d9d"/><path d="M-11 -7h22m-24 -9q-5 1 -3 8t-4 8m33 -16q5 1 3 8t4 8" stroke="${ink}" stroke-width="3" fill="none"/></g>`)}`,
    26: `<circle cx="160" cy="88" r="76" fill="#899efc"/>
      ${repeat(41,i=>{const h=5+Math.abs(Math.sin(i*.45)*Math.cos(i*.76))*51;return `<path d="M${i*8} ${91-h}v${2*h}" stroke="${cream}" stroke-width="4" stroke-linecap="round"/>`})}
      <g transform="translate(164 74) rotate(32)">
      <path d="M0 77Q-5 139 77 92T180 92" stroke="${ink}" stroke-width="6" fill="none"/>
      <path d="M-24 -2L-12 85H12L24 -2" fill="${ink}"/><path d="M-15 12l7 64" stroke="#6979a6" stroke-width="6"/>
      <circle cy="-25" r="39" fill="${cream}" stroke="${ink}" stroke-width="4"/>
      ${repeat(9,i=>{const w=Math.sqrt(35**2-((i-4)*8)**2);return `<path d="M${-w} ${i*8-57}h${2*w}M${i*8-32} ${-25-w}v${2*w}" stroke="${ink}" stroke-width="2.7"/>`})}
      <rect x="-43" y="-29" width="86" height="9" fill="#ff805b" stroke="${ink}" stroke-width="3" rx="4"/></g>`
  };
  return `<svg viewBox="0 0 320 176" class="art" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${art[id]}</svg>`;
}


const guide = {
  22: ["三维动画与拟音","00:10","用无声参考片重建弹珠轨道，再给碰撞、水车和锣声配音。","视觉只拿到 13.77 / 85 分，是主要失分项。","视觉 85 分，拟音 15 分","看水车转动时声音是否持续，再对照两次锣声与接触画面。无声输入只用于看动作。"],
  23: ["轮胎躲避","03:19","从头重建比赛片段，改对白、圈数和轮胎避让动作。","两份都完成 13/15 项指令，保真与制作质量拉开分差。","隔离重放与 35 项判断","先看 57 秒处的语气，再看两处红色圈数。播放器展示 Sol 答卷，原片请从 Movieclips 打开。"],
  25: ["《春》三重奏编辑","02:11","从单声道合奏中辨认三位演奏者，分别制作三版混音。","二重奏中，中间小提琴只降低了 9.55 dB。","三版独立打分再取平均","同一个乐句先听原混音，再切到模型和参考，留意不该变化的声部有没有跟着变小。"],
  26: ["演唱会主唱提取","00:30","去掉现场伴奏和观众应答，保留主唱的喊唱与尾音。","Astra 比纯音频基线高 4.85 分，主唱保留仍是短板。","取主唱保留和去干扰的低分","重点听 3.5 秒附近的背景残留，以及 27 秒附近主唱是否被削弱。切换原声和答卷可对照同一段。"]
};
const list = ids.flatMap(id=>snapshot[id].history.map(r=>[id,r]));
function overview(){
  return `<div class="intro"><div><p class="kicker">OMNIALE &nbsp; / &nbsp; AV BENCHMARK</p>
    <h1>视听任务评测</h1><p>点开题目查看交付和评分，或从下方时间码直接播放关键片段。</p></div>
    <div class="tally">${[[4,"评测任务"],[5,"模型答卷"],[1,"对照实验"]].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join("")}</div></div>
    <div class="case-grid">${ids.map(scoreCard).join("")}</div>
    <section class="section"><div class="heading"><h2>成绩明细</h2><div class="tabs" aria-label="筛选答卷">${["全部","Sol","Astra","纯音频基线"].map((n,i)=>`<button data-model="${n}" aria-pressed="${!i}">${n}</button>`).join("")}<button data-export="all">导出 CSV ↓</button></div></div>
    <div class="summary panel">${list.map(([id,r],i)=>`<a data-author="${scoreName(r)}" class="overview-row case-theme-${id}" href="#q${id}/results">
      <strong><em>Q${id}</em>${guide[id][0]}</strong><span>${scoreName(r)}</span><div><progress value="${r.score}" max="100"></progress><b class="num">${fmt(r.score)}</b></div>
      <span>${scoreBasis(id,r)}</span><small>${["视觉 16.20，拟音 32.08，按 85 / 15 加权。","制作质量满分，原片细节保留 4/14 项。","仅保留 1/14 项原片细节，另丢两项制作分。","三版画面均通过，左侧增强得分最高。","主唱保留比去干扰低约 1 分。","去干扰达到 27.39，主唱保留仅 19.03。"][i]}</small><b>↗</b></a>`).join("")}</div>
    <p class="muted footnote">各题满分 100。22、23 展示历史记录，现行题包已更新。25、26 使用客观评分。纯音频基线单列。</p></section>`;
}
function moments(id){
  return ({
    22:[[0,"持续水车"],[1.83,"弹珠跌落"],[6.6,"两次撞锣"],[8.2,"弹珠聚集"]],
    23:[[11,"队服"],[57,"对话"],[61,"吼声"],[119,"圈数 150"],[131,"圈数 175"],[184,"复速"],[193,"排行榜"]],
    25:[[15,"前段"],[65,"中段"],[115,"尾段"]],
    26:[[3.5,"去干扰最低"],[27,"主唱保留最低"]]
  })[id];
}
function cue(sec,label,clip=""){
  return `<button data-seek="${sec}" ${clip!==""?`data-target="${clip}"`:""}>${label}</button>`;
}
function table(headers,rows){
  return `<div class="table-scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function stages(rows){
  return `<div class="stages">${rows.map(([title,desc],i)=>`<div><small>0${i+1}</small><h3>${title}</h3><p>${desc}</p></div>`).join("")}</div>`;
}
function analysis(id){
  if(id==="22") return `<h3>同一份答卷为什么多了 0.83 分？</h3>
    ${table(["v3.1.1 记录","视觉 × 85%","拟音 × 15%","总分"],[["最初匹配","16.20 → 13.77","26.56 → 3.98","17.75"],["优先匹配必选撞击","16.20 → 13.77","32.08 → 4.81","18.58"]])}
    <p class="muted">两次使用同一份工程和视觉结果。第二次先为必选撞击分配音效，再处理可选项，避免必选事件被漏计。表中数值按原始精度计算后显示两位小数。</p>
    <div class="seek">${cue(1.83,"看弹珠跌进漏斗",0)}${cue(6.6,"听 Sol 的撞锣段",1)}${cue(6.6,"听拟音参考",2)}</div>`;
  if(id==="23") return `<h3>同样完成 13 项指令，为什么相差 20.27 分？</h3>
    ${table(["分差来源","Sol","Astra","Sol 多得","具体差异"],[
      ["技术对齐","8.00","4.30","+3.70","起点偏差 0 / 21 ms，时长偏差 43 / 40 ms。"],
      ["指令执行","13 / 15","13 / 15","0.00","两份都没达到末句吼声和粗粝嗓音的要求。"],
      ["原片保真","4 / 14","1 / 14","+8.57","Sol 还保留了队服字样、地上棉签和排行榜切点。"],
      ["制作质量","6 / 6","4 / 6","+8.00","Astra 在角色一致性和镜头衔接上失分。"]
    ])}<p class="muted">下方可筛选两份结果不同的 5 项，点击时间码查看 Sol 的对应片段。</p>`;
  if(id==="25") return `<h3>三位演奏者的音量改对了吗？</h3><p class="muted">每格按「目标 → 实测」显示，单位为 dB。0 表示保持原音量。</p>
    ${table(["交付","左 · 小提琴","中 · 小提琴","右 · 大提琴","从头试听"],trio.map((r,i)=>[["中间减弱","左侧增强","保留二重奏"][i],...r.gain_db.map((x,j)=>{
      const aim=[[0,-6,0],[4,0,0],[0,null,0]][i][j];
      return `<span class="${aim===null||Math.abs(aim-x)>=1.5?'warn':''}">${aim??"移除"} → ${fmt(x)}</span>`;
    }),`<div class="seek">${cue(0,"Sol",i+1)}${cue(0,"参考",i+4)}</div>`]))}
    <p class="muted">第一版中间声部少降 2.48 dB。第二版左声部少升 1.45 dB，中间还被抬高 0.95 dB。第三版中间仍有残留，左侧也被压低 2.25 dB。</p>`;
  const aggregate=k=>{
    const a=concert.map(r=>r[k]).filter(x=>x!=null).sort((a,b)=>a-b),n=Math.floor(a.length/5);
    const avg=b=>fmt(b.reduce((s,x)=>s+x,0)/b.length);
    return [k==="R"?"R 主唱保留":"C 干扰去除",a.length,avg(a),`${avg(a.slice(0,n))}（${n} 段）`,fmt(a[0]),fmt(snapshot[26].history[0][k])];
  };
  return `<h3>最差半秒如何影响总分？</h3>${table(["Astra","有效窗口","平均 × 50%","低分组 × 30%","最差 × 20%","加权分"],["R","C"].map(aggregate))}
    <p class="muted">R 只计参考人声音量超过 −45 dBFS 的窗口，另 21 段留空。C 覆盖全部 60 段。与纯音频基线相比，Astra 的 R 高 4.85 分，C 低 2.51 分。</p>
    <div class="seek">${cue(3.5,"听 3.5 秒 · C 最低",1)}${cue(27,"听 27 秒 · R 最低",1)}</div>`;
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
    <div class="searchbar"><label>筛选评分项 <select class="filter" id="wheel-filter"><option value="all">全部 35 项</option>
      <option value="diff">仅看分歧</option><option value="both">共同失分</option><option value="miss">至少一份答卷失分</option><option value="IF">指令执行</option>
      <option value="FP">原片保真</option><option value="quality">制作质量</option>
    </select></label><input id="query" type="search" class="filter" placeholder="搜索时间、问题或评语" aria-label="搜索时间、问题或评语"><span id="hits" role="status"></span><button data-export="23">导出筛选结果 ↓</button></div>
    <div class="table-scroll"><table><thead><tr><th>判断项</th><th>Sol</th><th>Astra</th></tr></thead><tbody id="wheel-rows"></tbody></table></div></details>`;
}
function filteredWheel() {
  const filter=main.querySelector("#wheel-filter").value, q=main.querySelector("#query").value.trim().toLowerCase();
  return wheel.items.filter(r => filter === "all" ||
    (filter === "diff" ? r.sol.credited!==r.astra.credited : filter==="both" ? !r.sol.credited&&!r.astra.credited : filter === "miss" ? !r.sol.credited || !r.astra.credited : r.id.startsWith(filter+"-"))).filter(r=>[r.id,r.scope,r.question,r.sol.text,r.astra.text].join(" ").toLowerCase().includes(q));
}
function wheelRows(){
  const shown=filteredWheel();
  main.querySelector("#hits").textContent=`${shown.length} / 35 项`;
  document.querySelector("#wheel-rows").innerHTML = shown.map(r => `<tr>
    <td><strong>${safe(r.id)}</strong> · ${/^\d\d:/.test(r.scope)?cue(+r.scope.slice(0,2)*60+Number(r.scope.slice(3,5)),safe(r.scope)):r.scope==="entire film"?"全片":"修改段落"}<p>${safe(r.question)}</p></td>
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
      <td class="num">${fmt(r.score)}</td><td>${fmt(r.edit_sdr_db)} dB / ${r.active_windows} 段</td>
      <td>${r.edit_points.toFixed(3)} / ${r.gain_points.toFixed(3)} / ${r.window_points.toFixed(3)}</td></tr>`).join("");
    return `<div class="table-scroll"><table><thead><tr><th>交付</th><th>得分</th><th>编辑信噪比 / 有效窗口</th><th>编辑 / 全曲 / 局部分</th></tr></thead><tbody>${rows}</tbody></table></div><p class="muted">分项显示三位小数，成绩按未舍入值计算。</p>`;
  }
  return `<div class="bars">${bar("Astra · R",row.R,100)}${bar("Astra · C",row.C,100)}</div>
    <details open id="concert-detail"><summary>60 个半秒窗口 · 选择一段查看得分</summary>
    <div class="legend"><span><i></i>主唱保留 R</span><span><i></i>干扰去除 C</span><button data-export="26">导出 60 段 CSV ↓</button></div>
    <div class="window-scroll"><div class="scale">${[0,5,10,15,20,25,30].map(n=>`<span>${n}s</span>`).join("")}</div><div class="windows" aria-label="半秒窗口评分">${concert.map((r,i) =>
      `<button class="window-button" title="${r.start_s}–${r.end_s} 秒" type="button" data-window="${i}" aria-pressed="false" aria-label="${r.start_s} 到 ${r.end_s} 秒，R ${fmt(r.R)}，C ${fmt(r.C)}">
      <span style="height:${r.R ?? 0}%;visibility:${r.R==null?"hidden":"visible"}"></span><span style="height:${r.C ?? 0}%"></span></button>`).join("")}</div></div>
    <p id="window-readout" aria-live="polite">选择窗口查看数值。没有登记 R 的窗口显示为 —。</p><div class="seek" id="win-actions"></div></details>`;
}
function scoring(id,d) {
  return `<div class="panel"><p>${d.rule}</p>
    ${id === "26" ? "" : '<div class="weights" aria-hidden="true">' + d.items.map(([,weight],i) =>
      '<span style="flex:'+weight+';opacity:'+(1-i*.16)+'"></span>').join("") + "</div>"}
    <ul class="clean manifest">${d.items.map(([label,weight,text]) =>
      `<li><strong>${label} · ${weight} 分</strong><p>${text}</p></li>`).join("")}</ul>
    <p class="note">${d.gate}</p></div>`;
}

const insight = {
  22: ["视觉复现拖低了总分","视觉原始分 16.20，拟音 32.08。视觉占总分的 85%。","看两次撞锣",6.6,1],
  23: ["相同指令完成度，差了 20.27 分","两份答卷都完成 13 项指令。仅原片保真一项，Sol 就多得 8.57 分。","听两份都失分的台词",61,0],
  25: ["目标是二重奏，第三声部仍在","中间小提琴只降低 9.55 dB，左侧小提琴也被压低了 2.25 dB。","试听二重奏",65,3],
  26: ["主唱保留限制了总分","Astra 比纯音频基线多得 4.85 分。27 秒处的主唱保留分最低。","听主唱损失最重的一段",27,1]
};
function scoreCard(id){
  const [title,time,desc]=guide[id], [lead,why,cta,t,clip]=insight[id];
  return `<article class="case-card case-theme-${id}">
    <a href="#q${id}" class="case-entry"><div class="poster">${cover(id)}<span>Q${id}</span><time>${time}</time></div>
    <div class="card-body"><h3>${title}<span aria-hidden="true">↗</span></h3><p>${desc}</p>
    <div class="compact-score">${snapshot[id].history.map(r=>`<div>${scoreName(r)} <b>${fmt(r.score)}</b></div>`).join("")}</div>
    <small>${id==="22"?"历史答卷 v3.1.1":id==="23"?"历史答卷 · v4 重算":guide[id][4]}</small></div></a>
    <div class="review"><strong>${lead}</strong><p>${why}</p></div>
    <a class="card-foot" href="#q${id}/media/${clip}/${t}"><strong>▶　${cta}</strong><time>${clock(t)}</time></a></article>`;
}
function exportCSV(id){
  let rows,filename;
  if(id==="23"){
    rows=[["判断项","片段","问题","满分","Sol 得分","Sol 证据","Astra 得分","Astra 证据"],...filteredWheel().map(r=>[r.id,r.scope,r.question,r.maximum,r.sol.points,r.sol.text,r.astra.points,r.astra.text])];
    filename="Q23-v4";
  } else if(id==="26"){
    rows=[["起始秒","结束秒","主唱保留 R","干扰去除 C"],...concert.map(r=>[r.start_s,r.end_s,r.R,r.C])];
    filename="Q26-Astra";
  } else {
    rows=[["题号","任务","答卷","得分","评分依据","当前题包"],...list.filter((_,i)=>!main.querySelectorAll("[data-author]")[i].hidden).map(([k,r])=>[k,guide[k][0],scoreName(r),fmt(r.score),scoreBasis(k,r),snapshot[k].revision])];
    filename="OmniALE";
  }
  const csv=rows.map(row=>row.map(x=>`"${String(x??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  a.download=filename+"-scores.csv";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function clock(t){
  return [Math.floor(t/60),Math.floor(t%60)].map(x=>String(x).padStart(2,"0")).join(":")+(t%1?String(Math.round((t%1)*100)/100).slice(1):"");
}
const timeInSeconds=s=>s.split(":").reduce((a,x)=>a*60+Number(x),0);
function context(id,t,i){
  if(id==="23"){
    const items=wheel.items.filter(r=>{
      const [a,b]=r.scope.split("–");
      return b&&timeInSeconds(a)<=t&&(b==="end"||timeInSeconds(b)>t);
    });
    const row=(x,m)=>`<span class="${x[m].credited?"yes":"no"}">${m==="sol"?"Sol":"Astra"} ${x[m].credited?"✓":"×"}</span>`;
    if(!items.length) return `<h3>这段没有单独的时间标注</h3><p>全片还要检查画面文字、角色一致性、镜头衔接与混音。下方可搜索全部 35 项记录。</p>`;
    return items.map(x=>`<div class="observation"><small>${x.id}　${x.scope}</small><strong>${safe(x.question)}</strong>${row(x,"sol")}${row(x,"astra")}<details><summary>评审依据</summary><p>Sol · ${safe(x.sol.text)}</p><p>Astra · ${safe(x.astra.text)}</p></details></div>`).join("");
  }
  if(id==="26"){
    const w=concert[Math.min(59,Math.floor(t*2))];
    return `<h3>${w.start_s}–${w.end_s} 秒 · Astra</h3>
    ${[["主唱保留",w.R],["干扰去除",w.C]].map(([k,v])=>`<div class="metric"><strong>${k}</strong><b>${fmt(v)}</b></div><progress value="${v??0}" max="100"></progress>`).join("")}
    <p>${w.R==null?"参考人声音量较低，本段只计干扰去除。":w.R<w.C?"这半秒主唱保留较弱，切换原声听起音和尾音是否完整。":"这半秒干扰去除较弱，对照现场原声听伴奏与观众声是否残留。"}</p>`;
  }
  if(id==="25"){
    if(i===0) return `<h3>混音中的三位演奏者</h3><p>从左到右是小提琴、小提琴、大提琴。请切到任意一版答卷，查看目标和实际音量。</p>${trio.map((r,j)=>`<div class="metric"><strong>${["中间减弱","左侧增强","保留二重奏"][j]}</strong><b>${fmt(r.score)} 分</b></div>`).join("")}`;
    const j=(i-1)%3,r=trio[j];
    return `<h3>${i>3?"同版 Sol 答卷":"Sol 答卷"} ${j+1} · ${fmt(r.score)} 分</h3><p>全曲增益 · 目标 → 实测（dB）</p>
    ${r.gain_db.map((x,k)=>`<div class="metric"><strong>${["左侧小提琴","中间小提琴","右侧大提琴"][k]}</strong><b>${[[0,-6,0],[4,0,0],[0,"移除",0]][j][k]} → ${fmt(x)}</b></div>`).join("")}
    <p>编辑还原 ${fmt(r.edit_points)} / 60<br>全曲增益 ${fmt(r.gain_points)} / 25<br>局部增益 ${fmt(r.window_points)} / 15</p>`;
  }
  const events=[[0,"水车与弹珠","水车运转声应贯穿整段，离开画面时也应保持可听。"],[1.83,"弹珠跌落","观察弹珠错过接缝后进入水车漏斗，听碰撞声能否跟上落点。"],[6.6,"两次撞锣","约 6.9 和 7.3 秒分别发生撞击。留意两次起音，以及锣链是否随撞击依次摆动。"],[8.2,"弹珠聚集","8.20–8.87 秒检查弹珠群整体位置和范围。无需给每对相邻弹珠额外配音。"]];
  const [,name,desc]=events.filter(x=>x[0]<=t).pop();
  return `<h3>${name}</h3><p>${desc}</p><div class="metric"><strong>Sol 视觉贡献</strong><b>13.77 / 85</b></div><div class="metric"><strong>Sol 拟音贡献</strong><b>4.81 / 15</b></div><p>以上为历史整卷分项。片段用于对照动作与声音。</p>`;
}
function media(d,id) {
  const options=d.clips.map(([label],i)=>`<option value="${i}">${label}</option>`).join("");
  return `<div class="panel media-layout">
    <div class="desk">
      <div class="deskbar"><strong>音视频对照</strong><button data-compare aria-pressed="false" ${id==="23"?"disabled":""}>双画面对照</button>
      <button data-share>复制片段链接</button></div>
      <div class="viewports">
        <div><div class="screen"><video id="player" aria-label="主视频" controls playsinline preload="none"></video>
        <button class="play-cover" type="button" data-clip="0">${cover(id)}<span aria-hidden="true">▶</span><strong>${d.clips[0][0]}</strong></button></div>
        <label class="source-select">A<select id="primary" aria-label="主视频">${options}</select></label></div>
        <div id="secondary" hidden><div class="screen"><video id="peer" aria-label="对照视频" playsinline muted preload="none"></video></div>
        <label class="source-select">B<select id="partner" aria-label="对照视频">${options}</select></label></div>
      </div>
      <div class="transport"><div class="seek">${moments(id).map(([sec,label])=>cue(sec,clock(sec)+" "+label)).join("")}</div>
      <div class="seek"><button data-repeat aria-pressed="false">循环当前 3 秒</button><button data-reset>从头播放</button><button data-sound hidden>听 B</button>
      <label class="sync"><input type="checkbox" checked id="sync"> 切换时保留进度</label></div></div>
      <div class="feedback"><span class="media-status" id="media-status" aria-live="polite">选择时间点或按播放键开始。</span><a id="direct-media" href="${safe(d.clips[0][1])}" target="_blank" rel="noopener">单独打开 A ↗</a></div>
      <p class="muted" id="peer-status" role="status"></p><p class="muted" id="share-status" role="status"></p>
    </div>
    <aside class="evidence">
      <div class="evidence-title"><b>对照笔记</b><time id="now">00:00</time></div>
      <div id="annotation">${context(id,0,0)}</div>
      ${id==="23"?`<div class="local">${fullLink(d.sources[0])}<label>载入本地原片<input id="original" type="file" accept="video/*"></label><p>仅在本机播放。选择有权使用的 199 秒原片后可开启双画面。</p></div>`:`<p class="muted">${guide[id][5]}</p>`}
      <a href="#q${id}/results">完整评分分析 ↓</a>
    </aside></div>`;
}

const workflow={
  22:[["搭建真实几何体","按 ID 标记可编辑物体，重建运镜、遮挡和状态变化。参考帧不能当成片底图。"],["按接触点排声音","水车全程可听，两次锣声分别处理。持续运动可分段铺音，环境声可选。"],["复现工程与混音","检查隔离重渲、事件编辑、分轨求和和封装音轨。每份 WAV 为 48 万帧立体声 PCM16。"]],
  23:[["独立生成成片","原片用于观察。画面和非语音声音须用程序生成，语音允许本地合成。"],["检查时间轴","总时长与音画起点偏差各不超过 80 ms。通过后两项各占 8 分，偏差达到一帧约 41.71 ms 时该项扣完。"],["核对指定修改与原片","圈数需要保留白色 LAP 和红色粗体数字。改完对白和复速后还要逐镜头保留原有内容。"]],
  25:[["每版从原混音开始","不能把前一版的处理叠到下一版。保留完整画面，时长误差不超过 80 ms，音画起点差不超过 40 ms。"],["用分轨测量改动","编辑信噪比从 0 到 22 dB 对应 0 到 60 分。若不大于 0 dB，整份音频为零分。"],["逐声部核对","增益误差在 0.35 dB 内给满，达到 1.5 dB 归零。移除声部要压到 −36 dB 才满分，−14 dB 及以上为零。全曲和每个有效 2 秒窗都取最差声部。"]],
  26:[["固定时间轴对齐","保留 1280 × 720 原画面和 60 fps 帧序。评分不会自动调增益或搜索时差。"],["每半秒比较两件事","R 看人声频谱和响度包络缺失。C 看比参考多出的声音，在背景占主导的频率上加重扣分。"],["低分片段额外计权","各维度的平均占 50%，最低五分之一的均值占 30%，最差一段占 20%。最后只取较低的维度。"]]
};
function detail(id){
  const d=assets[id], key="q"+id;
  return `<article class="case-theme-${id}">
    <div class="head-detail"><div><p class="kicker">Q${id} / ${d.tag} &nbsp; · &nbsp; ${d.version}</p>
    <h1>${d.name}</h1><p>${d.brief}</p><p class="muted">${d.format}</p></div>
    <a href="#${key}/results" class="highlight"><span>${id==="22"||id==="23"?"历史成绩":"答卷表现"} ↘</span>
    <strong>${snapshot[id].history.map(r=>`${scoreName(r)} ${fmt(r.score)}`).join(" · ")}</strong>${guide[id][3]}</a></div>
    <div class="jump">${[["media","音视频对照"],["io","输入与交付"],["results","答卷分析"],["scoring","评分规则"]].map(([k,t])=>`<a aria-label="${t}" href="#${key}/${k}">${t} ↓</a>`).join("")}</div>
    <section id="${key}/media" class="section">${media(d,id)}</section>
    <section id="${key}/io" class="section"><div class="heading"><h2>输入与交付</h2><p>${d.format}</p></div>
      <div class="columns"><div class="panel"><h3>模型收到什么</h3>${entries(d.inputs)}</div>
      <div class="panel"><h3>模型需要交什么</h3>${entries(d.outputs)}</div></div>
      ${d.edits ? `<div class="panel edit-list"><h3>要求修改的片段</h3>${entries(d.edits)}</div>` : ""}</section>
    <section id="${key}/results" class="section"><div class="heading"><h2>答卷分析</h2><p>${id==="22"||id==="23"?"旧版答卷 · 暂无当前题包的重测记录":"客观评分 · 满分 100"}</p></div>
      <div class="panel">${scoreCards(id)}<div class="reason">${analysis(id)}</div>${showResults(id)}<p class="note">${d.insight}</p></div></section>
    <section id="${key}/scoring" class="section"><div class="heading"><h2>评分规则</h2><p>当前题包 ${d.version}</p></div>
      ${stages(workflow[id])}${scoring(id,d)}
      <div class="panel edit-list"><h3>参考与校准</h3><p>${d.control}</p>
      <p class="muted">题包 <code>${snapshot[id].revision}</code> · 评分 ID <code>${snapshot[id].scoring}</code></p>
      <div class="links">${d.sources.map(fullLink).join("")}</div></div></section>
    <div class="heading next"><a href="#all">← 返回总览</a><a href="#q${ids[(ids.indexOf(id)+1)%4]}">下一题 · ${guide[ids[(ids.indexOf(id)+1)%4]][0]} →</a></div>
  </article>`;
}

function bindDetail(id) {
  const d = assets[id], player = document.querySelector("#player");
  const status = document.querySelector("#media-status");
  const direct = document.querySelector("#direct-media");
  const repeat=main.querySelector("[data-repeat]");
  let loop=null;
  function setLoop(at){
    loop=at;
    repeat.setAttribute("aria-pressed",String(at!=null));
    repeat.textContent=at==null?"循环当前 3 秒":"关闭循环";
  }
  player.addEventListener("timeupdate",()=>{
    if(loop!=null && (player.currentTime>=loop+3 || player.currentTime<loop-.1)) player.currentTime=loop;
  });
  player.addEventListener("ended",()=>{
    if(loop!=null&&loop<player.duration){ player.currentTime=loop; player.play().catch(()=>{}); }
  });
  let selected = -1;
  let jumpTo = null;

  const primary=main.querySelector("#primary"),peer=main.querySelector("#peer"),other=main.querySelector("#partner");
  const compare=main.querySelector("[data-compare]"),sound=main.querySelector("[data-sound]");
  const warning=main.querySelector("#peer-status"), annotation=main.querySelector("#annotation");
  let localURL, dual=false, lastNote="",lastSide,mutedBefore=false;
  const position=()=>jumpTo??player.currentTime;
  const suggested=i=>id==="25"&&i>0?(i>3?i-3:i+3):i===0?1:0;
  other.value="1";
  function note(t){
    const i=+primary.value;
    const content=context(id,t,i);
    if(lastNote!==content){
      annotation.innerHTML=content;
      annotation.scrollTop=0;
      lastNote=content;
    }
    main.querySelector("#now").textContent=clock(Math.floor(t*10)/10);
  }
  function audio(usePeer){
    peer.muted=!usePeer;
    player.muted=usePeer||mutedBefore;
    sound.textContent=usePeer?"切回 A 声音":"切到 B 声音";
    sound.setAttribute("aria-pressed",String(usePeer));
  }
  function align(force=false){
    if(!dual||!peer.readyState) return;
    const t=position();
    if(force||Math.abs(peer.currentTime-t)>.18) peer.currentTime=Math.min(t,peer.duration);
    if(peer.playbackRate!==player.playbackRate)peer.playbackRate=player.playbackRate;
    if(player.paused||player.readyState<3) peer.pause();
    else if(peer.paused&&!peer.ended) peer.play().catch(err=>{
      if(err.name==="NotAllowedError") warning.textContent="浏览器暂停了 B，请重新播放 A。";
    });
  }
  function changePeer(){
    const i=+primary.value;
    if(!dual) return;
    for(const o of other.options)o.disabled=+o.value===i;
    if(+other.value===i||!other.value) other.value=String(suggested(i));
    const src=id==="23"?localURL:d.clips[+other.value][1];
    if(lastSide===src)return;
    lastSide=src;
    warning.textContent="正在加载对照视频 B…";
    peer.src=src;
    peer.preload="auto";
    peer.load();
  }
  function toggle(enabled){
    if(enabled) mutedBefore=player.muted;
    dual=enabled;
    main.querySelector("#secondary").hidden=!dual;
    main.querySelector(".media-layout").classList.toggle("paired",dual);
    compare.setAttribute("aria-pressed",String(dual));
    compare.textContent=dual?"返回单画面":"双画面对照";
    sound.hidden=!dual;
    if(dual){
      other.value=String(suggested(+primary.value));
      changePeer();
      if(selected<0) selectClip(+primary.value,position());
    }else{
      audio(false);
      peer.pause();
      peer.removeAttribute("src");
      peer.load();
      lastSide=null;
      warning.textContent="";
    }
  }
  main.querySelector("#original")?.addEventListener("change",e=>{
    const file=e.target.files[0];
    if(!file) return;
    if(localURL)URL.revokeObjectURL(localURL);
    localURL=URL.createObjectURL(file);
    compare.disabled=false;
    other.replaceChildren(new Option("本地原片","1"));
    if(dual) changePeer();
    else toggle(true);
  });
  events.signal.addEventListener("abort",()=>{
    peer.pause();
    peer.removeAttribute("src");
    peer.load();
    if(localURL) URL.revokeObjectURL(localURL);
  });
  peer.addEventListener("loadedmetadata",()=>{
    if(!dual)return;
    if(id==="23"&&Math.abs(peer.duration-199.076)>1){
      toggle(false);
      compare.disabled=true;
      warning.textContent="时长与 199 秒原片不匹配，请重新选择。";
      return;
    }
    align(true);
  });
  peer.addEventListener("canplay",()=>{
    if(!dual)return;
    warning.textContent="以 A 的进度为准。两路视频可能因网络缓冲短暂错位。";
    align();
  });
  peer.addEventListener("error",()=>{
    if(dual){toggle(false);warning.textContent="无法解码 B，请确认视频可用或换用其他浏览器。";}
  });
  player.addEventListener("pause",()=>peer.pause());
  player.addEventListener("waiting",()=>peer.pause());
  player.addEventListener("playing",()=>align());
  player.addEventListener("ratechange",()=>align());
  player.addEventListener("seeked",()=>{align(true);note(position())});
  player.addEventListener("timeupdate",()=>{align();note(position())});
  player.addEventListener("volumechange",()=>{
    if(dual&&!player.muted){mutedBefore=false;audio(false)}
    peer.volume=player.volume;
  });
  other.addEventListener("change",changePeer);
  primary.addEventListener("change",()=>{
    const sync=main.querySelector("#sync").checked;
    if(!sync)setLoop(null);
    selectClip(+primary.value,sync?(loop??position()):0);
  });
  compare.addEventListener("click",()=>toggle(!dual));
  sound.addEventListener("click",()=>{mutedBefore=false;audio(peer.muted)});
  main.querySelector("[data-share]").addEventListener("click",async()=>{
    const msg=main.querySelector("#share-status");
    const url=new URL(location.href);
    url.hash=`q${id}/media/${primary.value}/${player.ended?0:Math.floor(position()*100)/100}`;
    try{
      await navigator.clipboard.writeText(url.href);
      msg.textContent="已复制 A 的视频和时间点链接。";
    }catch{
      const field=document.createElement("input");
      field.readOnly=true;
      field.value=url.href;
      msg.replaceChildren(field);
      field.select();
    }
  });
  openClip=(clip,t)=>{
    if(!Number.isInteger(clip)||clip<0||clip>=d.clips.length||!Number.isFinite(t)||t<0||t>=({22:10,23:199.03,25:130.93,26:30})[id])return;
    setLoop(null);
    selectClip(clip,t);
  };

  function selectClip(i, time) {
    main.querySelector(".play-cover").hidden = true;
    primary.value=String(i);
    note(time??position());
    changePeer();
    if (selected !== i || player.error) {
      peer.pause();
      const [name,url] = d.clips[i];
      selected = i;
      direct.href = url;
      status.textContent = "正在打开 " + name;
      player.src = url;
    }
    if (time != null) {
      jumpTo = time;
      if (player.readyState >= 1) {
        player.currentTime = time;
        jumpTo = null;
      }
    }
    player.play().catch(e => {
      if(e.name==="NotAllowedError") status.textContent="请点击视频内的播放键继续。";
    });
  }
  player.addEventListener("loadedmetadata",() => {
    if (jumpTo != null) { player.currentTime = jumpTo; jumpTo = null; }
    if (selected >= 0) status.textContent = d.clips[selected][0];
    align(true);
  });
  player.addEventListener("waiting",()=>{
    if(selected>=0) status.textContent="正在缓冲 "+d.clips[selected][0]+"，也可以单独打开视频。";
  });
  player.addEventListener("playing",()=>{
    if(selected>=0) status.textContent=d.clips[selected][0];
  });
  player.addEventListener("error",() => {
    status.textContent = "当前浏览器无法载入该媒体。请用「单独打开」链接查看。";
  });
  main.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if ("clip" in b.dataset){
      const sync=main.querySelector("#sync")?.checked;
      if(!sync) setLoop(null);
      selectClip(+b.dataset.clip,sync?(loop??jumpTo??player.currentTime):0);
    }
    if("repeat" in b.dataset){
      setLoop(loop==null?(player.ended?0:(jumpTo??player.currentTime)):null);
      if(loop!=null) selectClip(Math.max(0,selected),loop);
    }
    if("seek" in b.dataset||"reset" in b.dataset){
      const time=Number(b.dataset.seek||0);
      if(loop!=null) setLoop(time);
      selectClip(b.dataset.target==null?Math.max(0,selected):+b.dataset.target,time);
      if(!b.closest(".media-layout")) player.closest(".media-layout").scrollIntoView({block:"center"});
    }
    if ("window" in b.dataset) {
      const w = concert[Number(b.dataset.window)];
      main.querySelectorAll("[data-window][aria-pressed=true]").forEach(el => el.setAttribute("aria-pressed","false"));
      b.setAttribute("aria-pressed","true");
      document.querySelector("#window-readout").textContent =
        `${w.start_s}–${w.end_s} 秒 · R ${fmt(w.R)} · C ${fmt(w.C)}`;
      main.querySelector("#win-actions").innerHTML=cue(w.start_s,"听原声",0)+cue(w.start_s,"听 Astra",1);
    }
  }, { signal: events.signal });
  if (id === "23") {
    wheelRows();
    main.querySelector("#query").addEventListener("input",wheelRows);
    main.querySelector("#wheel-filter").addEventListener("change",wheelRows);
  }
}
main.addEventListener("click",e=>{
  const btn=e.target.closest("[data-export]");
  if(btn)exportCSV(btn.dataset.export);
});
let active, events, openClip;
function route() {
  const [key,part,clip,sec] = location.hash.slice(1).split("/");
  if (key === "main" && active!==undefined) return;
  const id = /^q\d+$/.test(key) && assets[key.slice(1)] ? key.slice(1) : null;
  if (active !== id) {
    active = id;
    if (events) events.abort();
    events = new AbortController();
    main.querySelector("video")?.pause();
    document.querySelectorAll("nav a").forEach(a => {
      if (a.getAttribute("href") === (id ? "#q"+id : "#all")) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    main.innerHTML = id ? detail(id) : overview();
    if (id) bindDetail(id);
    else main.addEventListener("click",e=>{
      const button=e.target.closest("[data-model]");
      if(!button) return;
      main.querySelectorAll("[data-model]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      main.querySelectorAll("[data-author]").forEach(a=>a.hidden=button.dataset.model!=="全部"&&a.dataset.author!==button.dataset.model);
    },{signal:events.signal});
    document.title = id ? assets[id].name + " · OmniALE" : "视听任务评测 · OmniALE";
    
  }
  if(id&&part==="media"&&sec!=null) openClip(Number(clip),Number(sec));
  if (!part) window.scrollTo(0,0);
  if (part) document.getElementById(key+"/"+part)?.scrollIntoView({block:"start"});
}
route();
window.addEventListener("hashchange",route);
