// شانه‌ی عسل به‌صورت SVG؛ جایگزین موقت برای عکس واقعی.
const R = 3;
const S = 34;
const tones = ["#f7c04a", "#eeae2b", "#e29a14", "#f3bb3e", "#d98a07", "#f9d067"];

export default function Honeycomb({ className = "" }: { className?: string }) {
  const cells: { x: number; y: number; c: string }[] = [];
  let k = 0;
  for (let q = -R; q <= R; q++) {
    for (let r = Math.max(-R, -q - R); r <= Math.min(R, -q + R); r++) {
      const x = S * Math.sqrt(3) * (q + r / 2);
      const y = S * 1.5 * r;
      cells.push({ x, y, c: tones[Math.abs(k++ * 7 + q * 3 + r) % tones.length] });
    }
  }
  const hex = (x: number, y: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i - 30);
      return `${(x + (S - 2.5) * Math.cos(a)).toFixed(1)},${(y + (S - 2.5) * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  return (
    <svg viewBox="-230 -215 460 430" className={className} aria-hidden>
      {cells.map((c, i) => (
        <polygon key={i} points={hex(c.x, c.y)} fill={c.c} stroke="#fbf4e4" strokeWidth="3" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
