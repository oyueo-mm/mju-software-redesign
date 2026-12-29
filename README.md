# 융합소프트웨어학부 홈페이지 개선 시안

명지대학교의 공식 홈페이지가 아닌 개인 시안입니다. 내용은 2026-12-29 기준 https://www.mju.ac.kr/software 에서 옮겼습니다.

- `dist/index.html`: 완성본. 이 파일 하나만 브라우저로 열면 됩니다.
- `src/data.js`: 공지, 교수진, 교육과정, 학사일정 등 모든 내용
- `src/app.js`, `src/style.css`: 화면과 디자인
- `assets/`: Pretendard 글꼴(OFL). 교수진과 행사 사진은 사용 허락을 받지 않아 저장소에 넣지 않았습니다.

고친 뒤에는 `python3 build.py`로 완성본을 다시 만듭니다.
