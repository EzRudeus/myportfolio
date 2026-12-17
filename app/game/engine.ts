export const cols = 24;
export const rows = 16;
export const steps = { up: -cols, right: 1, down: cols, left: -1 };
export type Direction = keyof typeof steps;
export type Game = {
  body: number[];
  direction: Direction;
  food: number;
  score: number;
  phase: "ready" | "running" | "paused" | "over" | "won";
};

export function initial(): Game {
  return {
    body: [8, 7, 6, 5, 4].map(x => 8 * cols + x),
    direction: "right",
    food: 8 * cols + 15,
    score: 0,
    phase: "ready",
  };
}

export function bonus(game: Game) {
  return game.body.length % 5 === 4;
}

export function advance(game: Game, direction: Direction, random: number): Game {
  if (game.phase !== "running") return game;
  const head = game.body[0];
  const next = head + steps[direction];
  const eating = next === game.food;
  // The tail moves away on the same tick unless the snake grows.
  const rest = eating ? game.body : game.body.slice(0, -1);
  const crossesEdge = Math.abs(next % cols - head % cols) > 1;
  if (next < 0 || next >= cols * rows || crossesEdge || rest.includes(next)) {
    return { ...game, phase: "over" };
  }
  const body = [next, ...rest];
  if (!eating) return { ...game, body, direction };
  const score = game.score + (bonus(game) ? 30 : 10);
  const occupied = new Set(body);
  const empty = Array.from({length: cols * rows}, (_, i) => i).filter(i => !occupied.has(i));
  return {
    body, score, direction,
    food: empty[Math.floor(random * empty.length)] ?? -1,
    phase: empty.length ? "running" : "won",
  };
}
