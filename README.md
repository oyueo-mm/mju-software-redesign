# 융합소프트웨어학부 홈페이지 개선 시안

명지대학교의 공식 홈페이지가 아닌 개인 시안입니다. 내용은 2026-12-29 기준 https://www.mju.ac.kr/software 에서 옮겼습니다.

- `dist/index.html`: 완성본. `dist` 폴더를 웹 서버에 그대로 올리면 됩니다. 파일을 더블클릭해 열면 로봇 체험은 나오지 않습니다
- `src/data.js`: 공지, 교수진, 교육과정, 과목 설명, 바뀐 과목, 신입생 질문, 학사일정 등 모든 내용
  - 교육과정(`GROUPS`)과 바뀐 과목(`CHANGES`): [2026학년도 교과과정 개편 안내](https://www.mju.ac.kr/bbs/ict/422/233784/artclView.do)의 2026-2학기판 기준. 인공지능전공만의 과목은 이 문서에 표가 없어 2026학년도 전공 소개 자료를 따름
  - 과목 설명(`COURSES`): 강의계획서 번호가 있으면 학교 홈페이지에 공개된 강의계획서 요약(대부분 2026학년도 2학기, 연도가 붙은 번호는 그 해 자료), 없으면 일반적인 내용(화면에도 구분해서 표시)
  - 교수 정보(`PROF`): 학교 홈페이지의 교수 소개, 최근 3년 연구업적, 2026-2학기 강의계획서, 연구실 소개 자료 기준
- `src/app.js`, `src/style.css`: 화면과 디자인
- `lab/`: 전공 체험 화면의 소스입니다. three.js로 그립니다. 고친 뒤 `cd lab && npm i && npm run build`를 실행하면 `assets/lab.js`가 만들어집니다
  - 응용소프트웨어: 접속을 나눠 받는 서버망 모의 실험. 지도는 Natural Earth([world-atlas](https://github.com/topojson/world-atlas), ISC)
  - 데이터사이언스: 2025년 5월 하루 평균 지하철 이용. 서울 열린데이터광장 [지하철 호선별 역별 시간대별 승하차 인원 정보](https://data.seoul.go.kr/dataList/OA-12252/S/1/datasetView.do)(서울특별시, 공공누리 1유형). 원본 파일과 역 좌표는 [Seoul_subway_data_analytic](https://github.com/chogun08214/Seoul_subway_data_analytic)에서 받았고, 틀린 좌표 네 곳을 고쳤습니다. 자료에 없는 역은 빠져 있습니다
  - 행정구역 경계: 통계청 통계지리정보서비스(SGIS, https://sgis.kostat.go.kr)에서 공공누리 제1유형으로 개방한 행정동 경계를 가공한 것(가공: vuski/admdongkor, https://github.com/vuski/admdongkor, CC BY 4.0). 단순하게 줄여 썼습니다
  - 인공지능: 학습된 신경망이 걷게 하는 로봇. 물리 엔진 [MuJoCo](https://github.com/google-deepmind/mujoco), 신경망 [MuJoCo Playground](https://github.com/google-deepmind/mujoco_playground)(모두 Apache 2.0), 로봇 모형 Unitree Go1·G1([mujoco_menagerie](https://github.com/google-deepmind/mujoco_menagerie), BSD 3-Clause). 전문은 `assets/robot/LICENSES.txt`
  - 신입생 안내의 작은 장면(유전체, 금융 거래, 제조 결함): 모두 가상의 자료입니다
- `src/demo.js`: 체험 화면을 불러오는 코드
- `assets/`: Pretendard 글꼴(OFL). 교수진과 행사 사진은 사용 허락을 받지 않아 저장소에 넣지 않았습니다.

고친 뒤에는 `python3 build.py`로 완성본을 다시 만듭니다.

