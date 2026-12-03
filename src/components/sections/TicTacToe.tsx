"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Mark = "X" | "O";
type Cell = Mark | null;
type Level = "easy" | "hard";

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

const EMPTY: Cell[] = Array(9).fill(null);
const BOT_DELAY_MS = 420;

function winnerOf(board: Cell[]): { mark: Mark; line: readonly number[] } | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return { mark: board[a], line };
  }
  return null;
}

const free = (board: Cell[]) => board.flatMap((c, i) => (c ? [] : [i]));

/** Minimax score from O's (the bot's) point of view; prefers faster wins. */
function minimax(board: Cell[], turn: Mark, depth: number): number {
  const w = winnerOf(board);
  if (w) return w.mark === "O" ? 10 - depth : depth - 10;
  const moves = free(board);
  if (moves.length === 0) return 0;
  const scores = moves.map((i) => {
    const next = board.slice();
    next[i] = turn;
    return minimax(next, turn === "O" ? "X" : "O", depth + 1);
  });
  return turn === "O" ? Math.max(...scores) : Math.min(...scores);
}

function botMove(board: Cell[], level: Level): number {
  const moves = free(board);
  // Easy mode plays a random move 60% of the time, so it can be beaten.
  if (level === "easy" && Math.random() < 0.6) return moves[Math.floor(Math.random() * moves.length)];
  let best = moves[0];
  let bestScore = -Infinity;
  for (const i of moves) {
    const next = board.slice();
    next[i] = "O";
    const score = minimax(next, "X", 1);
    if (score > bestScore) [best, bestScore] = [i, score];
  }
  return best;
}

const cellName = (i: number) => `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`;

/** Tiny tic-tac-toe: you are X, the bot is O. */
export function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(EMPTY);
  const [botThinking, setBotThinking] = useState(false);
  const [level, setLevel] = useState<Level>("hard");
  const [score, setScore] = useState({ you: 0, draw: 0, bot: 0 });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => clearTimeout(timer.current ?? undefined), []);

  const result = winnerOf(board);
  const draw = !result && free(board).length === 0;
  const over = Boolean(result) || draw;

  const tally = (b: Cell[]) => {
    const w = winnerOf(b);
    if (w) setScore((s) => (w.mark === "X" ? { ...s, you: s.you + 1 } : { ...s, bot: s.bot + 1 }));
    else if (free(b).length === 0) setScore((s) => ({ ...s, draw: s.draw + 1 }));
  };

  const play = (i: number) => {
    if (board[i] || over || botThinking) return;
    const afterYou = board.slice();
    afterYou[i] = "X";
    setBoard(afterYou);
    if (winnerOf(afterYou) || free(afterYou).length === 0) return tally(afterYou);

    setBotThinking(true);
    timer.current = setTimeout(() => {
      const afterBot = afterYou.slice();
      afterBot[botMove(afterYou, level)] = "O";
      setBoard(afterBot);
      setBotThinking(false);
      tally(afterBot);
    }, BOT_DELAY_MS);
  };

  const reset = () => {
    clearTimeout(timer.current ?? undefined);
    setBotThinking(false);
    setBoard(EMPTY);
  };

  const status = result
    ? result.mark === "X"
      ? "You win! Nicely played."
      : "I win this one. Rematch?"
    : draw
      ? "Draw — well defended."
      : botThinking
        ? "Thinking…"
        : "Your move — you're X.";

  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-panel/50 p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-fg-3">~/bharat/tic-tac-toe</p>
        <div
          role="group"
          aria-label="Difficulty"
          className="flex rounded-full border border-line-2 p-0.5 font-mono text-[11px]"
        >
          {(["easy", "hard"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={level === l}
              onClick={() => {
                setLevel(l);
                reset();
              }}
              className={cn(
                "rounded-full px-3 py-1 capitalize transition-colors",
                level === l ? "bg-signal text-ink" : "text-fg-2 hover:text-fg",
              )}
            >
              {l === "hard" ? "Unbeatable" : "Easy"}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="mt-4 min-h-6 text-sm text-fg">
        {status}
      </p>

      <div
        role="group"
        aria-label="Tic-tac-toe board"
        className="mx-auto mt-4 grid w-full max-w-[18rem] grid-cols-3 gap-2"
      >
        {board.map((cell, i) => {
          const winning = result?.line.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => play(i)}
              disabled={Boolean(cell) || over || botThinking}
              aria-label={`${cellName(i)}, ${cell ?? "empty"}`}
              className={cn(
                "grid aspect-square place-items-center rounded-xl border font-mono text-4xl transition-colors",
                winning ? "border-signal bg-signal/15" : "border-line-2 bg-ink/70",
                !cell && !over && !botThinking && "cursor-pointer hover:border-signal/50 hover:bg-signal/5",
                "disabled:cursor-default",
              )}
            >
              {cell && (
                <span
                  aria-hidden
                  className={cn(
                    "animate-[pop_0.35s_var(--ease-out-expo)_both]",
                    cell === "X" ? "text-signal" : "text-cyan",
                  )}
                >
                  {cell}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <dl className="flex gap-4 font-mono text-xs">
          {(
            [
              ["You", score.you, "text-signal"],
              ["Draws", score.draw, "text-fg-2"],
              ["Me", score.bot, "text-cyan"],
            ] as const
          ).map(([label, n, color]) => (
            <div key={label} className="flex gap-1.5">
              <dt className="text-fg-3">{label}</dt>
              <dd className={cn("tabular-nums", color)}>{n}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-3 py-1.5 font-mono text-xs text-fg-2 transition-colors hover:border-signal/50 hover:text-fg"
        >
          <RotateCcw size={12} aria-hidden />
          {over ? "Play again" : "Restart"}
        </button>
      </div>
    </div>
  );
}
