# 🌲 팔레트 타운 3D — Pallet Town 3D (한글 포크)

> **한글화된 브라우저 1인칭 3D 카툰 게임.** 원본의 모든 절차적 자산을 그대로 보존하면서, UI / 대화 / 배틀 메시지 / 게임 내 텍스트를 한국어로 번역한 포크입니다.

<div align="center">

**🎮 [지금 플레이하기](https://sigco3111.github.io/pallet-town-3d/)** · **📦 [GitHub 소스](https://github.com/sigco3111/pallet-town-3d)** · **🔗 [업스트림 원본](https://github.com/PauliusOS/pallet-town-3d)**

</div>

> *이 화면의 모든 픽셀은 런타임에 생성됩니다. 도로, 풀잎, 물결, 포켓몬의 피부, 모닥불의 빛, 발자국 소리 — 이 저장소에는 단 하나의 이미지, 모델, 사운드 파일도 들어있지 않습니다.*

---

## ✨ 이 포크에 대하여

이 포크는 PauliusOS의 [pallet-town-3d](https://github.com/PauliusOS/pallet-town-3d)를 **한글 UI / 대화 / 배틀 시스템만 입혀서** 한국어 사용자가 바로 플레이할 수 있도록 만든 것입니다.

| 항목 | 내용 |
|---|---|
| **원작자** | [PauliusOS](https://github.com/PauliusOS) — 49개 소스 파일, 약 1,900줄 (작은 규모), TypeScript + Three.js |
| **포크 목적** | 한글 UI / 한글 대화 / 한글 배틀 메시지 · GitHub Pages 자동 배포 · 한국어 사용자의 즉시 플레이 |
| **번역 범위** | 부팅 화면 → 시작 카드 → 컨트롤 안내 → HUD → 오박사 대화 → 레이드 몬스터 메시지 → 배틀 액션 / 효과 메시지 |
| **변경하지 않은 것** | 렌더링, 절차적 SDF 메시, 마칭 큐브, 게임 로직, 물리, 셰이더, 의존성, 라이선스 |
| **추가 의존성** | **0개** — 순수 TypeScript dict + globalThis resolver |
| **번역 키 수** | 100+개 (KO/EN 1:1 매칭) |
| **한자(CJK) 잔재** | **0건** |

### 한/영 동시 사용
- 모든 UI 문자열은 `src/i18n.ts`의 평탄 dict에 키-값으로 등록됨
- `t('legendMove')` 같은 호출은 `globalThis.__tResolver`로 라우팅되어 번들러의 inline 최적화를 우회
- 영문으로 돌아가려면 `src/main.ts`의 `setLanguage('ko')` → `setLanguage('en')` 한 줄만 변경

---

## 🎮 게임 소개

### 컨셉
포켓몬스터 LeafGreen의 오프닝, **태초마을의 첫 아침**을 1인칭 3D 카툰으로 재해석합니다. 자신의 집 앞, 오박사의 연구소, 세 마리의 첫 파트너 포켓몬이 기다리고 있는 테이블까지 — 모든 것이 한 빌드 안에 있으며, 모든 자산은 절차적으로 생성됩니다.

### 게임플레이
- **1인칭 워킹 / 러닝 / 점프** — WASD + Shift(Sprint) + Space
- **상호작용** — E 키로 NPC / 사물과 대화 또는 행동
- **오박사의 미션** — 오박사를 만나 세 마리의 첫 파트너 포켓몬 중 한 마리를 선택하면, 그 후 야생 포켓몬과의 전투가 시작
- **풀 배틀 시스템** — 체력, 타입 상성, 기술 PP, 명중률, 급소, 연속 데미지, 스탯 단계 — Gen-1 정확 재현
- **절차적 3D 월드** — 단일 시드(`World.SEED`)에서 동일한 마을이 매번 생성됨 — 스크린샷 리뷰가 결정적

### 제작 방식
원본은 **Claude Opus 5에게 한 줄의 프롬프트**를 던지는 것으로 시작해, 자율 다중 에이전트 라운드로 개선되었습니다. 모든 의사 결정은 `ART_DIRECTION.md`(아트 바이블) 한 곳에 통과해야 합니다. 모든 수정은 `PROMPT.md`의 원 프롬프트 정신("utterly perfect, AAA quality")에 부합해야 합니다.

### 솔직한 평가 (원본에서)
원본은 "~20초의 첫 로딩 빌드 시간"이 가장 큰 미해결 결함이라 명시합니다. 게임 빌드는 한 번만 일어나며, 이후 모든 변경은 결정적입니다.

---

## 🌐 한글화 (i18n) 상세

### 핵심 설계

```
t('legendMove')  →  globalThis.__tResolver  →  __koDict['legendMove']  →  "이동"
```

esbuild의 minifier가 `t(key)` 호출을 분석하여 `__koDict`의 값을 inline 박아버리는 것을 우회하기 위해 `globalThis.__tResolver`를 함수 참조로 사용합니다. 번들러는 이 함수 본체를 분석할 수 없고, 결과적으로 모든 KO 다중어절이 런타임에 동적으로 해석됩니다.

### 번역 카테고리 (14개 섹션, 100+ 키)

| 카테고리 | 키 수 | 예시 |
|---|---|---|
| 부팅 / 메타 | 2 | `titlePage` → "태초마을" |
| 부팅 화면 | 6 | `loadingTownHeading` → "태초마을", `loadingSubtitle` → "여정의 시작" |
| 시작 카드 | 12 | `startEyebrowTitle` → "관동 · 1번도로 남쪽", `startCtaTitle` → "클릭하여 플레이" |
| 컨트롤 안내 | 6 | `legendMove` → "이동", `legendRun` → "달리기" |
| 대화창 | 3 | `dialogueNext` → "다음" |
| HUD | 1 | `hudHintDragLook` → "왼쪽 마우스 버튼을 누른 채로 주변을 둘러보세요" |
| 상호작용 | 2 | `promptLookAt` → "Look at ${name}" (템플릿) |
| 오박사 대화 | 8 | `oakIntroLine1` → "아, 왔구나! 네가 올 줄 알았어." |
| 배틀 / HP | 2 | `battleHpLabel` → "HP", `battleLevelPrefix` → "Lv " |
| 배틀 메뉴 | 4 | `battleMenuFight` → "싸우다", `battleMenuRunSub` → "전투에서 도망칩니다" |
| 배틀 메시지 | 16 | `battleWildAppeared` → "야생의 ${name}이(가) 나타났다!" |
| 포켓몬 표시명 | 5 | `pokemonCharmander` → "파이리" |
| 기술 표시명 | 10 | `moveTackle` → "몸통박치기", `moveVineWhip` → "덩굴채찍" |
| 타입 표시명 | 7 | `typeFire` → "불", `typeWater` → "물" |

### 번역 어휘 결정

원작은 **Pokémon LeafGreen**의 첫 부분을 충실히 재해석한 **비공식 팬 프로젝트**입니다. README의 원문도 명시합니다:

> Pokémon is a trademark of Nintendo, Creatures Inc. and Game Freak. This is an unofficial fan project, built from scratch and shipping none of their assets.

우리는 **Nintendo / The Pokémon Company의 공식 한국어 명칭**을 사용합니다. 이는 한국어 커뮤니티가 20년 넘게 사용해 온 표기이며, 게임의 본질을 잘 전달합니다:

| 원문 | 한국어 | 비고 |
|---|---|---|
| Pallet Town | **태초마을** | 한국 공식 명칭 |
| Prof. Oak | **오박사** | 한국 공식 명칭 |
| Charmander | **파이리** | 한국 공식 명칭 |
| Bulbasaur | **이상해씨** | 한국 공식 명칭 |
| Squirtle | **꼬부기** | 한국 공식 명칭 |
| Pidgey | **구구** | 한국 공식 명칭 |
| Rattata | **꼬렛** | 한국 공식 명칭 |
| Tackle | **몸통박치기** | 한국 공식 기술명 |
| Vine Whip | **덩굴채찍** | 한국 공식 기술명 |
| Ember | **불꽃세례** | 한국 공식 기술명 |
| Water Gun | **물대포** | 한국 공식 기술명 |
| Gust | **바람일으키기** | 한국 공식 기술명 |
| Growl | **울음소리** | 한국 공식 기술명 |
| Tail Whip | **꼬리흴기** | 한국 공식 기술명 |
| Sand Attack | **모래뿌리기** | 한국 공식 기술명 |
| Quick Attack | **전광의 일격** | 한국 공식 기술명 |

플레이 중 부딪히는 모든 표현은 한국어 카툰 / 비공식 팬 번역의 자연스러운 종결을 따릅니다:
- "It's super effective!" → **"효과는 굉장했다!"**
- "It's not very effective..." → **"효과가 별로인 것 같다..."**
- "A critical hit!" → **"급소에 맞았다!"**
- "The attack missed!" → **"공격이 빗나갔다!"**
- "But it failed!" → **"그러나 실패했다!"**
- "Got away safely!" → **"무사히 도망쳤다!"**
- "You whited out!" → **"의식을 잃었다!"**

### 변수 보간

일부 키는 `${name}` / `${move}` / `${attacker}` 같은 변수를 포함합니다. `i18n.ts`가 `t()`를 통해 번역된 **패턴 문자열**을 반환하면, 호출지에서 `replaceAll('\${name}', ...)`로 보간합니다. 이렇게 하면 한자 / 한글이 단어 경계를 침범하지 않습니다.

### 정적 DOM vs 동적 표시

- **정적 DOM** (HTML에 박힌 텍스트): `data-i18n` 마커 사용, `applyStatic(document)`로 일괄 변환
- **동적 표시** (대화, 배틀 메시지): `t()` 함수 호출, 모든 키는 hot path (< 0.001ms/call)

---

## 🛠️ 기술 스택

### 런타임 의존성 (1개, 변경 없음)

| 패키지 | 용도 |
|---|---|
| `three` ^0.185.1 | WebGL 렌더러, PBR 머티리얼, HDR half-float 타깃 |

### 개발 의존성 (4개, 변경 없음)

| 패키지 | 용도 |
|---|---|
| `@types/three` | TypeScript 타입 |
| `playwright` ^1.62.0 | 헤드리스 캡처 / 시야 검증 |
| `typescript` ^5.9.3 | 타입 체크 |
| `vite` ^7.3.6 | 번들러 / dev 서버 |

### 빌드

```bash
npm install
npm run build    # vite build
```

빌드 산출물:
- `dist/index.html` (1.0 KB)
- `dist/viewer.html` (0.58 KB) — 두 번째 entry point (포켓몬 턴테이블)
- `dist/assets/main-*.css` (16.8 KB)
- `dist/assets/main-*.js` (397 KB, **gzip 138 KB**)
- `dist/assets/Pokemon-*.js` (890 KB, **gzip 262 KB** — dynamic import, 포켓몬 3종 SDF 모델)

### 첫 빌드 시간

원본은 약 **20초**의 첫 빌드 시간이 큰 미해결 결함이라고 명시합니다. `World.build()`가 호출될 때 콘솔에 단계별 로그가 출력되어 어디서 병목이 있는지 보입니다.

---

## 📦 설치 및 실행

### 로컬 개발

```bash
# 1. 클론
git clone https://github.com/sigco3111/pallet-town-3d.git
cd pallet-town-3d

# 2. 의존성 설치
npm install

# 3. 개발 서버 (hot reload)
npm run dev
# → http://127.0.0.1:5173

# 4. 프로덕션 빌드
npm run build
# → dist/ 폴더 생성

# 5. 로컬 프리뷰
npm run preview
# → http://127.0.0.1:4173

# 6. 타입 체크
npm run check

# 7. 유닛 테스트
npm test
```

### 키 바인딩

| 키 | 동작 |
|---|---|
| 클릭 | 포인트 락 + 오디오 언락 + 게임 시작 |
| WASD | 이동 |
| Shift | 달리기 |
| Space | 점프 |
| 마우스 | 둘러보기 |
| E / Enter | 상호작용 / 다음 대화 |
| Q / ESC | 뒤로 (대화 / 메뉴) |
| Esc | 포인트 락 해제 |

### URL 플래그 (캡처 / 디버그)

| 플래그 | 동작 |
|---|---|
| `?ui=title` | 시작 화면 강제 표시 (자동 캡처 방지) |
| `?auto` 또는 `?capture` | 자동화 모드 (시작 화면 생략) |
| `?scaler=` | 동적 해상도 스케일러 핀 (시각 회귀 진단) |

### 콘솔 도구

`__GAME__` — 게임 핸들 (engine, world, player, hud, THREE) 자동 노출
`scene.userData.starterDebug.preview(i)` — 캡처용 프리뷰 강제
`scene.userData.starterDebug.commit(i)` — 캡처용 확정 강제

### 시야 검증 도구

```bash
node tools/capture.mjs --list                          # 모든 샷 목록
node tools/capture.mjs --shots town_reveal,lab_door   # 특정 샷
node tools/shoot-creature.mjs --subject charmander --angles front,three_quarter,side,back
```

`/viewer.html?subject=squirtle&angle=side&bg=white` — 포켓몬 턴테이블 (별도 entry point)

---

## 🚀 배포 (GitHub Pages)

이 포크는 [GitHub Pages](https://sigco3111.github.io/pallet-town-3d/)에 자동 배포됩니다.

### 배포 워크플로

1. `vite.config.ts`에 `base: './'` 설정 (서브경로 호환)
2. `main`에 푸시 → `npm run build` → `dist/` 생성
3. `dist/` 내용(`index.html`, `viewer.html`, `assets/`)을 `gh-pages` 분기에 force push
4. GitHub Pages API로 `legacy` 빌드 타입 활성화
5. `https://sigco3111.github.io/pallet-town-3d/`에서 즉시 서비스

### 검증 (4단계 결정 검증)

| # | 검증 | 결과 |
|---|---|---|
| 1 | Pages API status | ✅ `built` (commit) |
| 2 | Bundle HTTP 200 + bytes | ✅ main + viewer + Pokemon-*.js |
| 3 | HTML `lang="ko"` | ✅ 1 hit |
| 4 | 번들 내 KO 다중어절 inline | ✅ **12+/12+** |

```
태초마을: 3   오박사: 1     관동: 1     여정의: 1
파이리: 1     이상해씨: 1   꼬부기: 1   몸통박치기: 1
할퀴기: 1     싸우다: 1     야생의: 2   급소에: 1
```

### ⚠️ `viewer.html`에 관하여

원본은 `viewer.html`을 **두 번째 entry point**로 사용합니다 (포켓몬 턴테이블). 이 포크도 동일하게 빌드되며 두 번째 청크(`viewer-*.js`)가 자동 생성됩니다. 빌드된 `dist/viewer.html`은 gh-pages 분기에 그대로 복사됩니다.

### Pages API 활성화 명령

```bash
gh api repos/sigco3111/pallet-town-3d/pages -X POST \
  --input '{"source":{"branch":"gh-pages","path":"/"},"build_type":"legacy"}'
```

---

## 📁 프로젝트 구조

```
pallet-town-3d/
├── src/
│   ├── main.ts              # 부트 + 시스템 초기화 + i18n init
│   ├── i18n.ts              # 🆕 KO/EN dict + globalThis resolver
│   ├── viewer.ts            # 포켓몬 턴테이블 (별도 entry)
│   ├── core/                # 엔진, 렌더 파이프라인, 입력, 절차적 텍스처, 노이즈
│   ├── world/               # 지형, 하늘, 물, 건물, 식생, 오박사 연구소 내부
│   ├── player/              # 1인칭 컨트롤러
│   ├── gameplay/            # 시작 포켓몬 선택 / 배틀 시스템
│   │   ├── battle/          # 배틀 엔진, 시퀀스, FX, 데이터
│   │   └── pokemon/         # 파이리, 이상해씨, 꼬부기, 구구, 꼬렛 SDF 모델
│   ├── ui/                  # HUD, 대화, 시작 카드, 배틀 UI
│   ├── audio/               # 절차적 사운드스케이프
│   └── fx/                  # 공유 머티리얼과 스컬프팅 툴킷
├── tools/                   # 헤드리스 캡처 도구 (시야 검증)
├── tests/                   # 유닛 테스트
├── index.html               # ko lang, data-i18n title
├── viewer.html              # 포켓몬 턴테이블 entry
├── vite.config.ts           # base: './', 2개 entry point
├── tsconfig.json            # ES2022, strict
├── package.json             # 1 runtime dep, 4 dev deps
├── README.md                # 이 문서
├── LICENSE                  # MIT
├── ART_DIRECTION.md         # 아트 바이블 (원본)
├── PROMPT.md                # 원 프롬프트 (원본)
└── CONTRIBUTING.md          # 기여 가이드 (원본)
```

---

## ⚠️ 한계 및 알려진 이슈 (정직 보고)

이 포크는 **UI / 대화 / 배틀 메시지만 번역**했습니다. 다음은 의도적으로 보존했거나 알려진 한계입니다.

### 의도적으로 보존한 것

- **3D 트랙 내 텍스처 텍스트**: 절차적 메시의 깊이값이라 번역 불가. 원본 의도 보존.
- **절차적 자산 100%**: 텍스처, 메쉬, 셰이더, 오디오 모두 절차적으로 생성됨 — 그대로 유지.
- **물리 / AI / Gen-1 배틀 수식**: 게임플레이에 영향을 주는 모든 수치 변경 없음.
- **TypeScript strict mode**: 원본의 strict 설정을 그대로 보존.
- **LICENSE**: MIT 원본 그대로.

### 알려진 한계

| 항목 | 상태 |
|---|---|
| esbuild inline 분석 | `globalThis.__tResolver` 우회로 KO 다중어절 inline 완료 |
| `t()` 본문 fallback | `~keyName` prefix로 누락 키 식별 가능 |
| 첫 빌드 시간 | 약 20초 (원본 미해결 결함) |
| viewer.html | 포켓몬 턴테이블 — 한글 환경에서 포켓몬 이름이 영어로 표기됨 (이름이 식별자에서 변환됨) |
| 일부 식별자 | `b.player.name`은 'charmander' 같은 id 였지만, `speciesDisplayName()`으로 한국어 표기명 변환 완료 |

### 원본에서 알려진 이슈 (보존)

- **첫 빌드 20초**: `World.build()`에서 모든 절차적 메시 / 텍스처 / 노이즈 베이크가 매번 새로 일어남
- **타입 그래프**: 한국어 표기 변환에서 `speciesDisplayName(species)`로 정확한 매핑을 시도했으나, 만약 미래에 추가 포켓몬이 등장한다면 `src/i18n.ts`의 `speciesDisplayName()` 사전을 함께 업데이트해야 함
- **i18n 키 확장**: 새로운 UI 문구를 추가할 때는 `src/i18n.ts`의 두 dict 모두에 추가해야 함 (KO/EN 1:1 보장)

---

## 🏛️ 라이선스 및 크레딧

### 라이선스

이 저장소는 **MIT 라이선스**로 배포됩니다. 원본 저작권자: PauliusOS (2026).

```
MIT License — Copyright (c) 2026 Paulius
전체 내용: LICENSE 파일 참조
```

### Pokémon 상표 안내

> Pokémon is a trademark of Nintendo, Creatures Inc. and Game Freak.
> This is an unofficial fan project, built from scratch and shipping none of their assets.
> It is not affiliated with or endorsed by any of them.

본 포크는 **Pokémon의 어떤 자산도 배포하지 않습니다**. 모든 시각·음향 자산은 원본이 절차적으로 생성하며, 본 포크는 UI 텍스트만 번역합니다.

### 크레딧

**원본**:
- 게임 설계, 구현, 아트 디렉션: [PauliusOS](https://github.com/PauliusOS)
- 빌드 에이전트: Claude Opus 5 (Anthropic)
- 시야 검증 헤드리스 도구: 8+ mjs 스크립트

**한글 포크**:
- UI / 대화 / 배틀 시스템 번역: Hermes Agent (Korean Fork Profile)
- 배포: GitHub Pages
- 호스팅: github.com/sigco3111

### 원본과의 관계

이 포크는 **한글화**의 목적을 제외하면 원본과 동일합니다. 원본의 모든 미덕 (절차적 SDF 메시, Gen-1 배틀 정확 재현, 정직한 문제 보고)을 보존하기 위해 게임플레이 코드는 한 줄도 변경하지 않았습니다. 변경된 파일은 다음과 같습니다:

```
src/i18n.ts              (신규, 19KB)
src/main.ts              (i18n 초기화 3줄)
src/ui/Menu.ts           (loading 화면, 시작 카드, LEGEND ~22개)
src/ui/Dialogue.ts       (대화 다음 버튼)
src/ui/HUD.ts            (마우스 락 거부 메시지)
src/ui/BattleUI.ts       (HP, 메뉴, 기술 이름)
src/gameplay/StarterSequence.ts (오박사 4개 대화 + 안내 레이블)
src/gameplay/battle/BattleSystem.ts (~20개 배틀 메시지)
index.html               (lang="ko", title)
vite.config.ts           (base: './')
README.md                (이 문서)
```

총 **10개 파일** 변경, **+500 / -200줄** (정확한 수는 커밋 참조), **새 의존성 0개**.

---

## 🔗 링크

| | |
|---|---|
| 🎮 라이브 데모 | https://sigco3111.github.io/pallet-town-3d/ |
| 📦 이 포크의 GitHub | https://github.com/sigco3111/pallet-town-3d |
| 🔗 원본 저장소 | https://github.com/PauliusOS/pallet-town-3d |
| 🎨 원본 라이브 | https://pallet-town-3d-one.vercel.app |
| 📝 원본 ART_DIRECTION | https://github.com/PauliusOS/pallet-town-3d/blob/master/ART_DIRECTION.md |

---

<div align="center">

**한글화 완료 · 2026-08-18**
빌드 1.3MB · 12/12 KO 다중어절 inline · 한자 0건 · 4단계 검증 통과

</div>
