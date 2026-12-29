{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ext = 'target="_blank" rel="noopener"';
const dot = d => d.replaceAll('-', '.');
const squash = s => s.toLowerCase().replace(/\s+/g, '');

// '융' 글자를 이루는 ㅇ, ㅠ, ㅇ. 조각 하나가 전공 하나입니다.
const PART = {
  top: c => `<circle cx="300" cy="135" r="92" fill="none" stroke="${c}" stroke-width="60"/>`,
  yu: c => `<path fill="${c}" d="M36 284h528v66H440v74h-62v-74H222v74h-62v-74H36z"/>`,
  bottom: c => `<circle cx="300" cy="546" r="92" fill="none" stroke="${c}" stroke-width="60"/>`,
};
const icon = (m, on, off) => `<svg viewBox="30 8 540 665" aria-hidden="true">${Object.keys(PART).map(k => PART[k](k === m.jamo ? on : off)).join('')}</svg>`;
const LOOK = { applied: ['#fff', '#ffffff33', '#fff'], data: ['#071d49', '#071d4922', '#071d49'], ai: ['#071d49', '#071d4926', '#071d49'] };

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const md = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`;

const schedule = () => {
  const left = SCHEDULE.filter(e => e[1] >= today).sort((a, b) => a[1].localeCompare(b[1]));
  const items = left.map(([s, e, t]) => {
    const n = days(today, e);
    const state = s > today ? `${days(today, s)}일 후 시작` : n === 0 ? '오늘 마감' : `${n}일 남음`;
    return `<li><div><span>${esc(t)}</span><em>${state}</em></div><p class="small mute">${md(s)}부터 ${md(e)}까지</p></li>`;
  }).join('') || '<li>등록된 일정이 모두 지났습니다.</li>';
  return `<aside class="sch"><h2>지금 학사일정</h2><ul>${items}</ul><a class="more" href="${page(9806)}" ${ext}>전체 학사일정</a></aside>`;
};
const noticeRows = list => list.map(n => `<li><a href="${n.url}" ${ext}><span class="k">${n.type}</span><span class="t">${esc(n.title)}</span><time datetime="${n.date}">${dot(n.date)}</time></a></li>`).join('');
const labs = () => `<div class="labs">${LABS.map(l => `<a href="${l.url}" ${ext}><b>${esc(l.name)}</b><span class="mute">${l.prof} 교수</span></a>`).join('')}</div>`;

const home = () => `
<section class="hero"><div class="in">
  <div><h1 tabindex="-1">융합소프트웨어학부</h1>
  <p>국제적인 감각과 인문학적 소양을 갖춘 소프트웨어 엔지니어를 키웁니다. 세 전공이 모여 하나의 ‘융’이 됩니다.</p>
  <div class="btns"><a class="btn" href="#/majors/applied">전공 살펴보기</a><a class="btn b" href="#/majors/applied/credits">졸업학점 확인</a></div></div>
  <svg class="glyph" viewBox="0 0 690 690" role="group" aria-label="융 글자를 이루는 세 전공">
    <a href="#/majors/data" class="g1" aria-label="데이터사이언스전공">${PART.top('#9bd4ff')}<text x="446" y="112" fill="#fff">데이터사이언스</text></a>
    <a href="#/majors/applied" class="g2" aria-label="응용소프트웨어전공">${PART.yu('#fff')}<text x="300" y="327" text-anchor="middle" fill="#071d49">응용소프트웨어</text></a>
    <a href="#/majors/ai" class="g3" aria-label="인공지능전공">${PART.bottom('#ff7d4a')}<text x="446" y="582" fill="#fff">인공지능</text></a>
  </svg>
</div></section>
<nav class="quick" aria-label="자주 찾는 메뉴"><ul class="in">
  <li><a href="#/majors/applied/plan">교육과정</a></li><li><a href="#/majors/applied/credits">졸업학점</a></li><li><a href="#/majors/applied/transfer">전과·복수전공</a></li>
  <li><a href="#/news/forms">신청서 양식</a></li><li><a href="#/people">교수 연락처</a></li><li><a href="#/about/office">학부 사무실</a></li>
</ul></nav>
<section class="band"><div class="in duo">
  <div><div class="head"><h2>공지사항</h2><a class="more" href="#/news">전체 보기</a></div><ul class="rows">${noticeRows(NOTICES.slice(0, 6))}</ul></div>
  ${schedule()}
</div></section>
<section class="fields" aria-label="전공">${MAJORS.map(m => `
  <a class="f ${m.id}" href="#/majors/${m.id}">${icon(m, LOOK[m.id][0], LOOK[m.id][1])}
  <h3>${m.name}</h3><p>${m.lead}</p><dl><dt>배우는 것</dt><dd>${m.learn}</dd><dt>졸업 후</dt><dd>${m.careers.slice(0, 3).join(', ')}</dd></dl><span>교육과정 보기</span></a>`).join('')}
</section>
<section class="band"><div class="in"><div class="head"><h2>최근 행사</h2><a class="more" href="${page(9805)}" ${ext}>포토 갤러리</a></div>
  ${USE_PHOTOS ? `<div class="photos">${PHOTOS.map(p => `<a href="${p.url}" ${ext}><img src="../assets/photos/${p.img}.jpg" alt="${p.alt}" loading="lazy"><b>${p.title}</b><time class="small mute" datetime="${p.date}">${dot(p.date)}</time></a>`).join('')}</div>` : `<ul class="rows">${noticeRows([...PHOTOS].sort((a, b) => b.date.localeCompare(a.date)).map(p => ({ ...p, type: '행사' })))}</ul>`}</div></section>
<section class="band soft"><div class="in"><div class="head"><h2>학부 연구실</h2><a class="more" href="#/people">교수진 보기</a></div>${labs()}</div></section>`;

const clean = c => c.replace('*', '');
const sets = Object.fromEntries(MAJORS.map(m => [m.id, new Set(Object.values(m.plan).flat(2).map(c => squash(clean(c))))]));
const isOnly = (m, c) => MAJORS.every(o => o === m || !sets[o.id].has(squash(clean(c))));
let cohort = '2025';

const majors = id => {
  const m = MAJORS.find(x => x.id === id) || MAJORS[0];
  const c = `--c:var(--${m.id});--ct:${LOOK[m.id][2]}`;
  const must = Object.values(m.plan).flat(2).some(x => x.endsWith('*'));
  const list = (cs, t) => `<ul data-t="${t}">${cs.map(x => `<li class="${isOnly(m, x) ? 'only' : ''}" ${x.endsWith('*') ? 'data-must' : ''}>${esc(clean(x))}${x.endsWith('*') ? '<i>필수</i>' : ''}</li>`).join('')}</ul>`;
  return `
<nav class="tabs" aria-label="전공 선택"><div class="in">${MAJORS.map(x => `<a href="#/majors/${x.id}" ${x === m ? 'aria-current="page"' : ''}>${x.short}</a>`).join('')}</div></nav>
<section class="pg ${m.id}"><div class="in mj"><div><h1 tabindex="-1">${m.name}</h1><p>${m.about}</p></div>${icon(m, LOOK[m.id][0], LOOK[m.id][1])}</div></section>
<section class="band" style="padding-bottom:0"><dl class="in facts"><div><dt>주로 배우는 것</dt><dd>${m.learn}</dd></div><div><dt>졸업 후 진로</dt><dd>${m.careers.join(', ')}</dd></div><div><dt>진출 분야</dt><dd>${m.fields}</dd></div></dl></section>
<section class="band" id="plan" style="${c}"><div class="in">
  <div class="head"><h2>4년 교육과정</h2><div class="chips" id="courseFilter" role="group" aria-label="과목 표시"><button type="button" data-f="all" aria-pressed="true">모든 전공과목</button><button type="button" data-f="only" aria-pressed="false">이 전공에만 있는 과목</button>${must ? '<button type="button" data-f="must" aria-pressed="false">전공필수</button>' : ''}</div></div>
  <div class="plan"><span class="h">학년</span><span class="h">1학기</span><span class="h">2학기</span>${Object.entries(m.plan).map(([y, s]) => `<b>${y}학년</b>${list(s[0], '1학기')}${list(s[1], '2학기')}`).join('')}</div>
  <p class="key"><span style="--k:var(--${m.id})">이 전공에만 있는 과목</span><span style="--k:#dfe4ec">다른 전공에도 있는 과목</span></p>
  <p class="small mute" style="margin-top:12px">2025학번 이후 기준입니다. ${m.note} <a class="lk" style="color:var(--blue)" href="${m.links.curriculum}" ${ext}>이전 학번 교과과정</a></p>
</div></section>
<section class="band soft" id="credits"><div class="in cred"><div><h2>졸업학점</h2><p class="total" style="margin-top:24px">134<small>학점</small></p>${m.id === 'ai' ? '<p class="mute" style="margin-top:20px">인공지능전공은 2025학번부터 적용됩니다.</p>' : `<div class="chips" id="cohort" role="group" aria-label="학번 선택">${COHORTS.map(x => `<button type="button" data-c="${x.id}" aria-pressed="${x.id === cohort}">${x.name}</button>`).join('')}</div>`}</div><div class="bars" id="bars"></div></div></section>
<section class="band" id="transfer"><div class="in"><div class="head"><h2>전과·복수전공</h2><a class="more" href="${m.links.transfer}" ${ext}>전체 기준 원문</a></div><div class="need">
  <div><h3>전과로 들어올 때</h3><p class="small mute" style="padding:8px 0">이전에 들은 교양은 인정되고, 전공은 자유선택 학점으로 바뀝니다.</p><ul><li><b>시기</b> 매 학년도 초, 1월 중</li><li><b>평가</b> 성적 50%, 면접 50%</li><li><b>먼저 들을 과목</b> ${m.transfer.need}</li><li><b>해당 과목 평점</b> 평균 3.0 이상</li><li>${m.transfer.accept}</li></ul></div>
  <div><h3>복수전공을 신청할 때</h3><ul><li><b>소속 학부(과) 평균평점</b> 3.0 이상</li><li><b>학문기초교양</b> 2과목 이상 이수</li></ul></div>
</div></div></section>`;
};
const drawBars = ai => { const x = COHORTS.find(k => k.id === (ai ? '2025' : cohort)); $('#bars').innerHTML = CREDIT_NAMES.map((n, i) => `<div><span>${n}</span><u style="width:${x.credits[i] / 70 * 100}%"></u><b>${x.credits[i]}</b></div>`).join(''); };

const people = () => `
<section class="pg"><div class="in"><h1 tabindex="-1">교수·연구실</h1><p>전화번호를 누르면 바로 연결됩니다. 이메일과 연구업적은 <a class="lk" style="color:var(--blue)" href="${page(9796)}" ${ext}>학교 홈페이지</a>에서 볼 수 있습니다.</p></div></section>
<section class="band" style="padding-top:16px;padding-bottom:40px"><div class="in">${MAJORS.map(m => `<h2 class="gh" style="--c:var(--${m.id});font-size:24px">${m.name}</h2><ul class="ppl">${PEOPLE.filter(p => p.major === m.id).map(p => `<li>${USE_PHOTOS ? `<img src="../assets/people/${p.img}.jpg" alt="" width="88" height="100">` : `<span class="face ${m.id}" aria-hidden="true">${p.name[0]}</span>`}<div><h3>${p.name}</h3><p>${p.role}</p>${p.lab ? `<p class="mute">${esc(p.lab)}</p>` : ''}<a href="tel:${p.tel}">${p.tel}</a></div></li>`).join('')}</ul>`).join('')}<p class="mute">${EMERITI}</p></div></section>
<section class="band soft"><div class="in"><div class="head"><h2>학부 연구실</h2></div>${labs()}</div></section>`;

const news = () => `
<section class="pg"><div class="in"><h1 tabindex="-1">공지·자료</h1></div></section>
<section class="band" style="padding-top:0"><div class="in duo"><div><div class="chips" id="noticeFilter" role="group" aria-label="공지 종류" style="margin-bottom:24px">${['전체', '학사', '취업·특강'].map((t, i) => `<button type="button" data-t="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div><ul class="rows" id="notices">${noticeRows(NOTICES)}</ul></div>${schedule()}</div></section>
<section class="band" id="forms" style="padding-top:0"><div class="in"><div class="head"><h2>신청서 양식</h2></div><div class="forms">${FORMS.map(f => `<a href="${f.url}" ${ext}>${f.title}</a>`).join('')}</div></div></section>`;

const about = () => `
<section class="pg applied"><div class="in"><h1 tabindex="-1">학부 소개</h1><p>금융, 기계, 미디어, 의료처럼 서로 다른 산업에서 소프트웨어가 핵심 경쟁력이 되었습니다. 융합소프트웨어학부는 응용소프트웨어, 데이터사이언스, 인공지능 세 전공에서 각 분야에 맞는 전문 교육을 합니다.</p></div></section>
<section class="band"><div class="in"><div class="head"><h2>교육목표</h2></div><div class="goals">${GOALS.map(g => `<div><h3>${g[0]}</h3><p>${g[1]}</p><p class="small mute">${g[2]}</p></div>`).join('')}</div></div></section>
<section class="band navy"><div class="in"><div class="head"><h2>인공지능·소프트웨어융합연구소</h2></div><div class="labs">${RESEARCH.map(r => `<div><b>${r[0]}</b><span class="mute">${r[1]}</span></div>`).join('')}</div></div></section>
<section class="band" id="office"><div class="in need"><div><h2 style="margin-bottom:20px">학부 사무실</h2><p>${OFFICE.room}<br>${OFFICE.addr}<br><a class="lk" href="tel:${OFFICE.tel}"><b>${OFFICE.tel}</b></a></p><p style="margin-top:16px"><a class="more" href="https://map.naver.com/p/search/${encodeURIComponent('명지대학교 인문캠퍼스')}" ${ext}>지도에서 보기</a></p></div>
<div><h2 style="margin-bottom:20px">영상으로 보기</h2><div><ul class="rows"><li><a style="display:block" href="https://www.youtube.com/watch?v=bSjoIgFPFZI" ${ext}><span class="t">융합소프트웨어학부 소개</span></a></li><li><a style="display:block" href="https://www.youtube.com/watch?v=JGXXVGZoCiE" ${ext}><span class="t">학부생 인터뷰</span></a></li></ul></div></div></div></section>`;

$('#foot').innerHTML = `<div class="in"><p><b>명지대학교 융합소프트웨어학부</b><br>${OFFICE.addr}<br>${OFFICE.room}</p><p>학부 사무실<br><a class="tel" href="tel:${OFFICE.tel}">${OFFICE.tel}</a></p><ul><li><a href="${SITE}/mjukr/index.do" ${ext}>명지대학교</a></li><li><a href="${page(9900)}" ${ext}>학생회</a></li><li><a href="${SITE}/mjukr/145/subview.do" ${ext}><b>개인정보처리방침</b></a></li></ul><p class="draft">개인이 만든 개선 시안이며 명지대학교의 공식 홈페이지가 아닙니다. 내용은 2026년 12월 29일 학교 홈페이지 기준입니다. <a class="lk" href="${SITE}/software/index.do" ${ext}>공식 홈페이지</a></p></div>`;

const ROUTES = { '': ['', home], about: ['학부 소개', about], majors: ['전공', majors], people: ['교수·연구실', people], news: ['공지·자료', news] };
const press = (box, b) => box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
let last = null;
const go = () => {
  if (location.hash && !location.hash.startsWith('#/')) { $('#main').focus(); return; }
  const seg = location.hash.slice(2).split('/');
  const key = ROUTES[seg[0]] ? seg[0] : '';
  const id = key === 'majors' ? (MAJORS.some(m => m.id === seg[1]) ? seg[1] : 'applied') : '';
  const anchor = key === 'majors' ? seg[2] : seg[1];
  if (last !== key + id) $('#main').innerHTML = ROUTES[key][1](id);
  const first = last === null; last = key + id;
  if (key === 'majors') drawBars(id === 'ai');
  const name = key === 'majors' ? MAJORS.find(m => m.id === id).name : ROUTES[key][0];
  document.title = (name ? name + ' - ' : '') + '융합소프트웨어학부';
  document.querySelectorAll('#nav a').forEach(a => a.getAttribute('href').split('/')[1] === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  toggle(false);
  const spot = anchor && document.getElementById(anchor);
  if (spot) spot.scrollIntoView({ behavior: 'instant' });
  else { scrollTo({ top: 0, behavior: 'instant' }); if (!first) $('#main h1').focus({ preventScroll: true }); }
};
const toggle = on => { $('#nav').classList.toggle('open', on); $('#menu').setAttribute('aria-expanded', on); };
$('#menu').onclick = () => toggle(!$('#nav').classList.contains('open'));

$('#main').addEventListener('click', e => {
  const b = e.target.closest('.chips button'); if (!b) return;
  const box = b.parentElement; press(box, b);
  if (box.id === 'cohort') { cohort = b.dataset.c; drawBars(false); }
  if (box.id === 'noticeFilter') $('#notices').innerHTML = noticeRows(NOTICES.filter(n => b.dataset.t === '전체' || n.type === b.dataset.t));
  if (box.id === 'courseFilter') document.querySelectorAll('.plan li').forEach(li => li.classList.toggle('off', b.dataset.f === 'only' ? !li.classList.contains('only') : b.dataset.f === 'must' && !('must' in li.dataset)));
});
document.addEventListener('click', e => { // 이미 열린 주소를 다시 눌러도 해당 위치로 이동
  const a = e.target.closest('a[href^="#/"]'); if (!a) return;
  if ($('#search').open) $('#search').close();
  if (a.getAttribute('href') === location.hash) { e.preventDefault(); go(); }
});

const INDEX = [
  ...[['교육과정', 'majors/applied/plan'], ['졸업학점', 'majors/applied/credits'], ['전과·복수전공', 'majors/applied/transfer'], ['학사일정', 'news'], ['신청서 양식', 'news/forms'], ['학부 사무실 전화번호, 위치', 'about/office'], ['교육목표', 'about']].map(([t, u]) => ['메뉴', t, '#/' + u]),
  ...MAJORS.map(m => ['전공', m.name, '#/majors/' + m.id]),
  ...PEOPLE.map(p => ['교수', `${p.name} ${p.tel}`, '#/people']),
  ...FORMS.map(f => ['서식', f.title, f.url]), ...NOTICES.map(n => ['공지', n.title, n.url]), ...LABS.map(l => ['연구실', `${l.name} (${l.prof} 교수)`, l.url]),
  ...MAJORS.flatMap(m => Object.entries(m.plan).flatMap(([y, s]) => s.flatMap((cs, i) => cs.map(c => ['과목', `${clean(c)} · ${m.short} ${y}학년 ${i + 1}학기`, `#/majors/${m.id}/plan`])))),
];
const hits = () => {
  const q = squash($('#q').value);
  const r = q ? INDEX.filter(x => squash(x[1]).includes(q)).slice(0, 20) : INDEX.slice(0, 7);
  $('#hits').innerHTML = r.map(([k, t, u]) => `<li><a href="${u}" ${u[0] === '#' ? '' : ext}><span>${k}</span><b>${esc(t)}</b></a></li>`).join('') || '<li><p>찾는 내용이 없습니다. 다른 단어로 검색해 보세요.</p></li>';
};
$('#find').onclick = () => { $('#q').value = ''; hits(); $('#search').showModal(); $('#q').focus(); };
$('#q').oninput = hits;
$('#search form').onsubmit = e => { if (e.submitter?.value === 'close' && document.activeElement !== $('#q')) return; e.preventDefault(); $('#hits a')?.click(); };
$('#search').onclick = e => { if (e.target === $('#search')) $('#search').close(); };
addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); if (!$('#search').open) $('#find').click(); } });
addEventListener('hashchange', go);
go();
}
