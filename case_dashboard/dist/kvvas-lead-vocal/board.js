const player = document.querySelector('#player');
const slider = document.querySelector('#window');
const tabs = [...document.querySelectorAll('[data-src]')];
const rows = [{"start_s":0.0,"end_s":0.5,"R":null,"C":59.7907},{"start_s":0.5,"end_s":1.0,"R":null,"C":64.4323},{"start_s":1.0,"end_s":1.5,"R":null,"C":39.1488},{"start_s":1.5,"end_s":2.0,"R":null,"C":41.4262},{"start_s":2.0,"end_s":2.5,"R":null,"C":100.0},{"start_s":2.5,"end_s":3.0,"R":null,"C":62.3098},{"start_s":3.0,"end_s":3.5,"R":null,"C":11.5337},{"start_s":3.5,"end_s":4.0,"R":null,"C":1.9058},{"start_s":4.0,"end_s":4.5,"R":null,"C":31.8252},{"start_s":4.5,"end_s":5.0,"R":null,"C":21.4305},{"start_s":5.0,"end_s":5.5,"R":null,"C":35.9471},{"start_s":5.5,"end_s":6.0,"R":null,"C":32.5732},{"start_s":6.0,"end_s":6.5,"R":null,"C":49.9652},{"start_s":6.5,"end_s":7.0,"R":null,"C":39.7165},{"start_s":7.0,"end_s":7.5,"R":null,"C":48.6442},{"start_s":7.5,"end_s":8.0,"R":null,"C":40.3515},{"start_s":8.0,"end_s":8.5,"R":null,"C":44.1365},{"start_s":8.5,"end_s":9.0,"R":null,"C":42.0492},{"start_s":9.0,"end_s":9.5,"R":null,"C":24.6704},{"start_s":9.5,"end_s":10.0,"R":null,"C":34.6738},{"start_s":10.0,"end_s":10.5,"R":null,"C":23.3007},{"start_s":10.5,"end_s":11.0,"R":29.3668,"C":21.4636},{"start_s":11.0,"end_s":11.5,"R":36.4791,"C":32.2756},{"start_s":11.5,"end_s":12.0,"R":35.415,"C":30.1935},{"start_s":12.0,"end_s":12.5,"R":29.8851,"C":40.2311},{"start_s":12.5,"end_s":13.0,"R":29.2146,"C":24.7317},{"start_s":13.0,"end_s":13.5,"R":31.4596,"C":25.5267},{"start_s":13.5,"end_s":14.0,"R":30.2714,"C":28.0412},{"start_s":14.0,"end_s":14.5,"R":40.6471,"C":28.7231},{"start_s":14.5,"end_s":15.0,"R":31.9742,"C":26.9026},{"start_s":15.0,"end_s":15.5,"R":33.6354,"C":26.9804},{"start_s":15.5,"end_s":16.0,"R":40.4018,"C":23.0226},{"start_s":16.0,"end_s":16.5,"R":31.2484,"C":39.816},{"start_s":16.5,"end_s":17.0,"R":36.0938,"C":31.3309},{"start_s":17.0,"end_s":17.5,"R":42.2252,"C":31.3678},{"start_s":17.5,"end_s":18.0,"R":32.9546,"C":31.9865},{"start_s":18.0,"end_s":18.5,"R":28.1037,"C":32.8074},{"start_s":18.5,"end_s":19.0,"R":29.3524,"C":31.2722},{"start_s":19.0,"end_s":19.5,"R":32.5309,"C":30.8552},{"start_s":19.5,"end_s":20.0,"R":22.9647,"C":42.2011},{"start_s":20.0,"end_s":20.5,"R":40.0526,"C":30.6207},{"start_s":20.5,"end_s":21.0,"R":36.9232,"C":32.2428},{"start_s":21.0,"end_s":21.5,"R":18.9559,"C":40.1071},{"start_s":21.5,"end_s":22.0,"R":33.3351,"C":41.3775},{"start_s":22.0,"end_s":22.5,"R":30.3642,"C":31.9246},{"start_s":22.5,"end_s":23.0,"R":37.7501,"C":30.1427},{"start_s":23.0,"end_s":23.5,"R":27.8323,"C":33.7306},{"start_s":23.5,"end_s":24.0,"R":35.7337,"C":36.8065},{"start_s":24.0,"end_s":24.5,"R":27.0836,"C":44.5462},{"start_s":24.5,"end_s":25.0,"R":39.1311,"C":32.0791},{"start_s":25.0,"end_s":25.5,"R":28.9224,"C":37.8175},{"start_s":25.5,"end_s":26.0,"R":35.6441,"C":29.9883},{"start_s":26.0,"end_s":26.5,"R":25.596,"C":33.9297},{"start_s":26.5,"end_s":27.0,"R":34.125,"C":38.5667},{"start_s":27.0,"end_s":27.5,"R":12.2207,"C":34.8592},{"start_s":27.5,"end_s":28.0,"R":28.9661,"C":31.1787},{"start_s":28.0,"end_s":28.5,"R":15.4104,"C":42.2382},{"start_s":28.5,"end_s":29.0,"R":15.7139,"C":42.5974},{"start_s":29.0,"end_s":29.5,"R":34.7528,"C":37.261},{"start_s":29.5,"end_s":30.0,"R":27.9678,"C":49.1364}];
const statusText = document.querySelector('#playstatus');
let wantedTime = 0;
let restore = false;
let playWhenReady = false;
function showWindow(i) {
  const row = rows[i];
  slider.value = i;
  document.querySelector('#time').textContent = row.start_s.toFixed(1) + '–' + row.end_s.toFixed(1) + ' 秒';
  document.querySelector('#r').textContent = row.R === null ? '参考低于门限' : row.R.toFixed(2);
  document.querySelector('#c').textContent = row.C.toFixed(2);
}
function seek(i) {
  wantedTime = rows[i].start_s;
  if (player.readyState >= 1) player.currentTime = wantedTime;
  else restore = true;
  showWindow(i);
}
for (const button of tabs) button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  if (!restore) {
    wantedTime = player.currentTime;
    playWhenReady = !player.paused && !player.ended;
  }
  restore = true;
  player.pause();
  tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
  const file = button.dataset.src;
  document.querySelector('#filename').textContent = file;
  document.querySelector('#description').textContent = file === 'input.mp4' ? '原视频节选 · 30 秒 · 720p / 60 fps' : '模型实际提交 · 30 秒 · 720p / 60 fps';
  document.querySelector('#download').href = file;
  player.setAttribute('aria-label',button.textContent);
  statusText.textContent = '';
  player.src = file;
});
player.addEventListener('loadedmetadata', () => {
  if (!restore) return;
  player.currentTime = Math.min(player.duration, wantedTime);
  restore = false;
  if (playWhenReady) player.play().catch(() => {statusText.textContent = '点击播放可继续试听。';});
  playWhenReady = false;
});
player.addEventListener('error', () => {statusText.textContent = '视频加载失败，可使用下载链接打开 MP4。';});
player.addEventListener('timeupdate', () => {
  if (!restore) showWindow(Math.min(rows.length - 1, Math.floor(player.currentTime * 2)));
});
slider.addEventListener('input', () => seek(Number(slider.value)));
document.querySelectorAll('[data-window]').forEach(b => b.addEventListener('click', () => seek(Number(b.dataset.window))));
showWindow(0);