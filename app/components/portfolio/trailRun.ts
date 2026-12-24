/** Rules of the duck trail run, kept apart from the drawing so they can be tested. Units: pixels and seconds. */
export const stage = { width: 800, height: 300, ground: 244 };
export const duckBox = { x: 96, width: 38, height: 52 };
const gravity = 2300, jump = 780, shortHop = 560, startSpeed = 270, topSpeed = 560;

export type Obstacle = { x: number; width: number; height: number; kind: "log" | "rock" | "stump" };
export type Run = { y: number; velocity: number; speed: number; distance: number; obstacles: Obstacle[]; next: number; over: boolean };

export const newRun = (): Run => ({ y: 0, velocity: 0, speed: startSpeed, distance: 0, obstacles: [], next: 620, over: false });
export const metres = (run: Run) => Math.floor(run.distance / 40);
export const airTime = (2 * jump) / gravity;

export function hop(run: Run) {
  if (run.y === 0 && !run.over) run.velocity = jump;
}
/** Letting go early makes a shorter hop; even the quickest tap still clears the tallest stump. */
export function release(run: Run) {
  if (run.velocity > shortHop) run.velocity = shortHop;
}

export function step(run: Run, dt: number, random: () => number) {
  if (run.over) return;
  run.speed = Math.min(topSpeed, startSpeed + run.distance / 70);
  const travel = run.speed * dt;
  run.distance += travel;
  if (run.velocity || run.y) {
    run.y += run.velocity * dt - (gravity * dt * dt) / 2;
    run.velocity -= gravity * dt;
    if (run.y <= 0) { run.y = 0; run.velocity = 0; }
  }
  run.next -= travel;
  if (run.next <= 0) {
    const kind = (["log", "rock", "stump"] as const)[Math.floor(random() * 3)];
    const size = kind === "log" ? [46, 22] : kind === "rock" ? [30, 26] : [26, 38];
    run.obstacles.push({ x: stage.width + 20, width: size[0], height: size[1], kind });
    // Always leaves room to land, look and jump again, however fast the duck is going.
    run.next = run.speed * (airTime + 0.42 + random() * 0.9);
  }
  for (const obstacle of run.obstacles) obstacle.x -= travel;
  run.obstacles = run.obstacles.filter(obstacle => obstacle.x + obstacle.width > -20);
  // A few pixels of mercy on every side: clipping a leaf should not end a run.
  run.over = run.obstacles.some(o => o.x + 5 < duckBox.x + duckBox.width && o.x + o.width - 5 > duckBox.x && run.y < o.height - 5);
}
