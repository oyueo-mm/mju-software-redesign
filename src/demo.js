// 전공 체험 화면은 assets/lab.js에 있습니다(소스는 lab/). 첫 화면을 그린 뒤에 불러옵니다.
const LAB_SRC = '../assets/lab.js';
const DEMO = (() => {
  let asked = false;
  const scan = () => {
    if (window.LAB) return LAB.scan();
    if (asked) return; asked = true;
    const s = document.createElement('script'); s.src = LAB_SRC;
    s.onload = () => { try { LAB.scan(); } catch { fail(); } }; s.onerror = () => { asked = false; fail(); };
    document.head.append(s);
  };
  const fail = () => document.querySelectorAll('.stage .note').forEach(n => { n.textContent = '이 기기에서는 체험 화면을 열 수 없습니다.'; });
  return { scan, wake: () => window.LAB?.wake() };
})();
