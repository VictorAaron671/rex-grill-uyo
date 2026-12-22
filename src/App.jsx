import { useEffect, useMemo, useRef, useState } from 'react';
import { MENU, ALL, REVIEWS, WA, PHONE_DISPLAY, PHONE_TEL, A, naira } from './data.js';

function RexBadge({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Rex Grill Shawarma">
      <circle cx="60" cy="60" r="58" fill="#fff" />
      <circle cx="60" cy="60" r="52" fill="#D71920" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 3" opacity=".7" />
      <path d="M38 33 l6 7 6-9 6 9 6-9 6 9 6-7 -3 12 h-30z" fill="#F2B01E" />
      <text x="60" y="68" textAnchor="middle" fontFamily="Cabinet Grotesk, sans-serif" fontWeight="800" fontSize="30" fill="#fff" letterSpacing="-1">Rex</text>
      <rect x="18" y="74" width="84" height="16" rx="4" fill="#fff" />
      <text x="60" y="86" textAnchor="middle" fontFamily="Satoshi, sans-serif" fontWeight="700" fontSize="10" fill="#D71920" letterSpacing="2">SHAWARMA</text>
    </svg>
  );
}
const Icon = ({ i, className = '' }) => <img className={'ico ' + className} src={`${A}icon-${i}.png`} alt="" width={44} height={44} loading="lazy" />;

function Nav({ count, onCart }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={'nav' + (solid ? ' nav--solid' : '')}>
      <a href="#top" className="nav__brand" aria-label="Rex Grill home"><RexBadge size={46} /></a>
      <nav className="nav__links"><a href="#menu">Menu</a><a href="#reviews">Reviews</a><a href="#visit">Visit</a></nav>
      <button className="nav__cart" onClick={onCart} aria-label={`Open your order, ${count} items`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>
        <span>Your order</span><b key={count} className="nav__count">{count}</b>
      </button>
    </header>
  );
}

function OrderNow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return;
    const move = (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`; };
    const leave = () => (el.style.transform = '');
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return <a ref={ref} href="#menu" className="cta-order">Order now <span className="cta-order__arrow" aria-hidden="true">&rarr;</span></a>;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <h1 className="hero__h1"><span>Uyo&apos;s shawarma,</span> <span>grilled hot.</span></h1>
        <p className="hero__sub">Order in minutes. Made fresh on Uruan Street, from 8 AM to 9:30 PM.</p>
        <div className="hero__ctas">
          <OrderNow />
          <a className="cta-call" href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
        </div>
      </div>
      <figure className="hero__media">
        <img src={`${A}wrap.webp`} srcSet={`${A}wrap-s.webp 560w, ${A}wrap.webp 1000w`} sizes="(max-width: 980px) 260px, 460px" alt="A Rex chicken shawarma with sausage in its paper sleeve" width={1000} height={2133} fetchPriority="high" />
        <figcaption className="hero__ticket" aria-hidden="true"><span>Rex Grill, Uyo</span><b>4.5 on Google</b><span>22 reviews</span></figcaption>
      </figure>
    </section>
  );
}

function AddButton({ qty, onAdd, onSub, name }) {
  if (!qty) return <button className="cta-add" onClick={onAdd} aria-label={`Add ${name}`}><span>+</span></button>;
  return (
    <div className="stepper">
      <button onClick={onSub} aria-label={`Remove one ${name}`}>&minus;</button>
      <b>{qty}</b>
      <button onClick={onAdd} aria-label={`Add one ${name}`}>+</button>
    </div>
  );
}

function Ticket({ cart, add, sub, onSend, onClose, open }) {
  const lines = ALL.filter((i) => cart[i.id]).map((i) => ({ ...i, q: cart[i.id] }));
  const total = lines.reduce((s, l) => s + l.price * l.q, 0);
  return (
    <aside className={'ticket' + (open ? ' ticket--open' : '')} aria-label="Your order">
      <div className="ticket__paper">
        <div className="ticket__head"><h3>Your order</h3><button className="ticket__close" onClick={onClose} aria-label="Close order">&times;</button></div>
        <p className="ticket__brand">Rex Grill Shawarma</p>
        {lines.length ? (
          <ul className="ticket__lines">
            {lines.map((l) => (
              <li key={l.id} className="tline">
                <div className="tline__main"><b>{l.name}</b><small>{naira(l.price)} &times; {l.q} = {naira(l.price * l.q)}</small></div>
                <AddButton qty={l.q} onAdd={() => add(l.id)} onSub={() => sub(l.id)} name={l.name} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="ticket__empty"><Icon i={1} /><p>Tap + on any dish to start your order.</p></div>
        )}
        <div className="ticket__sum">
          <div><span>Items subtotal</span><b>{naira(total)}</b></div>
          <div><span>Delivery</span><span>Confirmed on WhatsApp</span></div>
          <div className="ticket__total"><span>Total</span><b>{naira(total)}</b></div>
        </div>
        <button className="cta-send" onClick={onSend} disabled={!lines.length}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7a11.6 11.6 0 0 1-4.6-4.1 5.2 5.2 0 0 1-1.1-2.8 3 3 0 0 1 1-2.2 1 1 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.9 2.1a.6.6 0 0 1 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6a8.4 8.4 0 0 0 1.6 2 7.6 7.6 0 0 0 2.3 1.4c.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3a2.3 2.3 0 0 1 0 1.3Z" /></svg>
          Send order on WhatsApp
        </button>
      </div>
    </aside>
  );
}

function Menu({ cart, add, sub, onSend, ticketOpen, setTicketOpen }) {
  const [cat, setCat] = useState(MENU[0].id);
  const current = MENU.find((c) => c.id === cat);
  return (
    <section className="menu" id="menu">
      <div className="menu__main">
        <h2 className="h2">The menu</h2>
        <p className="menu__note">Sample menu. Rex&apos;s real dishes and prices go here.</p>
        <div className="chips" role="tablist" aria-label="Menu categories">
          {MENU.map((c) => (
            <button key={c.id} role="tab" aria-selected={c.id === cat} className={'chip' + (c.id === cat ? ' chip--on' : '')} onClick={() => setCat(c.id)}>{c.label}</button>
          ))}
        </div>
        <ul className="rows" key={cat}>
          {current.items.map((it, k) => (
            <li key={it.id} className={'mrow' + (cart[it.id] ? ' mrow--in' : '')} style={{ animationDelay: `${k * 60}ms` }}>
              <div className="mrow__txt"><b>{it.name}</b><span>{it.note}</span></div>
              <b className="mrow__price">{naira(it.price)}</b>
              <AddButton qty={cart[it.id] || 0} onAdd={() => add(it.id)} onSub={() => sub(it.id)} name={it.name} />
            </li>
          ))}
        </ul>
      </div>
      <Ticket cart={cart} add={add} sub={sub} onSend={onSend} open={ticketOpen} onClose={() => setTicketOpen(false)} />
    </section>
  );
}

function Steps() {
  const s = [{ i: 1, t: 'Pick your shawarma' }, { i: 2, t: 'Send it on WhatsApp' }, { i: 3, t: 'Hot at your door' }];
  return (
    <section className="steps" aria-label="How ordering works">
      <h2 className="steps__h">How ordering works</h2>
      <ol className="steps__row">
        {s.map((x, k) => (
          <li key={k} className="tear" style={{ '--r': `${[-2, 1.5, -1][k]}deg` }}>
            <span className="tear__n">{k + 1}</span><Icon i={x.i} className="tear__ico" /><b>{x.t}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Row({ items, dir }) {
  const track = useRef(null);
  const st = useRef({ x: 0, v: 0, drag: false, hover: false, lx: 0, w: 0 });
  useEffect(() => {
    const t = track.current, s = st.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const measure = () => { s.w = t.scrollWidth / 2; if (dir > 0 && s.x === 0) s.x = -s.w; };
    measure();
    let raf = 0, last = performance.now();
    const loop = (now) => {
      const dt = Math.min(50, now - last); last = now;
      if (!s.drag) { const target = s.hover || reduce ? 0 : dir * 0.04; s.v += (target - s.v) * 0.06; s.x += s.v * dt; }
      if (s.x <= -s.w) s.x += s.w;
      if (s.x > 0) s.x -= s.w;
      t.style.transform = `translate3d(${s.x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('resize', measure);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', measure); };
  }, [dir]);
  const s = st.current;
  return (
    <div className="mq" onPointerEnter={() => (s.hover = true)} onPointerLeave={() => { s.hover = false; s.drag = false; }}
      onPointerDown={(e) => { s.drag = true; s.lx = e.clientX; s.v = 0; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (!s.drag) return; const d = e.clientX - s.lx; s.lx = e.clientX; s.x += d; s.v = d / 16; }}
      onPointerUp={() => (s.drag = false)} onPointerCancel={() => (s.drag = false)}>
      <div className="mq__track" ref={track}>
        {[...items, ...items].map(([n, t], k) => (
          <figure key={k} className="rcard" aria-hidden={k >= items.length}>
            <span className="stars" aria-label="5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <blockquote>&ldquo;{t}&rdquo;</blockquote>
            <figcaption><span className="rcard__av">{n[0]}</span><b>{n}</b></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Reviews() {
  const a = REVIEWS.filter((_, i) => i % 2 === 0), b = REVIEWS.filter((_, i) => i % 2 === 1);
  return (
    <section className="reviews" id="reviews">
      <div className="reviews__head">
        <h2 className="h2">What Uyo says</h2>
        <a className="score" href="https://www.google.com/maps/search/?api=1&query=Rex+grills+and+shawarma+Uyo" target="_blank" rel="noreferrer">
          <b>4.5</b><span><span className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>22 Google reviews</span>
        </a>
      </div>
      <Row items={[...a, ...b]} dir={-1} />
      <Row items={[...b, ...a]} dir={1} />
    </section>
  );
}

function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="visit__map">
        <iframe title="Map to Rex Grill Shawarma, 14 Uruan Street, Uyo" loading="lazy" src="https://maps.google.com/maps?q=Rex+grills+and+shawarma+14+Uruan+Street+Uyo&z=16&output=embed" />
      </div>
      <div className="visit__info">
        <h2 className="visit__addr">14 Uruan Street, Uyo</h2>
        <ul className="visit__list">
          <li><Icon i={4} /><span>Daily, 8 AM to 9:30 PM</span></li>
          <li><Icon i={6} /><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
        </ul>
        <div className="tags"><span>Dine in</span><span>Drive through</span><span>Delivery</span></div>
        <a className="cta-dir" href="https://www.google.com/maps/dir/?api=1&destination=Rex+grills+and+shawarma+14+Uruan+Street+Uyo" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">&rarr;</span></a>
      </div>
    </section>
  );
}

export default function App() {
  const [cart, setCart] = useState({});
  const [ticketOpen, setTicketOpen] = useState(false);
  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const sub = (id) => setCart((c) => { const n = { ...c }; n[id] = (n[id] || 0) - 1; if (n[id] <= 0) delete n[id]; return n; });
  const count = useMemo(() => Object.values(cart).reduce((s, n) => s + n, 0), [cart]);
  const total = useMemo(() => ALL.reduce((s, i) => s + (cart[i.id] || 0) * i.price, 0), [cart]);

  const send = () => {
    const lines = ALL.filter((i) => cart[i.id]);
    const body = 'Hello Rex Grill, I would like to order:\n\n' +
      lines.map((i) => `${i.name}: ${naira(i.price)} x ${cart[i.id]} = ${naira(i.price * cart[i.id])}`).join('\n') +
      `\n\nItems subtotal: ${naira(total)}\nDelivery: please confirm\nTotal: ${naira(total)} + delivery\n\nName:\nAddress:`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
  };
  const openCart = () => {
    if (matchMedia('(max-width: 980px)').matches) setTicketOpen(true);
    else document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="rex">
      <div className="demo-bar"><span className="demo-long">Demo website for Rex Grill Shawarma. Menu and prices are samples.</span><span className="demo-short">Demo website. Sample menu and prices.</span></div>
      <Nav count={count} onCart={openCart} />
      <main>
        <Hero />
        <Menu cart={cart} add={add} sub={sub} onSend={send} ticketOpen={ticketOpen} setTicketOpen={setTicketOpen} />
        <Steps />
        <Reviews />
        <Visit />
      </main>
      <footer className="foot">
        <RexBadge size={40} />
        <span>&copy; {new Date().getFullYear()} Rex Grill Shawarma, Uyo</span>
        <a href="mailto:excess_ng@yahoo.com">excess_ng@yahoo.com</a>
      </footer>
      <button className={'bag' + (count ? ' bag--on' : '')} onClick={() => setTicketOpen(true)} aria-hidden={!count} tabIndex={count ? 0 : -1}>
        <span>{count} item{count === 1 ? '' : 's'}</span><b>View order {naira(total)}</b>
      </button>
      {ticketOpen && <div className="scrim" onClick={() => setTicketOpen(false)} />}
    </div>
  );
}
