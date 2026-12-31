import { productById } from './catalog';

const FLAG_COLORS = ['#f2b705', '#00a6ce', '#e7473c', '#019e42', '#fffdf8'];

// Exact quadratic Bézier evaluator so every pennant sits flush along its catenary cord with zero gaps.
const quad = (x0: number, y0: number, cx: number, cy: number, x2: number, y2: number, t: number) => {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x2,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y2,
  };
};

// Christmas-only Toyon foil balloons for all side-margin party-wall decorations.
type MarginBalloon = {
  id: string;
  fallback: string;
  side: 'left' | 'right';
  top: string;
  drop: number;
  tilt: number;
  size: number;
};

const MARGIN_BALLOONS: MarginBalloon[] = [
  { id: 'christmas-01-decorated-tree', fallback: '/assets/catalog/christmas/christmas-01-decorated-tree-thumb.webp', side: 'left', top: '9%', drop: 44, tilt: -6, size: 68 },
  { id: 'christmas-08-santa-with-gift-sack', fallback: '/assets/catalog/christmas/christmas-08-santa-with-gift-sack-thumb.webp', side: 'right', top: '12%', drop: 50, tilt: 6, size: 68 },
  { id: 'christmas-04-snowman', fallback: '/assets/catalog/christmas/christmas-04-snowman-thumb.webp', side: 'left', top: '46%', drop: 40, tilt: 5, size: 64 },
  { id: 'christmas-06-bells-with-holly', fallback: '/assets/catalog/christmas/christmas-06-bells-with-holly-thumb.webp', side: 'right', top: '50%', drop: 42, tilt: -6, size: 64 },
  { id: 'christmas-07-candy-cane', fallback: '/assets/catalog/christmas/christmas-07-candy-cane-thumb.webp', side: 'left', top: '79%', drop: 38, tilt: -5, size: 60 },
  { id: 'christmas-03-red-gift-box', fallback: '/assets/catalog/christmas/christmas-03-red-gift-box-thumb.webp', side: 'right', top: '81%', drop: 38, tilt: 5, size: 60 },
];

// Accurate double-scallop paper bunting with exact Bézier-aligned flags, folded top cuffs, and paper-crease shading.
export function BuntingDivider({ compact = false }: { compact?: boolean }) {
  const perHalf = compact ? 9 : 12;
  const flagDepth = compact ? 22 : 28;
  const spans = [
    { x0: 0, y0: 7, cx: 300, cy: 31, x2: 600, y2: 7 },
    { x0: 600, y0: 7, cx: 900, cy: 31, x2: 1200, y2: 7 },
  ];

  return (
    <div className={`wall-bunting${compact ? ' is-compact' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1200 58" preserveAspectRatio="xMidYMin slice" fill="none">
        {spans.map((s, si) => (
          <g key={si}>
            {Array.from({ length: perHalf }).map((_, i) => {
              const t1 = (i + 0.08) / perHalf;
              const t2 = (i + 0.92) / perHalf;
              const tm = (t1 + t2) / 2;
              const p1 = quad(s.x0, s.y0, s.cx, s.cy, s.x2, s.y2, t1);
              const p2 = quad(s.x0, s.y0, s.cx, s.cy, s.x2, s.y2, t2);
              const pm = quad(s.x0, s.y0, s.cx, s.cy, s.x2, s.y2, tm);
              const tipX = pm.x;
              const tipY = pm.y + flagDepth;
              const color = FLAG_COLORS[(si * perHalf + i) % FLAG_COLORS.length];

              return (
                <g key={i}>
                  {/* Main folded cardstock flag */}
                  <polygon
                    points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${tipX},${tipY}`}
                    fill={color}
                    stroke="#13263a40"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                  {/* Subtle right-half fold shadow for dimensional paper realism */}
                  <polygon
                    points={`${pm.x},${pm.y} ${p2.x},${p2.y} ${tipX},${tipY}`}
                    fill="#00000014"
                  />
                  {/* Stitched cream top binding cuff wrapping the cord */}
                  <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#fffdf8cc" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              );
            })}
            {/* Continuous hanging twine cord drawn edge-to-edge right through the cuffs */}
            <path d={`M${si === 0 ? -4 : s.x0} ${s.y0 + 0.8} Q${s.cx} ${s.cy + 0.8} ${si === spans.length - 1 ? 1204 : s.x2} ${s.y2 + 0.8}`} stroke="#8c6406" strokeWidth="2.2" />
            <path d={`M${si === 0 ? -4 : s.x0} ${s.y0} Q${s.cx} ${s.cy} ${si === spans.length - 1 ? 1204 : s.x2} ${s.y2}`} stroke="#ffd452" strokeWidth="1.1" />
          </g>
        ))}

        {/* Small brass knot tassels pinning the ends and centre dip */}
        {[0, 600, 1200].map((kx) => (
          <g key={kx} transform={`translate(${kx} 7)`}>
            <circle cx="0" cy="0" r="3.4" fill="#f2b705" stroke="#8c6406" strokeWidth="1" />
            <line x1="0" y1="3.5" x2="0" y2="12" stroke="#b8860b" strokeWidth="1.6" />
          </g>
        ))}
      </svg>
    </div>
  );
}

// Single continuous edge-to-edge horizontal garland thread covering 100% of the viewport width.
// Kept strictly within the top ~22px band so the Toyon logo and Menu button always sit cleanly below it.
export function PageWallCorners({ clearLeftLogo = false }: { clearLeftLogo?: boolean }) {
  const flagDepth = clearLeftLogo ? 12 : 14;
  const spans = [
    { x0: -4, y0: 3, cx: 180, cy: 13, x2: 360, y2: 3, count: 8, depth: flagDepth, offset: 0 },
    { x0: 360, y0: 3, cx: 540, cy: 12, x2: 720, y2: 3, count: 8, depth: flagDepth, offset: 1 },
    { x0: 720, y0: 3, cx: 900, cy: 12, x2: 1080, y2: 3, count: 8, depth: flagDepth, offset: 3 },
    { x0: 1080, y0: 3, cx: 1260, cy: 13, x2: 1444, y2: 3, count: 8, depth: flagDepth, offset: 2 },
  ];

  return (
    <div className={`wall-corners${clearLeftLogo ? ' is-subpage' : ''}`} aria-hidden="true">
      <svg className="wall-top-garland" viewBox="0 0 1440 34" preserveAspectRatio="xMidYMin slice" fill="none">
        {spans.map((s, si) => (
          <g key={si}>
            {Array.from({ length: s.count }).map((_, i) => {
              const t1 = (i + 0.1) / s.count;
              const t2 = (i + 0.9) / s.count;
              const tm = (t1 + t2) / 2;
              const p1 = quad(s.x0, s.y0, s.cx, s.cy, s.x2, s.y2, t1);
              const p2 = quad(s.x0, s.y0, s.cx, s.cy, s.x2, s.y2, t2);
              const pm = quad(s.x0, s.y0, s.cx, s.cy, s.x2, s.y2, tm);
              const color = FLAG_COLORS[(i + s.offset) % FLAG_COLORS.length];
              return (
                <g key={i}>
                  <polygon
                    points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${pm.x},${pm.y + s.depth}`}
                    fill={color}
                    stroke="#13263a38"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                  <polygon points={`${pm.x},${pm.y} ${p2.x},${p2.y} ${pm.x},${pm.y + s.depth}`} fill="#00000012" />
                  <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#fffdf8cc" strokeWidth="1.9" strokeLinecap="round" />
                </g>
              );
            })}
            <path d={`M${s.x0} ${s.y0 + 0.7} Q${s.cx} ${s.cy + 0.7} ${s.x2} ${s.y2 + 0.7}`} stroke="#8c6406" strokeWidth="2.1" />
            <path d={`M${s.x0} ${s.y0} Q${s.cx} ${s.cy} ${s.x2} ${s.y2}`} stroke="#ffd452" strokeWidth="1" />
          </g>
        ))}

        {/* Small brass pin knots along the continuous wall thread */}
        {[360, 720, 1080].map((kx) => (
          <g key={kx} transform={`translate(${kx} 3)`}>
            <circle cx="0" cy="0" r="2.6" fill="#f2b705" stroke="#8c6406" strokeWidth="0.9" />
          </g>
        ))}
      </svg>
    </div>
  );
}

// Desktop outer-margin Christmas foil balloons taped cleanly to the wall with criss-crossed washi tape & curling ribbons.
export function WallMarginBalloons({ subset = 'all' }: { subset?: 'all' | 'top' | 'bottom' }) {
  const list = subset === 'top' ? MARGIN_BALLOONS.slice(0, 2) : subset === 'bottom' ? MARGIN_BALLOONS.slice(2, 4) : MARGIN_BALLOONS;

  return (
    <div className="wall-margin-decor" aria-hidden="true">
      {list.map((b, i) => {
        const src = productById[b.id]?.thumb || b.fallback;
        return (
          <span
            key={b.id}
            className={`wall-balloon wall-balloon-${b.side}`}
            style={{
              top: subset === 'top' ? '22%' : subset === 'bottom' ? '26%' : b.top,
              '--wb-tilt': `${b.tilt}deg`,
              '--wb-size': `${b.size}px`,
              animationDelay: `${i * -0.7}s`,
            } as React.CSSProperties}
          >
            {/* Criss-crossed masking / foil tape anchoring the curling ribbon to the wall */}
            <svg className="wall-ribbon-mount" viewBox="0 0 36 52" fill="none" style={{ height: `${b.drop}px` }}>
              <rect x="6" y="4" width="24" height="7" rx="1" transform="rotate(-12 18 7.5)" fill="#f2b705d9" stroke="#8c640670" strokeWidth="0.9" />
              <rect x="7" y="4" width="22" height="6.5" rx="1" transform="rotate(14 18 7.5)" fill="#fff2c2cc" stroke="#b8860b66" strokeWidth="0.8" />
              {/* Smooth curling gold ribbon */}
              <path d="M18 8 C26 20 10 34 18 50" stroke="#c48e0b" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M18 8 C25 20 9 34 17.5 49" stroke="#ffd452" strokeWidth="0.9" strokeLinecap="round" />
              {/* Tiny knot bow where the ribbon ties to the balloon */}
              <circle cx="18" cy="49" r="2.2" fill="#e7473c" stroke="#8e221e" strokeWidth="0.7" />
            </svg>
            <img src={src} alt="" width={b.size} height={b.size} loading="lazy" decoding="async" />
          </span>
        );
      })}
    </div>
  );
}
