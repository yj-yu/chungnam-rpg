# ACTIVE-WORK

- ID: CNU-CULTURE-001 / P1 / verify / 2026-12-07
- 범위: 충남대 대덕 N8 박물관 층수 및 도슨트 역할, 주변 대사. 공용 엔진, 캐릭터, 저장키, 지도 윤곽, 도로, 지형, 워크플로 보호.
- 기준 main: 95bce47baffa7a0b7debb9a569afc492d0f9b429; 변경 SHA: 이 파일을 포함하는 커밋(Git history). 열린 PR 0. 기준 Pages [47708101832](https://github.com/yj-yu/chungnam-rpg/actions/runs/47708101832) success. 기준 QA [47708101851](https://github.com/yj-yu/chungnam-rpg/actions/runs/47708101851) 서버, avatar/wardrobe, E/터치 승하차 단계 success; 별도 vehicle run 47708101845 skipped.
- 기존 N8 OSM way 461918244: 4층 16.4m -> 2층 8.8m. 8.8m는 생성기 공식(3.8m x 2 + 1.2m)의 추정값이며 실측 아님. site.json override도 변경. 실제 입면, 지붕, 창호, 출입구는 추가 확인 필요. 자연사박물관과 혼동하지 않음.
- 신규 역할 museumdocent 5단계, 단계별 기본 40 XP 및 완료 180 XP, 총 380 XP. 기존 역할/ID 및 저장 규격 유지. 주변 대사 3개, ko/en. 실제 장학생 모집 및 교육 프로그램에서 영감을 받은 창작이며 실존 유물에 대한 조작/실제 업무 재현 아님.
- 검증: JS 런타임 JSON 파싱, 변경 범위 비교, 유일한 건물/대사 참조, 기존 데이터/ID 보존, 보상 및 번역 등 36개 단언 통과. 실제 역할 브라우저, FPS, Mapillary, 독립 OSM 재조회, PDF 화면 캡처, 나무위키 확인은 미완료. 새 Pages는 커밋 후 Actions에서 확인. 무단 사진/텍스처 추가 없음.
- 출처 (2026-12-07 확인): [한국민족문화대백과 충남대학교 박물관](https://encykorea.aks.ac.kr/Article/E0069477) 지하1/지상2층, 2000년 개관, 지역 발굴 조사; [유성구 진로교육 안내](https://www.yuseong.go.kr/naraedu/_prog/download/?file_id=003ai5ux8h5ynl1qizmvr76mmageoc) 1/2층 안내와 교육(텍스트만 확인, 캡처 접근 실패); [대학 2026-09-30 박물관 장학생 모집](https://geo.cnu.ac.kr/notice/?board_page=46&order_by=fn_hit&order_type=desc&vid=1228) 전시기획, 해설, 교육 보조; [공식 캠퍼스투어](https://plus.cnu.ac.kr/html/cyber/msub01.html); [위키백과](https://ko.wikipedia.org/wiki/충남대학교) 학교 배경; [나무위키](https://namu.wiki/w/충남대학교) 접근 실패; 기존 OSM/Mapzen 출처 표기 유지.
- 다음: 배포된 N8 입면 및 E 상호작용 5단계 PC/모바일 캡처로 확인, 허가된 정면 자료 확보 후 정밀 외관 검토. 후보 학교 5개 최근 이력 비교에서 충남대가 최근 실제 역할 변경이 적어 선택; 전체 순위 미확정.
