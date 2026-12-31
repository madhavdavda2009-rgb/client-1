import { productById } from './catalog';

// Exact quadratic Bézier helper so every bead, bell, and balloon string attaches flush to the cord.
const quad = (x0: number, y0: number, cx: number, cy: number, x2: number, y2: number, t: number) => {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x2,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y2,
  };
};

// Christmas-only Toyon foil balloons hanging across the doorway (picked for crisp contrast against #e7473c red).
const TORAN_BALLOONS: { id: string; fallback: string; xPct: number; drop: number; tilt: number }[] = [
  { id: 'christmas-01-decorated-tree', fallback: '/assets/catalog/christmas/christmas-01-decorated-tree-thumb.webp', xPct: 10, drop: 26, tilt: -5 },
  { id: 'christmas-06-bells-with-holly', fallback: '/assets/catalog/christmas/christmas-06-bells-with-holly-thumb.webp', xPct: 26, drop: 18, tilt: 4 },
  { id: 'christmas-04-snowman', fallback: '/assets/catalog/christmas/christmas-04-snowman-thumb.webp', xPct: 42, drop: 28, tilt: -4 },
  { id: 'christmas-07-candy-cane', fallback: '/assets/catalog/christmas/christmas-07-candy-cane-thumb.webp', xPct: 58, drop: 20, tilt: 5 },
  { id: 'christmas-08-santa-with-gift-sack', fallback: '/assets/catalog/christmas/christmas-08-santa-with-gift-sack-thumb.webp', xPct: 74, drop: 28, tilt: -4 },
  { id: 'christmas-03-red-gift-box', fallback: '/assets/catalog/christmas/christmas-03-red-gift-box-thumb.webp', xPct: 90, drop: 20, tilt: 5 },
];

export default function MenuToran() {
  const scallops = [0, 92, 184, 276, 368];
  const peaks = [0, 92, 184, 276, 368, 460];

  return (
    <div className="menu-toran" aria-hidden="true">
      {/* Top brass-gold doorway cord, mathematically aligned pearl scallops, marigold rosettes, and bells */}
      <svg className="menu-toran-cord" viewBox="0 0 460 76" preserveAspectRatio="xMidYMin slice" fill="none">
        <rect x="-2" y="0" width="464" height="6" fill="#f2b705" />
        <rect x="-2" y="6" width="464" height="2" fill="#8c6406" />

        {scallops.map((sx, idx) => {
          const x0 = sx;
          const y0 = 12;
          const cx = sx + 46;
          const cy = 54;
          const x2 = sx + 92;
          const y2 = 12;
          const bottom = quad(x0, y0, cx, cy, x2, y2, 0.5);

          return (
            <g key={`scallop-${sx}`} className="toran-arch" style={{ animationDelay: `${idx * -0.55}s` }}>
              {/* Twine shadow + bright gold garland cord */}
              <path d={`M${x0} ${y0 + 1} Q${cx} ${cy + 1} ${x2} ${y2 + 1}`} stroke="#8c6406" strokeWidth="3.2" strokeLinecap="round" />
              <path d={`M${x0} ${y0} Q${cx} ${cy} ${x2} ${y2}`} stroke="#ffd452" strokeWidth="2.2" strokeLinecap="round" />

              {/* Pearl beads mathematically seated directly ON the cord */}
              {[0.2, 0.35, 0.65, 0.8].map((t) => {
                const pt = quad(x0, y0, cx, cy, x2, y2, t);
                return <circle key={t} cx={pt.x} cy={pt.y} r="2.7" fill="#fff2c2" stroke="#8c6406" strokeWidth="0.9" />;
              })}

              {/* Small brass bell tied directly onto the bottom midpoint of the cord */}
              <g transform={`translate(${bottom.x} ${bottom.y})`}>
                <line x1="0" y1="0" x2="0" y2="11" stroke="#ffe17d" strokeWidth="1.6" />
                <circle cx="0" cy="11" r="2" fill="#f58c1f" stroke="#8c4e00" strokeWidth="0.8" />
                <path d="M-4.5 18 C-4.5 12 4.5 12 4.5 18 L6.2 21.5 L-6.2 21.5 Z" fill="#ffd452" stroke="#8c6406" strokeWidth="1" />
                <circle cx="0" cy="23.2" r="1.9" fill="#f58c1f" />
              </g>
            </g>
          );
        })}

        {/* Layered saffron & gold marigold rosettes pinning every scallop peak */}
        {peaks.map((px, i) => (
          <g key={`flower-${px}`} transform={`translate(${px} 12)`}>
            <circle cx="0" cy="0" r="11" fill={i % 2 === 0 ? '#f2b705' : '#f58c1f'} stroke="#8c4e00" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="7.2" fill={i % 2 === 0 ? '#f58c1f' : '#ffd452'} />
            <circle cx="0" cy="0" r="3.6" fill="#fff2c2" />
            <circle cx="0" cy="0" r="1.5" fill="#b85600" />
          </g>
        ))}
      </svg>

      {/* Christmas foil balloons hung evenly from the doorway cord */}
      <div className="menu-toran-balloons">
        {TORAN_BALLOONS.map((item, i) => {
          const src = productById[item.id]?.thumb || item.fallback;
          return (
            <span
              key={item.id}
              className="toran-balloon"
              style={{
                left: `${item.xPct}%`,
                '--toran-drop': `${item.drop}px`,
                '--toran-tilt': `${item.tilt}deg`,
                animationDelay: `${i * -0.45}s`,
              } as React.CSSProperties}
            >
              <svg className="toran-ribbon" viewBox="0 0 12 36" fill="none" style={{ height: `${item.drop}px` }}>
                <path d="M6 0 C9 10 3 22 6 36" stroke="#ffe17d" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="6" cy="34" r="1.8" fill="#f2b705" stroke="#8c6406" strokeWidth="0.7" />
              </svg>
              <img src={src} alt="" width="56" height="56" decoding="async" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
