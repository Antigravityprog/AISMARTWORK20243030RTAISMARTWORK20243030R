[열기]
index.html 을 더블클릭하면 브라우저(크롬·엣지·사파리)에서 바로 열립니다. 설치·서버가 필요 없습니다.
폴더 안의 파일 위치를 바꾸지 말고 폴더째로 두세요.

[사이트 구성]
- 분석 보고서(ebook): 책처럼 넘겨 보는 12쪽 (쪽 클릭 · 모서리 드래그 · 방향키 · 이전/다음 버튼). 휴대폰에서는 한 쪽씩 슬라이드.
- Motion Effect: 상단 'Motion Effect' 버튼 (분석 결과 61초 애니메이션, 문제 → solution). motion.html 로 단독 실행도 가능.
- 영상: 상단 '영상' 버튼 (같은 내용의 mp4, assets/video/).
- 이미지: 보고서 안의 시각화 5장 (assets/V1~V5.png). 그림을 누르면 크게 볼 수 있음.
- 배경음악: 파일을 넣으면 상단에 재생 버튼이 나타남 (아래 설명).

[폴더 구조]
index.html, style.css, app.js   사이트 본체
content.js                     보고서 내용 (쪽별 텍스트·수치). 이름·학번·날짜 등은 여기서 고침
motion.html                    Motion Effect (단독 실행 가능)
lib/                           책 넘김 라이브러리 (StPageFlip, MIT 라이선스 포함)
assets/V1~V5.png               시각화 이미지
assets/video/                  영상(mp4)과 대표 이미지
assets/audio/                  배경음악 폴더
analysis/reanalysis.py         재분석 코드 (원본 CSV가 같은 폴더에 있어야 실행됨. 사이트에는 쓰이지 않음)

[배경음악 넣는 법]
1. 라이선스를 확인한 음원을 assets/audio/ 폴더에 bgm.mp3 라는 이름으로 넣는다. (bgm.m4a, bgm.ogg, bgm.wav 도 자동 인식)
   다른 이름을 쓰려면 content.js 12쪽(type: "credits")의 music 항목 file 에 파일명을 적는다.
2. 같은 music 항목의 title, author, license, url 도 채운다. (12쪽에 출처·라이선스로 표시됨)
3. 브라우저는 소리 자동 재생을 막으므로, 상단 '배경음악' 버튼을 눌러 재생한다.
   * content.js 를 고칠 때 따옴표(")와 쉼표(,)는 지우지 않는다.

[나중에 채울 것: content.js 를 메모장 등으로 열어 수정]
1. 1쪽(type: "cover"): author, student_id, date (빈 값이면 화면에 표시되지 않음)
2. 12쪽(type: "credits"): ai_usage (생성형 AI 활용 내역), music (음원 정보)

[인터넷 주소로 공개 (Netlify)]
Netlify의 드래그 앤 드롭 배포 화면에 이 폴더를 통째로 올린다. (index.html 이 폴더 맨 위에 있어야 함)
analysis 폴더는 공개하고 싶지 않으면 지우고 올려도 된다. (12쪽 참고문헌 [3]의 경로 표기만 맞추면 됨)
