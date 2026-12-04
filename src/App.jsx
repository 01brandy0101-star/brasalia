import { useEffect, useMemo, useRef, useState } from 'react';
import Intro from './Intro';
import Mock from './Mocks';
import { Gem, Wordmark } from './Brand';
import { NO_DOWN, PAYMENT, PLANS, PRODUCTS, STEPS, WHATSAPP, ph } from './data';

const T = {
  es: {
    nav: ['Catálogo', 'Planes', 'Cómo trabajamos'],
    cta: 'Pide tu página',
    h1: ['Páginas que', 'venden solas.'],
    lede: 'Escoge la página de tu negocio, pruébala funcionando y llévatela en Básico, VIP o Premium. Cada una trae una herramienta que ninguna otra página de tu zona tiene.',
    see: 'Ver el catálogo',
    from: 'desde',
    launch: 'Precio de lanzamiento para los primeros 10 clientes',
    catTitle: 'El catálogo',
    customTitle: '¿No ves tu negocio? La hacemos a medida.',
    customText: 'Pizzería, gimnasio, iglesia, inmobiliaria, clínica… Cuéntanos qué vendes y te armamos la demo antes de cobrarte.',
    customCta: 'Pedir mi página',
    customOpt: 'Otro (a medida)',
    photos: 'Fotos de',
    catText: 'Siete páginas listas para personalizar con tu marca. Toca una para ver lo que incluye en cada plan.',
    all: 'Todas',
    open: 'Ver la página',
    star: 'Lo que la hace distinta',
    live: 'Pruébala en vivo',
    tryIt: 'Tócala: funciona',
    pick: 'Escoge tu plan',
    want: 'Quiero esta',
    month: 'al mes',
    regular: 'antes',
    plansTitle: 'Tres planes. Una sola idea: que te compren.',
    rec: 'Recomendado',
    stepsTitle: 'De la demo al aire',
    final: 'Tu página puede estar vendiendo este mes.',
    finalText: 'Te hacemos la demo con tu nombre y tus fotos antes de que pagues.',
    zone: 'Trabajando con negocios de Pittsfield y el condado de Berkshire, Massachusetts.',
    formTitle: 'Pide tu página',
    fName: 'Tu nombre',
    fBiz: 'Nombre del negocio',
    fType: 'Tipo de página',
    fPlan: 'Plan',
    fSend: 'Enviar por WhatsApp',
    fNote: 'Se abre WhatsApp con tu mensaje listo. Te contestamos el mismo día.',
    close: 'Cerrar',
    includes: 'Incluye',
    plus: 'Además, en esta página',
  },
  en: {
    nav: ['Catalog', 'Plans', 'How we work'],
    cta: 'Get your site',
    h1: ['Websites that', 'sell on their own.'],
    lede: 'Pick the site for your business, try it working and take it home in Basic, VIP or Premium. Each one comes with a tool no other site in your area has.',
    see: 'See the catalog',
    from: 'from',
    launch: 'Launch price for our first 10 clients',
    catTitle: 'The catalog',
    customTitle: "Don't see your business? We build it to fit.",
    customText: 'Pizzeria, gym, church, real estate, clinic… Tell us what you sell and we build the demo before you pay.',
    customCta: 'Request my site',
    customOpt: 'Other (custom)',
    photos: 'Photos from',
    catText: 'Seven sites ready to wear your brand. Tap one to see what each plan includes.',
    all: 'All',
    open: 'View site',
    star: 'What makes it different',
    live: 'Try it live',
    tryIt: 'Tap it: it works',
    pick: 'Pick your plan',
    want: 'I want this one',
    month: '/mo',
    regular: 'was',
    plansTitle: 'Three plans. One idea: getting you sales.',
    rec: 'Recommended',
    stepsTitle: 'From demo to live',
    final: 'Your site could be selling this month.',
    finalText: 'We build the demo with your name and photos before you pay.',
    zone: 'Working with businesses in Pittsfield and Berkshire County, Massachusetts.',
    formTitle: 'Get your site',
    fName: 'Your name',
    fBiz: 'Business name',
    fType: 'Site type',
    fPlan: 'Plan',
    fSend: 'Send on WhatsApp',
    fNote: 'WhatsApp opens with your message ready. We reply the same day.',
    close: 'Close',
    includes: 'Includes',
    plus: 'Plus, on this site',
  },
};

const usd = (n) => 'US$' + n.toLocaleString('en-US');
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const planName = (p, lang) => (lang === 'en' && p.id === 'basico' ? 'Basic' : p.name);

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Reel({ lang }) {
  const cols = [
    ['dealer', 'heladeria', 'taller', 'belleza'],
    ['restaurante', 'barberia', 'mercado', 'dealer'],
    ['heladeria', 'belleza', 'restaurante', 'taller'],
  ];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  return (
    <div className="reel" aria-hidden="true">
      {cols.map((col, c) => (
        <div key={c} className={`reel-col c${c}`}>
          {[...col, ...col].map((id, i) => (
            <a key={i} className="reel-card" href={`#/p/${id}`} tabIndex={-1}>
              <img src={ph(i % 4 === 3 && c === 1 ? byId[id].photo2 : byId[id].photo, 420)} alt="" loading={i < 3 ? 'eager' : 'lazy'} />
              <span className="chip glass">{byId[id].name}</span>
            </a>
          ))}
        </div>
      ))}
    </div>
  );
}

function Card({ p, lang, t, i, wide }) {
  const vid = useRef(null);
  return (
    <a
      className="card rv"
      style={{ '--d': `${(i % 3) * 80}ms` }}
      href={`#/p/${p.id}`}
      onMouseEnter={() => vid.current?.play().catch(() => {})}
      onMouseLeave={() => vid.current && (vid.current.pause(), (vid.current.currentTime = 0))}
    >
      <div className="card-media">
        <picture>
          {wide ? <source media="(min-width: 1100px)" srcSet={ph(p.photo, 1200, 0.65)} /> : null}
          <img src={ph(p.photo, 480)} srcSet={`${ph(p.photo, 480)} 480w, ${ph(p.photo, 900)} 900w`} sizes="(max-width: 700px) 92vw, 30vw" alt={p.name} loading="lazy" />
        </picture>
        {p.video ? <video ref={vid} src={p.video} muted loop playsInline preload="none" /> : null}
        <span className="chip glass">{p.type[lang]}</span>
        {p.demos ? <span className="chip live">● {t.live}</span> : null}
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p>{p.hook[lang]}</p>
        <div className="card-foot">
          <span>
            {t.from} <b>{usd(PLANS[0].price)}</b>
          </span>
          <span className="btn-mini">{t.open}</span>
        </div>
      </div>
    </a>
  );
}

function Sheet({ p, lang, t, onAsk }) {
  const [plan, setPlan] = useState('vip');
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && (window.location.hash = '#catalogo');
    document.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, []);
  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
      <a className="sheet-back" href="#catalogo" aria-label={t.close} />
      <div className="sheet-panel">
        <a className="sheet-x" href="#catalogo" aria-label={t.close}>
          ✕
        </a>
        <div className="sheet-hero">
          <img src={ph(p.photo, 1400, 0.62)} alt="" />
          <div className="sheet-hero-text">
            <span className="chip glass">{p.type[lang]}</span>
            <h2 id="sheet-title">{p.name}</h2>
            <p>{p.hook[lang]}</p>
          </div>
        </div>
        <div className="sheet-grid">
          <div className="sheet-star">
            <span className="kicker">{t.star}</span>
            <h3>{p.star.title[lang]}</h3>
            <p>{p.star.text[lang]}</p>
            {p.demos ? (
              <div className="demo-links">
                {p.demos.map((d) => (
                  <a key={d.url} className="btn ghost sm" href={d.url} target="_blank" rel="noreferrer">
                    {t.live}: {d.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <div className="sheet-mock">
            <Mock kind={p.mock} lang={lang} />
            <span className="mock-hint">{t.tryIt}</span>
          </div>
        </div>
        <h3 className="sheet-pick">{t.pick}</h3>
        <div className="tiers">
          {PLANS.map((pl) => (
            <button key={pl.id} className={'tier' + (plan === pl.id ? ' on' : '') + (pl.best ? ' best' : '')} onClick={() => setPlan(pl.id)} aria-pressed={plan === pl.id}>
              {pl.best ? <span className="tier-badge">{t.rec}</span> : null}
              <span className="tier-name">{planName(pl, lang)}</span>
              <span className="tier-price">
                {usd(pl.price)} <s>{usd(pl.regular)}</s>
              </span>
              <span className="tier-month">
                + {usd(pl.monthly)} {t.month}
              </span>
              <span className="tier-sub">{t.plus}</span>
              <ul>
                {p.tiers[pl.id][lang].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <span className="tier-sub">{t.includes}</span>
              <ul className="dim">
                {pl.includes[lang].slice(pl.id === 'basico' ? 0 : 1).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <span className="tier-weeks">{pl.weeks[lang]}</span>
            </button>
          ))}
        </div>
        <div className="sheet-cta">
          <button className="btn fire" onClick={() => onAsk({ product: p.id, plan })}>
            {t.want}: {p.name} {planName(PLANS.find((x) => x.id === plan), lang)}
          </button>
          <p className="small">
            {PAYMENT[lang]} {NO_DOWN[lang]}
          </p>
        </div>
      </div>
    </div>
  );
}

function Ask({ init, lang, t, onClose }) {
  const [v, setV] = useState({ name: '', biz: '', product: init.custom ? 'custom' : init.product || 'dealer', plan: init.plan || 'vip' });
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const prod = PRODUCTS.find((p) => p.id === v.product);
  const pl = PLANS.find((p) => p.id === v.plan);
  const what = prod
    ? lang === 'en'
      ? `the "${prod.name}" site (${prod.type.en})`
      : `la página "${prod.name}" (${prod.type.es})`
    : lang === 'en'
      ? 'a custom site for my business'
      : 'una página a medida para mi negocio';
  const text =
    lang === 'en'
      ? `Hi Brasalia! I'm ${v.name || '…'} from ${v.biz || '…'}. I want ${what} in the ${planName(pl, 'en')} plan. Can you build my demo?`
      : `¡Hola, Brasalia! Soy ${v.name || '…'}, de ${v.biz || '…'}. Quiero ${what} en el plan ${pl.name}. ¿Me hacen mi demo?`;
  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="ask-title">
      <button className="sheet-back" onClick={onClose} aria-label={t.close} />
      <form
        className="ask"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(waLink(text), '_blank', 'noopener');
        }}
      >
        <button type="button" className="sheet-x" onClick={onClose} aria-label={t.close}>
          ✕
        </button>
        <Gem size={42} id="ask" />
        <h2 id="ask-title">{t.formTitle}</h2>
        <label>
          {t.fName}
          <input required value={v.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label>
          {t.fBiz}
          <input required value={v.biz} onChange={set('biz')} autoComplete="organization" />
        </label>
        <div className="two">
          <label>
            {t.fType}
            <select value={v.product} onChange={set('product')}>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.type[lang]}: {p.name}
                </option>
              ))}
              <option value="custom">{t.customOpt}</option>
            </select>
          </label>
          <label>
            {t.fPlan}
            <select value={v.plan} onChange={set('plan')}>
              {PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {planName(p, lang)} · {usd(p.price)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button className="btn fire">{t.fSend}</button>
        <p className="small">{t.fNote}</p>
      </form>
    </div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('brasalia-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });
  const [lang, setLang] = useState(() => (navigator.language || 'es').startsWith('en') ? 'en' : 'es');
  const [filter, setFilter] = useState('all');
  const [ask, setAsk] = useState(null);
  const hash = useHash();
  const t = T[lang];
  useReveal();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const open = hash.startsWith('#/p/') ? PRODUCTS.find((p) => p.id === hash.slice(4)) : null;
  const list = useMemo(() => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.id === filter)), [filter]);

  const endIntro = () => {
    try {
      sessionStorage.setItem('brasalia-intro', '1');
    } catch {
      /* sin almacenamiento */
    }
    setIntro(false);
  };

  return (
    <>
      {intro ? <Intro onDone={endIntro} /> : null}
      <div className={'page' + (intro ? ' behind' : ' ready')}>
        <header className="nav">
          <a className="brand" href="#top" aria-label="Brasalia">
            <Gem size={34} id="nav" />
            <Wordmark />
          </a>
          <nav className="nav-links" aria-label="Secciones">
            <a href="#catalogo">{t.nav[0]}</a>
            <a href="#planes">{t.nav[1]}</a>
            <a href="#proceso">{t.nav[2]}</a>
          </nav>
          <div className="nav-right">
            <div className="lang" role="group" aria-label="Idioma">
              <button aria-pressed={lang === 'es'} onClick={() => setLang('es')}>
                ES
              </button>
              <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
                EN
              </button>
            </div>
            <button className="btn fire sm" onClick={() => setAsk({})}>
              {t.cta}
            </button>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="hero-copy">
              <span className="chip glass hero-chip">
                <i className="pulse" /> {t.launch}
              </span>
              <h1>
                <span>{t.h1[0]}</span>
                <span className="fire-text">{t.h1[1]}</span>
              </h1>
              <p className="lede">{t.lede}</p>
              <div className="hero-ctas">
                <a className="btn fire" href="#catalogo">
                  {t.see}
                </a>
                <button className="btn ghost" onClick={() => setAsk({})}>
                  {t.cta}
                </button>
              </div>
              <div className="hero-prices">
                {PLANS.map((p) => (
                  <div key={p.id}>
                    <span>{planName(p, lang)}</span>
                    <b>{usd(p.price)}</b>
                  </div>
                ))}
              </div>
            </div>
            <Reel lang={lang} />
          </section>

          <div className="marquee" aria-hidden="true">
            <div>
              {[...PRODUCTS, ...PRODUCTS].map((p, i) => (
                <span key={i}>
                  {p.type[lang]} <Gem size={18} id={`mq${i}`} />
                </span>
              ))}
            </div>
          </div>

          <section className="catalog" id="catalogo">
            <div className="sec-head rv">
              <h2>{t.catTitle}</h2>
              <p>{t.catText}</p>
            </div>
            <div className="filters rv" role="group" aria-label={t.catTitle}>
              <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                {t.all}
              </button>
              {PRODUCTS.map((p) => (
                <button key={p.id} aria-pressed={filter === p.id} onClick={() => setFilter(p.id)}>
                  {p.type[lang]}
                </button>
              ))}
            </div>
            <div className={'grid' + (filter === 'all' ? ' full' : '')}>
              {list.map((p, i) => (
                <Card key={p.id} p={p} lang={lang} t={t} i={i} wide={filter === 'all' && i === 0} />
              ))}
              {filter === 'all' ? (
                <button className="card custom rv" onClick={() => setAsk({ custom: true })}>
                  <Gem size={44} id="gcustom" />
                  <div>
                    <h3>{t.customTitle}</h3>
                    <p>{t.customText}</p>
                  </div>
                  <span className="btn ghost sm">{t.customCta}</span>
                </button>
              ) : null}
            </div>
          </section>

          <section className="plans" id="planes">
            <div className="sec-head rv">
              <h2>{t.plansTitle}</h2>
              <p>{t.launch}.</p>
            </div>
            <div className="plan-row">
              {PLANS.map((p, i) => (
                <article key={p.id} className={'plan rv' + (p.best ? ' best' : '')} style={{ '--d': `${i * 90}ms` }}>
                  {p.best ? <span className="tier-badge">{t.rec}</span> : null}
                  <h3>{planName(p, lang)}</h3>
                  <p className="plan-pitch">{p.pitch[lang]}</p>
                  <div className="plan-price">
                    <b>{usd(p.price)}</b>
                    <s>
                      {t.regular} {usd(p.regular)}
                    </s>
                  </div>
                  <span className="tier-month">
                    + {usd(p.monthly)} {t.month}
                  </span>
                  <ul>
                    {p.includes[lang].map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <span className="tier-weeks">{p.weeks[lang]}</span>
                  <button className={'btn ' + (p.best ? 'fire' : 'ghost')} onClick={() => setAsk({ plan: p.id })}>
                    {t.cta}
                  </button>
                </article>
              ))}
            </div>
            <p className="plan-note rv">
              {PAYMENT[lang]} {NO_DOWN[lang]}
            </p>
          </section>

          <section className="steps" id="proceso">
            <div className="sec-head rv">
              <h2>{t.stepsTitle}</h2>
            </div>
            <ol>
              {STEPS.map((s, i) => (
                <li key={i} className="rv" style={{ '--d': `${i * 90}ms` }}>
                  <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s[lang][0]}</h3>
                  <p>{s[lang][1]}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="final">
            <div className="final-glow" aria-hidden="true" />
            <Gem size={74} id="final" />
            <h2 className="rv">{t.final}</h2>
            <p className="rv">{t.finalText}</p>
            <button className="btn fire" onClick={() => setAsk({})}>
              {t.cta}
            </button>
          </section>
        </main>

        <footer className="foot">
          <a className="brand" href="#top" aria-label="Brasalia">
            <Gem size={26} id="foot" />
            <Wordmark />
          </a>
          <span>{t.zone}</span>
          <span>
            © {new Date().getFullYear()} Brasalia · {t.photos}{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener">
              Unsplash
            </a>
          </span>
        </footer>
      </div>

      {open ? <Sheet key={open.id} p={open} lang={lang} t={t} onAsk={(a) => setAsk(a)} /> : null}
      {ask ? <Ask init={ask} lang={lang} t={t} onClose={() => setAsk(null)} /> : null}
    </>
  );
}
