<div align="center">

# 명지대 융합소프트웨어학부 홈페이지 개선 시안

**신입생도 한눈에 알아보는 학부 홈페이지. 전공이 하는 일을 화면에서 직접 움직여 볼 수 있습니다.**

### [사이트 열기](https://oyueo-mm.github.io/mju-software-redesign/)

<img src="docs/robots.webp" width="100%" alt="신경망으로 걷는 로봇 개 아홉 대 사이에 운석이 떨어지는 장면">

</div>

> 명지대학교의 공식 홈페이지가 아니라 개인이 만든 시안입니다. 내용은 2026-12-29 기준 [학부 홈페이지](https://www.mju.ac.kr/software)에서 옮겼습니다. 중요한 일은 공식 안내를 확인하세요.

## 무엇이 달라졌나요

| | |
|---|---|
| <img src="docs/home.jpg" alt="첫 화면"> | <img src="docs/plan.jpg" alt="4년 교육과정 화면"> |
| **첫 화면에서 학부를 이해합니다.** 세 전공이 하는 일을 한 문장과 움직이는 장면으로 보여 줍니다. | **4년 교육과정이 한 화면에 들어옵니다.** 과목에 손을 올리면 배우는 내용과 앞뒤 과목이 이어집니다. |
| <img src="docs/data.jpg" alt="서울 지하철 화면"> | <img src="docs/new.jpg" alt="신입생 안내 화면"> |
| **전공마다 직접 만져 보는 체험이 있습니다.** 서울 지하철의 하루는 실제 이용 자료로 움직입니다. | **신입생 안내가 따로 있습니다.** 해 보고 싶은 것을 고르면 맞는 전공을 알려 줍니다. |

- **바뀐 교육과정**: 이름이 바뀌거나 없어진 과목을 한곳에 모았고, 들은 과목을 체크해 졸업학점을 계산할 수 있습니다
- **교수·연구실**: 교수를 누르면 연구 분야, 맡은 과목, 연구실 홈페이지가 나옵니다
- **검색**: 과목, 교수, 공지를 한 번에 찾습니다
- **접근성**: 휴대전화 화면에 맞추고, 기기에서 움직임을 줄여 두었다면 멈춘 장면으로 보여 줍니다

## 움직이는 장면

<img src="docs/scenes.jpg" width="100%" alt="로켓, 블랙홀, 드론 쇼, 은하 충돌, 유전체, 기판 검사, 배터리, 블록체인, 추천 장면">

녹화 영상이 아니라 브라우저가 그 자리에서 계산합니다.

| 장면 | 계산하는 것 |
|---|---|
| 로봇 부대 (인공지능) | 로봇마다 학습된 신경망과 물리 엔진 MuJoCo가 돌아갑니다. 운석에 맞아 쓰러져도 다시 일어납니다 |
| 서울 지하철 (데이터사이언스) | 2025년 5월 하루 평균 이용 자료. 닮은 동네끼리 묶는 k-평균 군집화를 바로 계산합니다 |
| 서버망 (응용소프트웨어) | 서버가 터지면 접속을 다른 서버로 나눠 보내는 모의 실험 |
| 착륙을 배우는 로켓 | 신경망 120개를 날려 잘한 것만 남기기를 되풀이하는 진화 학습. 훈련 자체가 화면 안에서 일어납니다 |
| 블랙홀 | 점마다 빛 한 줄기가 휘는 길을 거꾸로 따라갑니다(슈바르츠실트 블랙홀) |
| 은하 충돌 | 두 은하 중심의 중력에 끌리는 별 18,000개. 시간을 되돌릴 수 있습니다 |
| 흐르는 물감 | 유체 방정식을 그래픽 카드에서 풉니다 |
| 드론 쇼 | 드론 1,300대가 가속도 한계 안에서 자리를 찾아갑니다 |
| 배터리 | 셀마다 온도 추세를 앞으로 이어 터질 시각을 예측하고, 위험한 셀을 미리 뽑아 식힙니다. 예측을 끄면 불이 번집니다 |
| 블록체인 신분증 | 블록마다 앞 블록의 해시를 품습니다. 이름 하나를 고치면 뒤의 사슬이 끊어집니다 |
| 추천 | 포스터 300장 가운데 취향과 가장 가까운 다섯 편을 찾습니다. 작품과 포스터는 모두 지어낸 것입니다 |
| 유전체, 기판 검사, 금융 거래, 주가 | 모두 가상의 자료로 돌리는 모의 실험입니다 |

## 고치고 다시 만들기

```bash
python3 build.py
```

`src`와 `assets`를 합쳐 `dist`를 만듭니다. `main`에 올리면 GitHub Actions가 자동으로 배포합니다. 내 컴퓨터에서 볼 때는 웹 서버로 여세요. 파일을 더블클릭해 열면 로봇이 나오지 않습니다.

```bash
cd dist && python3 -m http.server 8000
```

움직이는 장면(`lab/`)을 고쳤다면 먼저 묶습니다.

```bash
cd lab && npm i && npm run build
```

| 위치 | 들어 있는 것 |
|---|---|
| `src/data.js` | 공지, 교수진, 교육과정, 과목 설명, 학사일정 등 모든 내용. **글만 고칠 때는 이 파일만** 보면 됩니다 |
| `src/app.js`, `src/style.css` | 화면과 디자인 |
| `src/demo.js` | 움직이는 장면을 불러오는 코드 |
| `lab/` | 장면 소스(three.js). `robot.js` 로봇, `subway.js` 지하철, `wow.js` 로켓·드론·블랙홀·은하·물감, `wish.js`·`more.js` 나머지 |
| `assets/` | 글꼴, 묶은 장면, 로봇 자료 |
| `docs/` | 이 문서의 그림 |

## 내용의 근거

- **교육과정과 바뀐 과목**: [2026학년도 교과과정 개편 안내](https://www.mju.ac.kr/bbs/ict/422/233784/artclView.do)의 2026-2학기판. 인공지능전공만의 과목은 이 문서에 표가 없어 2026학년도 전공 소개 자료를 따랐습니다
- **과목 설명**: 학교 홈페이지에 공개된 강의계획서를 요약했습니다. 대부분 2026학년도 2학기 것이고, 공개된 계획서가 없는 과목은 일반적인 설명이라고 화면에 표시합니다
- **교수 정보**: 학교 홈페이지의 교수 소개, 최근 3년 연구업적, 2026-2학기 강의계획서, 연구실 소개 자료
- **사진**: 교수진과 행사 사진은 사용 허락을 받지 않아 넣지 않았습니다

## 가져다 쓴 것

| 무엇 | 출처와 조건 |
|---|---|
| 3D 그래픽 | [three.js](https://github.com/mrdoob/three.js) (MIT) |
| 물리 엔진 | [MuJoCo](https://github.com/google-deepmind/mujoco) (Apache 2.0) |
| 걷는 신경망 | [MuJoCo Playground](https://github.com/google-deepmind/mujoco_playground) (Apache 2.0) |
| 로봇 모형 | Unitree Go1·G1, [mujoco_menagerie](https://github.com/google-deepmind/mujoco_menagerie) (BSD 3-Clause). 전문은 [`assets/robot/LICENSES.txt`](assets/robot/LICENSES.txt) |
| 지하철 이용 자료 | 서울 열린데이터광장 [지하철 호선별 역별 시간대별 승하차 인원 정보](https://data.seoul.go.kr/dataList/OA-12252/S/1/datasetView.do) (서울특별시, 공공누리 1유형). 원본 파일과 역 좌표는 [Seoul_subway_data_analytic](https://github.com/chogun08214/Seoul_subway_data_analytic)에서 받아 틀린 좌표 네 곳을 고쳤습니다. 자료에 없는 역은 빠져 있습니다 |
| 행정구역 경계 | 통계청 통계지리정보서비스([SGIS](https://sgis.kostat.go.kr))에서 공공누리 제1유형으로 개방한 행정동 경계를 가공한 것 (가공: [vuski/admdongkor](https://github.com/vuski/admdongkor), CC BY 4.0). 단순하게 줄여 썼습니다 |
| 세계 지도 | Natural Earth, [world-atlas](https://github.com/topojson/world-atlas) (ISC) |
| 글꼴 | [Pretendard](https://github.com/orioncactus/pretendard) (OFL) |
