import type { MouseEvent } from 'react';
const logo = '/assets/brand/toyon-hierarchy.svg';
import './opening-products.css';
import Foil from './FoilText';
import { isNewYear, SEASON_TITLE } from './season';

export default function OpeningProducts({ embedded = false, onEnter }: { embedded?: boolean; onEnter?: () => void }) {
  const enterWorlds = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (onEnter) { event.preventDefault(); onEnter(); return; }
    const target = document.querySelector('.fallback-world, .reduced-home .category-rows') || document.getElementById('toyon-journey'); if (!target) return;
    event.preventDefault(); target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  };
  return <section className={`opening-products${embedded ? ' is-embedded' : ''}`} aria-label="Toyon product showcase">
    <div className="opening-product-collage" aria-hidden="true" />
    <span className="opening-sr">Toyon products</span>
    {!embedded && <img className="opening-logo" src={logo} alt="Toyon Industry Private Limited" width="1600" height="1131" fetchPriority="high" />}
    <div className="opening-guide">
      {isNewYear && <p className="opening-season-line" aria-hidden="true"><Foil>{SEASON_TITLE}</Foil> · 2027</p>}
      <h1 className="opening-tagline"><span className="opening-sr">Toyon Industry Private Limited: </span><Foil>{'Foil balloon manufacturer in India · Ahmedabad'}</Foil></h1>
      <p className="opening-intro">Shaped foil balloons for wholesale buyers, made at our own factory in Odhav, Ahmedabad.</p>
      <a className="text-link opening-world-link" href="#toyon-journey" onClick={enterWorlds}>Explore worlds <span aria-hidden="true">↓</span></a>
      <span className="opening-scroll-note">Scroll to enter the worlds</span>
    </div>
  </section>;
}
