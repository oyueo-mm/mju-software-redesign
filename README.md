# 융합소프트웨어학부 홈페이지 개선 시안

명지대학교의 공식 홈페이지가 아닌 개인 시안입니다. 내용은 2026-12-29 기준 https://www.mju.ac.kr/software 에서 옮겼습니다.

- `dist/index.html`: 완성본. 이 파일 하나만 브라우저로 열면 됩니다.
- `src/data.js`: 공지, 교수진, 교육과정, 과목 설명, 바뀐 과목, 신입생 질문, 학사일정 등 모든 내용
  - 교육과정(`GROUPS`)과 바뀐 과목(`CHANGES`): [2026학년도 교과과정 개편 안내](https://www.mju.ac.kr/bbs/ict/422/233784/artclView.do)의 2026-2학기판 기준. 인공지능전공만의 과목은 이 문서에 표가 없어 2026학년도 전공 소개 자료를 따름
  - 과목 설명(`COURSES`): 강의계획서 번호가 있으면 2026학년도 2학기 강의계획서 요약, 없으면 일반적인 내용(화면에도 구분해서 표시)
  - 교수 정보(`PROF`): 학교 홈페이지의 교수 소개, 최근 3년 연구업적, 2026-2학기 강의계획서, 연구실 소개 자료 기준
- `src/app.js`, `src/style.css`: 화면과 디자인
- `lab/`: 전공 체험 화면 세 개의 소스입니다. three.js로 그립니다. 고친 뒤 `cd lab && npm i && npm run build`를 실행하면 `assets/lab.js`가 만들어집니다
  - 응용소프트웨어: 접속을 나눠 받는 서버망 모의 실험. 지도는 Natural Earth([world-atlas](https://github.com/topojson/world-atlas), ISC)
  - 데이터사이언스: 실제 별 관측 자료. Yale Bright Star Catalogue와 Yale 시차 목록([hoshi-stars](https://github.com/johnmorrisdotca/hoshi-stars), MIT)
  - 인공지능: 미리 학습한 신경망이 운전하는 자동차. 화면에서 처음부터 다시 배우게 할 수도 있습니다
- `src/demo.js`: 체험 화면을 불러오는 코드
- `assets/`: Pretendard 글꼴(OFL). 교수진과 행사 사진은 사용 허락을 받지 않아 저장소에 넣지 않았습니다.

고친 뒤에는 `python3 build.py`로 완성본을 다시 만듭니다.

