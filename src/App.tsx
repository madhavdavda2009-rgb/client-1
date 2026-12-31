"use client";
import ManufacturingSection from './ManufacturingSection';
import manufacturingContent from './manufacturing-content.json';
import LegalPage from './LegalPage';
import legalContent from './legal-content.json';
import OpeningProducts from './OpeningProducts';
import HomeGradient from './HomeGradient';
import JourneyBoundary from './JourneyBoundary';
import FallbackJourney from './FallbackJourney';
import { thumbnailSet,detailSet,heroSizes,catalogueSizes,recoverImage } from './assets';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { LazyMotion, m, MotionConfig } from 'framer-motion';
const loadMotionFeatures=()=>import('./motion-features').then(module=>module.default);
// While the road loads, reserve its full scroll height so lazy images further down (manufacturing, ending) stay lazy.
const ToyonIntro = dynamic(() => import('./ToyonIntro'), { ssr: false, loading: () => <div style={{ height: `${(1 + journeyScreens(roads.length)) * 100}lvh` }}><div className="stage"><div className="hero-life"><OpeningProducts /></div></div></div> });
import Preloader from './Preloader';
import { categories, categoryById, productAlt, productById, products, roads, type Product } from './catalog';
import { journeyScreens } from './road-layout';
import { company } from './site-content';
import EnquiryWizard from './EnquiryWizard';
import { CollectionLinks, ProductFaq, QualityPoints, ToyonFacts, UseCaseLinks, UsesPage } from './TrustSections';
import { usesPath } from './trust-content';
import { guidesPath } from './guides-content';
import { GuidesIndex, GuidePage } from './GuidesPage';
import WhatsAppButton from './WhatsAppButton';
import SiteHeader from './SiteHeader';
import Foil from './FoilText';
import HeroSparklers from './HeroSparklers';
import SnowRain from './SnowRain';
import { PageWallCorners, WallMarginBalloons } from './WallDecor';
import EnquiryPrompt from './EnquiryPrompt';
import { whatsappLink } from './whatsapp';
import { collectionPhotos } from './collection-photos';
import { collectionKeyword, promotionalToysPath } from './seo-copy';
import { isNewYear } from './season';
const logo = '/assets/brand/toyon-hierarchy.svg';
import './site.css';
import { MotionLink, MotionButton, Reveal, PageTransition, softSpring, uiSpring } from './MotionUI';

const journeyBackgrounds: Record<string, string> = {
  christmas: '/assets/scenery/supplied/chirstmas_bg.webp',
  dinosaurs: '/assets/scenery/supplied/dino_bg.webp',
  halloween: '/assets/scenery/supplied/halloween_bg.webp',
};
const categoryBackground = (id: string) => journeyBackgrounds[id] || categoryById[id].background;

function Footer() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-main">
        <div className="footer-identity">
          <div className="footer-copy"><p className="footer-company">{company.name}</p><p><Foil>{'Foil balloon manufacturer in Ahmedabad, Gujarat, for wholesale and bulk buyers.'}</Foil></p></div>
        </div>
        <nav className="footer-navigation" aria-label="Footer navigation">
          <h2>Explore Toyon</h2>
          {[['/products','Products'],['/categories','Collections'],[usesPath,'Balloon uses'],[guidesPath,'Guides'],[promotionalToysPath,'Promotional toys'],['/about','About us'],['/contact','Contact']].map(([href,label])=><Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav className="footer-navigation footer-collections" aria-label="Foil balloon collections">
          <h2>Collections</h2>
          {categories.filter(c => c.products.length).map(c => <Link key={c.id} href={`/categories/${c.id}`}>{c.title}</Link>)}
        </nav>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <a href={'mailto:' + company.email}>{company.email}</a>
          <a href={'tel:' + company.phone}>{company.phoneDisplay}</a>
          <a href={company.instagram} target="_blank" rel="noopener noreferrer me">Instagram ↗</a>
          <a href={company.googleMaps} target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
          <p className="footer-person">{company.founder}</p>
          <address>{company.address}</address>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">© 2026 {company.name}. All rights reserved.</p>
        <nav className="footer-policies" aria-label="Legal links"><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-and-conditions">Terms &amp; conditions</Link></nav>
        <p className="footer-credit">Website created and managed by <a href="https://www.infronixweb.in/" target="_blank" rel="noopener noreferrer">InfronixWeb</a></p>
      </div>
      <Link href="/" className="footer-wordmark" aria-label="Toyon home"><img src="/assets/brand/toyon-wordmark.svg" alt="Toyon" width="841" height="302" loading="lazy" decoding="async" /></Link>
    </div>
  </footer>;
}
function ProductGrid({ items }: { items: Product[] }) {
  return <div className="product-grid">{items.map((product,index) => <MotionLink revealOrder={index%4} className="catalogue-product" href={`/products/${product.slug}`} key={product.id}><div className="catalogue-art"><m.img variants={{hover:{scale:1.025,y:-4},rest:{scale:1,y:0}}} transition={uiSpring} src={product.thumb} srcSet={thumbnailSet(product)} sizes={catalogueSizes} onError={event=>recoverImage(event,product.image)} alt={productAlt(product)} width="240" height="240" loading="lazy" decoding="async" /></div><span className="eyebrow">{categoryById[product.category]?.title}</span><h2>{product.title}<span aria-hidden="true">↗</span></h2></MotionLink>)}</div>;
}
function CategoryRows() {
  return <div className="category-rows">{categories.filter(category => productById[category.products[0]]).map((category, i) => <MotionLink className="category-row" href={`/categories/${category.id}`} key={category.id} style={{ '--category-sky': category.sky } as React.CSSProperties}><div className="category-preview"><img className="category-landscape" src={categoryBackground(category.id)} alt="" loading="lazy" /><m.img variants={{hover:{scale:1.025,y:-3},rest:{scale:1,y:0}}} transition={uiSpring} className="category-preview-product" src={productById[category.products[0]].thumb} srcSet={thumbnailSet(productById[category.products[0]])} sizes="(max-width:600px) 43vw, 25vw" alt="" loading="lazy" decoding="async" /></div><div><span className="eyebrow">{String(i + 1).padStart(2, '0')} / {category.products.length} designs</span><h2>{category.title}</h2><span className="text-link">Enter the collection ↗</span></div></MotionLink>)}</div>;
}
function BusinessContext({ compact=false }: { compact?:boolean }) {
  return <section className={`business-context${compact?' is-compact':''}`} aria-label="Product business enquiries"><Reveal className="context-intro"><h2>Designed for your next product conversation.</h2><p><Foil>{'If you are a wholesaler, shop or business buyer, use this collection to shortlist foil balloon designs for your range, festive displays or promotions.'}</Foil></p><MotionLink className="business-cta" href="/contact">Discuss your requirements <span aria-hidden="true">↗</span></MotionLink><p className="context-uses"><MotionLink href={usesPath}>See where our foil balloons are used</MotionLink></p></Reveal><Reveal className="context-details"><div><h3>Your project, clearly defined</h3><p>Tell us the designs you like, what they are for, how many you need and by when. Mention any material, packaging or handling needs too, so we have the right details from the start.</p></div><div><h3>Safety and cleanliness matter</h3><p>We care about non-harmful materials, cleanliness and careful handling. Ask us about material details and whether a design suits what you have in mind.</p></div></Reveal></section>;
}
function ProductsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const matches = products.filter(p => (category === 'all' || p.category === category) && `${p.title} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
  return <main className="content-page"><Reveal className="page-heading"><span className="eyebrow">The Toyon collection</span><h1>Foil balloon wholesale catalogue</h1><p><Foil>{'Browse all our foil balloon designs, sorted into themed collections. Made for wholesalers, shops and business buyers planning their next range.'}</Foil></p></Reveal><div className="browse-controls"><label>Search designs<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Tree, dinosaur, rainbow…" /></label></div><div className="collection-chips" role="group" aria-label="Collection">{[{ id: 'all', title: 'All collections', count: products.length }, ...categories.map(c => ({ id: c.id, title: c.title, count: products.filter(p => p.category === c.id).length }))].filter(c => c.count).map(c => <button type="button" key={c.id} aria-pressed={category === c.id} className={category === c.id ? 'is-picked' : ''} onClick={() => setCategory(c.id)}>{c.title}<small>{c.count}</small></button>)}</div><p className="result-count" aria-live="polite">{matches.length} designs</p>{matches.length ? <ProductGrid items={matches} /> : <div className="empty-results"><h2>No matching designs</h2><MotionButton onClick={() => { setQuery(''); setCategory('all'); }}>Show all products</MotionButton></div>}<section className="manufacturing-overview" aria-labelledby="wholesale-supplier-title"><h2 id="wholesale-supplier-title">Foil balloon supplier for shops, wholesalers and distributors</h2><p>Toyon is a foil balloon supplier based in Odhav, Ahmedabad. We make every design in this catalogue at our own factory and sell in bulk to wholesalers, distributors, party and gift shops, and decorators across India. The range covers festive designs for Christmas and Halloween, plus dinosaurs, animal and bird faces, vehicles, fruit and vegetables, headband shapes, swords and cartoon faces. You can also <Link href="/categories">browse the range by collection</Link>.</p><h2>Foil balloon wholesale price and minimum order</h2><p>We do not publish a price list, because the wholesale price depends on the designs you choose, how many you order and how they are packed. Send us your list and we will quote on call or WhatsApp. The minimum order is 500 pieces. Every balloon is made from good-quality plastic film, printed and heat sealed, and we check the film, print and seals and test samples from each batch before packing.</p><h2>Delivery across India for distributors and shops</h2><p>We deliver across India. If you are a foil balloon distributor or wholesaler, tell us your city and the quantities you need, and we will talk through delivery along with your quote. <Link href="/contact">Send a bulk enquiry</Link> to get started.</p></section><BusinessContext /></main>;
}
function CategoryPage({ id }: { id: string }) {
  const category = categoryById[id]; if (!category) return <NotFound />;
  const keyword = collectionKeyword(category);
  return <main className="content-page category-page" style={{ '--category-sky': category.sky } as React.CSSProperties}><MotionLink href="/categories" className="back-link">← All collections</MotionLink>{collectionPhotos[category.id] && <figure className="collection-hero"><img src={collectionPhotos[category.id].src} alt={collectionPhotos[category.id].alt} width={collectionPhotos[category.id].width} height={collectionPhotos[category.id].height} fetchPriority="high" decoding="async" /></figure>}<Reveal className="collection-heading"><div><span className="eyebrow">{category.products.length} product designs</span><h1>Wholesale {keyword.inline} foil balloons</h1><p className="collection-introduction"><Foil>{`All our ${keyword.inline} foil balloon designs in one place. Tap a design to see it up close, or send us your shortlist as a business enquiry.`}</Foil></p></div><img src={categoryBackground(category.id)} alt="" /></Reveal><ProductGrid items={category.products.map(id => productById[id]).filter(Boolean)} /><section className="manufacturing-overview" aria-labelledby="collection-bulk-title"><h2 id="collection-bulk-title">Buying {keyword.inline} foil balloons in bulk</h2>{keyword.intro && <p>{keyword.intro}</p>}<p>We make every {keyword.inline} foil balloon at our factory in Odhav, Ahmedabad, from good-quality plastic film that we print and heat seal. Before packing, we check the film, print and seals, and blow up samples from each batch to test them. The minimum order is 500 pieces and we deliver across India. Tell us which designs you want and roughly how many, and we will quote on call or WhatsApp. You can also see every design in our <Link href="/products">foil balloon wholesale catalogue</Link>, or <Link href="/contact">send a bulk enquiry</Link> now.</p></section><UseCaseLinks category={category.id} /><CollectionLinks heading="More foil balloon collections" exclude={category.id} /><BusinessContext compact /></main>;
}
function ProductPage({ id }: { id: string }) {
  const product = productById[id]; if (!product) return <NotFound />;
  const category = categoryById[product.category]; if (!category) return <NotFound />;
  const siblings = category.products.filter(id => productById[id]), at = siblings.indexOf(product.id);
  const previous = siblings.length > 1 ? productById[siblings[(at - 1 + siblings.length) % siblings.length]] : undefined, next = siblings.length > 1 ? productById[siblings[(at + 1) % siblings.length]] : undefined;
  return <main className="product-page"><MotionLink className="back-link" href={`/categories/${category.id}`}>← {category.title}</MotionLink><div className="product-story" style={{ '--category-sky': category.sky } as React.CSSProperties}><div className="detail-art"><img className="detail-background" src={categoryBackground(category.id)} alt="" /><img className="detail-product" src={product.image} srcSet={detailSet(product)} sizes="(max-width:600px) 86vw, 45vw" onError={event=>recoverImage(event,product.image)} alt={productAlt(product)} fetchPriority="high" decoding="async" /></div><Reveal className="detail-copy"><MotionLink href={`/categories/${category.id}`} className="eyebrow">{category.title}</MotionLink><h1>{product.title}</h1><p>{product.description}</p><p className="design-context"><Foil>{'Part of our foil balloon range. For a business enquiry, tell us the quantity, what you need it for and any material or handling requirements for this design.'}</Foil></p><MotionLink className="text-link" href={`/contact?product=${encodeURIComponent(product.id)}`}>Enquire about this design ↗</MotionLink></Reveal></div><UseCaseLinks category={category.id} /><QualityPoints /><section className="related-products"><h2 className="related-heading">More {category.title.toLowerCase()} products</h2><ProductGrid items={category.products.filter(id => id !== product.id && productById[id]).slice(0, 4).map(id => productById[id])} /></section>{previous && next && <nav className="design-pager" aria-label="More designs"><MotionLink href={`/products/${previous.slug}`}>← {previous.title}</MotionLink><MotionLink href={`/categories/${category.id}`}>All {category.title.toLowerCase()} foil balloons</MotionLink><MotionLink href={`/products/${next.slug}`}>{next.title} →</MotionLink></nav>}<ProductFaq /><BusinessContext compact /></main>;
}
function ContactPage({searchProduct}:{searchProduct?:string}) {
  return <main className="content-page contact-page"><Reveal className="page-heading"><span className="eyebrow">Let’s talk Toyon</span><h1>Product<br />enquiries.</h1><p><Foil>{'Buying foil balloons in bulk? Pick the designs you like, choose quantities, and we will get back to you.'}</Foil></p><Reveal className="enquiry-guidance"><h2>How it works</h2><ol><li>Pick the designs you like</li><li>Add rough quantities and your timeline</li><li>Leave your name, email and phone number</li><li>We call or message you to discuss materials, packaging and pricing</li></ol><p className="enquiry-moq">Minimum order: 500 pieces. We deliver across India.</p></Reveal><dl className="contact-details"><div><dt>Contact</dt><dd>{company.founder}</dd></div><div><dt>Phone</dt><dd><a href={`tel:${company.phone}`}>{company.phoneDisplay}</a></dd></div>{company.email && <div><dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>}<div><dt>WhatsApp</dt><dd><a href={whatsappLink('Hi Toyon, I would like to know more about your products.')} target="_blank" rel="noopener noreferrer">Chat with us ↗</a></dd></div>{company.address && <div><dt>Address</dt><dd><address>{company.address}</address><a href={company.googleMaps} target="_blank" rel="noopener noreferrer">View on Google Maps ↗</a></dd></div>}</dl></Reveal><EnquiryWizard searchProduct={searchProduct} /><ToyonFacts heading="Before you enquire" /></main>;
}
function AboutPage() {
  return <main className="content-page about-page"><Reveal className="page-heading"><span className="eyebrow">Toyon Industry Private Limited</span><h1>Balloon manufacturer<br />in Ahmedabad.</h1><p><Foil>{'Toyon makes foil balloons for wholesale and bulk buyers. Our range runs from festive favourites to characters, animals and everyday shapes.'}</Foil></p><p className="about-company-facts">Founded by {company.founder}, Toyon Industry Private Limited is based at {company.address}. Our professional production team handles the plastics, machine processing, printing and quality checks. Shops and traders who usually buy from the balloon wholesale market in Ahmedabad can order straight from our factory in Odhav instead, and we deliver across India.</p><MotionLink className="text-link" href="/products">Explore products ↗</MotionLink></Reveal><div className="about-art">{categories.filter(c => productById[c.products[0]]).slice(0, 5).map(c => <img key={c.id} src={productById[c.products[0]].thumb} alt={productAlt(productById[c.products[0]])} loading="lazy" decoding="async" />)}</div><section className="brand-priorities"><h2>Care goes beyond the design.</h2><div><article><h3>Safety-minded materials</h3><p>We choose non-harmful materials wherever we can. When we talk about an order, we cover the material details and what the balloons will be used for.</p></article><article><h3>Cleanliness and handling</h3><p>We keep production clean and handle every piece with care. How a balloon is made matters to us as much as how it looks.</p></article><article><h3>Clear business conversations</h3><p>Tell us early what the balloons are for, how many you need and how they should be packed. That way the conversation is about your project, not general questions.</p></article></div></section><ToyonFacts heading="Toyon in short" /><CollectionLinks heading="What we make" /><section className="future-ranges"><div><h2>More product ranges.<br />More possibilities.</h2><p>We already make <Link href={promotionalToysPath}>promotional toys</Link> to order for brands, and we are planning to add toy drones and keychains in future. These are not in the online catalogue yet.</p></div><MotionLink className="business-cta" href="/contact">Talk about a future project <span aria-hidden="true">↗</span></MotionLink></section></main>;
}
// Kept deliberately modest: promotional toys are made to order and the client is not named.
// TODO(client): toy types, minimum order, logo printing and lead times are not confirmed for toys, so none are stated.
const promoFaq = [
  { q: 'What are promotional toys?', a: 'Small toys that a brand gives away free with its product, usually as part of an offer or campaign.' },
  { q: 'Which brands are they for?', a: 'Snack, confectionery and other packaged-goods brands that want a small toy to go with their product.' },
  { q: 'Do you already make them?', a: 'Yes. We currently make promotional toys for a snack brand that packs one with its product. We keep our clients’ names private.' },
  { q: 'Where are they made and delivered?', a: 'At our own factory in Odhav, Ahmedabad, Gujarat. We deliver across India.' },
  { q: 'How do I get a quote?', a: `Send an enquiry or call ${company.phoneDisplay} with your idea, roughly how many toys you need and by when. We will talk through the design, quantity and packing with you.` },
];
function PromotionalToysPage() {
  return <main className="content-page"><Reveal className="page-heading"><span className="eyebrow">Made to order</span><h1>Promotional toys manufacturer in India</h1><p>Besides foil balloons, we make small promotional toys at our factory in Odhav, Ahmedabad. Brands give them away free with their products as part of a campaign.</p></Reveal><section className="manufacturing-overview" aria-labelledby="promo-snacks-title"><h2 id="promo-snacks-title">Promotional toys for snacks and packaged products</h2><p>We already make promotional toys for a snack brand that packs one with its product. If you run a snacks, confectionery or other packaged-goods brand and want a small toy for an offer or campaign, tell us what you have in mind, roughly how many you need and by when.</p><h2>How to enquire</h2><p>Promotional toys are made to order in bulk, and we deliver across India. <Link href="/contact">Send us an enquiry</Link> or call <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>, and we will talk through the design, quantity and packing with you. You can also see our <Link href="/products">foil balloon range</Link>, which many brands use for promotions too.</p></section><section className="trust-faq" aria-labelledby="promo-faq-title"><h2 id="promo-faq-title">Promotional toys: common questions</h2>{promoFaq.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section><ToyonFacts heading="About Toyon" balloons={false} /></main>;
}
function NotFound() {
  // Clear 404: says plainly that the page does not exist and offers the main ways back into the site.
  return <main className="content-page not-found-page"><div className="page-heading"><span className="not-found-code" aria-hidden="true">404</span><h1>Page not found</h1><p>Sorry, we can’t find this page. It may have moved, or the link might be old or mistyped. Try one of these instead:</p><div className="not-found-actions"><MotionLink className="business-cta" href="/">Go to the home page <span aria-hidden="true">↗</span></MotionLink><MotionLink className="text-link" href="/products">{`Browse all designs ↗`}</MotionLink><MotionLink className="text-link" href="/contact">Contact us ↗</MotionLink></div></div><CollectionLinks heading="Or explore a collection" /></main>;
}
function Home({ reduced }: { reduced: boolean }) {
  return <>{reduced ?<main id="toyon-journey" className="reduced-home"><OpeningProducts/><CategoryRows /></main> : <JourneyBoundary fallback={<FallbackJourney/>}><Preloader /><ToyonIntro /></JourneyBoundary>}<ManufacturingSection/><section className="journey-ending"><img className="ending-logo" src={logo} alt="Toyon" /><span className="eyebrow">The Toyon foil balloon collection</span><h2>Your next range<br />starts with a shape.</h2><div className="ending-actions"><MotionLink className="text-link" href="/products">{`Explore all designs ↗`}</MotionLink><MotionLink className="text-link" href="/contact">Start an enquiry ↗</MotionLink></div><CollectionLinks heading="Shop foil balloons by collection" /><div className="ending-products" aria-hidden="true">{categories.filter(c => productById[c.products[1] ?? c.products[0]]).slice(2, 6).map(c => <img key={c.id} src={productById[c.products[1] ?? c.products[0]].thumb} alt="" loading="lazy" />)}</div></section></>;
}
export default function App({path,searchProduct}:{path:string;searchProduct?:string}) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); const update = () => setReduced(media.matches); media.addEventListener('change', update); return () => media.removeEventListener('change', update); }, []);
  let page;
  if (path === '/') page = <Home reduced={reduced} />;
  else if (path === '/products') page = <ProductsPage />;
  else if (path === '/categories') page = <main className="content-page"><Reveal className="page-heading"><span className="eyebrow">The Toyon range</span><h1>Themed foil balloon collections</h1><p>Our balloons are grouped into themed collections, from festive designs to animals and characters. Open a collection to see every design in it. Every design is made at our factory in Odhav, Ahmedabad, the minimum order is 500 pieces, and we deliver across India.</p></Reveal><CategoryRows /><ToyonFacts /><BusinessContext /></main>;
  else if (path.startsWith('/products/')) page = <ProductPage id={path.slice(10)} />;
  else if (path.startsWith('/categories/')) page = <CategoryPage id={path.slice(12)} />;
  else if (path === '/privacy-policy') page = <LegalPage kind="privacy" />;
  else if (path === '/terms-and-conditions') page = <LegalPage kind="terms" />;
  else if (path === '/about') page = <AboutPage />;
  else if (path === '/contact') page = <ContactPage searchProduct={searchProduct} />;
  else if (path === usesPath) page = <UsesPage />;
  else if (path === promotionalToysPath) page = <PromotionalToysPage />;
  else if (path === guidesPath) page = <GuidesIndex />;
  else if (path.startsWith(guidesPath + '/')) page = <GuidePage slug={path.slice(guidesPath.length + 1)} notFound={<NotFound />} />;
  else page = <NotFound />;
  return <MotionConfig reducedMotion="user"><LazyMotion features={loadMotionFeatures}><MotionLink className="skip-link" href="/products">Skip to product catalogue</MotionLink><SiteHeader path={path} />{isNewYear && <PageWallCorners clearLeftLogo={path !== '/'} />}{isNewYear && path !== '/' && <div className="wall-subpage-margins" aria-hidden="true"><WallMarginBalloons subset="top" /></div>}{isNewYear && <SnowRain />}{isNewYear && <HeroSparklers />}<PageTransition home={path==='/'}>{page}</PageTransition><Footer /><WhatsAppButton raised={path==='/'} /><EnquiryPrompt path={path} /></LazyMotion></MotionConfig>;
}
