import { categories, categoryById, products } from './catalog';
import { MotionLink, Reveal } from './MotionUI';
import { balloonFaq, orderSteps, productFaq, qualityPoints, useCases, usesPath } from './trust-content';
import { guidesPath } from './guides-content';
import './trust.css';
import Foil from './FoilText';
import { company } from './site-content';
import type { ReactNode } from 'react';

const fill = (text: string) => text.replace('{designs}', String(products.length)).replace('{collections}', String(categories.length));

// "Why buyers choose Toyon": the quality and trust points (product pages and the uses page).
export function QualityPoints({ heading = 'Why buyers choose Toyon' }: { heading?: string }) {
  return <section className="trust-points" aria-labelledby="trust-points-title">
    <h2 id="trust-points-title">{heading}</h2>
    <ul>{qualityPoints.map(point => <li key={point.title}><h3>{point.title}</h3><p><Foil>{fill(point.text)}</Foil></p></li>)}</ul>
  </section>;
}

// "Toyon at a glance": only facts the company has confirmed (see seo-copy.ts), plus public listings a buyer can open
// to check the business for themselves. Do not add sizes, prices, delivery times, capacity or certifications here
// until the company confirms them. `balloons={false}` drops the foil balloon lines (minimum order, range, checks),
// which have not been confirmed for promotional toys.
export function ToyonFacts({ heading = 'Toyon at a glance', balloons = true }: { heading?: string; balloons?: boolean }) {
  const rows: [string, ReactNode][] = [
    ['Company', `${company.name}, founded by ${company.founder}`],
    ['Factory', <>Our own unit in Odhav, Ahmedabad, Gujarat. <address>{company.address}</address></>],
    ['We make', balloons ? fill('Foil balloons: {designs}+ designs in {collections} themed collections. We also make promotional toys to order for brands.') : 'Foil balloons, and promotional toys made to order in bulk for brands.'],
    ...(balloons ? [
      ['Minimum order', '500 pieces'] as [string, ReactNode],
      ['Quality checks', 'Film, print and seals checked on every order. Sample balloons from each batch are blown up and tested before packing.'] as [string, ReactNode],
    ] : []),
    ['Delivery', 'Across India'],
    ['Price', 'Quoted on call or WhatsApp once you share your designs and quantities. We do not publish a price list.'],
    ['How to order', 'Send an enquiry on this website or message us on WhatsApp. There is no online checkout.'],
  ];
  return <section className="toyon-facts" aria-labelledby="toyon-facts-title">
    <h2 id="toyon-facts-title">{heading}</h2>
    <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="toyon-proof"><h3>Check us yourself</h3><ul>
      <li><a href={company.googleMaps} target="_blank" rel="noopener noreferrer">Factory on Google Maps ↗</a></li>
      <li><a href={company.googleProfile} target="_blank" rel="noopener noreferrer">Google Business Profile ↗</a></li>
      <li><a href={company.instagram} target="_blank" rel="noopener noreferrer me">Instagram ↗</a></li>
      <li><a href={`tel:${company.phone}`}>Call {company.phoneDisplay}</a></li>
    </ul></div>
  </section>;
}

// Links to every collection (minus the current one), so each page passes visitors and crawlers on to the whole range.
export function CollectionLinks({ heading, exclude }: { heading: string; exclude?: string }) {
  return <nav className="use-case-links collection-links" aria-label={heading}><h2>{heading}</h2><ul>{categories.filter(c => c.id !== exclude && c.products.length).map(c => <li key={c.id}><MotionLink href={`/categories/${c.id}`}>{c.title} foil balloons</MotionLink></li>)}<li><MotionLink href={usesPath}>Where foil balloons are used</MotionLink></li><li><MotionLink href={guidesPath}>Foil balloon guides</MotionLink></li></ul></nav>;
}

// "Great for": use cases that fit a collection, linking to the uses page.
export function UseCaseLinks({ category }: { category: string }) {
  const matches = useCases.filter(use => use.collections.includes(category)).slice(0, 5);
  if (!matches.length) return null;
  return <div className="use-case-links"><h2>Great for</h2><ul>{matches.map(use => <li key={use.id}><MotionLink href={`${usesPath}#${use.id}`}>{use.title}</MotionLink></li>)}</ul></div>;
}

export function ProductFaq() {
  return <section className="trust-faq" aria-labelledby="trust-faq-title">
    <h2 id="trust-faq-title">Buying this design</h2>
    {productFaq.map(item => <details key={item.q}><summary>{item.q}</summary><p><Foil>{item.a}</Foil></p></details>)}
  </section>;
}

function BalloonFaq() {
  return <section className="trust-faq" aria-labelledby="balloon-faq-title">
    <h2 id="balloon-faq-title">Foil balloon questions, answered</h2>
    {balloonFaq.map(item => <details key={item.q}><summary>{item.q}</summary><p><Foil>{item.a}</Foil></p></details>)}
  </section>;
}

function OrderSteps() {
  return <section className="order-steps" aria-labelledby="order-steps-title">
    <h2 id="order-steps-title">How ordering works</h2>
    <ol>{orderSteps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    <MotionLink className="business-cta" href="/contact">Start a bulk enquiry <span aria-hidden="true">↗</span></MotionLink>
  </section>;
}

// /foil-balloon-uses: where foil balloons are used, then why buyers can trust Toyon, then how to order.
export function UsesPage() {
  return <main className="content-page uses-page">
    <Reveal className="page-heading"><span className="eyebrow">Foil balloon uses</span><h1>Where are our<br />products used?</h1><p><Foil>{'Our foil balloons end up everywhere from birthday tables to shop windows. These are the places they get used most, and the collections that suit each occasion.'}</Foil></p></Reveal>
    <div className="use-cases">{useCases.map(use => <article key={use.id} id={use.id} className="use-case">
      {use.image && <img src={use.image} alt={`Toyon foil balloons for ${use.title.toLowerCase()}`} width="1376" height="768" loading="lazy" decoding="async" />}
      <h2>{use.title}</h2><p><Foil>{use.text}</Foil></p>
      <p className="use-case-collections">{use.collections.filter(id => categoryById[id]).map(id => <MotionLink key={id} href={`/categories/${id}`}>{categoryById[id].title}</MotionLink>)}</p>
    </article>)}</div>
    <QualityPoints heading="Why wholesalers and shops trust Toyon" />
    <ToyonFacts />
    <BalloonFaq />
    <OrderSteps />
  </main>;
}
