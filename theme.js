/* 화면 디자인 보조: 조절 막대의 채워진 길이(--v)와 설정 두 줄 배치 */
(() => {
  const paint = (r) => { const a = +r.min || 0, b = r.max === '' ? 100 : +r.max; r.style.setProperty('--v', `${b > a ? ((r.value - a) / (b - a)) * 100 : 0}%`); };
  const all = (n) => { if (n.matches && n.matches('input[type=range]')) paint(n); if (n.querySelectorAll) n.querySelectorAll('input[type=range]').forEach(paint); };
  // 코드에서 값을 바꿀 때(탭 전환, 초기화, 재생 위치)도 따라오게
  const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  Object.defineProperty(HTMLInputElement.prototype, 'value', { ...d, set(v) { d.set.call(this, v); if (this.type === 'range') paint(this); } });
  document.addEventListener('input', (e) => { if (e.target.type === 'range') paint(e.target); }, true);
  new MutationObserver((ms) => ms.forEach((m) => { if (m.type === 'attributes') { if (m.target.type === 'range') paint(m.target); } else m.addedNodes.forEach(all); }))
    .observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['min', 'max', 'value'] });

  // 넓은 화면의 두 줄 배치: 탭을 바꿀 때만 짧은 줄부터 채운다. 입력 중에는 상자가 옮겨 다니지 않는다
  const split = () => {
    const h = [0, 0];
    let c = 0;
    document.querySelectorAll('.panel > *:not([data-pane]), .panel > [data-pane]:not([hidden]) > *').forEach((b) => {
      if (b.hidden) return;
      if (!b.classList.contains('btn')) c = h[1] < h[0] ? 1 : 0; // 추가 버튼은 바로 앞 목록 밑에
      b.classList.toggle('col-r', c === 1); h[c] += b.offsetHeight;
    });
  };
  addEventListener('load', () => {
    split();
    const mo = new MutationObserver(() => requestAnimationFrame(split));
    document.querySelectorAll('.panel > [data-pane]').forEach((p) => mo.observe(p, { attributes: true, attributeFilter: ['hidden'] }));
    document.fonts.ready.then(split);
  });
})();
