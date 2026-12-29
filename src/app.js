{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ext = 'target="_blank" rel="noopener"';
const dot = d => d.replaceAll('-', '.');
const squash = s => s.toLowerCase().replace(/\s+/g, '');
const major = id => MAJORS.find(m => m.id === id);

// 이 기기에만 저장되는 내 정보: 전공, 학번, 들은 과목, 취득 학점
const KEY = 'mju-software';
let me = { major: '', cohort: '2025', taken: {}, earned: [] };
try { me = { ...me, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
if (!major(me.major)) me.major = '';
if (!COHORTS.some(c => c.id === me.cohort)) me.cohort = '2025';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const move = (el, frames, ms = 450, delay = 0) => { if (el && !calm.matches) el.animate(frames, { duration: ms, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); };
const RISE = [{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }];
const POP = [{ scale: 1 }, { scale: 1.28 }, { scale: 1 }];
const enter = (box, sel) => $$(sel, box).slice(0, 14).forEach((el, i) => move(el, RISE, 420, i * 35));
const say = t => { $('#say').textContent = t; };

// 전공 체험 화면(demo.js, lab.js). size: mini 글 속, idle 보기만. stage는 화면을 채우는 조작 가능한 체험입니다.
const demo = (id, size) => `<span class="demo" data-demo="${id}" data-size="${size}" aria-hidden="true"></span>`;
const ALT = { applied: '전 세계 접속을 나눠 처리하는 서버망 모의 실험', data: '실제 승하차 기록으로 그린 수도권 지하철의 하루', ai: '학습된 신경망으로 걷는 로봇 부대에 운석이 떨어지는 모의 실험', dna: '유전체에서 변이를 찾는 모의 실험', money: '거래망에서 이상 거래를 찾는 모의 실험', factory: '기판에서 불량을 찾는 모의 실험', battery: '배터리 이상을 미리 알아내는 모의 실험', chain: '위조된 신분증을 잡아내는 블록체인 모의 실험', taste: '취향에 맞는 작품을 추천하는 모의 실험', stock: '주가의 앞날과 위험도를 재는 모의 실험', rocket: '로켓이 착륙을 스스로 배우는 모의 실험', drones: '드론 1,300대가 밤하늘에 그림을 그리는 모의 실험', hole: '블랙홀 주위로 빛이 휘는 모의 실험', galaxy: '은하 두 개가 부딪치는 모의 실험', ink: '물감이 흐르는 모의 실험' };
const stage = (id, text, cls = '') => `<section class="stage dark ${cls}"><div class="txt">${text}</div><div class="demo" data-demo="${id}" data-size="full" role="img" aria-label="${ALT[id]}"></div><div class="bar"><p class="note"></p><p class="hint"></p><div class="ctl"></div></div></section>`;

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const md = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`;
const upcoming = () => SCHEDULE.filter(e => e[1] >= today).sort((a, b) => a[1].localeCompare(b[1]));

const schedule = () => {
  const items = upcoming().map(([s, e, t]) => {
    const n = days(today, e), all = days(s, e) + 1, gone = Math.max(0, days(s, today) + 1);
    const state = s > today ? `${days(today, s)}일 후 시작` : n === 0 ? '오늘 마감' : `${n}일 남음`;
    return `<li><div><span>${esc(t)}</span><em>${state}</em></div><progress max="${all}" value="${gone}" aria-label="${esc(t)} 진행"></progress><p class="small mute">${md(s)}부터 ${md(e)}까지</p></li>`;
  }).join('');
  return `<aside class="sch"><h2>지금 학사일정</h2><ul>${items || '<li>등록된 일정이 모두 지났습니다.</li>'}</ul><p class="sfoot">${items ? '<button type="button" data-do="ics">내 캘린더에 담기</button>' : ''}<a class="more" href="${page(9806)}" ${ext}>전체 학사일정</a></p></aside>`;
};
const saveIcs = () => {
  const d = s => s.replaceAll('-', ''), next = s => new Date(Date.parse(s) + 864e5).toISOString().slice(0, 10);
  const body = upcoming().map(([s, e, t]) => ['BEGIN:VEVENT', `UID:${d(s)}-${d(e)}-${encodeURIComponent(t)}@mju-software-redesign`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${d(s)}`, `DTEND;VALUE=DATE:${d(next(e))}`, `SUMMARY:[명지대] ${t}`, 'END:VEVENT'].join('\r\n'));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//mju-software-redesign//KO', ...body, 'END:VCALENDAR', ''].join('\r\n')], { type: 'text/calendar' }));
  a.download = '명지대-학사일정.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  say('학사일정 파일을 내려받았습니다.');
};
const noticeRows = list => list.map(n => `<li><a href="${n.url}" ${ext}><span class="k">${n.type}</span><span class="t">${esc(n.title)}</span><time datetime="${n.date}">${dot(n.date)}</time></a></li>`).join('');
const board = max => `<div class="chips" data-act="notice" data-max="${max}" role="group" aria-label="공지 종류">${['전체', '학사', '취업·특강'].map((t, i) => `<button type="button" data-t="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div>`;
const labs = () => `<div class="labs">${LABS.map(l => `<a href="${l.url}" ${ext}><b>${esc(l.name)}</b><span class="mute">${l.prof} 교수, ${l.url.includes('/bbs/') ? '소개 글' : '웹사이트'}</span></a>`).join('')}</div>`;

const LEAD = '국제적인 감각과 인문학적 소양을 갖춘 소프트웨어 엔지니어를 키웁니다.';
const tiles = () => {
  const m = major(me.major), to = m ? `#/majors/${m.id}/` : '';
  const c = COHORTS.find(x => x.id === (m?.id === 'ai' ? '2025' : me.cohort));
  const n = PEOPLE.filter(p => !m || p.major === m.id).length;
  return [
    ['교육과정', m ? `${m.short} 4년 과목` : '세 전공 비교', m ? to + 'plan' : '#/majors'],
    ['졸업학점 계산', `134학점 중 전공 ${c.credits[0]}`, m ? to + 'credits' : '#/majors/applied/credits'],
    ['전과·복수전공', '신청 시기는 1월 중', m ? to + 'transfer' : '#/majors/transfer'],
    ['신청서 양식', `장학금, 재수강 등 ${FORMS.length}종`, '#/news/forms'],
    ['교수 연락처', m ? `${m.short} ${n}명` : `전체 ${n}명`, m ? `#/people/${m.id}` : '#/people'],
    ['학부 사무실', OFFICE.tel, '#/about/office'],
  ].map(([t, d, u]) => `<li><a href="${u}"><b>${t}</b><span>${d}</span></a></li>`).join('');
};
const pickHint = () => me.major ? '선택한 내용은 이 기기에만 저장됩니다.' : '전공을 고르면 아래 메뉴가 내 전공에 맞춰집니다.';

// 전공 셋: 화면마다 전공 하나를 직접 만져 봅니다.
const story = () => `<div class="story" data-step="0">${MAJORS.map(m => stage(m.id, `<h2>${m.short}</h2><p>${m.lead}</p><p class="mute">${m.learn}</p><a class="btn" href="#/majors/${m.id}">자세히 보기</a>`, 'step')).join('')}</div>`;
const SAY = '금융, 기계, 미디어, 의료처럼 서로 다른 산업에서 소프트웨어가 핵심 경쟁력이 되었습니다. 우리 학부는 세 전공에서 각 분야에 맞는 전문 교육을 합니다.';
const intro = () => `<section class="band" id="about"><div class="in"><h2 class="label">학부 소개</h2><p class="say">${SAY.split(' ').map(w => `<span>${w}</span>`).join(' ')}</p>
  <dl class="aims" id="goals">${GOALS.map(g => `<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join('')}</dl></div></section>`;

const home = () => `
<section class="hero"><div class="in">
  <h1 tabindex="-1"><span>융합소프트웨어학부는</span> <a href="#/majors/applied">${demo('applied', 'mini')}<span>서비스를 만들고,</span></a> <a href="#/majors/data"><span>데이터를 읽고,</span>${demo('data', 'mini')}</a> <a href="#/majors/ai">${demo('ai', 'mini')}<span>인공지능을 훈련합니다.</span></a></h1>
  <div class="under"><p class="lead">${LEAD}</p><div class="btns"><a class="btn b" href="#/new">처음이라면 여기부터</a><a class="btn" href="#/majors">전공 비교하기</a></div></div>
</div></section>
<section class="me" aria-label="내 전공 바로가기"><div class="in">
  <div class="pick"><h2>내 전공</h2><div class="seg" data-act="me" role="group" aria-label="내 전공">${MAJORS.map(m => `<button type="button" data-m="${m.id}" aria-pressed="${me.major === m.id}">${m.short}</button>`).join('')}</div>
  <select id="myCohort" aria-label="학번">${COHORTS.map(c => `<option value="${c.id}" ${c.id === me.cohort ? 'selected' : ''}>${c.name}</option>`).join('')}</select><p id="hint">${pickHint()}</p></div>
  <ul class="tiles" id="tiles">${tiles()}</ul></div></section>
<a class="strip" href="#/changes"><span class="in"><b>과목 이름 14개가 바뀌었습니다</b><span>2026학년도 2학기부터 적용됩니다. 예전 이름으로 새 과목을 찾아보세요.</span></span></a>
<section class="band"><div class="in duo">
  <div><div class="head"><h2>공지사항</h2>${board(6)}</div><ul class="rows" id="notices">${noticeRows(NOTICES.slice(0, 6))}</ul><a class="more" style="margin-top:12px" href="#/news">공지 전체 보기</a></div>
  ${schedule()}</div></section>
${story()}
${intro()}
<section class="band"><div class="in"><div class="head"><h2>최근 행사</h2><a class="more" href="${page(9805)}" ${ext}>포토 갤러리</a></div>
  ${USE_PHOTOS ? `<div class="photos">${PHOTOS.map(p => `<a href="${p.url}" ${ext}><img src="../assets/photos/${p.img}.jpg" alt="${p.alt}" loading="lazy"><b>${p.title}</b><time class="small mute" datetime="${p.date}">${dot(p.date)}</time></a>`).join('')}</div>` : `<ul class="rows">${noticeRows([...PHOTOS].sort((a, b) => b.date.localeCompare(a.date)).map(p => ({ ...p, type: '행사' })))}</ul>`}</div></section>
<section class="band dark"><div class="in duo"><div><div class="head"><h2>학부 연구실</h2><a class="more" href="#/people">교수진 보기</a></div>${labs()}</div>
<div><div class="head"><h2>융합연구소</h2></div><ul class="res-list">${RESEARCH.map(r => `<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul></div></div></section>
<section class="band" id="office"><div class="in need"><div><h2 style="margin-bottom:20px">학부 사무실</h2><p>${OFFICE.room}<br>${OFFICE.addr}</p><div class="btns" style="margin-top:22px"><a class="btn b" href="tel:${OFFICE.tel}">${OFFICE.tel}</a><a class="btn" href="https://map.naver.com/p/search/${encodeURIComponent('명지대학교 인문캠퍼스')}" ${ext}>지도에서 보기</a></div></div>
<div><h2 style="margin-bottom:20px">영상으로 보기</h2><ul class="rows"><li><a style="display:block" href="https://www.youtube.com/watch?v=bSjoIgFPFZI" ${ext}><span class="t">융합소프트웨어학부 소개</span></a></li><li><a style="display:block" href="https://www.youtube.com/watch?v=JGXXVGZoCiE" ${ext}><span class="t">학부생 인터뷰</span></a></li></ul></div></div></section>`;

// 과목: 구분별 표(GROUPS)를 전공별 4년 과정으로 합칩니다.
const inGroup = g => Object.entries(GROUPS[g].plan).flatMap(([y, s]) => s.flatMap((t, i) => t.split(',').filter(Boolean).map(n => {
  const name = n.replace('*', ''), id = COURSES[`${g}:${name}`] ? `${g}:${name}` : name;
  return { id, name, key: squash(name), y: +y, s: i + 1, must: n.endsWith('*'), g };
})));
const all = m => m.groups.flatMap(inGroup);
const isOnly = c => !!GROUPS[c.g].tone;
const renamed = Object.fromEntries(CHANGES.filter(x => x[2] === '2026-2').map(x => [squash(x[1]), x[0]]));
const COURSE = Object.fromEntries(Object.keys(GROUPS).flatMap(inGroup).map(c => [c.id, c]));
const sets = Object.fromEntries(MAJORS.map(m => [m.id, new Set(all(m).map(c => c.key))]));
sets.basic = new Set(BASIC.map(b => squash(b[0])));
// 예전 이름으로 체크해 둔 과목은 새 이름으로 옮깁니다.
Object.keys(me.taken).forEach(id => { if (sets[id]) me.taken[id] = [...new Set(me.taken[id].map(k => sets[id].has(k) ? k : squash(CHANGES.find(x => squash(x[0]) === k)?.[1] || k)))]; });
const taken = id => (me.taken[id] || []).filter(k => sets[id].has(k));
const tabs = cur => `<nav class="tabs" aria-label="전공 선택"><div class="in"><a href="#/majors" ${cur ? '' : 'aria-current="page"'}>전공 비교</a>${MAJORS.map(x => `<a data-tab="${x.id}" href="#/majors/${x.id}" ${x.id === cur ? 'aria-current="page"' : ''}>${x.short}</a>`).join('')}</div></nav>`;

const compare = () => {
  const row = (t, id, f) => `<h2 ${id ? `id="${id}"` : ''}>${t}</h2>${MAJORS.map(m => `<div class="c"><b>${m.short}</b>${f(m)}</div>`).join('')}`;
  const share = (a, b) => all(major(a)).filter(c => major(b).groups.includes(c.g)).length;
  return `${tabs('')}
<section class="pg plain"><div class="in"><h1 tabindex="-1">어떤 전공이 맞을까요?</h1><p>데이터사이언스와 인공지능은 전공과목 ${share('data', 'ai')}개가 겹칩니다. 응용소프트웨어는 두 전공과 ${share('applied', 'data')}개가 겹칩니다.</p></div></section>
<section class="band" style="padding-top:0"><div class="in"><div class="cards">${MAJORS.map(m => `<a href="#/majors/${m.id}">${demo(m.id, 'idle')}<h3>${m.short}</h3><p>${m.lead}</p><span class="go">자세히 보기</span></a>`).join('')}</div>
<div class="cmp">
${row('주로 배우는 것', '', m => m.learn)}
${row('이 전공에만 있는 과목', '', m => { const o = all(m).filter(isOnly); return `<p class="big">${o.length}<small>과목</small></p>${o.slice(0, 5).map(c => esc(c.name)).join(', ')} 등`; })}
${row('이런 문제를 풉니다', '', m => m.uses.join(', '))}
${row('졸업 후 진로', '', m => m.careers.join(', '))}
${row('준비에 도움이 되는 자격증', '', m => m.cert)}
${row('전과로 들어오려면', 'transfer', m => `${m.transfer.need} 이수, 평점 평균 3.0 이상`)}
</div><p class="mute small" style="margin-top:28px">과목은 2026학년도 2학기 교과과정 기준입니다. 진로와 자격증은 전공이 직접 답한 소개를 옮겼습니다. 전과는 매 학년도 초 1월 중, 성적 50%와 면접 50%로 선발합니다. 복수전공은 소속 학부(과) 평균평점 3.0 이상, 학문기초교양 2과목 이상 이수가 기준입니다.</p></div></section>`;
};

const old = c => c.g !== '인공' && c.g !== '사인' && renamed[c.key];
const cell = (c, mine) => `<li class="${isOnly(c) ? 'only' : ''}${old(c) ? ' ren' : ''}${mine?.includes(c.key) ? ' did' : ''}" ${c.must ? 'data-must' : ''}><button type="button" class="cc" data-open="${esc(c.id)}" data-key="${esc(c.key)}">${esc(c.name)}${c.must ? '<i>필수</i>' : ''}${old(c) ? `<small>옛 이름 ${esc(old(c))}</small>` : ''}</button></li>`;
// 4년을 한 화면에: 학년 넷을 나란히 놓고 그 안을 학기 둘로 나눕니다.
const grid = (m, mine) => { const cs = all(m), sem = (y, s) => { const l = cs.filter(c => c.y === y && c.s === s); return `<div><h4>${s}학기</h4><ul>${l.map(c => cell(c, mine)).join('')}</ul></div>`; };
  return `<div class="plan" data-id="${m.id}"${mine ? ' data-mine' : ''}>${[1, 2, 3, 4].map(y => `<section><h3>${y}학년<span>${YEARS[y][0]}</span></h3><div class="sem">${sem(y, 1)}${sem(y, 2)}</div></section>`).join('')}</div><p class="peek" aria-hidden="true"></p>`; };
const basics = mine => `<div class="basic"><div><h3>학문기초교양</h3><p>2025학번부터 15학점, 2024학번까지 18학점입니다. 학년과 학기는 정해져 있지 않고, 이 목록에서 골라 학점만 채우면 됩니다.</p></div><ul>${BASIC.map(b => `<li class="${mine.includes(squash(b[0])) ? 'did' : ''}"><button type="button" class="cc" data-open="#${b[0]}" data-key="${squash(b[0])}">${b[0]}${b[1] === 3 ? '' : `<i>${b[1]}학점</i>`}</button></li>`).join('')}</ul></div>`;

// 바뀐 교육과정
const changeRows = q => {
  const r = CHANGES.filter(x => !q || match(x[0] + ' ' + x[1], q)), gone = CLOSED.filter(x => !q || match(x, q));
  return r.map(([o, n, w]) => `<li><span class="old">${esc(o)}</span><button type="button" class="cc" data-open="${esc(Object.values(COURSE).find(c => c.name === n && c.g !== '인공' && c.g !== '사인')?.id || Object.values(COURSE).find(c => c.name === n).id)}" aria-haspopup="dialog">${esc(n)}</button><span class="small mute">${w === '2026-2' ? '2026학년도 2학기부터' : w === '2026' ? '2026학년도부터' : w}</span></li>`).join('')
    + gone.map(x => `<li><span class="old">${esc(x)}</span><b>폐지</b><span class="small mute">2026학년도 2학기부터</span></li>`).join('')
    || '<li>바뀐 목록에 없는 과목입니다. 이름이 그대로일 수 있으니 검색해 보세요.</li>';
};
const changes = () => `
<section class="pg plain"><div class="in"><a class="more" href="#/majors/applied/plan">응용소프트웨어 교육과정으로</a><h1 tabindex="-1">바뀐 과목 찾기</h1><p>2026학년도 2학기부터 응용소프트웨어전공 과목 14개의 이름이 바뀌었습니다. 학부 홈페이지의 과정표에는 2026년 12월 29일까지 예전 이름이 남아 있어, 단과대학 공지를 기준으로 정리했습니다.</p></div></section>
<section class="band" style="padding-top:12px"><div class="in"><div class="tools" style="margin-bottom:20px"><input id="oq" type="search" placeholder="예전 과목 이름" aria-label="예전 과목 이름으로 찾기" autocomplete="off"></div>
<ul class="chg" id="chg">${changeRows('')}</ul>
<p class="small mute" style="margin-top:20px">예전 과목을 이미 들었다면 이어진 새 과목은 중복으로 처리되어 전공학점으로 인정되지 않습니다. 재수강은 학부 사무실에 확인하세요.</p></div></section>
<section class="band soft"><div class="in"><div class="head"><h2>함께 바뀐 것</h2></div><div class="need">
<div><h3>수강할 때</h3><ul class="ln"><li><b>데이터베이스</b> 세 전공 모두 전공으로 인정됩니다. 예전 DB설계및구현1과 중복입니다.</li><li><b>지능형자동화실습</b> 응용소프트웨어전공 학생만 전공으로 인정됩니다.</li><li><b>프로그래밍언어론/컴파일러</b> 폐지됐습니다.</li></ul></div>
<div><h3>학문기초교양</h3><ul class="ln"><li><b>새로 인정</b> AI와데이터분석을위한기초수학및통계, 2026학년도 2학기 이후 수강부터</li><li><b>더는 인정 안 됨</b> 미적분학1, 물리학1, 화학1을 2026학년도 이후에 들으면 일반교양입니다.</li><li><b>필요 학점</b> 2025학번부터 15학점, 2024학번까지 18학점</li></ul></div>
<div><h3>전공필수</h3><ul class="ln"><li><b>데이터사이언스·인공지능 2025학번부터</b> 인공지능수학, 데이터사이언스개론, 머신러닝, 캡스톤디자인1</li><li><b>데이터테크놀로지 2016~2024학번</b> 전공필수가 모두 해제됐습니다.</li><li><b>응용소프트웨어</b> 2026학년도 표에는 패턴중심사고와프로그래밍 하나입니다.</li></ul></div>
<div><h3>원문과 문의</h3><ul class="ln"><li><a class="lk" href="${CHANGE_POST}" ${ext}>2026학년도 교과과정 개편 안내</a><br><span class="small mute">2026년 7월 23일 등록, 12월 10일 수정</span></li><li><a class="lk" href="${post(1420, 218230)}" ${ext}>2025학년도 교과과정 개편 안내</a></li><li><a class="lk" href="tel:${OFFICE.tel}">${OFFICE.tel}</a><br><span class="small mute">단과대학 교학팀, 인문캠퍼스 종합관 3층 S1303</span></li></ul></div>
</div></div></section>`;

// 신입생 안내
let liked = new Set(), pathMajor = 'applied';
// 바로 움직여 볼 수 있는 항목과 장면
const PLAY = [['유전체', 'dna'], ['교통 혼잡', 'data'], ['금융 거래', 'money'], ['제조 결함', 'factory'], ['배터리', 'battery'], ['블록체인', 'chain'], ['추천', 'taste'], ['주가', 'stock'], ['몰리는 접속', 'applied'], ['로켓', 'rocket'], ['로봇 부대', 'ai'], ['드론', 'drones'], ['블랙홀', 'hole'], ['은하', 'galaxy'], ['물감', 'ink']], sceneOf = t => PLAY.find(([k]) => t.includes(k))?.[1];
let toy = 'rocket';
const toyBox = () => stage(toy, '', 'tile');
// 앞의 여섯은 이 사이트에서 더한 것, 뒤의 아홉은 전공 소개에 나온 예
const BIG = [['ai', '스스로 착륙을 배우는 로켓'], ['data', '블랙홀 주위로 휘는 빛 계산하기'], ['applied', '드론 1,300대로 밤하늘에 그림 그리기'], ['data', '은하 두 개 부딪쳐 보기'], ['applied', '손끝으로 흐르는 물감 그래픽'], ['ai', '운석을 맞아도 일어나는 로봇 부대']], WISH = [...BIG, ...[0, 1, 2].flatMap(i => MAJORS.map(m => [m.id, m.uses[i]]))];
const chips = (from, to) => WISH.slice(from, to).map((w, i) => `<button type="button" data-wish="${from + i}" aria-pressed="${liked.has(from + i)}"${sceneOf(w[1]) ? ' class="run"' : ''}>${esc(w[1])}</button>`).join('');
const taste = draw => {
  const n = Object.fromEntries(MAJORS.map(m => [m.id, WISH.filter((w, i) => w[0] === m.id && liked.has(i)).length]));
  const top = Math.max(...Object.values(n)), win = MAJORS.filter(m => top && n[m.id] === top);
  const f = id => 200 + n[id] * 230;
  if (draw) MAJORS.forEach(m => { $(`#fit [data-p=${m.id}]`).style.fontWeight = f(m.id); });
  const text = `<p class="res">${!top ? '마음에 드는 것을 골라 보세요.' : win.length === 1 ? `${win[0].name}에 가깝습니다` : win.length === 3 ? '세 전공 모두에 관심이 있네요' : `${win.map(m => m.short).join(', ')}에 가깝습니다`}</p>
  <p class="mute">${!top ? '고른 만큼 전공 이름이 굵어집니다.' : win.map(m => m.lead).join(' ')}</p>${win.map(m => `<a class="btn b" href="#/majors/${m.id}">${m.short} 보기</a>`).join('')}`;
  return draw ? text : `<div class="mix">${MAJORS.map(m => `<span data-p="${m.id}" style="font-weight:${f(m.id)}">${m.short}</span>`).join('')}</div><div id="why">${text}</div>`;
};
const path = () => grid(major(pathMajor));
const fresh = () => `
<section class="hi"><div class="in"><h1 tabindex="-1">처음 만나는 융합소프트웨어학부</h1><p>코딩을 처음 배우는 사람도 시작할 수 있습니다. 1학년에는 세 전공이 같은 과목으로 출발하고, 학년이 오르면서 서버와 클라우드, 데이터 분석, 인공지능 중 하나를 깊게 배웁니다.</p>
<ul class="btns"><li><a class="btn b" href="#/new/taste">맞는 전공 찾기</a></li><li><a class="btn" href="#/new/path">4년 미리 보기</a></li><li><a class="btn" href="#/new/when">전공 정하는 때</a></li><li><a class="btn" href="#/new/faq">자주 묻는 질문</a></li></ul></div></section>
<section class="band" id="taste"><div class="in"><div class="head"><div><h2>무엇을 만들어 보고 싶나요?</h2><p class="mute" style="margin-top:6px">고르면 바로 움직여 볼 수 있고, 고른 만큼 맞는 전공을 알려 줍니다.</p></div></div>
<div class="taste"><div><div class="wish" role="group" aria-label="크게 놀아 보기">${chips(0, BIG.length)}</div><p class="mute from">전공 소개에 나온 예</p><div class="wish" role="group" aria-label="전공 소개에 나온 예">${chips(BIG.length)}</div><div class="fit" id="fit" aria-live="polite">${taste()}</div></div><div class="toy" id="toy">${toyBox()}</div></div></div></section>
<section class="band soft" id="path"><div class="in"><div class="head"><div><h2>4년 동안 이렇게 배웁니다</h2><p class="mute" style="margin-top:6px">과목을 누르면 무엇을 배우는지 나옵니다.</p></div><div class="chips" data-act="path" role="group" aria-label="전공 선택">${MAJORS.map(m => `<button type="button" data-m="${m.id}" aria-pressed="${m.id === pathMajor}">${m.short}</button>`).join('')}</div></div><div id="years">${path()}</div></div></section>
<section class="band" id="when"><div class="in"><div class="head"><h2>전공은 언제 정하나요?</h2><a class="more" href="${MAJORFREE}" ${ext}>학교 안내 원문</a></div>
<p style="max-width:40em;margin-bottom:28px">자율전공이나 단과대학으로 입학했다면 두 학기를 보낸 뒤에 정합니다. 1학년 동안 들어 보고 고를 수 있습니다.</p>
<div class="need"><div><h3>고를 수 있는 범위</h3><ul class="ln"><li><b>단과대학 단위로 입학</b><br>인공지능·소프트웨어융합대학 안의 전공 중에서 고릅니다.</li><li><b>아너칼리지로 입학</b><br>인문·자연캠퍼스의 전공 대부분에서 고릅니다. 미래융합대학과 스포츠·예술대학은 빠집니다.</li></ul></div>
<div><h3>2026학년도 입학생 일정</h3><ul class="ln"><li><b>11월~12월</b> 전공 설명회와 상담</li><li><b>12월 14일~18일</b> 학생정보시스템에서 전공 선택</li><li><b>다음 해 1월 29일</b> 소속 변경 확인</li><li><b>2월 1일~19일</b> 새 전공으로 수강신청</li></ul><p class="small mute" style="margin-top:12px">다음 해 입학생 일정은 아직 나오지 않았습니다.</p></div></div>
</div></section>
<section class="band dark" id="faq"><div class="in"><div class="head"><h2>자주 묻는 질문</h2></div><div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="band"><div class="in"><div class="head"><h2>더 보고 싶다면</h2></div><div class="labs">
${MAJORS.map(m => `<a href="${m.qa}" ${ext}><b>${m.short}, 전공이 직접 답한 Q&amp;A</b><span class="mute">학교 자료</span></a>`).join('')}
<a href="https://blog.naver.com/mjupr/223916357523" ${ext}><b>선배가 알려주는 응용소프트웨어전공</b><span class="mute">블로그</span></a><a href="https://www.youtube.com/watch?v=bSjoIgFPFZI" ${ext}><b>융합소프트웨어학부 소개 영상</b><span class="mute">유튜브</span></a><a href="https://www.youtube.com/watch?v=JGXXVGZoCiE" ${ext}><b>학부생 인터뷰</b><span class="mute">유튜브</span></a></div>
<p class="mute" style="margin-top:28px">직접 물어보고 싶다면 학부 사무실 <a class="lk" href="tel:${OFFICE.tel}">${OFFICE.tel}</a></p></div></section>`;

// 과목 상세
let who = '', sheetId = '', pushed = false;
const sheetList = () => { const l = sheetId[0] === '#' ? [] : $('.plan') ? all(major($('.plan').dataset.id)) : []; return [...l].sort((a, b) => a.y - b.y || a.s - b.s); };
const teachers = name => PEOPLE.filter(p => PROF[p.name].courses.includes(name));
const drawProf = name => {
  const p = PEOPLE.find(x => x.name === name), i = PROF[name], m = major(p.major), base = `${SITE}/profl/software/${i.pid}/`;
  const l = PEOPLE.filter(x => !who || x.major === who), at = l.indexOf(p), near = k => l[(at + k + l.length) % l.length].name;
  const course = n => Object.values(COURSE).find(c => c.name === n);
  const go = [i.site && ['홈페이지', i.site], p.lab && i.intro && ['연구실 소개 자료', post(1659, i.intro)], i.more && ['연구업적 전체', base + 'researchView.do'], i.courses.length && ['강의계획서', base + 'syllabusView.do']].filter(Boolean);
  const list = (t, r) => r.length ? `<h3>${t}</h3><ul class="tp yr2">${r.map(([y, x]) => `<li><span>${y}</span>${esc(x)}</li>`).join('')}</ul>` : '';
  $('#course').innerHTML = `<header><p>${m.name}</p><h2 id="cname" tabindex="-1">${name} 교수</h2><p>${p.role}</p>${SHUT}</header>
  <div class="bd"><ul class="con"><li><a href="tel:${p.tel}"><span>전화</span>${p.tel}</a></li><li><a href="mailto:${i.mail}"><span>이메일</span>${i.mail}</a></li>${i.room ? `<li><span>연구실</span>${i.room}</li>` : ''}</ul>
  ${go.length ? `<div class="out">${go.map(([t, u], k) => `<a class="btn${k || !i.site ? '' : ' b'}" href="${u}" ${ext}>${t}</a>`).join('')}</div>` : ''}
  ${i.field ? `<h3>연구분야</h3><p class="ds">${esc(i.field)}</p>` : ''}${p.lab ? `<h3>운영하는 연구실</h3><p class="ds">${esc(p.lab)}</p>` : ''}
  ${i.courses.length ? `<h3>2026학년도 2학기에 맡은 과목</h3><div class="ln2">${i.courses.map(n => course(n) ? `<button type="button" data-open="${esc(course(n).id)}">${esc(n)}</button>` : `<span>${esc(n)}</span>`).join('')}</div>` : ''}
  ${list('최근 논문', i.papers)}${list('진행한 연구', i.works)}
  <p class="small mute src">학교 홈페이지에 공개된 교수 소개와 최근 3년 연구업적에서 옮겼습니다.${i.more > 4 ? ` 논문 ${i.more}편 중 최근 4편입니다.` : ''}${i.field ? '' : ' 연구분야는 공개된 자료를 찾지 못했습니다.'}</p></div>
  <footer><button type="button" data-open="@${near(-1)}" data-step aria-label="이전 교수, ${near(-1)}">이전</button><button type="button" data-open="@${near(1)}" data-step aria-label="다음 교수, ${near(1)}">다음</button></footer>`;
};
const SHUT = '<button type="button" class="x" data-do="shut" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
const drawSheet = () => {
  if (sheetId[0] === '@') return drawProf(sheetId.slice(1));
  if (sheetId[0] === '#') {
    const i = BASIC.findIndex(b => '#' + b[0] === sheetId), [name, credit, desc, topics, was] = BASIC[i], on = taken('basic').includes(squash(name)), step = (k, t) => { const n = BASIC[(i + k + BASIC.length) % BASIC.length][0]; return `<button type="button" data-open="#${n}" data-step aria-label="${t} 과목, ${n}">${t}</button>`; };
    $('#course').innerHTML = `<header><p>학문기초교양</p><h2 id="cname" tabindex="-1">${name}</h2><p>${credit}학점, 듣는 학년은 정해져 있지 않습니다</p>${SHUT}</header><div class="bd"><p class="ds">${desc}</p><h3>다루는 내용</h3><ul class="tp">${topics.split(',').map(t => `<li>${t}</li>`).join('')}</ul>${was ? `<h3>예전 이름</h3><p>${was}</p>` : ''}${name.startsWith('AI와') ? '<h3>인정 시기</h3><p>2026학년도 2학기 이후에 들어야 학문기초교양으로 인정됩니다.</p>' : ''}<p class="small mute src">지정 여부와 학점은 <a class="lk" href="${CHANGE_POST}" ${ext}>2026학년도 교과과정 개편 안내</a>를 따랐습니다. 과목 설명은 같은 이름의 과목에서 보통 배우는 내용이라 실제 수업과 다를 수 있습니다.</p></div>
    <footer>${step(-1, '이전')}${step(1, '다음')}${$('.plan[data-mine]') ? `<button type="button" class="did" data-course="${squash(name)}" data-set="basic" aria-pressed="${on}">${on ? '들은 과목입니다' : '들은 과목으로 표시'}</button>` : ''}</footer>`;
    return;
  }
  const c = COURSE[sheetId], [desc, topics, pre, seq] = COURSES[sheetId], l = sheetList(), i = l.findIndex(x => x.id === sheetId);
  const next = Object.keys(COURSES).filter(k => COURSES[k][2].split(',').includes(sheetId) && (!l.length || l.some(x => x.id === k)));
  const before = pre.split(',').filter(k => k && (!l.length || l.some(x => x.id === k)));
  const olds = CHANGES.filter(x => x[1] === c.name && c.g !== '인공' && !(c.g === '사인' && x[2] === '2026-2')).map(x => x[0]);
  const link = ks => ks.map(k => `<button type="button" data-open="${esc(k)}">${esc(COURSE[k].name)}</button>`).join('');
  const plan = $('.plan[data-mine]')?.dataset.id, on = plan && taken(plan).includes(c.key);
  const by = teachers(c.name);
  $('#course').innerHTML = `<header><p>${GROUPS[c.g].name}</p><h2 id="cname" tabindex="-1">${esc(c.name)}</h2><p>${c.y}학년 ${c.s}학기, 3학점${c.must ? ', 전공필수' : ''}</p>${SHUT}</header>
  <div class="bd"><p class="ds">${esc(desc)}</p><h3>다루는 내용</h3><ul class="tp">${topics.split(',').map(t => `<li>${esc(t)}</li>`).join('')}</ul>
  ${before.length ? `<h3>먼저 들으면 좋은 과목</h3><div class="ln2">${link(before)}</div>` : ''}${next.length ? `<h3>이어서 들을 과목</h3><div class="ln2">${link(next)}</div>` : ''}
  ${by.length ? `<h3>2026학년도 2학기에 가르친 교수</h3><div class="ln2">${by.map(p => `<button type="button" data-open="@${p.name}">${p.name}</button>`).join('')}</div>` : ''}
  ${olds.length ? `<h3>예전 이름</h3><p>${olds.map(esc).join(', ')}</p>` : ''}
  <p class="small mute src">${seq ? `${sylTerm(seq)} 강의계획서를 요약했습니다. ${seq.length > 15 ? '몇 해 전 자료라 지금 수업과 다를 수 있습니다.' : '분반과 학기에 따라 다를 수 있습니다.'} <a class="lk" href="${syl(seq)}" ${ext}>강의계획서 원문</a>` : '공개된 강의계획서를 찾지 못해, 같은 이름의 과목에서 보통 배우는 내용을 적었습니다. 실제 수업은 다를 수 있습니다.'}${before.length || next.length ? ' 과목 순서는 내용을 보고 정한 제안이며 학교 규정이 아닙니다.' : ''}</p></div>
  <footer>${i > -1 ? `<button type="button" data-open="${esc(l[(i + l.length - 1) % l.length].id)}" data-step aria-label="이전 과목, ${esc(l[(i + l.length - 1) % l.length].name)}">이전</button><button type="button" data-open="${esc(l[(i + 1) % l.length].id)}" data-step aria-label="다음 과목, ${esc(l[(i + 1) % l.length].name)}">다음</button>` : ''}${plan ? `<button type="button" class="did" data-course="${esc(c.key)}" aria-pressed="${on}">${on ? '들은 과목입니다' : '들은 과목으로 표시'}</button>` : ''}</footer>`;
};
const openCourse = id => {
  if (!COURSE[id] && !PROF[id.slice(1)] && !BASIC.some(b => '#' + b[0] === id)) return;
  const d = $('#course'), l = id[0] === '@' ? PEOPLE.map(p => ({ id: '@' + p.name })) : id[0] === '#' ? BASIC.map(b => ({ id: '#' + b[0] })) : sheetList(), way = Math.sign(l.findIndex(x => x.id === id) - l.findIndex(x => x.id === sheetId)) || 1, was = d.open; sheetId = id; drawSheet(); d.scrollTop = 0;
  if (!d.open) { d.showModal(); history.pushState({ sheet: 1 }, ''); pushed = true; }
  if (was) ['h2', '.bd'].forEach(q => move($(q, d), [{ opacity: 0, translate: `${way * 36}px 0` }, { opacity: 1, translate: '0 0' }], 320));
  $$('.tp li', d).forEach((x, i) => move(x, RISE, 380, 80 + i * 45));
  $('#cname').focus({ preventScroll: true });
};
const shutCourse = () => { if (pushed) history.back(); else $('#course').close(); };

const majorPage = id => {
  const m = major(id), mine = taken(id), cs = all(m), count = f => cs.filter(f).length;
  return `${tabs(id)}
${stage(id, `<h1 tabindex="-1">${m.name}</h1><p>${m.about}</p><div class="btns"><a class="btn b" href="#/majors/${id}/plan">교육과정</a><a class="btn" href="#/majors/${id}/credits">졸업학점 계산</a><a class="btn" href="#/majors/${id}/transfer">전과·복수전공</a></div>`, 'under-tabs')}
<section class="band" style="padding-bottom:0"><dl class="in facts"><div><dt>주로 배우는 것</dt><dd>${m.learn}</dd></div><div><dt>졸업 후 진로</dt><dd>${m.careers.join(', ')}</dd></div><div><dt>진출 분야</dt><dd>${m.fields}</dd></div></dl></section>
<section class="band" id="plan"><div class="in">
  <div class="head"><h2>4년 교육과정</h2><div class="seg" data-act="mode" role="group" aria-label="과목을 누르면"><button type="button" data-v="read" aria-pressed="true">과목 설명 보기</button><button type="button" data-v="check" aria-pressed="false">들은 과목 체크</button></div></div>
  <div class="chips" data-act="course" role="group" aria-label="과목 골라 보기"><button type="button" data-f="all" aria-pressed="true">전체 ${cs.length}</button><button type="button" class="tone" data-f="only" aria-pressed="false">이 전공에만 있는 과목 ${count(isOnly)}</button><button type="button" data-f="must" aria-pressed="false">전공필수 ${count(c => c.must)}</button>${id === 'applied' ? `<button type="button" data-f="new" aria-pressed="false">이름이 바뀐 과목 ${count(old)}</button>` : ''}<button type="button" data-f="left" aria-pressed="false">안 들은 과목</button></div>
  ${grid(m, mine)}
  ${basics(taken('basic'))}
  <div class="took" id="took"></div>
  <p class="small mute" style="margin-top:12px"><a class="lk" href="${CHANGE_POST}" ${ext}>2026학년도 2학기 교과과정 개편 안내</a> 기준이며, 학기는 학교 사정에 따라 바뀔 수 있습니다. ${m.note} <a class="lk" href="${m.links.curriculum}" ${ext}>이전 학번 교과과정</a></p>
  <a class="alert" href="#/changes"><b>예전 이름으로 과목을 찾고 있나요?</b><span>2026학년도에 바뀐 과목 이름을 모아 두었습니다.</span></a>
</div></section>
<section class="band soft" id="credits"><div class="in cred"><div><h2>졸업까지 남은 학점</h2><p class="total" id="total"></p><p class="mute" id="done" aria-live="polite"></p>${id === 'ai' ? '<p class="mute" style="margin-top:16px">인공지능전공은 2025학번부터 적용됩니다.</p>' : `<div class="chips" data-act="cohort" role="group" aria-label="학번 선택">${COHORTS.map(x => `<button type="button" data-c="${x.id}" aria-pressed="${x.id === me.cohort}">${x.name}</button>`).join('')}</div>`}</div>
<div><fieldset class="calc" id="calc" data-ai="${id === 'ai'}"><legend class="vh">영역별 취득 학점</legend>${CREDIT_NAMES.map((n, i) => `<label><span>${n}</span><u><i></i></u><input id="cr${i}" type="number" inputmode="numeric" min="0" max="200" placeholder="0" value="${me.earned[i] || ''}" aria-label="${n} 취득 학점"><span></span></label>`).join('')}</fieldset><p class="small mute" style="margin-top:18px">지금까지 딴 학점을 넣으면 바로 계산됩니다. 넘치는 학점을 자유선택으로 인정하는 경우는 반영하지 않으니, 최종 확인은 학부 사무실에서 하세요. <button type="button" class="lk" style="border:0;background:none;padding:6px 0" data-do="clear">입력 지우기</button></p></div></div></section>
<section class="band" id="transfer"><div class="in"><div class="head"><h2>전과·복수전공</h2><a class="more" href="${m.links.transfer}" ${ext}>전체 기준 원문</a></div><div class="need">
  <div><h3>전과로 들어올 때</h3><ul class="ln"><li><b>시기</b> 매 학년도 초, 1월 중</li><li><b>평가</b> 성적 50%, 면접 50%</li><li><b>먼저 들을 과목</b> ${m.transfer.need}</li><li><b>해당 과목 평점</b> 평균 3.0 이상</li><li>${m.transfer.accept}</li></ul><p class="small mute" style="margin-top:14px">이전에 들은 교양은 인정되고, 전공은 자유선택 학점으로 바뀝니다.</p></div>
  <div><h3>복수전공을 신청할 때</h3><ul class="ln"><li><b>소속 학부(과) 평균평점</b> 3.0 이상</li><li><b>학문기초교양</b> 2과목 이상 이수</li></ul></div>
</div></div></section>`;
};
const majors = id => id ? majorPage(id) : compare();

const basicCredit = () => BASIC.filter(b => taken('basic').includes(squash(b[0]))).reduce((a, b) => a + b[1], 0);
const drawTook = () => {
  const box = $('#took'); if (!box) return;
  const n = taken($('.plan').dataset.id).length, b = basicCredit();
  box.innerHTML = n || b ? `<p>전공 ${n}과목 ${n * 3}학점, 학문기초교양 ${b}학점을 들었습니다</p><button type="button" class="un" data-do="untake">체크 지우기</button><button type="button" class="btn" data-do="apply">졸업학점 계산에 넣기</button>` : '<p class="mute">들은 과목을 체크하면 학점이 바로 계산됩니다. 체크한 내용은 이 기기에만 저장됩니다.</p>';
};
let shown = 134, tick = 0;
const count = to => {
  const el = $('#total'), from = shown, t0 = performance.now(), put = n => { shown = n; el.innerHTML = `${n}<small>학점</small>`; };
  cancelAnimationFrame(tick); if (calm.matches || from === to) return put(to);
  const step = t => { const p = Math.min(1, Math.max(0, (t - t0) / 500)); put(Math.round(from + (to - from) * (1 - (1 - p) ** 3))); if (p < 1 && el.isConnected) tick = requestAnimationFrame(step); else shown = to; };
  put(from); tick = requestAnimationFrame(step);
};
const drawCalc = () => {
  const box = $('#calc'); if (!box) return;
  const need = COHORTS.find(k => k.id === (box.dataset.ai === 'true' ? '2025' : me.cohort)).credits;
  let left = 0;
  $$('label', box).forEach((l, i) => {
    const got = me.earned[i] || 0, rest = Math.max(0, need[i] - got); left += rest;
    $('u i', l).style.width = Math.min(100, got / need[i] * 100) + '%';
    l.lastElementChild.textContent = rest ? `/ ${need[i]} · ${rest} 남음` : `/ ${need[i]} · 완료`;
    l.classList.toggle('ok', !rest);
  });
  count(left);
  $('#done').textContent = left === 134 ? '졸업학점은 모두 134학점입니다.' : left ? `134학점 중 ${134 - left}학점을 채웠습니다.` : '필요한 학점을 모두 채웠습니다.';
};

const peopleList = (f, q) => MAJORS.filter(m => !f || m.id === f).map(m => {
  const ps = PEOPLE.filter(p => p.major === m.id && (!q || match(p.name + ' ' + (p.lab || '') + p.role + PROF[p.name].field + PROF[p.name].courses, q)));
  return ps.length ? `<h2 class="gh">${m.name}</h2><ul class="ppl">${ps.map(p => { const i = PROF[p.name]; return `<li><button type="button" class="pc" data-open="@${p.name}" aria-haspopup="dialog">${USE_PHOTOS ? `<img src="../assets/people/${p.img}.jpg" alt="" width="88" height="100">` : ''}<b>${p.name}</b><span>${p.role}</span><em>${esc(i.field || p.lab || '')}</em></button><p>${i.site ? `<a href="${i.site}" ${ext}>${p.lab ? '연구실 사이트' : '홈페이지'}</a>` : i.intro ? `<a href="${post(1659, i.intro)}" ${ext}>연구실 소개</a>` : ''}<a href="tel:${p.tel}" aria-label="${p.name} 교수에게 전화 ${p.tel}">${p.tel}</a></p></li>`; }).join('')}</ul>` : '';
}).join('') || '<p>찾는 교수님이 없습니다. 이름이나 연구분야를 다시 확인해 주세요.</p>';
const people = f => { who = f || ''; return `
<section class="pg plain"><div class="in"><h1 tabindex="-1">교수·연구실</h1><p>교수님을 누르면 연구분야, 맡은 과목, 최근 논문과 연락처가 나옵니다.</p></div></section>
<section class="band" style="padding-top:12px;padding-bottom:40px"><div class="in"><div class="tools"><input id="pq" type="search" placeholder="이름, 연구분야, 과목" aria-label="교수 찾기" autocomplete="off"><div class="chips" data-act="people" role="group" aria-label="전공별 보기">${[['', '전체'], ...MAJORS.map(m => [m.id, m.short])].map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${k === who}">${t}</button>`).join('')}</div></div><div id="plist">${peopleList(who, '')}</div><p class="mute">${EMERITI}</p></div></section>
<section class="band dark" id="labs"><div class="in"><div class="head"><h2>연구실·연구소 바로가기</h2></div>${labs()}<div class="labs">${LINKS.map(([t, x, u]) => `<a href="${u}" ${ext}><b>${t}</b><span class="mute">${x}</span></a>`).join('')}</div></div></section>`; };

const news = () => `
<section class="pg plain"><div class="in"><h1 tabindex="-1">공지·자료</h1></div></section>
<section class="band" style="padding-top:0"><div class="in duo"><div><div style="margin-bottom:24px">${board(99)}</div><ul class="rows" id="notices">${noticeRows(NOTICES)}</ul></div>${schedule()}</div></section>
<section class="band soft" id="forms"><div class="in"><div class="head"><h2>신청서 양식</h2></div><div class="forms">${FORMS.map(f => `<a href="${f.url}" ${ext}>${f.title}</a>`).join('')}</div></div></section>`;

$('#foot').innerHTML = `<div class="in"><p><b>명지대학교 융합소프트웨어학부</b><br>${OFFICE.addr}<br>${OFFICE.room}</p><p>학부 사무실<br><a class="tel" href="tel:${OFFICE.tel}">${OFFICE.tel}</a></p><ul><li><a href="#/about">학부 소개</a></li><li><a href="${SITE}/mjukr/index.do" ${ext}>명지대학교</a></li><li><a href="${page(9900)}" ${ext}>학생회</a></li><li><a href="${SITE}/mjukr/145/subview.do" ${ext}><b>개인정보처리방침</b></a></li></ul><p class="draft">개인이 만든 개선 시안이며 명지대학교의 공식 홈페이지가 아닙니다. 내용은 2026년 12월 29일 학교 홈페이지 기준입니다. <a class="lk" href="${SITE}/software/index.do" ${ext}>공식 홈페이지</a></p></div>`;

// 화면에 들어올 때 한 번만 떠오름. 끝나면 클래스를 지워 원래 상태로 둡니다.
const RV = '.duo>*,.rows li,.labs>*,.res-list li,.plan>section,.basic>*,.cards a,.cmp .c,.wish button,.need>div,.faq details,.ppl li,.aims>div,.chg li,.facts>div,.calc label,.forms a,.took,.tiles li,.band .head>:first-child';
let eye, eyeStep;
// 소개 문장은 내려 읽는 만큼 진해집니다
const read = () => { const p = $('.say'); if (!p) return; const r = p.getBoundingClientRect(), w = $$('span', p), n = calm.matches ? w.length : (innerHeight * .88 - r.top) / (r.height + innerHeight * .3) * w.length; w.forEach((x, i) => x.classList.toggle('on', i < n)); };
addEventListener('scroll', read, { passive: true });
const watch = () => {
  eye?.disconnect(); eyeStep?.disconnect();
  const st = $('.story');
  if (st) {
    eyeStep = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { st.dataset.step = $$('.step', st).indexOf(e.target); DEMO.wake(); } }), { rootMargin: '-50% 0px -49% 0px' });
    $$('.step', st).forEach(x => eyeStep.observe(x));
  }
  DEMO.scan(); read();
  if (calm.matches) return;
  eye = new IntersectionObserver(es => es.forEach(({ target: t, isIntersecting, boundingClientRect: r }) => {
    if (!isIntersecting && r.top > 0) return;
    eye.unobserve(t); t.classList.add('on'); setTimeout(() => { t.classList.remove('rv', 'on'); t.style.removeProperty('--n'); }, 1300);
  }), { rootMargin: '0px 0px -6% 0px' });
  $$(RV, $('#main')).filter(t => !t.parentElement.closest('.rv')).forEach(t => { t.style.setProperty('--n', [...t.parentElement.children].indexOf(t) % 6); t.classList.add('rv'); eye.observe(t); });
};
const ROUTES = { '': ['', home], majors: ['전공 비교', majors], new: ['신입생 안내', fresh], changes: ['바뀐 과목', changes], people: ['교수·연구실', people], news: ['공지·자료', news] };
let last = null;
const go = () => {
  if (location.hash && !location.hash.startsWith('#/')) { $('#main').focus(); return; }
  const seg = location.hash.slice(2).split('/');
  if (seg[0] === 'about') seg.splice(0, 2, '', seg[1] || 'about'); // 학부 소개는 메인 안에 있습니다
  const key = ROUTES[seg[0]] ? seg[0] : '';
  const id = (key === 'majors' || key === 'people') && major(seg[1]) ? seg[1] : '';
  const anchor = id ? seg[2] : seg[1];
  const first = last === null, renew = last !== key + '/' + id;
  last = key + '/' + id;
  const paint = () => {
    if (renew) { $('#main').innerHTML = ROUTES[key][1](id); drawTook(); drawCalc(); peek.at = 0; peek(); watch(); }
    document.title = [key === 'majors' && id ? major(id).name : ROUTES[key][0], '융합소프트웨어학부'].filter(Boolean).join(' - ');
    $$('[data-k]').forEach(a => a.dataset.k === (key === 'changes' ? 'majors' : key) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const tab = $('.tabs [aria-current]'); if (tab) $('.tabs').scrollLeft = tab.offsetLeft - 80;
    const spot = anchor && document.getElementById(anchor);
    if (spot) {
      spot.scrollIntoView({ behavior: renew ? 'instant' : 'auto' });
      if (first) document.fonts.ready.then(() => requestAnimationFrame(() => spot.scrollIntoView({ behavior: 'instant' })));
    }
    else { scrollTo({ top: 0, behavior: 'instant' }); if (!first) $('#main h1').focus({ preventScroll: true }); }
    if (key === 'people' && id && seg[2]) openCourse('@' + decodeURIComponent(seg[2]));
    if (seg[2] === 'plan' && seg[3]) openCourse(decodeURIComponent(seg[3]));
  };
  if (renew && !first && document.startViewTransition && !calm.matches) document.startViewTransition(paint).finished.catch(() => {});
  else paint();
};

const press = (box, b) => $$('button', box).forEach(x => x.setAttribute('aria-pressed', x === b));
const dim = () => { const f = $('[data-act=course] [aria-pressed=true]')?.dataset.f; if (!f) return; $('.plan').dataset.f = f; $$('.plan li').forEach(li => { const c = li.classList; c.toggle('off', f === 'only' ? !c.contains('only') : f === 'must' ? !('must' in li.dataset) : f === 'new' ? !c.contains('ren') : f === 'left' && c.contains('did')); }); };
const flip = (set, key) => {
  const s = new Set(taken(set)); s.has(key) ? s.delete(key) : s.add(key); me.taken[set] = [...s]; save();
  const li = $(`${set === 'basic' ? '.basic' : '.plan'} [data-key="${CSS.escape(key)}"]`)?.parentElement; if (li) { li.classList.toggle('did', s.has(key)); if (s.has(key)) move(li, [{ scale: 1 }, { scale: 1.06 }, { scale: 1 }], 260); }
  marks(); drawTook(); dim();
};
// 체크 모드에서만 과목 단추가 켜고 끄는 단추가 됩니다
const marks = () => { const on = $('.plan')?.dataset.mode === 'check'; $$('.plan .cc,.basic .cc').forEach(b => on ? b.setAttribute('aria-pressed', b.parentElement.classList.contains('did')) : b.removeAttribute('aria-pressed')); };
// 과목에 마우스를 올리면 먼저 들을 과목과 이어지는 과목이 함께 켜집니다
const peek = b => {
  const p = $('.plan'); if (!p) return; const box = $('.peek'), id = b?.dataset.open, c = COURSE[id]; $$('li', p).forEach(li => li.classList.remove('pre', 'post', 'cur')); p.classList.toggle('look', !!c);
  if (!c) { box.textContent = b && id[0] === '#' ? BASIC.find(x => '#' + x[0] === id)[2] : '과목에 마우스를 올리면 먼저 들을 과목과 이어지는 과목이 보입니다.'; return; }
  const near = k => $(`[data-open="${CSS.escape(k)}"]`, p)?.parentElement, pre = COURSES[id][2].split(',').filter(k => k && near(k)), post = Object.keys(COURSES).filter(k => COURSES[k][2].split(',').includes(id) && near(k)), names = l => l.map(k => COURSE[k].name).join(', ');
  pre.forEach(k => near(k).classList.add('pre')); post.forEach(k => near(k).classList.add('post')); b.parentElement.classList.add('cur');
  box.innerHTML = `<b>${esc(c.name)}</b> ${esc(COURSES[id][0])}${pre.length ? ` <span>먼저 ${esc(names(pre))}</span>` : ''}${post.length ? ` <span>다음 ${esc(names(post))}</span>` : ''}`;
};
for (const t of ['pointerover', 'focusin']) document.addEventListener(t, e => { if (e.pointerType === 'touch' || !$('.plan')) return; const b = e.target.closest?.('.plan .cc,.basic .cc'); if (b || t === 'pointerover') { if (b !== peek.at) { peek.at = b; peek(b); } } });
const ACT = {
  notice: (b, box) => { $('#notices').innerHTML = noticeRows(NOTICES.filter(n => b.dataset.t === '전체' || n.type === b.dataset.t).slice(0, +box.dataset.max)); enter($('#notices'), 'li'); },
  me: b => { me.major = b.dataset.m; save(); $('#tiles').innerHTML = tiles(); enter($('#tiles'), 'b,span'); $('#hint').textContent = pickHint(); },
  course: dim,
  mode: b => { $('.plan').dataset.mode = b.dataset.v; marks(); say(b.dataset.v === 'check' ? '과목을 누르면 들은 과목으로 표시됩니다.' : '과목을 누르면 설명이 나옵니다.'); },
  cohort: b => { me.cohort = b.dataset.c; save(); drawCalc(); },
  path: b => { pathMajor = b.dataset.m; $('#years').innerHTML = path(); peek.at = 0; peek(); enter($('#years'), 'li'); },
  people: b => { who = b.dataset.m; $('#plist').innerHTML = peopleList(who, $('#pq').value); enter($('#plist'), 'li'); },
};
const DO = {
  ics: saveIcs, shut: shutCourse,
  clear: () => { me.earned = []; save(); $$('#calc input').forEach(i => { i.value = ''; }); drawCalc(); say('입력한 학점을 지웠습니다.'); },
  untake: () => { delete me.taken[$('.plan').dataset.id]; delete me.taken.basic; save(); $$('.plan .did,.basic .did').forEach(l => l.classList.remove('did')); marks(); drawTook(); dim(); },
  apply: () => { me.earned[0] = taken($('.plan').dataset.id).length * 3; const b = basicCredit(); if (b) me.earned[3] = b; save(); $('#cr0').value = me.earned[0]; if (b) $('#cr3').value = b; drawCalc(); $('#credits').scrollIntoView(); say('들은 학점을 계산에 넣었습니다.'); },
};
document.addEventListener('click', e => {
  if (e.target.closest('[data-find]')) return openSearch();
  const op = e.target.closest('[data-open]');
  if (op && op.closest('.plan,.basic') && $('.plan').dataset.mode === 'check') return flip(op.closest('.basic') ? 'basic' : $('.plan').dataset.id, op.dataset.key);
  if (op) { const step = 'step' in op.dataset && op.nextElementSibling?.hasAttribute('data-step') ? 0 : 1; openCourse(op.dataset.open); if ('step' in op.dataset) $$('#course [data-step]')[step]?.focus(); return; }
  const w = e.target.closest('[data-wish]');
  if (w) { const i = +w.dataset.wish; liked.has(i) ? liked.delete(i) : liked.add(i); w.setAttribute('aria-pressed', liked.has(i)); $('#why').innerHTML = taste(true); move($('#why'), RISE); const k = sceneOf(WISH[i][1]); if (k && k !== toy && liked.has(i)) { toy = k; $('#toy').innerHTML = toyBox(); DEMO.scan(); if (innerWidth < 900) $('#toy').scrollIntoView({ block: 'center', behavior: 'smooth' }); } return; }
  const course = e.target.closest('[data-course]');
  if (course) {
    flip(course.dataset.set || $('.plan').dataset.id, course.dataset.course); drawSheet(); $('#course .did').focus(); return;
  }
  const doer = e.target.closest('[data-do]'); if (doer) return DO[doer.dataset.do]();
  const b = e.target.closest('[data-act] button');
  if (b) { const box = b.closest('[data-act]'); press(box, b); ACT[box.dataset.act](b, box); return; }
  const a = e.target.closest('a[href^="#/"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if ($('#search').open) $('#search').close();
  if ($('#course').open) { pushed = false; $('#course').close(); }
  if (a.dataset.tab) { // 전공을 바꿔도 보던 위치(교육과정, 졸업학점, 전과)를 유지
    const at = ['transfer', 'credits', 'plan'].find(id => $('#' + id)?.getBoundingClientRect().top < 220);
    if (at && $('.plan')) { e.preventDefault(); location.hash = `#/majors/${a.dataset.tab}/${at}`; return; }
  }
  if (a.getAttribute('href') === location.hash) { e.preventDefault(); go(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'pq') $('#plist').innerHTML = peopleList(who, t.value);
  if (t.id === 'oq') $('#chg').innerHTML = changeRows(t.value);
  if (t.id === 'myCohort') { me.cohort = t.value; save(); $('#tiles').innerHTML = tiles(); }
  if (t.closest('#calc')) { me.earned[+t.id.slice(2)] = Math.max(0, Math.min(200, Math.floor(+t.value) || 0)); save(); drawCalc(); }
});
// 검색
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const cho = s => [...s].map(c => { const n = c.charCodeAt(0) - 44032; return n >= 0 && n < 11172 ? CHO[Math.floor(n / 588)] : c; }).join('');
function match(text, q) { const t = squash(text), k = squash(q); return t.includes(k) || (/^[ㄱ-ㅎ]+$/.test(k) && cho(t).includes(k)); }
const INDEX = () => { const to = `#/majors/${me.major || 'applied'}/`; return [
  ['메뉴', '교육과정', to + 'plan', '커리큘럼 시간표 수강 학문기초교양'], ['메뉴', '졸업학점 계산', to + 'credits', '졸업요건 이수학점'], ['메뉴', '전과·복수전공', to + 'transfer', '전입 다전공 부전공'], ['메뉴', '신입생 안내', '#/new', '새내기 입학 처음 예비 고3 수험생 자율전공 무전공'], ['메뉴', '전공 비교', '#/majors', '진로 자격증'], ['메뉴', '바뀐 과목 찾기', '#/changes', '교과과정 개편 변경 폐지 중복 예전이름'],
  ['메뉴', '학사일정', '#/news', '방학 시험 기말고사 계절학기'], ['메뉴', '신청서 양식', '#/news/forms', '서류 서식'], ['메뉴', '학부 사무실', '#/about/office', '전화번호 위치 주소 지도 오시는길 과사'], ['메뉴', '교육목표', '#/about/goals', '학부 소개 인재상'],
  ...MAJORS.map(m => ['전공', m.name, '#/majors/' + m.id, m.careers.join('')]),
  ...PEOPLE.map(p => ['교수', `${p.name}, ${p.tel}`, `#/people/${p.major}/${p.name}`, (p.lab || '') + PROF[p.name].field + PROF[p.name].courses]),
  ...FORMS.map(f => ['서식', f.title, f.url, '']), ...NOTICES.map(n => ['공지', n.title, n.url, n.type]), ...LABS.map(l => ['연구실', `${l.name} (${l.prof} 교수)`, l.url, '']), ...LINKS.map(l => ['바로가기', l[0], l[2], l[1]]),
  ...Object.values(COURSE).map(c => { const m = MAJORS.find(x => x.id === me.major && x.groups.includes(c.g)) || MAJORS.find(x => x.groups.includes(c.g)); return ['과목', `${c.name}, ${isOnly(c) ? m.short : GROUPS[c.g].name} ${c.y}학년 ${c.s}학기`, `#/majors/${m.id}/plan/${encodeURIComponent(c.id)}`, COURSES[c.id][1]]; }),
  ...BASIC.map(b => ['교양', `${b[0]}, 학문기초교양 ${b[1]}학점`, `#/majors/${me.major || 'applied'}/plan/${encodeURIComponent('#' + b[0])}`, b[3] + (b[4] || '')]),
  ...CHANGES.map(x => ['예전 과목', `${x[0]}, 지금은 ${x[1]}`, '#/changes', '']), ...CLOSED.map(x => ['예전 과목', `${x}, 폐지`, '#/changes', '']),
]; };
let on = 0;
const mark = i => { const a = $$('#hits a'); if (!a.length) return; on = (i + a.length) % a.length; a.forEach((x, k) => x.classList.toggle('on', k === on)); a[on].scrollIntoView({ block: 'nearest' }); };
const hits = () => {
  const q = $('#q').value.trim(), list = INDEX();
  const r = q ? [...list.filter(x => match(x[1], q)), ...list.filter(x => !match(x[1], q) && match(x[3], q))].slice(0, 24) : list.slice(0, 8);
  const lit = t => { const i = q ? t.toLowerCase().indexOf(q.toLowerCase()) : -1; return i < 0 ? esc(t) : esc(t.slice(0, i)) + `<mark>${esc(t.slice(i, i + q.length))}</mark>` + esc(t.slice(i + q.length)); };
  $('#hits').innerHTML = r.map(([k, t, u]) => `<a href="${u}" ${u[0] === '#' ? '' : ext}><span>${k}</span><b>${lit(t)}</b></a>`).join('') || '<p>찾는 내용이 없습니다. 다른 단어로 검색해 보세요.</p>';
  $('#search').scrollTop = 0; mark(0); if (q) say(`검색 결과 ${r.length}개`);
};
function openSearch() { if ($('#search').open) return; $('#q').value = ''; hits(); $('#search').showModal(); $('#q').focus(); }
$('#q').oninput = hits;
$('#q').onkeydown = e => { if (e.isComposing) return; if (e.key === 'ArrowDown') { e.preventDefault(); mark(on + 1); } if (e.key === 'ArrowUp') { e.preventDefault(); mark(on - 1); } };
$('#search form').onsubmit = e => { e.preventDefault(); $$('#hits a')[on]?.click(); };
$('#shut').onclick = () => $('#search').close();
$('#search').addEventListener('click', e => { if (e.target === $('#search')) $('#search').close(); });
addEventListener('keydown', e => { if (((e.ctrlKey || e.metaKey) && e.key === 'k') || (e.key === '/' && !e.target.closest('input,select'))) { e.preventDefault(); openSearch(); } });
$('#course').addEventListener('cancel', e => { e.preventDefault(); shutCourse(); });
$('#course').addEventListener('click', e => { if (e.target === $('#course')) shutCourse(); });
$('#course').addEventListener('close', () => { const b = $(`#main [data-open="${CSS.escape(sheetId)}"]`); b?.focus({ preventScroll: true }); });
$('#course').addEventListener('keydown', e => { const i = e.key === 'ArrowLeft' ? 0 : e.key === 'ArrowRight' ? 1 : -1; if (i > -1) { const b = $$('#course [data-step]')[i]; if (b) { openCourse(b.dataset.open); } } });
addEventListener('popstate', () => { if (pushed) { pushed = false; $('#course').close(); } });
addEventListener('hashchange', go);
go();
}
