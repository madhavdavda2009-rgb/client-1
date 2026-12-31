import { useEffect, useState } from 'react';
const originalLogo = '/assets/brand/toyon-hierarchy.svg';
import { preloadImage, showcaseSrc } from './assets';
import { isNewYear } from './season';

export default function Preloader() {
  const [progress, setProgress] = useState(0), [done, setDone] = useState(false);
  useEffect(() => {
    let cancelled = false, loaded = 0, finished = false, poll = 0;
    const previousOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    const unlock = () => { document.documentElement.style.overflow = previousOverflow };
    const finish = () => { if (!cancelled && !finished) { finished = true; unlock(); document.documentElement.dataset.journeyPreloaded = 'true'; setProgress(1); setDone(true) } };
    const opening = new Promise<void>(resolve => { const check = () => { if (cancelled) return; const journey = document.querySelector<HTMLElement>('.journey'); if (journey?.dataset.phase) resolve(); else poll = window.setTimeout(check, 25) }; check() });
    const tasks = [preloadImage(originalLogo), preloadImage(showcaseSrc())];
    const fallback = window.setTimeout(() => { if (document.querySelector('.journey')) finish() }, 3500);
    Promise.all([opening, ...tasks.map(task => task.then(result => { if (!cancelled) { if (!result) document.documentElement.dataset.preloadFailed = 'true'; setProgress(++loaded / tasks.length) } }))]).then(() => { clearTimeout(fallback); finish() });
    return () => { cancelled = true; clearTimeout(fallback); clearTimeout(poll); unlock() };
  }, []);
  return (
    <div className={`brand-preloader${done ? ' is-ready' : ''}`} aria-hidden={done} aria-label={isNewYear ? 'Happy New Year 2027 — Loading Toyon' : 'Loading Toyon'}>
      <img src={originalLogo} alt="Toyon" width="500" height="354" fetchPriority="high" />
      {isNewYear && <p className="preloader-title" aria-hidden="true">Happy New Year <span>2027</span></p>}
      <div className="loading-line"><span style={{ transform: `scaleX(${progress})` }} /></div>
      {isNewYear && <p className="preloader-sub" aria-hidden="true">Factory-direct foil balloons</p>}
    </div>
  );
}
