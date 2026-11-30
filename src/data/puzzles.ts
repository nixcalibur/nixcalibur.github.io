import type { Lang } from './i18n';

export type PuzzleGameId = 'queens' | 'hats' | 'monty' | 'chess';

export interface PuzzleMeta {
  id: PuzzleGameId;
  tabLabel: Record<Lang, string>;
  heading: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  logicTitle: Record<Lang, string>;
  logicBody: Record<Lang, string[]>;
}

export const PUZZLES_META: Record<PuzzleGameId, PuzzleMeta> = {
  queens: {
    id: 'queens',
    tabLabel: {
      en: 'N-Queens',
      ko: 'N-퀸 퍼즐',
      ja: 'Nクイーン',
    },
    heading: {
      en: 'Logic Bench: N-Queens Puzzle',
      ko: '논리 작업대: N-퀸 퍼즐',
      ja: '論理ベンチ: Nクイーンパズル',
    },
    subtitle: {
      en: 'Place N Queens on the NxN board so no two share the same row, column, or diagonal.',
      ko: 'NxN 체스판에 N개의 퀸을 배치하세요. 같은 행, 열, 대각선에서 서로 공격할 수 없어야 합니다.',
      ja: 'NxN盤面にN個のクイーンを配置し、同じ行・列・斜めで攻撃し合わないようにしてください。',
    },
    logicTitle: {
      en: 'How Backtracking Solves N-Queens',
      ko: '백트래킹과 N-퀸 해법',
      ja: 'バックトラッキングによるNクイーン解法',
    },
    logicBody: {
      en: [
        'A 5x5 board admits 10 valid solutions; a classic 8x8 chessboard admits 92 distinct solutions.',
        'Because each row can hold at most one queen, placing them row-by-row prunes colliding branches early.',
      ],
      ko: [
        '5x5 체스판에는 10가지 해답이, 클래식 8x8 체스판에는 92가지 서로 다른 해답이 존재합니다.',
        '한 행에는 최대 하나의 퀸만 놓을 수 있으므로 행 단위로 배치하면 충돌 경로를 빠르게 가지치기할 수 있습니다.',
      ],
      ja: [
        '5x5盤面には10通り、クラシックな8x8盤面には92通りの異なる解が存在します。',
        '各行に1つずつしか置けないため、行単位で探索することで衝突する枝を早期に刈り込めます。',
      ],
    },
  },
  hats: {
    id: 'hats',
    tabLabel: {
      en: '4 Prisoner Helmets',
      ko: '4명의 죄수 헬멧',
      ja: '4人の囚人とヘルメット',
    },
    heading: {
      en: 'Epistemic Riddle: 4 Prisoner Helmets',
      ko: '추론 수수께끼: 4명의 죄수와 헬멧',
      ja: '推論パズル: 4人の囚人とヘルメット',
    },
    subtitle: {
      en: '2 Diamond and 2 Iron helmets are dealt. Nobody can turn around. Who can call their helmet with 100% certainty?',
      ko: '다이아몬드 헬멧 2개와 철 헬멧 2개가 배분됩니다. 뒤를 돌아볼 수 없을 때, 100% 확신하고 자신의 헬멧을 맞힐 수 있는 사람은 누구일까요?',
      ja: 'ダイヤのヘルメット2個と鉄のヘルメット2個が配られます。後ろを振り向けない状況で、100%確実に自分のヘルメットを当てられるのは誰でしょうか？',
    },
    logicTitle: {
      en: 'Why Silence Reveals Information',
      ko: '침묵이 정보를 전달하는 이유',
      ja: '沈黙がヒントになる理由',
    },
    logicBody: {
      en: [
        'P1 stands at the back and sees both P2 and P3 ahead. If P2 and P3 wore matching helmets, P1 would immediately know they wear the opposite material and speak up.',
        'When P1 stays silent, P2 deduces that P2 and P3 wear DIFFERENT helmets. Looking at P3 ahead, P2 calls the opposite of P3.',
      ],
      ko: [
        '1번(P1)은 앞의 2번(P2)과 3번(P3)을 모두 봅니다. 만약 둘이 같은 헬멧이라면 1번은 즉시 나머지 재질이 자기 헬멧임을 알고 외쳤을 것입니다.',
        '1번이 침묵한다는 것은 2번과 3번의 헬멧이 서로 다르다는 뜻이므로, 2번은 앞의 3번을 보고 그 반대 재질을 확신할 수 있습니다.',
      ],
      ja: [
        'P1は前のP2とP3の両方が見えます。もし2人が同じヘルメットなら、P1は即座に自分が逆の素材だと分かり発言できます。',
        'P1が沈黙したならP2とP3は異なるヘルメットということになるため、P2は前のP3を見て逆の素材を確信できます。',
      ],
    },
  },
  monty: {
    id: 'monty',
    tabLabel: {
      en: 'Monty Hall',
      ko: '몬티 홀 문제',
      ja: 'モンティ・ホール',
    },
    heading: {
      en: 'Probability Lab: Monty Hall Riddle',
      ko: '확률 실험실: 몬티 홀 딜레마',
      ja: '確率ラボ: モンティ・ホール問題',
    },
    subtitle: {
      en: 'Pick a door. The host opens a Goat door. Should you Stay or Switch to win the Diamond Block?',
      ko: '문 하나를 고르세요. 진행자가 염소가 있는 문 하나를 열어줍니다. 다이아몬드 블록을 얻으려면 유지할까요, 바꿀까요?',
      ja: 'ドアを1つ選びます。司会者がヤギのドアを1つ開けます。ダイヤブロックを当てるには維持と変更どちらが有利でしょう？',
    },
    logicTitle: {
      en: 'Why Switching Wins 2/3 of the Time',
      ko: '바꾸면 승률이 2/3가 되는 이유',
      ja: 'ドアを変えると勝率が2/3になる理由',
    },
    logicBody: {
      en: [
        'Your initial pick has a 1/3 chance of hiding the Diamond and a 2/3 chance of hiding a Goat.',
        'Because the host ALWAYS opens a remaining Goat door, all 2/3 probability of the unpicked doors collapses onto the single closed door—doubling your odds when you Switch.',
      ],
      ko: [
        '처음 고른 문에 다이아몬드가 있을 확률은 1/3이고, 고르지 않은 나머지 두 문에 있을 확률은 2/3입니다.',
        '진행자가 항상 염소 문을 하나 열어주므로, 고르지 않은 2/3의 확률이 남은 단 하나의 문에 그대로 집중됩니다.',
      ],
      ja: [
        '最初に選んだドアが当たりの確率は1/3、選ばなかった残り2つのドアに当たりがある確率は2/3です。',
        '司会者は必ずヤギのドアを開けるため、選ばれなかった2/3の確率が残ったもう1つのドアに集約されます。',
      ],
    },
  },
  chess: {
    id: 'chess',
    tabLabel: {
      en: 'Chess vs sduphy',
      ko: '체스 vs sduphy',
      ja: 'チェス vs sduphy',
    },
    heading: {
      en: 'Chess Bench: White vs sduphy',
      ko: '체스 대전: 백(방문자) vs sduphy',
      ja: 'チェス対局: 白(あなた) vs sduphy',
    },
    subtitle: {
      en: 'Play White under standard tournament chess rules against sduphy (Black). Good luck.',
      ko: '백(선공)을 잡고 정식 체스 규칙으로 sduphy(흑)와 대국하세요. 행운을 빕니다.',
      ja: '白(先手)として公式チェスルールでsduphy(黒)と対局します。健闘を祈ります。',
    },
    logicTitle: {
      en: 'Match Rules & Opening Protocol',
      ko: '대국 규칙 및 오프닝 안내',
      ja: '対局ルールと序盤プロトコル',
    },
    logicBody: {
      en: [
        'White always moves first and obeys strict FIDE legality (pins, castling, en passant, promotion).',
        'Black plays standard theory for the opening moves... though sduphy reserves full admin rights over this chessboard.',
      ],
      ko: [
        '백(방문자)은 항상 선공이며 핀, 캐슬링, 앙파상, 프로모션 등 정식 FIDE 규칙을 엄격히 따릅니다.',
        '흑(sduphy)은 초반 몇 수 동안 정석대로 두지만, 이 체스판의 관리자 권한은 전적으로 sduphy에게 있습니다.',
      ],
      ja: [
        '白(あなた)は常に先手で、ピン・キャスリング・アンパッサン・プロモーションなど厳格なFIDEルールに従います。',
        '黒(sduphy)は序盤は定跡通りに指しますが、このチェス盤の管理者権限はsduphyが握っています。',
      ],
    },
  },
};

export const PUZZLES_UI: Record<
  Lang,
  {
    queens: {
      heading: string;
      subtitle: string;
      count: string;
      conflicts: string;
      solutions: string;
      hint: string;
      clear: string;
      placeMore: string;
      conflict: string;
      solvedNew: string;
      solvedRepeat: string;
      maxQueens: string;
      resolveFirst: string;
      deadEnd: string;
    };
    hats: {
      diamondBadge: string;
      ironBadge: string;
      wallTag: string;
      sightP1: string;
      sightP2: string;
      sightP3: string;
      sightP4: string;
      diamond: string;
      iron: string;
      callDiamond: string;
      callIron: string;
      classicBtn: string;
      randomBtn: string;
      obsSilent: string;
      obsMatching: string;
      errWall: string;
      errP1Mixed: string;
      errP2WhenP1Knows: string;
      step2P1: string;
      step2P2: string;
      win: string;
      lose: string;
    };
    monty: {
      rounds: string;
      doorLabel: string;
      tagClosed: string;
      tagPicked: string;
      tagDiamond: string;
      tagGoat: string;
      stayBtn: string;
      switchBtn: string;
      playAgain: string;
      sim100: string;
      resetStats: string;
      stayLabel: string;
      switchLabel: string;
      statusPick: string;
      statusDecide: string;
      statusWon: string;
      statusLost: string;
      statusSim: string;
      stayWord: string;
      switchWord: string;
    };
    chess: {
      whiteBadge: string;
      blackBadge: string;
      ruleStandard: string;
      ruleSuspended: string;
      chaosSeen: string;
      anarchyHeading: string;
      anarchySubtitle: string;
      moveLogTitle: string;
      newMatchBtn: string;
      arbiterBtn: string;
      statusWhiteTurn: string;
      statusWhiteAnarchyTurn: string;
      statusBlackThinking: string;
      statusCheck: string;
      statusWhiteWonImpossible: string;
      statusWhiteWonKingCapture: string;
      statusBlackWonFide: string;
      statusBlackWonAnarchy: string;
      statusStalemate: string;
      whiteWonDialogue: string;
      openerLines: string[];
      bsDialogue: Record<'pokemon' | 'nuke' | 'godzilla' | 'anime' | 'exodia' | 'emergency', string>;
      bsMoveBanner: Record<'pokemon' | 'nuke' | 'godzilla' | 'anime' | 'exodia', string>;
      arbiterByEvent: Record<'pokemon' | 'nuke' | 'godzilla' | 'anime' | 'exodia', string>;
      exodiaCards: string[];
    };
  }
> = {
  en: {
    queens: {
      heading: 'Logic Bench: {n}-Queens Puzzle',
      subtitle: 'Place {n} Queens on the {n}x{n} board so no two share the same row, column, or diagonal.',
      count: 'Queens: {c} / {n}',
      conflicts: 'Conflicts: {c}',
      solutions: 'Solutions: {f} / {t}',
      hint: 'Hint',
      clear: 'Clear Board',
      placeMore: 'Place {r} more Queen(s) without conflicts.',
      conflict: 'Conflict detected! Move or remove a highlighted Queen.',
      solvedNew: 'Solved! New valid {n}-Queen configuration found ({f}/{t}).',
      solvedRepeat: 'Solved! You already discovered this solution ({f}/{t} found).',
      maxQueens: 'Maximum {n} Queens on board. Remove one first.',
      resolveFirst: 'Resolve existing Queen conflicts before requesting a hint.',
      deadEnd: 'Dead-end partial board! Remove a Queen or Clear Board.',
    },
    hats: {
      diamondBadge: '2 DIAMOND',
      ironBadge: '2 IRON',
      wallTag: 'WALL',
      sightP1: 'Sees P2, P3 -->',
      sightP2: 'Sees P3 -->',
      sightP3: 'Sees Wall -->',
      sightP4: '<-- Sees Wall',
      diamond: 'DIAMOND',
      iron: 'IRON',
      callDiamond: 'CALL DIAMOND',
      callIron: 'CALL IRON',
      classicBtn: 'Classic Setup',
      randomBtn: 'New Random Deal',
      obsSilent: 'Observation: P1 looks ahead at P2 & P3 and remains SILENT. Step 1: Click who can call their helmet with 100% certainty.',
      obsMatching: 'Observation: P1 looks ahead at P2 & P3 and sees two MATCHING helmets! Step 1: Click who can call their helmet with 100% certainty.',
      errWall: 'P{p} only faces the brick wall and has zero visual information.',
      errP1Mixed: 'P1 sees one Diamond and one Iron helmet ahead, so P1 could wear either and stays silent!',
      errP2WhenP1Knows: 'P1 already saw matching helmets ahead and knows their own—no need for P2 to guess!',
      step2P1: 'Correct! P1 sees two matching helmets ahead. Step 2: Which helmet does P1 wear?',
      step2P2: 'Correct! Because P1 stayed silent, P2 knows P2 and P3 differ. Step 2: Based on P3 ahead, which helmet is P2 wearing?',
      win: 'Exact deduction! P{p} is wearing {h}. All 4 helmets revealed.',
      lose: 'Not quite! P{p} was wearing {h}. Try a new deal!',
    },
    monty: {
      rounds: 'Rounds: {n}',
      doorLabel: 'DOOR {n}',
      tagClosed: 'CLOSED',
      tagPicked: 'PICKED',
      tagDiamond: 'DIAMOND!',
      tagGoat: 'GOAT',
      stayBtn: 'Stay (Door {n})',
      switchBtn: 'Switch (Door {n})',
      playAgain: 'Play Again',
      sim100: 'Simulate 100 Rounds',
      resetStats: 'Reset Stats',
      stayLabel: 'STAY STRATEGY',
      switchLabel: 'SWITCH STRATEGY',
      statusPick: 'Pick one of the three doors to begin.',
      statusDecide: 'Host opened Door {d} (Goat). Will you Stay or Switch?',
      statusWon: 'You chose {a} and won the Diamond Block behind Door {d}!',
      statusLost: 'You chose {a} and got a Goat! The Diamond was behind Door {d}.',
      statusSim: 'Simulated 100 Stay + 100 Switch rounds! Compare the empirical win rates below.',
      stayWord: 'STAY',
      switchWord: 'SWITCH',
    },
    chess: {
      whiteBadge: 'WHITE: YOU',
      blackBadge: 'BLACK: SDUPHY',
      ruleStandard: 'FIDE STANDARD',
      ruleSuspended: 'RULES: SUSPENDED',
      chaosSeen: 'CHAOS SEEN: {c} / 5',
      anarchyHeading: 'Anarchy Chess: sduphy Override',
      anarchySubtitle: 'FIDE regulations have been revoked for Black. White must still play legally.',
      moveLogTitle: 'MATCH TRANSCRIPT',
      newMatchBtn: 'New Match',
      arbiterBtn: 'Call Arbiter',
      statusWhiteTurn: 'Your turn (White). Select a piece to move.',
      statusWhiteAnarchyTurn: 'Your turn (White). Official FIDE rules still apply to you.',
      statusBlackThinking: 'sduphy is calculating a response...',
      statusCheck: 'CHECK! Your White King is under attack.',
      statusWhiteWonImpossible: 'Checkmate... wait, sduphy is reaching into their deck!',
      statusWhiteWonKingCapture: 'Regicide! You captured sduphy\'s King while they were busy flexing. YOU WIN!',
      statusBlackWonFide: 'Checkmate! sduphy won cleanly under FIDE rules.',
      statusBlackWonAnarchy: 'Defeat by Anarchy! sduphy obliterated the board. Hit New Match to try again.',
      statusStalemate: 'Stalemate! No legal White moves remain.',
      whiteWonDialogue: 'Wait—you actually took my King while I was summoning?! Fair play, GG!',
      openerLines: [
        'Solid opening. Let us keep this strictly by the book.',
        'Classic theory. I respect a clean classical setup.',
        'Interesting development. Everything is still within FIDE regulations.',
        'Good tempo. Surely nothing chaotic will happen on move 5.',
      ],
      bsDialogue: {
        pokemon: 'Standard theory is boring. I choose you, Lv.99 Charizard! Use Flamethrower!',
        nuke: 'Nice pawn structure. Unfortunately, tactical ICBM incoming.',
        godzilla: 'Your bishop pair looks strong. Counterpoint: Godzilla.',
        anime: 'Domain Expansion: Infinite Void. Limitless information floods your board.',
        exodia: 'My grandpa\'s chessboard has no pathetic pieces! EXODIA, OBLITERATE!',
        emergency: 'Checkmate? Nice try. I reveal all five pieces of Exodia in response!',
      },
      bsMoveBanner: {
        pokemon: 'CHARIZARD USED FLAMETHROWER!',
        nuke: 'TACTICAL ICBM DETONATION!',
        godzilla: 'GODZILLA KAIJU STOMP!',
        anime: 'DOMAIN EXPANSION: INFINITE VOID!',
        exodia: 'EXODIA THE FORBIDDEN ONE!',
      },
      arbiterByEvent: {
        pokemon: 'VAR Review: Lv.99 Charizard has flying type advantage over wooden pawns. Play on.',
        nuke: 'Arbiter Ruling: sduphy owns this repository. The tactical ICBM strike stands.',
        godzilla: 'Tournament Director: Section 4.2 explicitly permits kaiju interference after Move 4.',
        anime: 'Appeal Denied: Infinite Void does not violate FIDE time-control rules.',
        exodia: 'FIDE Final Ruling: Exodia is technically legal if drawn in pixel art. Match over.',
      },
      exodiaCards: ['LEFT LEG', 'RIGHT LEG', 'LEFT ARM', 'RIGHT ARM', 'EXODIA'],
    },
  },
  ko: {
    queens: {
      heading: '논리 작업대: {n}-퀸 퍼즐',
      subtitle: '{n}x{n} 체스판에 {n}개의 퀸을 배치하세요. 같은 행, 열, 대각선에서 서로 공격할 수 없어야 합니다.',
      count: '퀸: {c} / {n}',
      conflicts: '충돌: {c}',
      solutions: '해답: {f} / {t}',
      hint: '힌트',
      clear: '초기화',
      placeMore: '충돌 없이 퀸 {r}개를 더 배치하세요.',
      conflict: '충돌 발생! 빨간색으로 표시된 퀸을 이동하거나 제거하세요.',
      solvedNew: '해결! 새로운 {n}-퀸 배치를 찾았습니다 ({f}/{t}).',
      solvedRepeat: '해결! 이미 찾은 배치입니다 ({f}/{t} 발견).',
      maxQueens: '최대 {n}개까지만 배치할 수 있습니다. 먼저 하나를 제거하세요.',
      resolveFirst: '힌트를 보려면 먼저 현재 퀸 충돌을 해결하세요.',
      deadEnd: '더 이상 배치할 수 없는 막다른 상태입니다. 퀸을 제거하거나 초기화하세요.',
    },
    hats: {
      diamondBadge: '다이아몬드 2개',
      ironBadge: '철 2개',
      wallTag: '벽',
      sightP1: 'P2, P3 주시 -->',
      sightP2: 'P3 주시 -->',
      sightP3: '벽 주시 -->',
      sightP4: '<-- 벽 주시',
      diamond: '다이아몬드',
      iron: '철',
      callDiamond: '다이아몬드 선언',
      callIron: '철 선언',
      classicBtn: '기본 배치',
      randomBtn: '랜덤 재분배',
      obsSilent: '관찰: P1이 앞의 P2와 P3를 보고도 침묵하고 있습니다. 1단계: 100% 확신하고 말할 수 있는 죄수를 클릭하세요.',
      obsMatching: '관찰: P1이 앞의 P2와 P3가 같은 헬멧인 것을 보았습니다! 1단계: 100% 확신하고 말할 수 있는 죄수를 클릭하세요.',
      errWall: 'P{p}는 벽만 보고 있어 아무런 시각 정보가 없습니다.',
      errP1Mixed: 'P1은 다이아몬드와 철 헬멧을 하나씩 보았으므로 자신의 색을 알 수 없어 침묵합니다!',
      errP2WhenP1Knows: 'P1이 이미 같은 헬멧 두 개를 보고 정답을 알고 있으므로 P2가 추측할 필요가 없습니다!',
      step2P1: '정답입니다! P1은 앞의 두 헬멧이 같다는 것을 보았습니다. 2단계: P1의 헬멧은 무엇일까요?',
      step2P2: '정답입니다! P1이 침묵했으므로 P2와 P3의 헬멧이 다릅니다. 2단계: 앞의 P3를 보고 P2의 헬멧을 고르세요.',
      win: '완벽한 추론! P{p}의 헬멧은 {h}입니다. 4명의 헬멧이 모두 공개되었습니다.',
      lose: '아쉽습니다! P{p}의 헬멧은 {h}였습니다. 다시 도전해 보세요!',
    },
    monty: {
      rounds: '라운드: {n}',
      doorLabel: '문 {n}',
      tagClosed: '닫힘',
      tagPicked: '선택됨',
      tagDiamond: '다이아몬드!',
      tagGoat: '염소',
      stayBtn: '유지 ({n}번 문)',
      switchBtn: '변경 ({n}번 문)',
      playAgain: '다시 하기',
      sim100: '100회 시뮬레이션',
      resetStats: '통계 초기화',
      stayLabel: '유지 전략 (STAY)',
      switchLabel: '변경 전략 (SWITCH)',
      statusPick: '세 개의 문 중 하나를 선택해 시작하세요.',
      statusDecide: '진행자가 {d}번 문(염소)을 열었습니다. 유지할까요, 바꿀까요?',
      statusWon: '{a} 전략을 선택해 {d}번 문 뒤의 다이아몬드 블록을 획득했습니다!',
      statusLost: '{a} 전략을 선택해 염소가 나왔습니다! 다이아몬드는 {d}번 문에 있었습니다.',
      statusSim: '유지 100회 + 변경 100회 시뮬레이션 완료! 아래 실험 승률을 비교해 보세요.',
      stayWord: '유지',
      switchWord: '변경',
    },
    chess: {
      whiteBadge: '백: 방문자',
      blackBadge: '흑: SDUPHY',
      ruleStandard: 'FIDE 정식 규칙',
      ruleSuspended: '규칙: 정지됨',
      chaosSeen: '목격한 기행: {c} / 5',
      anarchyHeading: '혼돈의 체스: sduphy 관리자 개입',
      anarchySubtitle: '흑(sduphy)의 FIDE 규칙이 해제되었습니다. 백(방문자)은 계속 정식 규칙을 지켜야 합니다.',
      moveLogTitle: '기보 기록',
      newMatchBtn: '새 대국',
      arbiterBtn: '심판 호출',
      statusWhiteTurn: '당신의 차례(백)입니다. 이동할 기물을 선택하세요.',
      statusWhiteAnarchyTurn: '당신의 차례(백)입니다. 당신에게는 여전히 정식 규칙이 적용됩니다.',
      statusBlackThinking: 'sduphy가 다음 수를 계산하는 중...',
      statusCheck: '체크! 백 킹이 공격받고 있습니다.',
      statusWhiteWonImpossible: '체크메이트... 잠깐, sduphy가 덱에서 뭔가를 꺼냅니다!',
      statusWhiteWonKingCapture: '킹 포획 승리! sduphy가 기행을 부리는 사이 킹을 잡았습니다. 승리!',
      statusBlackWonFide: '체크메이트! sduphy가 정식 FIDE 규칙으로 승리했습니다.',
      statusBlackWonAnarchy: '규칙 붕괴 패배! sduphy가 체스판을 초토화했습니다. 새 대국으로 재도전하세요.',
      statusStalemate: '스테일메이트! 백에게 남은 합법수가 없습니다.',
      whiteWonDialogue: '잠깐, 내가 소환하는 사이에 내 킹을 진짜 잡았다고?! 인정합니다, GG!',
      openerLines: [
        '깔끔한 오프닝이네요. 정석대로 가봅시다.',
        '클래식한 전개군요. 정식 규칙을 존중합니다.',
        '흥미로운 수입니다. 아직까지는 완전히 FIDE 규정 내입니다.',
        '좋은 템포네요. 설마 5수째에 이상한 일이 일어나진 않겠죠.',
      ],
      bsDialogue: {
        pokemon: '정석은 지루하군요. 가라, Lv.99 리자몽! 화염방사!',
        nuke: '튼튼한 폰 구조네요. 아쉽게도 전술 핵미사일이 날아갑니다.',
        godzilla: '비숍 쌍이 날카롭군요. 반론: 고질라 소환.',
        anime: '영역 전개: 무량공처. 끝없는 정보가 체스판을 뒤덮습니다.',
        exodia: '할아버지의 체스판엔 약한 기물이 없지! 엑조디아, 분쇄하라!',
        emergency: '체크메이트? 아쉽군요. 대응해서 엑조디아 5장을 발동합니다!',
      },
      bsMoveBanner: {
        pokemon: '리자몽의 화염방사!',
        nuke: '전술 핵미사일 투하!',
        godzilla: '고질라 괴수 강림!',
        anime: '영역 전개: 무량공처!',
        exodia: '봉인된 엑조디아 소환!',
      },
      arbiterByEvent: {
        pokemon: 'VAR 판독: Lv.99 리자몽은 나무 폰 상대로 비행 타입 상성 우위입니다. 경기 속행.',
        nuke: '심판 판정: 이 저장소의 주인은 sduphy입니다. 전술 핵폭격은 정당합니다.',
        godzilla: '대회 위원장: 4수 이후 괴수 난입은 대회 규정 제4조 2항으로 허용됩니다.',
        anime: '이의 기각: 무량공처는 FIDE 제한 시간 규정을 위반하지 않습니다.',
        exodia: 'FIDE 최종 판정: 픽셀 아트로 뽑은 엑조디아는 공식 합법수입니다. 경기 종료.',
      },
      exodiaCards: ['왼다리', '오른다리', '왼팔', '오른팔', '엑조디아'],
    },
  },
  ja: {
    queens: {
      heading: '論理ベンチ: {n}クイーンパズル',
      subtitle: '{n}x{n}盤面に{n}個のクイーンを配置し、同じ行・列・斜めで攻撃し合わないようにしてください。',
      count: 'クイーン: {c} / {n}',
      conflicts: '衝突: {c}',
      solutions: '解答: {f} / {t}',
      hint: 'ヒント',
      clear: '盤面クリア',
      placeMore: '衝突しないよう残り {r} 個のクイーンを配置してください。',
      conflict: '衝突が発生しています！赤く強調されたクイーンを移動または削除してください。',
      solvedNew: 'クリア！新しい{n}クイーン配置を発見しました ({f}/{t})。',
      solvedRepeat: 'クリア！発見済みの配置です ({f}/{t} 発見)。',
      maxQueens: '最大{n}個まで配置できます。先に1つ取り除いてください。',
      resolveFirst: 'ヒントを使う前に現在の衝突を解消してください。',
      deadEnd: 'これ以上置けない行き詰まり状態です。クイーンを取り除くかクリアしてください。',
    },
    hats: {
      diamondBadge: 'ダイヤ 2個',
      ironBadge: '鉄 2個',
      wallTag: '壁',
      sightP1: 'P2, P3を見る -->',
      sightP2: 'P3を見る -->',
      sightP3: '壁を見る -->',
      sightP4: '<-- 壁を見る',
      diamond: 'ダイヤ',
      iron: '鉄',
      callDiamond: 'ダイヤと宣言',
      callIron: '鉄と宣言',
      classicBtn: '基本配置',
      randomBtn: 'ランダム配布',
      obsSilent: '観察: P1は前のP2とP3を見ても沈黙しています。ステップ1: 100%確信して答えられる囚人をクリックしてください。',
      obsMatching: '観察: P1は前のP2とP3が同じヘルメットだと見抜きました！ステップ1: 100%確信して答えられる囚人をクリックしてください。',
      errWall: 'P{p}はレンガの壁しか見えず、視覚情報がありません。',
      errP1Mixed: 'P1はダイヤと鉄を1つずつ見ているため、自分の素材が分からず沈黙します！',
      errP2WhenP1Knows: 'P1がすでに同じヘルメットを2つ見て自分の答えを知っているため、P2が推測する必要はありません！',
      step2P1: '正解！P1は前の2人が同じヘルメットだと分かりました。ステップ2: P1のヘルメットはどちら？',
      step2P2: '正解！P1の沈黙によりP2とP3は異なる素材です。ステップ2: 前のP3を見てP2のヘルメットを選んでください。',
      win: '完璧な推論！P{p}は{h}をかぶっていました。全員のヘルメットが公開されました。',
      lose: '惜しい！P{p}の正解は{h}でした。もう一度挑戦してみてください！',
    },
    monty: {
      rounds: 'ラウンド: {n}',
      doorLabel: 'ドア {n}',
      tagClosed: '閉',
      tagPicked: '選択中',
      tagDiamond: 'ダイヤ！',
      tagGoat: 'ヤギ',
      stayBtn: '維持 (ドア {n})',
      switchBtn: '変更 (ドア {n})',
      playAgain: 'もう一度',
      sim100: '100回シミュレート',
      resetStats: '統計リセット',
      stayLabel: '維持戦略 (STAY)',
      switchLabel: '変更戦略 (SWITCH)',
      statusPick: '3つのドアから1つ選んでスタートしてください。',
      statusDecide: '司会者がドア {d} (ヤギ) を開けました。維持しますか、変更しますか？',
      statusWon: '{a}を選び、ドア {d} の裏のダイヤブロックを獲得しました！',
      statusLost: '{a}を選びヤギが出ました！ダイヤはドア {d} の裏にありました。',
      statusSim: '維持100回 + 変更100回のシミュレーション完了！下の勝率を比較してください。',
      stayWord: '維持',
      switchWord: '変更',
    },
    chess: {
      whiteBadge: '白: あなた',
      blackBadge: '黒: SDUPHY',
      ruleStandard: 'FIDE公式ルール',
      ruleSuspended: 'ルール: 無効化',
      chaosSeen: '発動した暴挙: {c} / 5',
      anarchyHeading: '混沌チェス: sduphy 管理者介入',
      anarchySubtitle: '黒のFIDE規定は解除されました。白は引き続き公式ルールに従う必要があります。',
      moveLogTitle: '棋譜ログ',
      newMatchBtn: '新規対局',
      arbiterBtn: '審判を呼ぶ',
      statusWhiteTurn: 'あなたの番(白)です。動かす駒を選択してください。',
      statusWhiteAnarchyTurn: 'あなたの番(白)です。あなたには引き続き公式ルールが適用されます。',
      statusBlackThinking: 'sduphy が次の一手を思考中...',
      statusCheck: 'チェック！白のキングが狙われています。',
      statusWhiteWonImpossible: 'チェックメイト...待て、sduphy がデッキから何かを引いている！',
      statusWhiteWonKingCapture: 'キング捕獲で勝利！sduphyが暴走している隙にキングを取りました。あなたの勝ち！',
      statusBlackWonFide: 'チェックメイト！sduphy が公式ルールで勝利しました。',
      statusBlackWonAnarchy: '理不尽敗北！sduphy が盤面を破壊しました。新規対局で再挑戦してください。',
      statusStalemate: 'ステイルメイト！白に合法手がありません。',
      whiteWonDialogue: '待って、俺が召喚してる間に本当にキングを取ったのか！？参りました、GG！',
      openerLines: [
        '堅実な序盤ですね。公式ルール通りに指しましょう。',
        'クラシックな定跡です。正統派の展開に敬意を表します。',
        'なるほど、良い手です。今のところは完全にFIDE規定内です。',
        '良いテンポですね。まさか5手目に異常事態は起きませんよね。',
      ],
      bsDialogue: {
        pokemon: '定跡は退屈ですね。ゆけっ、Lv.99 リザードン！かえんほうしゃ！',
        nuke: '見事なポーン陣ですね。残念ながら戦術核ミサイルを着弾させます。',
        godzilla: 'ビショップの連携が強力ですね。反論: ゴジラ召喚。',
        anime: '領域展開・無量空処。無限の情報が盤面に流れ込みます。',
        exodia: 'おじいちゃんのチェス盤に弱い駒はない！エグゾディア、滅殺！',
        emergency: 'チェックメイト？甘いですね。チェーンしてエグゾディア5枚を発動します！',
      },
      bsMoveBanner: {
        pokemon: 'リザードンのかえんほうしゃ！',
        nuke: '戦術核ミサイル着弾！',
        godzilla: 'ゴジラ怪獣踏破！',
        anime: '領域展開・無量空処！',
        exodia: '封印されしエグゾディア！',
      },
      arbiterByEvent: {
        pokemon: 'VAR判定: Lv.99 リザードンは木製ポーンに対して飛行タイプ有利です。続行。',
        nuke: '審判裁定: このリポジトリの所有者は sduphy です。戦術核攻撃は有効です。',
        godzilla: '大会委員長: 4手目以降の怪獣乱入は規定第4条2項により許可されています。',
        anime: '抗議却下: 無量空処はFIDEの持ち時間規定に違反しません。',
        exodia: 'FIDE最終裁定: ドット絵で引いたエグゾディアは公式合法手とみなされます。対局終了。',
      },
      exodiaCards: ['左足', '右足', '左腕', '右腕', 'エグゾディア'],
    },
  },
};
