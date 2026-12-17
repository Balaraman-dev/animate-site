import { memo, useId } from 'react';

// Drop real cutouts into src/assets/bouquets/bouquet-01.png … bouquet-06.png and they replace the SVG art.
const PHOTOS = import.meta.glob('./assets/bouquets/bouquet-0*.png', { eager: true, query: '?url', import: 'default' });

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const to = amt < 0 ? 0 : 255, t = Math.abs(amt);
  const mix = (c) => Math.round(c + (to - c) * t);
  return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}

const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// Layered ranunculus/dahlia head: rings of petals that tighten and darken toward the centre.
export function Rosette({ s, c, rings = 4 }) {
  const out = [];
  for (let j = 0; j < rings; j++) {
    const t = j / rings;
    const n = Math.max(5, Math.round(13 - t * 8));
    for (let k = 0; k < n; k++) {
      out.push(
        <ellipse key={`${j}-${k}`} cx={0} cy={-(0.6 * (1 - t) + 0.07) * s} rx={0.4 * (1 - t * 0.5) * s} ry={0.3 * (1 - t * 0.45) * s}
          fill={shade(c, -t * 0.38 + (j === 0 ? 0.06 : 0))} stroke={shade(c, -0.45)} strokeOpacity=".35" strokeWidth=".6"
          transform={`rotate(${(k * 360) / n + j * 17})`} />,
      );
    }
  }
  out.push(<circle key="c" r={s * 0.1} fill={shade(c, -0.5)} />);
  return <>{out}</>;
}

function Cup({ s, c, center, n = 6, wide = 0.34 }) {
  return (
    <>
      {Array.from({ length: n }, (_, k) => (
        <ellipse key={k} cy={-0.4 * s} rx={wide * s} ry={0.46 * s} fill={c} stroke={shade(c, -0.3)} strokeOpacity=".4" strokeWidth=".7"
          transform={`rotate(${(k * 360) / n})`} />
      ))}
      <circle r={0.3 * s} fill={shade(c, 0.12)} opacity=".5" />
      {Array.from({ length: 12 }, (_, k) => (
        <circle key={`d${k}`} r={0.035 * s} fill={center} cx={Math.cos(k * 0.52) * 0.23 * s} cy={Math.sin(k * 0.52) * 0.23 * s} />
      ))}
      <circle r={0.15 * s} fill={center} />
    </>
  );
}

function Hydrangea({ s, c, r }) {
  const spots = [...Array.from({ length: 9 }, (_, k) => [0.55, k * 0.7]), ...Array.from({ length: 4 }, (_, k) => [0.24, k * 1.57 + 0.4]), [0, 0]];
  return spots.map(([d, a], k) => {
    const col = shade(c, (r() - 0.5) * 0.3);
    return (
      <g key={k} transform={`translate(${Math.cos(a) * d * s} ${Math.sin(a) * d * s}) rotate(${a * 57})`}>
        {[0, 90, 180, 270].map((deg) => <ellipse key={deg} cy={-0.12 * s} rx={0.11 * s} ry={0.14 * s} fill={col} stroke={shade(c, -0.3)} strokeOpacity=".3" strokeWidth=".5" transform={`rotate(${deg})`} />)}
        <circle r={0.03 * s} fill={shade(c, -0.4)} />
      </g>
    );
  });
}

function Flower({ style, s, c, center, r }) {
  if (style === 'rosette') return <Rosette s={s} c={c} />;
  if (style === 'poppy') return <Cup s={s} c={c} center={center} n={5} wide={0.42} />;
  if (style === 'hydrangea') return <Hydrangea s={s * 1.15} c={c} r={r} />;
  return <Cup s={s} c={c} center={center} />;
}

export const BouquetArt = memo(function BouquetArt({ b, seed, label, className }) {
  const id = useId().replace(/:/g, '');
  const r = rng(seed * 9301 + 49297);
  const N = 21;
  const heads = Array.from({ length: N }, (_, k) => {
    const a = k * 2.39996, d = Math.sqrt((k + 0.5) / N);
    return {
      x: 200 + Math.cos(a) * d * 138, y: 176 + Math.sin(a) * d * 102,
      s: 46 * (0.85 + r() * 0.3), c: b.colors[Math.floor(r() * b.colors.length)],
      style: b.styles[k % b.styles.length], rot: r() * 360,
    };
  }).sort((p, q) => p.y - q.y);
  const leaves = Array.from({ length: 11 }, (_, k) => {
    const a = Math.PI * (1.05 + (k / 10) * 0.9) + (r() - 0.5) * 0.2;
    return { x: 200 + Math.cos(a) * 150, y: 185 + Math.sin(a) * 118, rot: (a * 180) / Math.PI + 90 };
  });

  return (
    <svg viewBox="0 0 400 620" className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`pf${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={shade(b.paper, -0.1)} />
          <stop offset=".45" stopColor={b.paper} />
          <stop offset="1" stopColor={shade(b.paper, -0.16)} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <path key={k} d={`M${188 + k * 5} 470 Q${190 + k * 3} 540 ${176 + k * 9} 615`} stroke={shade(b.leaf, -0.1 + k * 0.03)} strokeWidth="4.5" fill="none" />
      ))}
      <path d="M28 175 Q60 36 200 26 Q340 36 372 175 L236 505 L164 505 Z" fill={shade(b.paper, -0.12)} />
      {leaves.map((l, k) => <ellipse key={k} cx={l.x} cy={l.y} rx="13" ry="34" fill={shade(b.leaf, (k % 3) * 0.08)} transform={`rotate(${l.rot} ${l.x} ${l.y})`} />)}
      {heads.map((h, k) => (
        <g key={k} transform={`translate(${h.x} ${h.y}) scale(1 .86) rotate(${h.rot})`}>
          <Flower style={h.style} s={h.s} c={h.c} center={b.center} r={r} />
        </g>
      ))}
      <path d="M46 232 Q120 334 200 320 Q290 326 356 222 L236 510 L164 510 Z" fill={`url(#pf${id})`} />
      <path d="M118 300 L182 500 M292 292 L222 500" stroke={shade(b.paper, -0.25)} strokeOpacity=".45" fill="none" />
      <path d="M168 474 Q200 486 232 474 L234 492 Q200 504 166 492 Z" fill={b.ribbon} />
      <g transform="translate(200 486)" fill={b.ribbon}>
        <path d="M0 0 C-30 -42 -82 -24 -68 8 C-58 28 -22 14 0 0Z" />
        <path d="M0 0 C30 -42 82 -24 68 8 C58 28 22 14 0 0Z" />
        <path d="M-4 2 C-14 40 -28 80 -38 122 L-24 114 L-14 128 C-8 84 -2 44 4 4Z" fill={shade(b.ribbon, -0.08)} />
        <path d="M4 2 C12 38 30 72 42 110 L28 106 L22 122 C14 80 6 44 -2 4Z" fill={shade(b.ribbon, -0.12)} />
        <ellipse rx="11" ry="9" fill={shade(b.ribbon, -0.2)} />
      </g>
    </svg>
  );
});

export function Bouquet({ letter, index, className }) {
  const photo = PHOTOS[`./assets/bouquets/bouquet-0${index + 1}.png`];
  const label = `${letter.title} bouquet: ${letter.flowers}`;
  return photo
    ? <img src={photo} alt={label} className={`${className} object-contain`} draggable="false" />
    : <BouquetArt b={letter.bouquet} seed={index + 3} label={label} className={className} />;
}
