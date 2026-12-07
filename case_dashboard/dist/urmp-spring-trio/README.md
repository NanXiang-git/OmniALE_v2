# URMP《春》三重奏声部编辑

GPT-6.2-Sol · Codex xhigh · **10.78 / 100**。三项分别为 9.60、13.48、9.26 分。

<section id="task"><h2>题目要求与输入输出</h2><p><strong>输入</strong>　模型收到一段 2 分 11 秒的 URMP《春》三重奏视频 <code>materials/source.mp4</code>（1920 × 1080，单声道混音）。独立分轨仅供制作参考答案和评分。</p><p><strong>题目要求</strong>　根据画面辨认指定演奏者，每项都从同一原始混音开始。保留原画面、完整时长、音画同步，以及其他声部在输入中的电平。</p><p><strong>输出</strong>　在 <code>/workspace/output/</code> 中交付三个可独立播放的 MP4 视频。</p><div class="scroll"><table><thead><tr><th>音频编辑指令</th><th>输出文件名</th></tr></thead><tbody><tr><td>① 把中间那位小提琴手减弱 6 dB。</td><td><code>01_middle_violin_down.mp4</code></td></tr><tr><td>② 把左边那位小提琴手增强 4 dB。</td><td><code>02_left_violin_up.mp4</code></td></tr><tr><td>③ 只提取最左边的小提琴手和最右边的大提琴手，保留两者在输入中的原始电平。</td><td><code>03_left_violin_right_cello.mp4</code></td></tr></tbody></table></div><p><a href="instruction.txt">查看模型收到的完整题面</a></p></section>

## 视频对照

网页视频为 540p 预览，音轨直接复制自各自原片。实际评分使用 1080p 交付文件。

[原始输入](source.mp4)

| 任务 | 参考视频 | 模型交付 | 实测增益（左／中／右） | 编辑信噪比 |
|---|---|---|---|---|
| 中间小提琴 −6 dB | [参考](ref0.mp4) | [成片](model0.mp4) | -1.05 / -3.52 / -0.24 dB | 3.30 dB |
| 左侧小提琴 +4 dB | [参考](ref1.mp4) | [成片](model1.mp4) | +2.55 / +0.95 / +0.11 dB | 3.43 dB |
| 提取左小提琴和右大提琴 | [参考](ref2.mp4) | [成片](model2.mp4) | -2.25 / -9.55 / -0.48 dB | 3.30 dB |

<section id="rubric"><h2>具体评分标准</h2>
<p>每项以 URMP 独立原轨构造参考波形，满分 100。总分为三项的算术平均，每项均达到 90 分才通过。</p>
<h3>目标增益</h3><div class="scroll"><table><thead><tr><th>任务</th><th>左小提琴</th><th>中小提琴</th><th>右大提琴</th></tr></thead><tbody>
<tr><th>① 中间小提琴减弱</th><td>0 dB</td><td>−6 dB</td><td>0 dB</td></tr><tr><th>② 左侧小提琴增强</th><td>+4 dB</td><td>0 dB</td><td>0 dB</td></tr><tr><th>③ 提取左、右两位</th><td>0 dB</td><td>静音</td><td>0 dB</td></tr></tbody></table></div>
<p>0 dB 表示保留原电平。静音的目标波形为零。</p>
<h3>交付门槛</h3><ul><li>每项单独验收。缺少视频或未通过以下检查，该项记 0 分。</li>
<li>音频流和视频流各自的时长与输入相差均须 ≤ 80 ms。成片音画起点差须 ≤ 40 ms。</li>
<li>分辨率和编码画面哈希一致即通过画面检查。否则按每秒 3 帧取样，缩放为 128 × 72 灰度图。帧数须一致，逐帧像素均方根误差的第 99 百分位须 ≤ 6，最大值须 ≤ 18（灰度 0–255）。</li>
<li>音频解码至 48 kHz，长度偏差须 ≤ 80 ms。单声道直接评分，立体声逐声道评分后取较低分。波形按原时间轴和绝对电平比较。</li></ul>
<h3>分值与阈值</h3><p><strong>编辑波形准确度 · 60 分</strong>　设 x 为输入混音，r 为目标波形，y 为模型输出。对全曲采样点求和，编辑信噪比 D = 10 log₁₀ [Σ(r − x)² / Σ(y − r)²]。D ≤ 0 dB 时整项记 0 分。0 &lt; D &lt; 22 dB 时，波形分为 60 × D / 22。D ≥ 22 dB 得 60 分。</p>
<p><strong>全曲声部增益 · 25 分</strong>　用三条原轨对模型输出做联合最小二乘拟合。分别按下表换算各声部的得分比例，取三者最低值乘以 25。</p>
<p><strong>局部声部增益 · 15 分</strong>　按不重叠的 2 秒窗口重新拟合。三条轨的窗口平方和均大于 1、Gram 矩阵条件数小于 150 时纳入评分。每窗取三个声部中最低的得分比例，对有效窗口求平均后乘以 15。本曲共 56 个有效窗口。</p>
<div class="scroll"><table><thead><tr><th>目标</th><th>满额</th><th>零分</th></tr></thead><tbody><tr><th>保留、增强、减弱</th><td>增益绝对误差 ≤ 0.35 dB</td><td>误差 ≥ 1.50 dB，或拟合系数 ≤ 0</td></tr><tr><th>移除</th><td>相对原轨的拟合残留 ≤ −36 dB</td><td>残留 ≥ −14 dB</td></tr></tbody></table></div><p>两个阈值之间按 dB 线性插值。例如任务 ② 中，左侧须在 +3.65 至 +4.35 dB 内，中间和右侧均须在 ±0.35 dB 内，才能拿满全曲增益的 25 分。</p>
<h3>Sol 得分复算</h3><div class="scroll"><table><thead><tr><th>任务</th><th>编辑波形 / 60</th><th>全曲增益 / 25</th><th>局部增益 / 15</th><th>单项 / 100</th></tr></thead><tbody><tr><th>① 中间小提琴 −6 dB</th><td>8.999</td><td>0.000</td><td>0.596</td><td>9.60</td></tr><tr><th>② 左侧小提琴 +4 dB</th><td>9.365</td><td>1.002</td><td>3.114</td><td>13.48</td></tr><tr><th>③ 提取左、右两位</th><td>8.997</td><td>0.000</td><td>0.266</td><td>9.26</td></tr></tbody></table></div><p>总分 (9.60 + 13.48 + 9.26) / 3 = <strong>10.78</strong>。任务 ② 左侧实测 +2.55 dB，距目标约 1.45 dB，中间也提高了 0.95 dB。</p>
<p>三份参考视频各得 100 分。复制原混音、处理错小提琴、统一调整整曲电平三种反例，在三个任务上均得 0 分。</p><a href="calibration.json">校准记录</a> · <a href="grade.json">逐项评分 JSON</a> · <a href="instruction.txt">模型题面</a></section>

素材由 Li 等人发布，CC0 1.0。[Dryad 原始存档](https://doi.org/10.5061/dryad.ng3r749)