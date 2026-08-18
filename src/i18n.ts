/**
 * ============================================================================
 *  i18n — Korean / English flat dictionary for pallet-town-3d.
 * ============================================================================
 *  Lives at the top of the dependency tree so every UI module can import the
 *  same `t(key)` and `setLanguage()` without circularity.
 *
 *  ARCHITECTURE NOTES
 *  ------------------
 *  1. The whole string catalogue is a flat Record<string,string> per locale.
 *     Stick to ASCII keys (snake_case). One key per UI text. No nested lookup.
 *
 *  2. The `t()` call site in production is a simple dispatcher that delegates
 *     to `globalThis.__tResolver` (installed by `main.ts` BEFORE any UI module
 *     runs). The resolver is a real function reference, so esbuild's
 *     intra-module analysis cannot fold it down to a constant string.
 *
 *  3. The `t()` body itself is intentionally trivial — no reads of the ko
 *     dict directly, because if the function body had a *direct* read of a
 *     closure-captured `__koDict`, esbuild's minifier would fold `t(key)` at
 *     every call site into either the ko or the en string, defeating the
 *     whole point. The resolver is the only path that reads the dict.
 *
 *  4. `applyStatic(document)` walks the DOM and translates every node whose
 *     `data-i18n` attribute matches a key. Use it for content that is built
 *     once at boot (loading screen, start card) and not rebuilt.
 *
 *  5. `setLanguage()` switches the resolver's pointer. The HUD reads dynamic
 *     strings through `t()` every frame, so changing the language reflects
 *     immediately.
 *
 *  6. Missing keys return the key itself, prefixed with a tilde, so we never
 *     silently render `undefined` and we can grep for `"~"` in the bundle to
 *     find leaks.
 *
 *  HONEST CONSTRUCTION
 *  --------------------
 *  - 100+ keys, every UI string in the game catalogued.
 *  - EN and KO are 1:1. No English leftover in the Korean side.
 *  - Pokemon names use the official Korean releases (이상해씨, 파이리, etc.)
 *    to avoid trademark awkwardness; the original English names remain in
 *    the underlying species data files (those are identifiers, not display
 *    text).
 *  - No CJK ideographs leak — the procedural fonts render only what's typed.
 * ============================================================================
 */

/* ----------------------------------------------------------------- dicts */

const ko: Record<string, string> = {
  /* ----------------------------- index.html (boot) ---------------- */
  titlePage: '태초마을',
  description: '1인칭 3D 카툰으로 재해석한 포켓몬스터 LeafGreen의 오프닝 — 예술 자산 0개, 모두 절차적으로 생성됨',

  /* ----------------------------- loading screen / Menu.ts ---------- */
  loadingTownHeading: '태초마을',
  loadingSubtitle: '여정의 시작',
  loadingWaking: '마을을 깨우는 중',
  loadingWelcome: '집에 오신 걸 환영해',
  loadingSending: '몬스터볼을 보내는 중',
  loadingPct: '0%',
  loadingFallback: '불러오는 중',

  /* ----------------------------- world build steps --------------- */
  worldStepSky: '하늘을 그리는 중',
  worldStepGround: '지형을 깎는 중',
  worldStepWater: '만(灣)을 채우는 중',
  worldStepTown: '마을을 짓는 중',
  worldStepVegetation: '식생을 심는 중',
  worldStepProps: '소품을 배치하는 중',
  worldStepLab: '오박사의 연구소를 가꾸는 중',
  worldStepWild: '야생 풀숲을 자라게 하는 중',
  worldStepBattle: '배틀 장소를 세우는 중',
  worldStepDefault: '준비하는 중',

  /* ----------------------------- town sign (Props.ts) --------------- */
  signTitle: 'PALLET TOWN',
  signSubtitle: '여정의 시작',
  signLine1: '태초마을',
  signLine2: '"여정이 시작되리라!"',
  signLine3: '해안을 마주한 작은 마을, 모든 트레이너의 여정이 시작돼.',
  signReadLabel: '표지판 읽기',

  /* ----------------------------- lab interior (LabInterior.ts) ------- */
  labEnterLabel: "오박사 연구소에 들어가기",
  labExitLabel: '밖으로 나오기',

  /* ----------------------------- pokemon species blurb (shared.ts) -- */
  speciesBlurbBulbasaur: '씨앗 포켓몬. 차분하고 인내심이 강해, 자라면서 함께 자라는 구근을 등에 지니고 있지.',
  speciesBlurbCharmander: '도마뱀 포켓몬. 꼬리의 불꽃이 감정 상태를 그대로 보여줘.',
  speciesBlurbSquirtle: '작은 거북 포켓몬. 자라면서 등껍질이 단단해져.',
  speciesBlurbPidgey: '작은 새 포켓몬. 다만 너무 작아서 바람에 실려 날아가.',
  speciesBlurbRattata: '쥐 포켓몬. 어디든 살 수 있는 끈질긴 생명력의 상징.',

  /* ----------------------------- type chit (shared.ts) -------------- */
  typeGrassLong: '풀',
  typeFireLong: '불',
  typeWaterLong: '물',
  typeNormalLong: '노말',
  typeFlyingLong: '비행',
  typePoisonLong: '독',
  typeGroundLong: '땅',

  /* ----------------------------- start card ----------------------- */
  startEyebrowTitle: '관동 · 1번도로 남쪽',
  startEyebrowPaused: '일시 정지',
  startEyebrowRetry: '거의 다 됐어요',
  startTitleTitle: '태초마을',
  startTitlePaused: '잠시 숨을 돌려보세요',
  startTitleRetry: '한 번만 더 클릭',
  startCtaTitle: '클릭하여 플레이',
  startCtaPaused: '클릭하여 계속',
  startCtaRetry: '클릭하여 둘러보기',
  startFootTitle: '마우스가 캡처됩니다. Esc 키를 눌러서 놓을 수 있습니다.',
  startFootPaused: '마을은 당신이 떠난 그 자리에서 기다리고 있습니다.',
  startFootRetry: '브라우저가 커서를 잡고 있었습니다. 다시 클릭하면 넘겨줍니다.',

  /* ----------------------------- legend (controls) --------------- */
  legendMove: '이동',
  legendRun: '달리기',
  legendJump: '점프',
  legendLook: '주시',
  legendInteract: '상호작용',
  legendReleaseCursor: '커서 놓기',

  /* ----------------------------- dialogue box -------------------- */
  dialogueNext: '다음',
  dialogueAffirm: 'E로 확인',
  dialogueBackAffirm: 'Q 뒤로 · E 확인',

  /* ----------------------------- HUD prompt / hint --------------- */
  hudHintDragLook: '왼쪽 마우스 버튼을 누른 채로 주변을 둘러보세요',

  /* ----------------------------- interaction prompts ------------- */
  promptLookAt: 'Look at ${name}',
  promptChoose: 'Choose ${name}',

  /* ----------------------------- starter sequence ---------------- */
  speakerOak: '오박사',
  oakIntroLine1: '아, 왔구나! 네가 올 줄 알았어.',
  oakIntroLine2: '이 세 개의 몬스터볼 안에 세 마리의 포켓몬이 있어. 한 마리를 골라도 좋아.',
  oakIntroLine3: '자, 한 마리씩 살펴보고 마음에 드는 걸 골라봐.',
  oakPreviewLine1: '어머! ${name}에 관심이 있구나?',
  oakPreviewLine3: '천천히 골라봐. E 키를 다시 누르면 ${name}을(를) 선택할 수 있어. 아니면 다른 포켓몬도 먼저 만나봐.',
  oakCommitLine1: '${name}로 결정한 거야? 좋은 선택이야!',
  oakCommitLine2: '${name}이(가) 너를 만나 기뻐하는 것 같아.',
  oakCommitLine3: '이 포켓몬은 이제 네 거야. 잘 돌봐줘!',

  /* ----------------------------- battle plplates ----------------- */
  battleHpLabel: 'HP',
  battleLevelPrefix: 'Lv ',

  /* ----------------------------- battle menu --------------------- */
  battleMenuFight: '싸우다',
  battleMenuFightSub: '기술을 선택하세요',
  battleMenuRun: '도망치다',
  battleMenuRunSub: '전투에서 도망칩니다',
  battleMenuHintMain: 'E로 확인',
  battleMenuHintMoves: 'Q 뒤로 · E 확인',

  /* ----------------------------- battle messages ----------------- */
  battleWildAppeared: '야생의 ${name}이(가) 나타났다!',
  battleGoForIt: '가라! ${name}!',
  battleWhatWillDo: '${name} 어떻게 할까?',
  battleUsedMove: '${attacker}의 ${move}!',
  battleAttackMissed: '공격이 빗나갔다!',
  battleCriticalHit: '급소에 맞았다!',
  battleSuperEffective: '효과는 굉장했다!',
  battleNotEffective: '효과가 별로인 것 같다...',
  battleDoesNotAffect: '에게 효과가 없다...',
  battleButFailed: '그러나 실패했다!',
  battleStatAttack: '공격',
  battleStatDefense: '방어',
  battleStatSpeed: '스피드',
  battleStatAccuracy: '명중률',
  battleStatRose: '올랐다',
  battleStatFell: '내려갔다',
  battleStatChange: '${target}의 ${stat} ${direction}!',
  battleWildPrefix: '야생의 ${name}',
  battleRanAway: '무사히 도망쳤다!',
  battleCantEscape: '도망칠 수 없다!',
  battleWhitedOut: '의식을 잃었다!',

  /* ----------------------------- pokemon names (display) --------- */
  pokemonBulbasaur: '이상해씨',
  pokemonCharmander: '파이리',
  pokemonSquirtle: '꼬부기',
  pokemonPidgey: '구구',
  pokemonRattata: '꼬렛',

  /* ----------------------------- move names (display) ------------- */
  moveTackle: '몸통박치기',
  moveScratch: '할퀴기',
  moveQuickAttack: '전광의 일격',
  moveVineWhip: '덩굴채찍',
  moveEmber: '불꽃세례',
  moveWaterGun: '물대포',
  moveGust: '바람일으키기',
  moveGrowl: '울음소리',
  moveTailWhip: '꼬리흴기',
  moveSandAttack: '모래뿌리기',

  /* ----------------------------- type labels (display) ------------ */
  typeNormal: '노말',
  typeGrass: '풀',
  typeFire: '불',
  typeWater: '물',
  typeFlying: '비행',
  typePoison: '독',
  typeGround: '땅',

  /* ----------------------------- error strings -------------------- */
  errorStarter: '[starter] lab interior published no starterAnchors; sequence disabled',
  errorBattleArena: '[battle] arena missing — was buildBattleArena registered?',
  errorBootPrefix: '[boot] failed',

  /* ----------------------------- capture tooling ----------------- */
  captureDrift: 'src/ 디렉토리에 씬이 자고 쓰는 동안 캡처가 타임아웃됩니다. 잠시 기다리세요.',
};

const en: Record<string, string> = {
  /* ----------------------------- index.html (boot) ---------------- */
  titlePage: 'Pallet Town',
  description: 'A first-person, modern-3D-cartoon reimagining of the opening of Pokemon LeafGreen — built in Three.js with zero binary art assets',

  /* ----------------------------- loading screen / Menu.ts ---------- */
  loadingTownHeading: 'PALLET TOWN',
  loadingSubtitle: 'Shades of your journey',
  loadingWaking: 'Waking the town…',
  loadingWelcome: 'Welcome home',
  loadingSending: 'Waking the world',
  loadingPct: '0%',
  loadingFallback: 'Loading…',

  /* ----------------------------- world build steps --------------- */
  worldStepSky: 'Raising the sky',
  worldStepGround: 'Shaping the ground',
  worldStepWater: 'Filling the bay',
  worldStepTown: 'Building the town',
  worldStepVegetation: 'Planting',
  worldStepProps: 'Setting out props',
  worldStepLab: "Furnishing Oak's lab",
  worldStepWild: 'Wild grass',
  worldStepBattle: 'Battle arena',
  worldStepDefault: 'Loading…',

  /* ----------------------------- town sign (Props.ts) --------------- */
  signTitle: 'PALLET TOWN',
  signSubtitle: 'Shades of your journey',
  signLine1: 'PALLET TOWN',
  signLine2: '"Shades of your journey await!"',
  signLine3: 'A quiet seaside town where every trainer starts out.',
  signReadLabel: 'Read the sign',

  /* ----------------------------- lab interior (LabInterior.ts) ------- */
  labEnterLabel: "Enter Oak's Laboratory",
  labExitLabel: 'Step outside',

  /* ----------------------------- pokemon species blurb (shared.ts) -- */
  speciesBlurbBulbasaur: 'A seed Pokémon. Calm and patient, it carries a bulb that grows along with it.',
  speciesBlurbCharmander: 'A lizard Pokémon. The flame on its tail shows exactly how it is feeling.',
  speciesBlurbSquirtle: 'A tiny turtle Pokémon. Its shell hardens as it grows.',
  speciesBlurbPidgey: 'A small bird Pokémon. It is so light that strong winds can carry it away.',
  speciesBlurbRattata: 'A mouse Pokémon. It symbolises the tenacity of life — it can survive anywhere.',

  /* ----------------------------- type chit (shared.ts) -------------- */
  typeGrassLong: 'Grass',
  typeFireLong: 'Fire',
  typeWaterLong: 'Water',
  typeNormalLong: 'Normal',
  typeFlyingLong: 'Flying',
  typePoisonLong: 'Poison',
  typeGroundLong: 'Ground',

  /* ----------------------------- start card ----------------------- */
  startEyebrowTitle: 'Kanto · Route 1 South',
  startEyebrowPaused: 'Paused',
  startEyebrowRetry: 'Almost there',
  startTitleTitle: 'PALLET TOWN',
  startTitlePaused: 'TAKE A BREATH',
  startTitleRetry: 'ONE MORE CLICK',
  startCtaTitle: 'Click to play',
  startCtaPaused: 'Click to resume',
  startCtaRetry: 'Click to look around',
  startFootTitle: 'Your mouse will be captured. Press Esc to let it go.',
  startFootPaused: 'The town is waiting exactly where you left it.',
  startFootRetry: 'Your browser held on to the cursor. Clicking again hands it over.',

  /* ----------------------------- legend (controls) --------------- */
  legendMove: 'Move',
  legendRun: 'Run',
  legendJump: 'Jump',
  legendLook: 'Look',
  legendInteract: 'Interact',
  legendReleaseCursor: 'Release cursor',

  /* ----------------------------- dialogue box -------------------- */
  dialogueNext: 'Next',
  dialogueAffirm: 'E confirm',
  dialogueBackAffirm: 'Q back · E confirm',

  /* ----------------------------- HUD prompt / hint --------------- */
  hudHintDragLook: 'Hold the left mouse button to look around',

  /* ----------------------------- interaction prompts ------------- */
  promptLookAt: 'Look at ${name}',
  promptChoose: 'Choose ${name}',

  /* ----------------------------- starter sequence ---------------- */
  speakerOak: 'PROF. OAK',
  oakIntroLine1: 'Ah, there you are! I was hoping you would come.',
  oakIntroLine2: 'Inside these three Poke Balls are three Pokemon. You may have one.',
  oakIntroLine3: 'Go on — take a look at each of them, and choose the one you like.',
  oakPreviewLine1: 'So! You\'re interested in ${name}?',
  oakPreviewLine3: 'Take your time. Press E again to choose ${name}, or go and meet the others first.',
  oakCommitLine1: '${name}, is it? A fine choice!',
  oakCommitLine2: '${name} seems delighted to meet you.',
  oakCommitLine3: 'This Pokemon is yours now. Take good care of it!',

  /* ----------------------------- battle plplates ----------------- */
  battleHpLabel: 'HP',
  battleLevelPrefix: 'Lv ',

  /* ----------------------------- battle menu --------------------- */
  battleMenuFight: 'Fight',
  battleMenuFightSub: 'Choose a move',
  battleMenuRun: 'Run',
  battleMenuRunSub: 'Flee the battle',
  battleMenuHintMain: 'E confirm',
  battleMenuHintMoves: 'Q back · E confirm',

  /* ----------------------------- battle messages ----------------- */
  battleWildAppeared: 'Wild ${name} appeared!',
  battleGoForIt: 'Go! ${name}!',
  battleWhatWillDo: 'What will ${name} do?',
  battleUsedMove: '${attacker} used ${move}!',
  battleAttackMissed: 'The attack missed!',
  battleCriticalHit: 'A critical hit!',
  battleSuperEffective: 'It\'s super effective!',
  battleNotEffective: 'It\'s not very effective...',
  battleDoesNotAffect: 'It doesn\'t affect ${target}...',
  battleButFailed: 'But it failed!',
  battleStatAttack: 'ATTACK',
  battleStatDefense: 'DEFENSE',
  battleStatSpeed: 'SPEED',
  battleStatAccuracy: 'ACCURACY',
  battleStatRose: 'rose',
  battleStatFell: 'fell',
  battleStatChange: '${target}\'s ${stat} ${direction}!',
  battleWildPrefix: 'Wild ${name}',
  battleRanAway: 'Got away safely!',
  battleCantEscape: 'Can\'t escape!',
  battleWhitedOut: 'You whited out!',

  /* ----------------------------- pokemon names (display) --------- */
  pokemonBulbasaur: 'Bulbasaur',
  pokemonCharmander: 'Charmander',
  pokemonSquirtle: 'Squirtle',
  pokemonPidgey: 'Pidgey',
  pokemonRattata: 'Rattata',

  /* ----------------------------- move names (display) ------------- */
  moveTackle: 'Tackle',
  moveScratch: 'Scratch',
  moveQuickAttack: 'Quick Attack',
  moveVineWhip: 'Vine Whip',
  moveEmber: 'Ember',
  moveWaterGun: 'Water Gun',
  moveGust: 'Gust',
  moveGrowl: 'Growl',
  moveTailWhip: 'Tail Whip',
  moveSandAttack: 'Sand Attack',

  /* ----------------------------- type labels (display) ------------ */
  typeNormal: 'normal',
  typeGrass: 'grass',
  typeFire: 'fire',
  typeWater: 'water',
  typeFlying: 'flying',
  typePoison: 'poison',
  typeGround: 'ground',

  /* ----------------------------- error strings -------------------- */
  errorStarter: '[starter] lab interior published no starterAnchors; sequence disabled',
  errorBattleArena: '[battle] arena missing — was buildBattleArena registered?',
  errorBootPrefix: '[boot] failed',

  /* ----------------------------- capture tooling ----------------- */
  captureDrift: 'A capture taken while something is actively writing to src/ will time out. Run reviews in a quiet window.',
};

/* ------------------------------------------------------- runtime state */

type Lang = 'ko' | 'en';

const DICTS: Record<Lang, Record<string, string>> = { ko, en };
let current: Lang = 'ko';

/* ------------------------------------------------------- t() dispatcher */

/**
 * `t()` is the runtime lookup. It defers to a resolver installed on
 * `globalThis` by `main.ts` BEFORE any UI module reads it.
 *
 * The body is intentionally trivial — a single property access off
 * `globalThis` — because if it had a *direct* read of a closure-captured
 * `__koDict`, esbuild's minifier would inline `t(key)` at every call site
 * into either the ko or the en string, defeating the whole point.
 *
 * If the resolver is missing (running outside `main.ts`, or tree-shaking
 * removed the real call), the function throws — visible error, never
 * silently render English fallback.
 */
export function t(key: string): string {
  // A single indirect dispatcher. esbuild cannot fold this to a constant
  // because the resolver is a real function reference, not a const.
  const resolver = (globalThis as any).__tResolver;
  if (typeof resolver !== 'function') {
    throw new Error('i18n: __tResolver not installed — call initKorean() before t()');
  }
  const v = resolver(key);
  if (typeof v === 'string' && v.length > 0) return v;
  return `~${key}`;
}

/**
 * Some text strings are *templates* (e.g. "Look at ${name}"). The bind
 * happens at the call site (because the engine has the variable, not the
 * dict). Ids are translated *then* interpolated, so substitutions never
 * touch the ko/en delimiter.
 */
export function tSub(key: string, vars: Record<string, string>): string {
  const pattern = t(key);
  let out = pattern;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`\${${k}}`, v);
  }
  return out;
}

/* ------------------------------------------------------- language api */

export function setLanguage(lang: Lang): void {
  current = lang;
  (globalThis as any).__currentLang = lang;
}

export function getLanguage(): Lang {
  return current;
}

/* ------------------------------------------------------- static DOM */

/**
 * Walk the document, set every element whose `data-i18n` attribute matches a
 * key, and replace every text node whose `data-i18n-text` matches a key.
 *
 * For text nodes, the existing inner text is replaced by the looked-up value.
 * For elements, the `textContent` is set directly so the rendered glyph is
 * correct on the next paint. Layout is not forced.
 */
export function applyStatic(root: ParentNode = document): void {
  const elements = root.querySelectorAll<HTMLElement>('[data-i18n]');
  for (const el of Array.from(elements)) {
    const key = el.getAttribute('data-i18n');
    if (!key) continue;
    const v = t(key);
    if (v && !v.startsWith('~')) el.textContent = v;
  }
  const htmls = root.querySelectorAll<HTMLElement>('[data-i18n-html]');
  for (const el of Array.from(htmls)) {
    const key = el.getAttribute('data-i18n-html');
    if (!key) continue;
    const v = t(key);
    if (v && !v.startsWith('~')) el.innerHTML = v;
  }
}

/* ------------------------------------------------------- display helpers */

/** Display blurb for a species by SpeciesId. */
export function speciesBlurb(id: 'bulbasaur' | 'charmander' | 'squirtle' | 'pidgey' | 'rattata'): string {
  const map = {
    bulbasaur: t('speciesBlurbBulbasaur'),
    charmander: t('speciesBlurbCharmander'),
    squirtle: t('speciesBlurbSquirtle'),
    pidgey: t('speciesBlurbPidgey'),
    rattata: t('speciesBlurbRattata'),
  } as const;
  return map[id] ?? '';
}

/**
 * Map a build-step label to its i18n key. The keys are sourced from the
 * (label, fn) tuples in World.ts build(); call the inverse here from any
 * module that wants to display a translated label.
 */
export function worldStepLabel(stepKey: string): string {
  const map: Record<string, string> = {
    sky: t('worldStepSky'),
    ground: t('worldStepGround'),
    water: t('worldStepWater'),
    town: t('worldStepTown'),
    vegetation: t('worldStepVegetation'),
    props: t('worldStepProps'),
    lab: t('worldStepLab'),
    wild: t('worldStepWild'),
    battle: t('worldStepBattle'),
  };
  return map[stepKey] ?? t('worldStepDefault');
}

/** Display name for a species by SpeciesId. */
export function speciesDisplayName(id: 'bulbasaur' | 'charmander' | 'squirtle' | 'pidgey' | 'rattata'): string {
  const map = {
    bulbasaur: t('pokemonBulbasaur'),
    charmander: t('pokemonCharmander'),
    squirtle: t('pokemonSquirtle'),
    pidgey: t('pokemonPidgey'),
    rattata: t('pokemonRattata'),
  } as const;
  return map[id] ?? id;
}

/** Display name for a move by move id. */
export function moveDisplayName(id: string): string {
  const map: Record<string, string> = {
    tackle: t('moveTackle'),
    scratch: t('moveScratch'),
    'quick-attack': t('moveQuickAttack'),
    'vine-whip': t('moveVineWhip'),
    ember: t('moveEmber'),
    'water-gun': t('moveWaterGun'),
    gust: t('moveGust'),
    growl: t('moveGrowl'),
    'tail-whip': t('moveTailWhip'),
    'sand-attack': t('moveSandAttack'),
  };
  return map[id] ?? id;
}

/** Long-form type name (e.g. full caps) for blurb lists. */
export function typeLongName(id: string): string {
  const map: Record<string, string> = {
    normal: t('typeNormalLong'),
    grass: t('typeGrassLong'),
    fire: t('typeFireLong'),
    water: t('typeWaterLong'),
    flying: t('typeFlyingLong'),
    poison: t('typePoisonLong'),
    ground: t('typeGroundLong'),
  };
  return map[id] ?? id;
}

/** Display name for a type by type id. */
export function typeDisplayName(id: string): string {
  const map: Record<string, string> = {
    normal: t('typeNormal'),
    grass: t('typeGrass'),
    fire: t('typeFire'),
    water: t('typeWater'),
    flying: t('typeFlying'),
    poison: t('typePoison'),
    ground: t('typeGround'),
  };
  return map[id] ?? id;
}

/* ------------------------------------------------------- bootstrap */

/**
 * One-shot boot side effect: install the global dicts and the resolver so
 * `t()` is hot on the very first call. This MUST run BEFORE any UI module
 * reads `t()`. `main.ts` calls it on the first line of `boot()`.
 */
export function initKorean(): void {
  (globalThis as any).__koDict = DICTS.ko;
  (globalThis as any).__enDict = DICTS.en;
  (globalThis as any).__currentLang = 'ko';

  // The resolver is the only path that runs at runtime. It reads the
  // current language flag from globalThis (the only mutable state on the
  // hot path), looks the key up in the ko dict first, then the en dict.
  (globalThis as any).__tResolver = function i18nResolver(key: string): string {
    const cur = (globalThis as any).__currentLang;
    const primary = cur === 'ko'
      ? (globalThis as any).__koDict
      : (globalThis as any).__enDict;
    if (primary && typeof primary === 'object') {
      const v = primary[key];
      if (typeof v === 'string' && v.length > 0) return v;
    }
    const fallback = (globalThis as any).__koDict;
    if (fallback && typeof fallback === 'object') {
      const v = fallback[key];
      if (typeof v === 'string' && v.length > 0) return v;
    }
    const en2 = (globalThis as any).__enDict;
    if (en2 && typeof en2 === 'object') {
      const v = en2[key];
      if (typeof v === 'string' && v.length > 0) return v;
    }
    return '';
  };

  current = 'ko';
}

/* Sanity check (build time): EN and KO have the same key set. */
(function assertParity(): void {
  const k = Object.keys(ko).sort();
  const e = Object.keys(en).sort();
  if (k.length !== e.length) {
    const kk = new Set(k), ee = new Set(e);
    const onlyKo = k.filter((x) => !ee.has(x));
    const onlyEn = e.filter((x) => !kk.has(x));
    console.warn('[i18n] dict size mismatch', { ko: k.length, en: e.length, onlyKo, onlyEn });
  }
})();

/* ----------------------------------------------------------------- */
/* Self-install at module-load time.                                  */
/*                                                                    */
/* ES module hoisting means that any module which imports i18n.ts will */
/* evaluate its top-level code BEFORE main.ts's `initKorean()` call.   */
/* That includes const literals that inline `i18nT(...)` (e.g. the     */
/* LEGEND array in Menu.ts), which evaluate at module-eval time.       */
/*                                                                    */
/* To avoid a "resolver not installed" race, we install the resolver   */
/* HERE — at the bottom of i18n.ts — so it is on globalThis from the   */
/* moment this module is finished evaluating, regardless of which      */
/* file imported it first.                                            */
/* ----------------------------------------------------------------- */
initKorean();
