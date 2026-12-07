// 장면 공통 실행기. 모든 장면(scenes/*.html)이 이 파일 하나로 재생·캡처·화면 맞춤을 처리한다.
//   run({build, loop, render(t), resize(w,h,pr)})
//     build: 만들어지는 과정 길이(초). loop: 완성 뒤 한 바퀴 길이(초, 영상으로 뽑을 때만 쓰임).
//     render(t): t초의 장면을 그린다. t는 끝없이 커지므로 완성 뒤 움직임은 t에 대해 연속이어야 이음매가 없다.
//   주소 끝에 #capture 가 붙으면 스스로 재생하지 않고 tools/capture.mjs 가 renderFrame(t)을 부른다.
export const CAP = location.hash === '#capture';
const Q = new URLSearchParams(location.search);
const say = m => { if (parent !== window) parent.postMessage({scene: 1, ...m}, '*'); };
export const cue = name => say({cue: name});          // 효과음 신호 (예: 산타가 지나갈 때 'sleigh')

export function run({build, loop, render, resize, maxPR = 2}) {
  window.DURATION = build + loop; window.FPS = 30;
  let pr = CAP ? +Q.get('pr') || 2 : Math.min(devicePixelRatio || 1, maxPR);
  const fit = () => resize(innerWidth, innerHeight, pr);
  fit(); addEventListener('resize', fit);
  window.renderFrame = t => render(t);
  render(0); window.READY = true;
  say({ready: 1, build, loop});
  if (CAP) return;
  let t0 = performance.now() - (+Q.get('t') || 0) * 1000, last = t0, slow = 0, phase = '';
  addEventListener('message', e => { const c = e.data && e.data.cmd; if (c === 'restart') { t0 = performance.now(); phase = ''; } if (c === 'skip') t0 = Math.min(t0, performance.now() - build * 1000); });   // skip: 만드는 과정을 건너뛰고 완성된 장면부터
  (function tick(now) {
    requestAnimationFrame(tick);
    const dt = now - last; last = now;
    // 느린 기기: 34ms(약 30fps)보다 느린 프레임이 45번 이어지면 해상도를 한 단계 낮춘다
    slow = dt > 34 && dt < 400 ? slow + 1 : 0;
    if (slow > 45 && pr > .6) { pr *= .8; slow = 0; fit(); }
    const t = (now - t0) / 1000; render(t);
    const p = t < build ? 'build' : 'loop'; if (p !== phase) say({phase: phase = p});
  })(t0);
}
