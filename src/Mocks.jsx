import { useEffect, useRef, useState } from 'react';

// Muestras vivas de la herramienta estrella de cada página, dentro de un teléfono.
const L = (lang, es, en) => (lang === 'en' ? en : es);
const usd = (n) => 'US$' + Math.round(n).toLocaleString('en-US');

function Phone({ children, label }) {
  return (
    <div className="phone" aria-label={label}>
      <div className="phone-notch" />
      <div className="phone-screen">{children}</div>
    </div>
  );
}

function Dealer({ lang }) {
  const [frame, setFrame] = useState(1);
  const [down, setDown] = useState(5000);
  const drag = useRef(null);
  const price = 42990;
  const rate = 0.079 / 12;
  const n = 60;
  const loan = Math.max(0, price - down);
  const pay = (loan * rate) / (1 - Math.pow(1 + rate, -n));
  const onMove = (x) => {
    if (drag.current == null) return;
    const dx = x - drag.current;
    if (Math.abs(dx) > 18) {
      setFrame((f) => (f + (dx > 0 ? 1 : 7)) % 8);
      drag.current = x;
    }
  };
  return (
    <Phone label={L(lang, 'Muestra del visor 360', '360 viewer sample')}>
      <div className="m-head">
        <b>Sierra Denali 2025</b>
        <span>{usd(price)}</span>
      </div>
      <div
        className="m-360"
        onPointerDown={(e) => (drag.current = e.clientX)}
        onPointerMove={(e) => onMove(e.clientX)}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <img key={i} src={`${import.meta.env.BASE_URL}img/360/r${i}.webp`} alt="" style={{ opacity: i === frame ? 1 : 0 }} draggable="false" />
        ))}
        <span className="m-360-hint">⟲ {L(lang, 'Arrastra para girar', 'Drag to spin')}</span>
      </div>
      <input className="m-range" type="range" min="0" max="7" value={frame} onChange={(e) => setFrame(Number(e.target.value))} aria-label={L(lang, 'Girar el carro', 'Spin the car')} />
      <div className="m-card">
        <div className="m-row">
          <span>{L(lang, 'Pago inicial', 'Down payment')}</span>
          <b>{usd(down)}</b>
        </div>
        <input className="m-range" type="range" min="0" max="20000" step="500" value={down} onChange={(e) => setDown(Number(e.target.value))} aria-label={L(lang, 'Pago inicial', 'Down payment')} />
        <div className="m-row big">
          <span>{L(lang, 'Pagarías al mes', 'Monthly payment')}</span>
          <b>{usd(pay)}</b>
        </div>
        <small>{L(lang, '60 meses, 7.9 % de ejemplo', '60 months, 7.9% example')}</small>
      </div>
      <div className="m-btn">{L(lang, 'Enviar mi oferta por WhatsApp', 'Send my offer on WhatsApp')}</div>
    </Phone>
  );
}

function Restaurante({ lang }) {
  const items = [
    ['churrasco-s', 'Churrasco', 24],
    ['mofongo-s', 'Mofongo', 16],
    ['tostones-s', 'Tostones', 7],
    ['mojito-s', 'Mojito', 9],
  ];
  const [cart, setCart] = useState({ Churrasco: 1 });
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = items.reduce((a, [, n, p]) => a + (cart[n] || 0) * p, 0);
  return (
    <Phone label={L(lang, 'Muestra de la carta QR', 'QR menu sample')}>
      <div className="m-head">
        <b>{L(lang, 'Mesa 5', 'Table 5')}</b>
        <span className="m-qr" aria-hidden="true" />
      </div>
      <div className="m-list">
        {items.map(([img, n, p]) => (
          <div key={n} className="m-item">
            <img src={`${import.meta.env.BASE_URL}img/${img}.webp`} alt="" />
            <div>
              <b>{n}</b>
              <span>{usd(p)}</span>
            </div>
            <button onClick={() => setCart((c) => ({ ...c, [n]: (c[n] || 0) + 1 }))} aria-label={`+ ${n}`}>
              {cart[n] ? cart[n] : '+'}
            </button>
          </div>
        ))}
      </div>
      <div className="m-btn">
        {L(lang, 'Enviar a cocina', 'Send to kitchen')} · {count} · {usd(total)}
      </div>
    </Phone>
  );
}

function Heladeria({ lang }) {
  const flavors = [
    ['chinola-s', 'Chinola', '#F5C531'],
    ['fresa-s', 'Fresa', '#F47CA0'],
    ['coco-s', 'Coco', '#F4EFE6'],
    ['chocolate-s', 'Chocolate', '#6B3A22'],
    ['mamey-s', 'Mamey', '#F08A5D'],
    ['dulce-s', 'Dulce de leche', '#C98A45'],
  ];
  const [pick, setPick] = useState(['Chinola', 'Fresa']);
  const toggle = (n) => setPick((p) => (p.includes(n) ? p.filter((x) => x !== n) : p.length < 3 ? [...p, n] : [...p.slice(1), n]));
  const price = 3.5 + pick.length * 1.5;
  return (
    <Phone label={L(lang, 'Muestra de arma tu helado', 'Build your cup sample')}>
      <div className="m-head">
        <b>{L(lang, 'Arma tu helado', 'Build your cup')}</b>
        <span>US${price.toFixed(2)}</span>
      </div>
      <div className="m-cone" aria-hidden="true">
        {pick.map((n, i) => (
          <i key={n} style={{ background: flavors.find((f) => f[1] === n)[2], bottom: `${70 + i * 46}px` }} />
        ))}
        <b className="m-cone-base" />
      </div>
      <div className="m-flavors">
        {flavors.map(([img, n]) => (
          <button key={n} className={pick.includes(n) ? 'on' : ''} onClick={() => toggle(n)} aria-pressed={pick.includes(n)}>
            <img src={`${import.meta.env.BASE_URL}img/${img}.webp`} alt="" />
            {n}
          </button>
        ))}
      </div>
      <div className="m-stamps" aria-label="7/10">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} className={i < 7 ? 'on' : ''} />
        ))}
        <span>{L(lang, '7 de 10: te faltan 3 para el gratis', '7 of 10: 3 more for a free one')}</span>
      </div>
    </Phone>
  );
}

function Barberia({ lang }) {
  const [ahead, setAhead] = useState(3);
  useEffect(() => {
    const id = setInterval(() => setAhead((a) => (a <= 0 ? 3 : a - 1)), 2600);
    return () => clearInterval(id);
  }, []);
  const barbers = [['Luis', 'Fade'], ['Kevin', 'Taper'], ['Ángel', 'Barba']];
  return (
    <Phone label={L(lang, 'Muestra de la fila en vivo', 'Live line sample')}>
      <div className="m-head">
        <b>{L(lang, 'Fila en vivo', 'Live line')}</b>
        <span className="m-dot">{L(lang, 'Abierto', 'Open')}</span>
      </div>
      <div className="m-big">
        <b key={ahead}>{ahead}</b>
        <span>{ahead === 0 ? L(lang, '¡Te toca! Ven ya', 'You’re up! Come in') : L(lang, 'personas antes que tú', 'people ahead of you')}</span>
      </div>
      <div className="m-list">
        {barbers.map(([n, c], i) => (
          <div key={n} className="m-item">
            <span className="m-av">{n[0]}</span>
            <div>
              <b>{n}</b>
              <span>{c}</span>
            </div>
            <em>{i === 0 ? L(lang, 'libre en 10 min', 'free in 10 min') : L(lang, 'ocupado', 'busy')}</em>
          </div>
        ))}
      </div>
      <div className="m-btn">{L(lang, 'Anótame en la fila', 'Add me to the line')}</div>
    </Phone>
  );
}

function Taller({ lang }) {
  const steps = L(lang, ['Recibido', 'Diagnóstico', 'Reparando', 'Listo'], ['Checked in', 'Diagnosis', 'Repairing', 'Ready']);
  const [st, setSt] = useState(1);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!ok) return undefined;
    const id = setInterval(() => setSt((s) => (s < 3 ? s + 1 : s)), 1500);
    return () => clearInterval(id);
  }, [ok]);
  return (
    <Phone label={L(lang, 'Muestra del seguimiento del carro', 'Repair tracking sample')}>
      <div className="m-head">
        <b>Honda CR-V 2019</b>
        <span>#A-218</span>
      </div>
      <ol className="m-steps">
        {steps.map((s, i) => (
          <li key={s} className={i < st ? 'done' : i === st ? 'now' : ''}>
            {s}
          </li>
        ))}
      </ol>
      <div className="m-card">
        <div className="m-photo" aria-hidden="true" />
        <b>{L(lang, 'Pastillas de freno gastadas', 'Worn brake pads')}</b>
        <div className="m-row big">
          <span>{L(lang, 'Presupuesto', 'Quote')}</span>
          <b>US$180</b>
        </div>
      </div>
      <button className={'m-btn' + (ok ? ' ok' : '')} onClick={() => setOk(true)}>
        {ok ? L(lang, 'Aprobado ✓', 'Approved ✓') : L(lang, 'Aprobar el arreglo', 'Approve the repair')}
      </button>
    </Phone>
  );
}

function Mercado({ lang }) {
  const base = [
    [L(lang, 'Plátanos verdes', 'Green plantains'), 4, 0.59],
    [L(lang, 'Café molido', 'Ground coffee'), 1, 6.99],
    [L(lang, 'Arroz 10 lb', 'Rice 10 lb'), 1, 8.49],
    [L(lang, 'Salami', 'Salami'), 1, 5.99],
  ];
  const [qty, setQty] = useState(base.map((b) => b[1]));
  const total = base.reduce((a, b, i) => a + qty[i] * b[2], 0);
  return (
    <Phone label={L(lang, 'Muestra del carrito', 'Cart sample')}>
      <div className="m-head">
        <b>{L(lang, 'Tu pedido', 'Your order')}</b>
        <span className="m-deal">{L(lang, 'Oferta: aguacates 2×$3', 'Deal: avocados 2×$3')}</span>
      </div>
      <div className="m-list">
        {base.map(([n, , p], i) => (
          <div key={n} className="m-item">
            <div>
              <b>{n}</b>
              <span>US${p.toFixed(2)}</span>
            </div>
            <div className="m-qty">
              <button onClick={() => setQty((q) => q.map((v, j) => (j === i ? Math.max(0, v - 1) : v)))} aria-label="−">
                −
              </button>
              <b>{qty[i]}</b>
              <button onClick={() => setQty((q) => q.map((v, j) => (j === i ? v + 1 : v)))} aria-label="+">
                +
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="m-ghost">↻ {L(lang, 'Repetir mi pedido de siempre', 'Repeat my usual order')}</div>
      <div className="m-btn">
        {L(lang, 'Pedir por WhatsApp', 'Order on WhatsApp')} · US${total.toFixed(2)}
      </div>
    </Phone>
  );
}

function Belleza({ lang }) {
  const looks = [
    ['Nude & oro', 'linear-gradient(135deg,#e9cdb7,#d7a27a 60%,#f4d68a)'],
    ['French', 'linear-gradient(180deg,#f6e3da 70%,#fff 70%)'],
    ['Rojo cereza', 'linear-gradient(135deg,#7a0d1f,#c41e3a)'],
    ['Cromo', 'linear-gradient(135deg,#9aa4b1,#f3f5f8,#7b8594)'],
    ['Lila', 'linear-gradient(135deg,#b9a2e6,#e5d9ff)'],
    ['Noche', 'linear-gradient(135deg,#0f1020,#3b2b6b)'],
  ];
  const [sel, setSel] = useState(0);
  return (
    <Phone label={L(lang, 'Muestra del lookbook', 'Lookbook sample')}>
      <div className="m-head">
        <b>Lookbook</b>
        <span>{looks[sel][0]}</span>
      </div>
      <div className="m-looks">
        {looks.map(([n, bg], i) => (
          <button key={n} className={i === sel ? 'on' : ''} style={{ background: bg }} onClick={() => setSel(i)} aria-label={n} aria-pressed={i === sel} />
        ))}
      </div>
      <div className="m-card">
        <div className="m-row">
          <span>{L(lang, 'Viernes', 'Friday')}</span>
          <b>3:30 p. m.</b>
        </div>
        <div className="m-row">
          <span>{L(lang, 'Con', 'With')} Yesenia</span>
          <b>75 min</b>
        </div>
        <div className="m-row big">
          <span>{L(lang, 'Depósito', 'Deposit')}</span>
          <b>US$10</b>
        </div>
      </div>
      <div className="m-btn">{L(lang, 'Reservar con este diseño', 'Book with this design')}</div>
    </Phone>
  );
}

const MOCKS = { dealer: Dealer, restaurante: Restaurante, heladeria: Heladeria, barberia: Barberia, taller: Taller, mercado: Mercado, belleza: Belleza };

export default function Mock({ kind, lang }) {
  const C = MOCKS[kind];
  return C ? <C lang={lang} /> : null;
}
