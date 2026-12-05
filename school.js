/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "chungnam",
 "short": [
  "충남대",
  "CNU"
 ],
 "full": [
  "충남대학교",
  "Chungnam National University"
 ],
 "campus": [
  "대덕캠퍼스",
  "Daedeok campus"
 ],
 "start": [
  -175.6,
  396
 ],
 "yaw": -3.120,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "궁동 산책러",
   "Gung-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "반도지 벤치 단골",
   "Bandoji Bench Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "백마 기수",
   "White Horse Rider"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "어은동산 탐험가",
   "Eeun Hill Explorer"
  ],
  [
   30,
   "충남대 전설",
   "CNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "rx": "충남대학교 중앙도서관",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "eng",
   "t": [
    "공과대학 호관 네 곳",
    "Four engineering halls"
   ],
   "rx": "^공과대학 ?[0-9]호관$",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "sci",
   "t": [
    "자연과학대학 호관 세 곳",
    "Three natural science halls"
   ],
   "rx": "^자연과학대학 [0-9]호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "union",
   "t": [
    "학생회관 세 곳 다 들러 보기",
    "Visit all three student unions"
   ],
   "rx": "학생회관",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "학생생활관 다섯 동",
    "Five dorm buildings"
   ],
   "kind": "dorm",
   "goal": 5,
   "xp": 100
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "libs",
   "t": [
    "도서관 2곳 모두 들르기",
    "Stop by all 2 libraries"
   ],
   "kind": "library",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 2곳",
    "2 admin buildings"
   ],
   "kind": "admin",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "qarts",
   "t": [
    "예술, 체육 건물 5곳",
    "5 arts and sports buildings"
   ],
   "rx": "예술|음악|미술|디자인|체육관",
   "goal": 5,
   "xp": 125
  }
 ],
 "testBuilding": "충남대학교 본부"
};
document.documentElement.style.setProperty("--c1", "#003876");
document.documentElement.style.setProperty("--c2", "#0b6bb8");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#003876",
  "accent": "#8fc3ff"
 },
 "mascot": {
  "kind": "horse",
  "body": "#f7f7f2",
  "dark": "#3f78d8",
  "name": [
   "차차",
   "Chacha"
  ],
  "about": [
   "충남대 마스코트 차차는 푸른 갈기의 백마예요. 70년 세계여행을 마치고 개교 70주년에 학교로 돌아왔대요.",
   "Chacha, CNU's mascot, is a white horse with a blue mane who came home for the 70th anniversary after a 70-year trip around the world."
  ],
  "lines": [
   [
    "세계여행 이야기 들을래요? 70년치라 좀 길어요.",
    "Want to hear about my world trip? It's 70 years long."
   ]
  ],
  "source": "https://www.segye.com/newsView/20231101523349",
  "emoji": "🐎"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-266, 805], "fitRange": 30, "name": ["충남대학교 정문", "CNU Main Gate"], "plate": ["충남대학교", "CHUNGNAM NATIONAL UNIVERSITY"], "about": ["두 다리가 비스듬히 올라가 꼭대기에서 만나는 뾰족한 A자 아치가 대학로 쪽 길을 넘어요. 분홍빛 도는 돌빛이에요.", "A pointed A-shaped arch whose two leaning legs meet at the top spans the road on the Daehak-ro side, in pinkish stone."], "w": 22, "parts": [{"t": "shape", "pts": [[-10.5, 0], [-7.6, 0], [0, 12.6], [7.6, 0], [10.5, 0], [0, 15.8]], "d": 2.4, "p": [0, 0, 0], "c": "#cfa995"}, {"t": "box", "s": [3.6, 0.6, 3], "p": [9.1, 0.3, 0], "c": "#b99484", "m": 1}, {"t": "plate", "s": [4.6, 0.9], "p": [0, 9.4, 1.22], "bg": "#cfa995", "fg": "#3a2620"}]},
 {"id": "motto", "kind": "clocktower", "at": [-266, -58.9], "name": ["교시탑", "Motto Tower"], "about": ["교시 창의, 개발, 봉사를 상징하는 세 면의 탑. 높이가 20.2미터예요.", "A three-sided tower for the motto of creativity, development and service. It stands 20.2 meters tall."], "sides": 3, "h": 20.2, "r": 2.2, "cap": "flat"},
 {"id": "pagoda", "kind": "pagoda", "at": [-209.2, 83.7], "name": ["충대석탑", "CNU Stone Pagoda"], "about": ["백제 정림사지 5층 석탑을 본떠 도서관 앞에 세운 탑이에요.", "A replica of the Baekje-era Jeongnimsa five-story pagoda, set in front of the library."], "floors": 5, "size": 1.1, "model": "models/landmarks/pagoda.json", "mh": 8.3},
 {"id": "baekma", "kind": "animal", "at": [-175.6, 374], "rot": 18, "size": 3.2, "ph": 2.6, "base": "#cbc5b8", "animal": {"kind": "horse", "body": "#f5f4ee", "belly": "#ffffff", "dark": "#d8d4c8", "legs": "#eae7de", "accent": "#c8c4b8"}, "name": ["백마상", "White Horse Statue"], "plate": ["백마상", "BAEKMA STATUE"], "about": ["충남대학교를 상징하는 순백의 백마 조형물이에요. 정문에서 중앙도서관으로 오르는 축의 중심을 지켜요.", "The iconic white horse statue of CNU, standing along the central axis from the Main Gate to the Central Library."]},
 {"id": "yeongtapji", "kind": "fountain", "at": [-214, 132], "r": 3.8, "color": "#c9c3b6", "name": ["영탑지 분수", "Yeongtapji Pond Fountain"], "about": ["충대석탑 남쪽 영탑지 연못 한가운데서 물줄기가 솟는 캠퍼스 쉼터예요.", "The fountain in Yeongtapji Pond just south of the CNU Stone Pagoda."]}
];

/* shuttle-route: 교내 셔틀 노선(실제 노선을 따른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[-136.7,809.9],[-81.4,698.8],[-219.7,681.2],[-246,676.7],[-245.2,670],[-231.5,562.6],[-223.5,493.2],[-221.3,475.5],[-216.5,440.3],[-211.9,403.8],[-208.5,374.3],[-202.2,327.4],[-175.2,331.1],[-79.1,331.5],[-81.3,314],[-104,269.2],[-187.5,212.4],[-181.6,168],[-170.1,70.9],[-59.2,24.7],[-53.8,-17.8],[-70.7,-20.3],[-100.6,-24],[-70.7,-20.3],[-44.4,-95],[-39.9,-131.9],[-132.5,-278.8],[-39.9,-131.9],[-44.4,-95],[-49.5,-50.3],[-32.7,-47.8],[1.5,-1.7],[176.9,117.6],[287.5,60.9],[313.3,65.6],[361.7,96.2],[368.9,84.7],[348.7,64.8],[374.4,23.3],[413,48.2],[402,65.4],[413,48.2],[419.9,52.6],[452.4,4.2],[457.8,10.1],[475.5,21.7],[476.9,33.4],[423.8,111.2],[418.6,115.9],[402.7,127.7],[361.7,96.2],[313.3,65.6],[287.5,60.9],[176.9,117.6],[1.5,-1.7],[-21.9,10.5],[-59.2,24.7],[-170.1,70.9],[-266.8,-2.4],[-313.6,-36.1],[-377.5,-55.4],[-412.1,-115.9],[-377.5,-55.4],[-437.9,-43.6],[-426.8,-204.4],[-474.2,-218],[-595.6,-152.5],[-474.2,-218],[-426.8,-204.4],[-437.9,-43.6],[-453.4,-38.5],[-469.3,133.8],[-436.9,137.4],[-462.1,226.7],[-481.7,236.4],[-492.1,236.4],[-569.8,222.2],[-564.8,235],[-429.9,350.2],[-419.3,360.3],[-423.1,364.8],[-446.2,421.9],[-471.9,417.9],[-446.2,421.9],[-423.1,364.8],[-419.3,360.3],[-411.1,368.1],[-303.7,429.5],[-297.7,430.2],[-254.2,435.3],[-216.5,440.3],[-221.3,475.5],[-160,481.8],[-171.6,570.2],[-82.4,581.3],[-51.4,585.4],[-81.4,698.8],[-136.7,809.9]] });
window.SCHOOL.shuttle = Object.assign({ name: ["교내순환버스 A노선", "Campus loop bus, route A"], loop: "shuttle", stops: [
  ["gate", "정심화국제문화회관", "Jeongsimhwa International Cultural Center", "정심화국제문화회관", null, 3.5],
  ["econ", "경상대학", "College of Economics and Management", "경상대학", null, 3.5],
  ["lib", "도서관", "Central Library", "충남대학교 중앙도서관", null, 3.5],
  ["dorm", "기숙사", "Student Dormitories", "충남대학교 학생생활관 11동", null, 3.5],
  ["agri", "농업생명과학대학", "College of Agriculture and Life Sciences", "충남대학교 농업생명과학대학 1호관", null, 3.5],
  ["arts", "예술대학", "College of Arts and Music", "충남대학교 예술대학 미술관", null, 3.5],
  ["hum", "인문대학", "College of Humanities", "인문대학", null, 3.5],
  ["soc", "사회과학대학", "College of Social Sciences", "사회과학대학", null, 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["칼국수", "Knife-cut noodle soup", "🍜", 1.15, 150], ["두부두루치기", "Spicy stir-fried tofu", "🌶️", 1.16, 130]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 학교 위키백과와 개교 기념 자료에 외관 설명이 거의 없어 본부, 도서관, 국제문화회관만 정하고 나머지는 섞기(자료 적음) 로드뷰(2026-12-04): 공과대학 2호관은 흰 칠 콘크리트에 가로 띠창.
window.SCHOOL.facades = { mix: {ribbon:.6, brick:.2, stone:.1, glass:.1}, names: [["충남대학교 본부","stone"], ["중앙도서관","stone"], ["정심화국제문화회관","stone"], ["산학연교육연구관","glass"], ["TIPS타운","glass"]], tint: {ribbon:"#f6f6f4"} };
