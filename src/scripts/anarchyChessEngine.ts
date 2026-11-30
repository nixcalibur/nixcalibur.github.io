export type Color = 'w' | 'b';
export type StandardPieceKind = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type BossPieceKind = 'charizard' | 'godzilla';
export type PieceKind = StandardPieceKind | BossPieceKind;
export type TileTerrain = 'normal' | 'crater' | 'scorched' | 'domain';
export type AnarchyMoveKind = 'pokemon' | 'nuke' | 'godzilla' | 'anime' | 'exodia';

export interface ChessPiece {
  color: Color;
  kind: PieceKind;
}

export interface SquareCoord {
  r: number;
  c: number;
}

export interface LegalMove {
  from: SquareCoord;
  to: SquareCoord;
  isCapture: boolean;
  isCastle?: 'K' | 'Q';
  isEnPassant?: boolean;
  promotion?: 'q';
}

export interface MoveLogEntry {
  moveNumber: number;
  white?: string;
  black?: string;
  blackIsAnarchy?: boolean;
}

export interface CastlingRights {
  wK: boolean;
  wQ: boolean;
  bK: boolean;
  bQ: boolean;
}

export interface AnarchyEvent {
  kind: AnarchyMoveKind;
  notation: string;
  origin: SquareCoord;
  targets: SquareCoord[];
  beamCoords?: SquareCoord[];
  emergencyCounter?: boolean;
}

export interface ChessMatchState {
  board: (ChessPiece | null)[][];
  terrain: TileTerrain[][];
  turn: Color;
  fullMoveNumber: number;
  blackMovesPlayed: number;
  anarchyActive: boolean;
  castling: CastlingRights;
  enPassantTarget: SquareCoord | null;
  usedAnarchy: AnarchyMoveKind[];
  anarchyQueue: AnarchyMoveKind[];
  lastMoveFrom: SquareCoord | null;
  lastMoveTo: SquareCoord | null;
  winner: Color | null;
  drawReason: 'stalemate' | null;
  inCheck: Color | null;
  moveLog: MoveLogEntry[];
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

const PIECE_VALUES: Record<PieceKind, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
  charizard: 1500,
  godzilla: 2200,
};

const CENTER_BONUS = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [5, 10, 10, -10, -10, 10, 10, 5],
  [5, -5, -10, 0, 0, -10, -5, 5],
  [0, 0, 0, 22, 22, 0, 0, 0],
  [5, 5, 12, 25, 25, 12, 5, 5],
  [10, 12, 16, 18, 18, 16, 12, 10],
  [25, 25, 25, 25, 25, 25, 25, 25],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

export function coordToAlg(r: number, c: number): string {
  return `${FILES[c]}${8 - r}`;
}

export function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function shuffledAnarchyDeck(): AnarchyMoveKind[] {
  const pool: AnarchyMoveKind[] = ['pokemon', 'nuke', 'godzilla', 'anime'];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  pool.push('exodia');
  return pool;
}

export function createInitialMatch(): ChessMatchState {
  const board: (ChessPiece | null)[][] = Array.from({ length: 8 }, () =>
    Array.from({ length: 8 }, () => null)
  );
  const terrain: TileTerrain[][] = Array.from({ length: 8 }, () =>
    Array.from({ length: 8 }, () => 'normal')
  );

  const backRank: StandardPieceKind[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
  for (let c = 0; c < 8; c++) {
    board[0][c] = { color: 'b', kind: backRank[c] };
    board[1][c] = { color: 'b', kind: 'p' };
    board[6][c] = { color: 'w', kind: 'p' };
    board[7][c] = { color: 'w', kind: backRank[c] };
  }

  return {
    board,
    terrain,
    turn: 'w',
    fullMoveNumber: 1,
    blackMovesPlayed: 0,
    anarchyActive: false,
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassantTarget: null,
    usedAnarchy: [],
    anarchyQueue: shuffledAnarchyDeck(),
    lastMoveFrom: null,
    lastMoveTo: null,
    winner: null,
    drawReason: null,
    inCheck: null,
    moveLog: [],
  };
}

function cloneState(state: ChessMatchState): ChessMatchState {
  return {
    ...state,
    board: state.board.map((row) => row.map((cell) => (cell ? { ...cell } : null))),
    terrain: state.terrain.map((row) => [...row]),
    castling: { ...state.castling },
    enPassantTarget: state.enPassantTarget ? { ...state.enPassantTarget } : null,
    usedAnarchy: [...state.usedAnarchy],
    anarchyQueue: [...state.anarchyQueue],
    moveLog: state.moveLog.map((m) => ({ ...m })),
  };
}

function findKing(board: (ChessPiece | null)[][], color: Color): SquareCoord | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.color === color && p.kind === 'k') {
        return { r, c };
      }
    }
  }
  return null;
}

export function isSquareAttacked(
  board: (ChessPiece | null)[][],
  terrain: TileTerrain[][],
  targetR: number,
  targetC: number,
  byColor: Color
): boolean {
  // Pawn attacks
  const pawnDir = byColor === 'w' ? 1 : -1;
  for (const dc of [-1, 1]) {
    const pr = targetR + pawnDir;
    const pc = targetC + dc;
    if (inBounds(pr, pc)) {
      const p = board[pr][pc];
      if (p && p.color === byColor && p.kind === 'p') return true;
    }
  }

  // Knight & Charizard knight-jumps
  const knightOffsets = [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ];
  for (const [dr, dc] of knightOffsets) {
    const nr = targetR + dr;
    const nc = targetC + dc;
    if (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p && p.color === byColor && (p.kind === 'n' || p.kind === 'charizard')) return true;
    }
  }

  // King & Godzilla adjacent
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const kr = targetR + dr;
      const kc = targetC + dc;
      if (inBounds(kr, kc)) {
        const p = board[kr][kc];
        if (p && p.color === byColor && (p.kind === 'k' || p.kind === 'godzilla')) return true;
      }
    }
  }

  // Orthogonal rays: Rook, Queen, Charizard
  const orthoDirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (const [dr, dc] of orthoDirs) {
    let r = targetR + dr;
    let c = targetC + dc;
    while (inBounds(r, c)) {
      if (terrain[r][c] === 'crater') break;
      const p = board[r][c];
      if (p) {
        if (
          p.color === byColor &&
          (p.kind === 'r' || p.kind === 'q' || p.kind === 'charizard')
        ) {
          return true;
        }
        break;
      }
      r += dr;
      c += dc;
    }
  }

  // Diagonal rays: Bishop, Queen, Charizard
  const diagDirs = [
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];
  for (const [dr, dc] of diagDirs) {
    let r = targetR + dr;
    let c = targetC + dc;
    while (inBounds(r, c)) {
      if (terrain[r][c] === 'crater') break;
      const p = board[r][c];
      if (p) {
        if (
          p.color === byColor &&
          (p.kind === 'b' || p.kind === 'q' || p.kind === 'charizard')
        ) {
          return true;
        }
        break;
      }
      r += dr;
      c += dc;
    }
  }

  return false;
}

function getPseudoMovesForSquare(
  state: ChessMatchState,
  r: number,
  c: number
): LegalMove[] {
  const piece = state.board[r][c];
  if (!piece) return [];
  const color = piece.color;
  const opp: Color = color === 'w' ? 'b' : 'w';
  const moves: LegalMove[] = [];

  const canLand = (tr: number, tc: number): boolean => {
    if (!inBounds(tr, tc)) return false;
    if (state.terrain[tr][tc] === 'crater') return false;
    const target = state.board[tr][tc];
    if (!target) return true;
    if (target.color === color) return false;
    // Godzilla is immune to pawn captures
    if (target.kind === 'godzilla' && piece.kind === 'p') return false;
    return true;
  };

  if (piece.kind === 'p') {
    const dir = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;
    const promoRow = color === 'w' ? 0 : 7;

    const r1 = r + dir;
    if (inBounds(r1, c) && state.terrain[r1][c] !== 'crater' && !state.board[r1][c]) {
      moves.push({
        from: { r, c },
        to: { r: r1, c },
        isCapture: false,
        promotion: r1 === promoRow ? 'q' : undefined,
      });

      const r2 = r + dir * 2;
      if (r === startRow && state.terrain[r2][c] !== 'crater' && !state.board[r2][c]) {
        moves.push({
          from: { r, c },
          to: { r: r2, c },
          isCapture: false,
        });
      }
    }

    for (const dc of [-1, 1]) {
      const tc = c + dc;
      if (!inBounds(r1, tc) || state.terrain[r1][tc] === 'crater') continue;
      const target = state.board[r1][tc];
      if (target && target.color === opp && target.kind !== 'godzilla') {
        moves.push({
          from: { r, c },
          to: { r: r1, c: tc },
          isCapture: true,
          promotion: r1 === promoRow ? 'q' : undefined,
        });
      } else if (
        state.enPassantTarget &&
        state.enPassantTarget.r === r1 &&
        state.enPassantTarget.c === tc
      ) {
        moves.push({
          from: { r, c },
          to: { r: r1, c: tc },
          isCapture: true,
          isEnPassant: true,
        });
      }
    }
    return moves;
  }

  if (piece.kind === 'n') {
    const offsets = [
      [-2, -1],
      [-2, 1],
      [-1, -2],
      [-1, 2],
      [1, -2],
      [1, 2],
      [2, -1],
      [2, 1],
    ];
    for (const [dr, dc] of offsets) {
      const tr = r + dr;
      const tc = c + dc;
      if (canLand(tr, tc)) {
        moves.push({
          from: { r, c },
          to: { r: tr, c: tc },
          isCapture: Boolean(state.board[tr][tc]),
        });
      }
    }
    return moves;
  }

  if (piece.kind === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const tr = r + dr;
        const tc = c + dc;
        if (canLand(tr, tc)) {
          moves.push({
            from: { r, c },
            to: { r: tr, c: tc },
            isCapture: Boolean(state.board[tr][tc]),
          });
        }
      }
    }

    // Castling
    const homeRow = color === 'w' ? 7 : 0;
    if (r === homeRow && c === 4 && !isSquareAttacked(state.board, state.terrain, r, c, opp)) {
      const canK = color === 'w' ? state.castling.wK : state.castling.bK;
      const canQ = color === 'w' ? state.castling.wQ : state.castling.bQ;

      if (
        canK &&
        !state.board[homeRow][5] &&
        !state.board[homeRow][6] &&
        state.terrain[homeRow][5] !== 'crater' &&
        state.terrain[homeRow][6] !== 'crater' &&
        state.board[homeRow][7]?.color === color &&
        state.board[homeRow][7]?.kind === 'r' &&
        !isSquareAttacked(state.board, state.terrain, homeRow, 5, opp) &&
        !isSquareAttacked(state.board, state.terrain, homeRow, 6, opp)
      ) {
        moves.push({
          from: { r, c },
          to: { r: homeRow, c: 6 },
          isCapture: false,
          isCastle: 'K',
        });
      }

      if (
        canQ &&
        !state.board[homeRow][3] &&
        !state.board[homeRow][2] &&
        !state.board[homeRow][1] &&
        state.terrain[homeRow][3] !== 'crater' &&
        state.terrain[homeRow][2] !== 'crater' &&
        state.board[homeRow][0]?.color === color &&
        state.board[homeRow][0]?.kind === 'r' &&
        !isSquareAttacked(state.board, state.terrain, homeRow, 3, opp) &&
        !isSquareAttacked(state.board, state.terrain, homeRow, 2, opp)
      ) {
        moves.push({
          from: { r, c },
          to: { r: homeRow, c: 2 },
          isCapture: false,
          isCastle: 'Q',
        });
      }
    }
    return moves;
  }

  // Sliding pieces (b, r, q)
  const dirs: number[][] = [];
  if (piece.kind === 'b' || piece.kind === 'q') {
    dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
  }
  if (piece.kind === 'r' || piece.kind === 'q') {
    dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
  }

  for (const [dr, dc] of dirs) {
    let tr = r + dr;
    let tc = c + dc;
    while (inBounds(tr, tc)) {
      if (state.terrain[tr][tc] === 'crater') break;
      const target = state.board[tr][tc];
      if (!target) {
        moves.push({ from: { r, c }, to: { r: tr, c: tc }, isCapture: false });
      } else {
        if (target.color === opp) {
          moves.push({ from: { r, c }, to: { r: tr, c: tc }, isCapture: true });
        }
        break;
      }
      tr += dr;
      tc += dc;
    }
  }

  return moves;
}

function applyRawMove(state: ChessMatchState, move: LegalMove): ChessMatchState {
  const next = cloneState(state);
  const moving = next.board[move.from.r][move.from.c];
  if (!moving) return next;

  const color = moving.color;
  const opp: Color = color === 'w' ? 'b' : 'w';

  next.board[move.from.r][move.from.c] = null;
  next.board[move.to.r][move.to.c] = move.promotion
    ? { color, kind: move.promotion }
    : { ...moving };

  // En passant capture
  if (move.isEnPassant) {
    next.board[move.from.r][move.to.c] = null;
  }

  // Castling rook shift
  if (move.isCastle === 'K') {
    const row = move.from.r;
    next.board[row][5] = next.board[row][7];
    next.board[row][7] = null;
  } else if (move.isCastle === 'Q') {
    const row = move.from.r;
    next.board[row][3] = next.board[row][0];
    next.board[row][0] = null;
  }

  // Update castling rights
  if (moving.kind === 'k') {
    if (color === 'w') {
      next.castling.wK = false;
      next.castling.wQ = false;
    } else {
      next.castling.bK = false;
      next.castling.bQ = false;
    }
  }
  if (moving.kind === 'r') {
    if (move.from.r === 7 && move.from.c === 0) next.castling.wQ = false;
    if (move.from.r === 7 && move.from.c === 7) next.castling.wK = false;
    if (move.from.r === 0 && move.from.c === 0) next.castling.bQ = false;
    if (move.from.r === 0 && move.from.c === 7) next.castling.bK = false;
  }
  if (move.to.r === 7 && move.to.c === 0) next.castling.wQ = false;
  if (move.to.r === 7 && move.to.c === 7) next.castling.wK = false;
  if (move.to.r === 0 && move.to.c === 0) next.castling.bQ = false;
  if (move.to.r === 0 && move.to.c === 7) next.castling.bK = false;

  // Update en passant target
  if (moving.kind === 'p' && Math.abs(move.to.r - move.from.r) === 2) {
    next.enPassantTarget = {
      r: (move.from.r + move.to.r) / 2,
      c: move.from.c,
    };
  } else {
    next.enPassantTarget = null;
  }

  next.lastMoveFrom = { ...move.from };
  next.lastMoveTo = { ...move.to };
  next.turn = opp;

  return next;
}

export function getLegalMovesForSquare(
  state: ChessMatchState,
  r: number,
  c: number
): LegalMove[] {
  const piece = state.board[r][c];
  if (!piece || piece.color !== state.turn) return [];
  if (piece.kind === 'charizard' || piece.kind === 'godzilla') return [];

  const pseudo = getPseudoMovesForSquare(state, r, c);
  return pseudo.filter((move) => {
    const sim = applyRawMove(state, move);
    const kingPos = findKing(sim.board, piece.color);
    if (!kingPos) return false;
    const opp: Color = piece.color === 'w' ? 'b' : 'w';
    return !isSquareAttacked(sim.board, sim.terrain, kingPos.r, kingPos.c, opp);
  });
}

export function getAllLegalMoves(state: ChessMatchState, color: Color): LegalMove[] {
  const savedTurn = state.turn;
  state.turn = color;
  const all: LegalMove[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = state.board[r][c];
      if (p && p.color === color) {
        all.push(...getLegalMovesForSquare(state, r, c));
      }
    }
  }
  state.turn = savedTurn;
  return all;
}

function formatSan(
  before: ChessMatchState,
  move: LegalMove,
  after: ChessMatchState,
  isCheck: boolean,
  isMate: boolean
): string {
  if (move.isCastle === 'K') return isMate ? 'O-O#' : isCheck ? 'O-O+' : 'O-O';
  if (move.isCastle === 'Q') return isMate ? 'O-O-O#' : isCheck ? 'O-O-O+' : 'O-O-O';

  const piece = before.board[move.from.r][move.from.c]!;
  const dest = coordToAlg(move.to.r, move.to.c);
  const cap = move.isCapture ? 'x' : '';
  const suffix = isMate ? '#' : isCheck ? '+' : '';

  if (piece.kind === 'p') {
    const prefix = move.isCapture ? `${FILES[move.from.c]}x` : '';
    const promo = move.promotion ? '=Q' : '';
    return `${prefix}${dest}${promo}${suffix}`;
  }

  const letter = piece.kind.toUpperCase();
  return `${letter}${cap}${dest}${suffix}`;
}

export function executeStandardMove(
  state: ChessMatchState,
  move: LegalMove
): { state: ChessMatchState; san: string; checkmateAgainstBlack: boolean } {
  const movingColor = state.turn;
  const opp: Color = movingColor === 'w' ? 'b' : 'w';
  const next = applyRawMove(state, move);

  const oppKing = findKing(next.board, opp);
  const kingCaptured = !oppKing;
  const inCheck = oppKing
    ? isSquareAttacked(next.board, next.terrain, oppKing.r, oppKing.c, movingColor)
    : false;
  const oppLegal = kingCaptured ? [] : getAllLegalMoves(next, opp);
  const isMate = inCheck && oppLegal.length === 0;
  const isStale = !kingCaptured && !inCheck && oppLegal.length === 0;

  next.inCheck = inCheck ? opp : null;

  const san = formatSan(state, move, next, inCheck, isMate || kingCaptured);

  if (movingColor === 'w') {
    next.moveLog.push({ moveNumber: next.fullMoveNumber, white: san });
  } else {
    next.blackMovesPlayed += 1;
    const lastEntry = next.moveLog[next.moveLog.length - 1];
    if (lastEntry && !lastEntry.black) {
      lastEntry.black = san;
    } else {
      next.moveLog.push({ moveNumber: next.fullMoveNumber, black: san });
    }
    next.fullMoveNumber += 1;
  }

  let checkmateAgainstBlack = false;
  if (kingCaptured) {
    next.winner = movingColor;
  } else if (isMate) {
    if (opp === 'b') {
      // White just checkmated Black! sduphy refuses to lose and pulls Exodia next!
      checkmateAgainstBlack = true;
    } else {
      next.winner = 'b';
    }
  } else if (isStale && opp === 'w') {
    next.drawReason = 'stalemate';
  }

  return { state: next, san, checkmateAgainstBlack };
}

function evaluateBoard(state: ChessMatchState): number {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = state.board[r][c];
      if (!p) continue;
      const base = PIECE_VALUES[p.kind];
      const posRow = p.color === 'b' ? r : 7 - r;
      const pos = p.kind === 'p' || p.kind === 'n' ? CENTER_BONUS[posRow][c] : 0;
      score += p.color === 'b' ? base + pos : -(base + pos);
    }
  }
  return score;
}

export function chooseNormalBlackMove(state: ChessMatchState): LegalMove | null {
  const legal = getAllLegalMoves(state, 'b');
  if (legal.length === 0) return null;

  let bestScore = -Infinity;
  let candidates: LegalMove[] = [];

  for (const bMove of legal) {
    const afterBlack = applyRawMove(state, bMove);
    const whiteReplies = getAllLegalMoves(afterBlack, 'w');
    let worstForBlack = Infinity;

    if (whiteReplies.length === 0) {
      const wKing = findKing(afterBlack.board, 'w');
      const wCheck = wKing
        ? isSquareAttacked(afterBlack.board, afterBlack.terrain, wKing.r, wKing.c, 'b')
        : false;
      worstForBlack = wCheck ? 99999 : 0;
    } else {
      for (const wMove of whiteReplies) {
        const afterWhite = applyRawMove(afterBlack, wMove);
        const evalScore = evaluateBoard(afterWhite);
        if (evalScore < worstForBlack) {
          worstForBlack = evalScore;
        }
      }
    }

    if (worstForBlack > bestScore) {
      bestScore = worstForBlack;
      candidates = [bMove];
    } else if (Math.abs(worstForBlack - bestScore) <= 8) {
      candidates.push(bMove);
    }
  }

  return candidates[Math.floor(Math.random() * candidates.length)] ?? legal[0];
}

function pickBestTargetCluster(
  board: (ChessPiece | null)[][],
  preferWhiteKingAvoid = true
): SquareCoord {
  let bestR = 4;
  let bestC = 4;
  let bestScore = -1;

  for (let r = 3; r <= 6; r++) {
    for (let c = 1; c <= 6; c++) {
      let score = 0;
      let containsKing = false;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const p = board[r + dr][c + dc];
          if (p && p.color === 'w') {
            if (p.kind === 'k') containsKing = true;
            else score += PIECE_VALUES[p.kind];
          }
        }
      }
      if (preferWhiteKingAvoid && containsKing) {
        score -= 5000;
      }
      if (score > bestScore) {
        bestScore = score;
        bestR = r;
        bestC = c;
      }
    }
  }
  return { r: bestR, c: bestC };
}

export function executeAnarchyBlackTurn(
  state: ChessMatchState,
  forceExodia = false
): { state: ChessMatchState; event: AnarchyEvent } {
  const next = cloneState(state);
  next.anarchyActive = true;
  next.blackMovesPlayed += 1;

  // Determine which BS move to pull
  let kind: AnarchyMoveKind;
  if (forceExodia || next.anarchyQueue.length === 0) {
    kind = 'exodia';
  } else {
    kind = next.anarchyQueue.shift()!;
  }

  if (!next.usedAnarchy.includes(kind)) {
    next.usedAnarchy.push(kind);
  }

  const targets: SquareCoord[] = [];
  const beamCoords: SquareCoord[] = [];
  let origin: SquareCoord = { r: 2, c: 4 };
  let notation = '';

  if (kind === 'pokemon') {
    // Spawn Charizard on rank 2 or 3 and incinerate a file of White pieces (sparing King)
    const spawnRow = 2;
    let bestCol = 4;
    let bestColScore = -1;
    for (let c = 1; c <= 6; c++) {
      let colScore = 0;
      for (let r = 3; r < 8; r++) {
        const p = next.board[r][c];
        if (p && p.color === 'w' && p.kind !== 'k') {
          colScore += PIECE_VALUES[p.kind];
        }
      }
      if (colScore > bestColScore) {
        bestColScore = colScore;
        bestCol = c;
      }
    }
    origin = { r: spawnRow, c: bestCol };
    next.board[spawnRow][bestCol] = { color: 'b', kind: 'charizard' };
    next.terrain[spawnRow][bestCol] = 'scorched';

    for (let r = spawnRow + 1; r < 8; r++) {
      beamCoords.push({ r, c: bestCol });
      next.terrain[r][bestCol] = 'scorched';
      const victim = next.board[r][bestCol];
      if (victim && victim.color === 'w' && victim.kind !== 'k') {
        next.board[r][bestCol] = null;
        targets.push({ r, c: bestCol });
      }
    }
    notation = `CHARIZARD->${coordToAlg(spawnRow, bestCol)}!!`;
  } else if (kind === 'nuke') {
    // Tactical 3x3 ICBM crater
    const center = pickBestTargetCluster(next.board, true);
    origin = center;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = center.r + dr;
        const nc = center.c + dc;
        if (!inBounds(nr, nc)) continue;
        const victim = next.board[nr][nc];
        if (victim && victim.kind === 'k' && victim.color === 'w') {
          // Knock White King safely 1 tile away instead of instant-ending on nuke unless no choice
          next.terrain[nr][nc] = 'scorched';
          continue;
        }
        if (victim && victim.kind === 'k' && victim.color === 'b') continue;
        if (victim) targets.push({ r: nr, c: nc });
        next.board[nr][nc] = null;
        next.terrain[nr][nc] = dr === 0 && dc === 0 ? 'crater' : Math.abs(dr) + Math.abs(dc) === 1 ? 'crater' : 'scorched';
      }
    }
    notation = `ICBM@${coordToAlg(center.r, center.c)}!!`;
  } else if (kind === 'godzilla') {
    // Kaiju stomp on flank/center + Atomic Breath down the file
    const spawnCol = Math.random() < 0.5 ? 2 : 5;
    const spawnRow = 3;
    origin = { r: spawnRow, c: spawnCol };
    // Stomp 2x2 footprint
    for (let dr = 0; dr <= 1; dr++) {
      for (let dc = 0; dc <= 1; dc++) {
        const gr = spawnRow + dr;
        const gc = spawnCol + dc;
        if (!inBounds(gr, gc)) continue;
        const victim = next.board[gr][gc];
        if (victim && victim.kind === 'k') continue;
        if (victim && victim.color === 'w') targets.push({ r: gr, c: gc });
        next.board[gr][gc] = null;
        next.terrain[gr][gc] = 'scorched';
      }
    }
    next.board[spawnRow][spawnCol] = { color: 'b', kind: 'godzilla' };

    for (let r = spawnRow + 1; r < 8; r++) {
      beamCoords.push({ r, c: spawnCol });
      const victim = next.board[r][spawnCol];
      if (victim && victim.color === 'w' && victim.kind !== 'k') {
        next.board[r][spawnCol] = null;
        targets.push({ r, c: spawnCol });
      }
    }
    notation = `GODZILLA@${coordToAlg(spawnRow, spawnCol)}!!`;
  } else if (kind === 'anime') {
    // Domain Expansion: Infinite Void — banish up to 3 strongest non-King White pieces
    origin = { r: 4, c: 3 };
    const whiteTargets: { r: number; c: number; val: number }[] = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        next.terrain[r][c] = next.terrain[r][c] === 'crater' ? 'crater' : 'domain';
        const p = next.board[r][c];
        if (p && p.color === 'w' && p.kind !== 'k') {
          whiteTargets.push({ r, c, val: PIECE_VALUES[p.kind] });
        }
      }
    }
    whiteTargets.sort((a, b) => b.val - a.val);
    for (const wt of whiteTargets.slice(0, 3)) {
      next.board[wt.r][wt.c] = null;
      targets.push({ r: wt.r, c: wt.c });
    }
    notation = 'INFINITE_VOID!!';
  } else {
    // EXODIA OBLITERATE: vaporize every remaining White piece including the King
    origin = { r: 0, c: 4 };
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = next.board[r][c];
        if (p && p.color === 'w') {
          targets.push({ r, c });
          next.board[r][c] = null;
        }
      }
    }
    next.winner = 'b';
    notation = 'EXODIA_OBLITERATE#';
  }

  // Record in move log
  const lastEntry = next.moveLog[next.moveLog.length - 1];
  if (lastEntry && !lastEntry.black) {
    lastEntry.black = notation;
    lastEntry.blackIsAnarchy = true;
  } else {
    next.moveLog.push({
      moveNumber: next.fullMoveNumber,
      black: notation,
      blackIsAnarchy: true,
    });
  }
  next.fullMoveNumber += 1;
  next.lastMoveFrom = null;
  next.lastMoveTo = { ...origin };
  next.enPassantTarget = null;
  next.turn = 'w';

  // Verify if White still has a King and legal moves
  const wKing = findKing(next.board, 'w');
  if (!wKing) {
    next.winner = 'b';
    next.inCheck = null;
  } else {
    const wInCheck = isSquareAttacked(next.board, next.terrain, wKing.r, wKing.c, 'b');
    next.inCheck = wInCheck ? 'w' : null;
    const wLegal = getAllLegalMoves(next, 'w');
    if (wLegal.length === 0) {
      next.winner = 'b';
    }
  }

  return {
    state: next,
    event: {
      kind,
      notation,
      origin,
      targets,
      beamCoords,
      emergencyCounter: forceExodia,
    },
  };
}
