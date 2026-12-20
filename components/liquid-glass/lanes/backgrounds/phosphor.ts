import { bound } from "./scene";

type Stream = { y: number; rate: number; letters: string[]; next: number };
type Input = { size: number; color: string; head: string; background: string; charset: string; speed: number; decay: number };
type Pointer = { col: number; row: number } | null;

export function makePhosphor() {
  let streams: Stream[] = [], height = 0, width = 0;
  let time = 0, initialized = false, lastCharset = "";
  let chars: string[] = [];
  function draw(ctx: CanvasRenderingContext2D, w: number, h: number, params: Input, dt: number, cursor: Pointer, reset = false) {
    const { size, color, head, background, charset, speed, decay } = params;
    if (!chars.length || lastCharset !== charset) chars = Array.from(charset || "01");
    const letter = () => chars[Math.floor(Math.random() * chars.length)];
    const rows = Math.ceil(h / size), count = Math.ceil(w / size);
    if (!initialized || height !== rows || width !== count || lastCharset !== charset) {
      height = rows; width = count; lastCharset = charset; initialized = true;
      streams = Array.from({ length: count }, () => ({
        y: Math.random() * (rows + 7) - 3, rate: Math.random() * .7 + .6,
        letters: Array.from({ length: 8 + Math.floor(Math.random() * 18) }, letter), next: 0,
      }));
    }
    time += dt;
    ctx.globalAlpha = 1; ctx.fillStyle = background; ctx.fillRect(0, 0, w, h);
    ctx.font = `${size}px "Courier New",monospace`; ctx.textBaseline = "top";
    for (let col = 0; col < streams.length; col++) {
      const s = streams[col], near = cursor !== null && Math.abs(cursor.col - col) <= 2;
      if (reset) s.y = -Math.random() * 4;
      s.y += dt * speed * s.rate * (near ? 2.2 : 1) * 22;
      if (s.y - s.letters.length > rows) s.y = -Math.random() * 8;
      if (dt && s.next <= time) { s.letters[Math.floor(Math.random() * s.letters.length)] = letter(); s.next = time + .04 + Math.random() * .12; }
      const row = Math.floor(s.y);
      for (let j = s.letters.length - 1; j >= 0; j--) {
        const y = row - j;
        if (y < 0 || y >= rows) continue;
        ctx.fillStyle = j ? color : head;
        ctx.globalAlpha = j ? bound((1 - j / s.letters.length) ** Math.max(.4, decay * 14) + (near && Math.abs(cursor!.row - y) <= 3 ? .28 : 0), .05, 1) : .96;
        if (!j) { ctx.shadowBlur = 5; ctx.shadowColor = head; }
        ctx.fillText(s.letters[j], col * size, y * size);
        if (!j) ctx.shadowBlur = 0;
      }
    }
    ctx.globalAlpha = 1;
  }
  return draw;
}
