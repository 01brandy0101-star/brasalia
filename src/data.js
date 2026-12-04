// Brasalia: catálogo de páginas en venta. Todo el contenido en español e inglés.

// Número de WhatsApp del equipo (solo dígitos, con código de país). Vacío: WhatsApp abre para elegir contacto.
export const WHATSAPP = '18093489257';

export const PLANS = [
  {
    id: 'basico',
    name: 'Básico',
    price: 590,
    regular: 790,
    monthly: 49,
    weeks: { es: 'Lista en 1 semana', en: 'Ready in 1 week' },
    pitch: { es: 'Para salir a vender ya.', en: 'To start selling now.' },
    includes: {
      es: ['Página de una sección, pensada para el celular', 'Botón de WhatsApp y llamada en todo momento', 'Mapa, horario y reseñas de Google', 'Dominio, hosting y certificado SSL', 'Cambios pequeños cada mes'],
      en: ['One-section site built for phones', 'WhatsApp and call buttons everywhere', 'Map, hours and Google reviews', 'Domain, hosting and SSL', 'Small monthly updates'],
    },
  },
  {
    id: 'vip',
    name: 'VIP',
    price: 1490,
    regular: 1890,
    monthly: 99,
    best: true,
    weeks: { es: 'Lista en 2 semanas', en: 'Ready in 2 weeks' },
    pitch: { es: 'La que más vende.', en: 'Our best seller.' },
    includes: {
      es: ['Todo lo del Básico', 'La herramienta estrella de tu tipo de negocio', 'Varias secciones y panel para cambiar fotos y precios', 'Español e inglés', 'Fotos mejoradas con IA', 'SEO local para salir en Google Maps'],
      en: ['Everything in Basic', 'The signature tool for your type of business', 'Multiple sections and a panel to edit photos and prices', 'Spanish and English', 'AI-enhanced photos', 'Local SEO to show up on Google Maps'],
    },
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 3490,
    regular: 4490,
    monthly: 199,
    weeks: { es: 'Lista en 3 a 4 semanas', en: 'Ready in 3 to 4 weeks' },
    pitch: { es: 'Tu negocio en piloto automático.', en: 'Your business on autopilot.' },
    includes: {
      es: ['Todo lo del VIP', 'Sistema en tiempo real (pantallas, estados y avisos)', 'Video de marca cinematográfico al abrir', 'Panel con clientes, pedidos y números', 'Soporte prioritario y mejoras cada mes'],
      en: ['Everything in VIP', 'Real-time system (screens, statuses and alerts)', 'Cinematic brand video on open', 'Dashboard with customers, orders and numbers', 'Priority support and monthly upgrades'],
    },
  },
];

export const NO_DOWN = {
  es: 'Sin pago inicial: US$129 al mes (Básico) o US$279 al mes (VIP) durante 12 meses.',
  en: 'No money down: US$129/mo (Basic) or US$279/mo (VIP) for 12 months.',
};

export const PAYMENT = {
  es: '50 % al firmar y 50 % antes de publicar. En Premium: 40 %, 30 % y 30 %.',
  en: '50% at signing and 50% before launch. Premium: 40%, 30% and 30%.',
};

export const PRODUCTS = [
  {
    id: 'dealer',
    img: 'dealer',
    photo: 'photo-1763165524638-c603d1686492',
    photo2: 'photo-1769641240938-1125d7421364',
    type: { es: 'Dealer de carros', en: 'Car dealer' },
    name: 'Showroom 360',
    hook: { es: 'El cliente gira el carro con el dedo y te manda su oferta.', en: 'Buyers spin the car with a finger and send you an offer.' },
    star: {
      title: { es: 'Visor 360 + "¿Cuánto pagaría al mes?"', en: '360° viewer + "What would I pay per month?"' },
      text: {
        es: 'Cada carro se ve por todos los lados. El cliente calcula su pago mensual, tasa su carro usado y te llega por WhatsApp con todo armado: carro, pago inicial y trade-in. Tu vendedor recibe un cliente listo para cerrar.',
        en: 'Every car can be spun all the way around. Buyers estimate their monthly payment, value their trade-in and reach you on WhatsApp with the deal already built: car, down payment and trade. Your salesperson gets a buyer ready to close.',
      },
    },
    tiers: {
      basico: { es: ['Inventario con fotos, precio y millaje', 'Ficha de cada carro con botón de WhatsApp', 'Horario, mapa y financiamiento'], en: ['Inventory with photos, price and mileage', 'A page per car with a WhatsApp button', 'Hours, map and financing info'] },
      vip: { es: ['Calculadora de pago mensual', 'Tasador de trade-in que llega como lead', 'Filtros por precio, año y tipo', 'Video de cada unidad'], en: ['Monthly payment calculator', 'Trade-in estimator that arrives as a lead', 'Filters by price, year and type', 'Video for every unit'] },
      premium: { es: ['Visor 360 de los carros destacados', 'Intro de video de tu dealer', 'Lista de leads con seguimiento', 'Aviso "bajó de precio" a los interesados'], en: ['360° viewer for featured cars', 'Video intro for your dealership', 'Lead list with follow-up', '"Price drop" alerts to interested buyers'] },
    },
    demos: [
      { label: 'Northline Motors', url: 'https://northline-motors-demo.netlify.app' },
      { label: 'Inverclarier', url: 'https://inverclarier-demo.netlify.app' },
    ],
    mock: 'dealer',
  },
  {
    id: 'restaurante',
    img: 'restaurante',
    photo: 'photo-1671522636018-485ef1f7cd8f',
    photo2: 'photo-1673166516558-3f1b88a22db8',
    type: { es: 'Restaurante', en: 'Restaurant' },
    name: 'Carta QR 3D',
    hook: { es: 'Escanean la mesa, piden con fotos y la orden cae en cocina.', en: 'Guests scan the table, order with photos and it lands in the kitchen.' },
    star: {
      title: { es: 'Un QR por mesa que toma la orden', en: 'A QR per table that takes the order' },
      text: {
        es: 'La carta con fotos que dan hambre, en español e inglés. El cliente arma su orden desde la mesa y te llega con el número de mesa. En Premium, la cocina la ve en una pantalla en vivo y el cliente sabe cuándo sale su plato.',
        en: 'A menu with mouth-watering photos, in Spanish and English. Guests build their order from the table and it reaches you with the table number. With Premium, the kitchen sees it on a live screen and guests know when their dish is coming.',
      },
    },
    tiers: {
      basico: { es: ['Carta digital con fotos y precios', 'QR para imprimir en cada mesa', 'Pedidos para llevar por WhatsApp'], en: ['Digital menu with photos and prices', 'Printable QR for every table', 'Takeout orders on WhatsApp'] },
      vip: { es: ['Pedido desde la mesa con número de mesa', 'Platos del día y combos', 'Carta 3D con animaciones'], en: ['Order from the table with the table number', 'Daily specials and combos', '3D menu with animations'] },
      premium: { es: ['Pantalla de cocina en tiempo real', 'Estado del pedido para el cliente', 'Reportes de lo que más se vende'], en: ['Real-time kitchen screen', 'Order status for guests', 'Best-seller reports'] },
    },
    demos: [
      { label: "Yury's Kitchen", url: 'https://yurys-kitchen-menu-demo.netlify.app/?mesa=5' },
      { label: 'Premium con cocina', url: 'https://brasalia-menu-demo.netlify.app' },
    ],
    mock: 'restaurante',
  },
  {
    id: 'heladeria',
    img: 'heladeria',
    photo: 'photo-1592864042311-a3babede6944',
    photo2: 'photo-1502174832274-bc176e52765a',
    type: { es: 'Heladería', en: 'Ice cream shop' },
    name: 'Arma tu helado',
    hook: { es: 'El cliente arma su copa en la pantalla y la pide en un toque.', en: 'Customers build their cup on screen and order in one tap.' },
    star: {
      title: { es: 'Constructor de helados + tarjeta de sellos', en: 'Ice cream builder + stamp card' },
      text: {
        es: 'Escoge sabores, toppings y tamaño viendo cómo queda, y el precio se suma solo. Cada compra suma un sello digital: al décimo, el helado es gratis. Y los sabores del día salen en la TV del local desde el mismo panel.',
        en: 'Pick flavors, toppings and size while watching it come together, with the price adding up on its own. Every purchase earns a digital stamp: the tenth one is free. And today’s flavors show on the shop’s TV from the same panel.',
      },
    },
    tiers: {
      basico: { es: ['Sabores con fotos y precios', 'Horario de temporada y mapa', 'Pedidos por WhatsApp'], en: ['Flavors with photos and prices', 'Seasonal hours and map', 'Orders on WhatsApp'] },
      vip: { es: ['Constructor "arma tu helado"', 'Tarjeta de sellos digital', 'Pedidos de bizcochos y fiestas'], en: ['"Build your cup" builder', 'Digital stamp card', 'Cake and party orders'] },
      premium: { es: ['Pantalla de sabores para la TV', 'Pedidos en vivo para el mostrador', 'Avisos de sabores nuevos a clientes'], en: ['Flavor board for the TV', 'Live orders for the counter', 'New-flavor alerts to customers'] },
    },
    demos: [{ label: 'Nevada', url: 'https://nevada-heladeria-demo.netlify.app' }],
    mock: 'heladeria',
  },
  {
    id: 'barberia',
    img: 'barberia',
    photo: 'photo-1773904215697-e6c21fc27ac2',
    photo2: 'photo-1635273051839-003bf06a8751',
    type: { es: 'Barbería', en: 'Barbershop' },
    name: 'Silla en vivo',
    hook: { es: 'El cliente ve cuántos tiene delante y llega justo a tiempo.', en: 'Clients see how many are ahead and show up right on time.' },
    star: {
      title: { es: 'La fila en vivo, desde el celular', en: 'The live line, from their phone' },
      text: {
        es: 'Se anota en la fila sin llegar al local, ve "3 personas antes que tú" y le avisa por WhatsApp cuando le toca. También reserva con su barbero favorito eligiendo el corte de una galería. Menos gente esperando, más sillas ocupadas.',
        en: 'They join the line without walking in, see "3 people ahead of you" and get a WhatsApp ping when it’s their turn. Or book their favorite barber by picking the cut from a gallery. Fewer people waiting, more chairs filled.',
      },
    },
    tiers: {
      basico: { es: ['Servicios y precios', 'Galería de cortes', 'Reserva por WhatsApp'], en: ['Services and prices', 'Haircut gallery', 'Booking on WhatsApp'] },
      vip: { es: ['Reserva por barbero y por hora', 'Recordatorio automático', 'Perfil de cada barbero'], en: ['Booking by barber and time', 'Automatic reminders', 'A profile for every barber'] },
      premium: { es: ['Fila en vivo con aviso de turno', 'Pantalla de turnos en el local', 'Clientes frecuentes y promociones'], en: ['Live line with turn alerts', 'Turn screen in the shop', 'Regulars and promotions'] },
    },
    mock: 'barberia',
  },
  {
    id: 'taller',
    img: 'taller',
    photo: 'photo-1615906655593-ad0386982a0f',
    photo2: 'photo-1643701239119-0c1cd6b8c9a0',
    type: { es: 'Taller mecánico', en: 'Auto repair' },
    name: 'Tu carro en vivo',
    hook: { es: 'El dueño ve su carro en el taller paso a paso, con fotos.', en: 'Owners follow their car through the shop, step by step, with photos.' },
    star: {
      title: { es: 'Seguimiento del arreglo + aprobar en un toque', en: 'Repair tracking + one-tap approval' },
      text: {
        es: 'Cada carro recibe un link: recibido, diagnóstico, reparando, listo. El mecánico sube la foto del problema con el presupuesto y el cliente lo aprueba desde el celular. Se acabaron las llamadas de "¿ya está mi carro?".',
        en: 'Every car gets a link: checked in, diagnosis, repairing, ready. The mechanic uploads a photo of the problem with the quote and the owner approves it from their phone. No more "is my car ready?" calls.',
      },
    },
    tiers: {
      basico: { es: ['Servicios y precios de referencia', 'Pedir cita por WhatsApp', 'Reseñas y mapa'], en: ['Services and reference prices', 'Book on WhatsApp', 'Reviews and map'] },
      vip: { es: ['Cotizador por síntoma y modelo', 'Citas con hora', 'Recordatorio de cambio de aceite'], en: ['Quote tool by symptom and model', 'Timed appointments', 'Oil change reminders'] },
      premium: { es: ['Link de seguimiento con fotos', 'Aprobación del presupuesto en un toque', 'Historial de cada carro'], en: ['Tracking link with photos', 'One-tap quote approval', 'Service history for every car'] },
    },
    mock: 'taller',
  },
  {
    id: 'mercado',
    img: 'mercado',
    photo: 'photo-1550989460-0adf9ea622e2',
    photo2: 'photo-1550989460-0adf9ea622e2',
    type: { es: 'Colmado y mercado latino', en: 'Latin market' },
    name: 'Colmado a un toque',
    hook: { es: 'La compra de la semana en tres toques, con "repetir mi pedido".', en: 'The weekly groceries in three taps, with "repeat my order".' },
    star: {
      title: { es: 'Carrito por WhatsApp + delivery con seguimiento', en: 'WhatsApp cart + tracked delivery' },
      text: {
        es: 'El cliente llena el carrito, manda el pedido por WhatsApp y repite la compra de siempre con un botón. Las ofertas del día van arriba. En Premium, el delivery sale con seguimiento y el colmado sabe quién llevó qué y cuánto cobró.',
        en: 'Customers fill a cart, send the order on WhatsApp and repeat their usual groceries with one button. Daily deals sit on top. With Premium, delivery goes out tracked and the store knows who took what and how much they collected.',
      },
    },
    tiers: {
      basico: { es: ['Catálogo con precios', 'Pedido por WhatsApp', 'Horario y zona de entrega'], en: ['Catalog with prices', 'Orders on WhatsApp', 'Hours and delivery area'] },
      vip: { es: ['Carrito con total automático', 'Botón "repetir mi pedido"', 'Ofertas del día'], en: ['Cart with automatic total', '"Repeat my order" button', 'Daily deals'] },
      premium: { es: ['Delivery con seguimiento', 'Panel de pedidos en vivo', 'Clientes frecuentes y fiados'], en: ['Tracked delivery', 'Live orders dashboard', 'Regulars and store credit'] },
    },
    demos: [{ label: 'Despacho (delivery)', url: 'https://despacho-rd.netlify.app' }],
    mock: 'mercado',
  },
  {
    id: 'belleza',
    img: 'belleza',
    photo: 'photo-1633955726992-2b7c0d2d2a69',
    photo2: 'photo-1604654894610-df63bc536371',
    type: { es: 'Salón de uñas y belleza', en: 'Nail and beauty salon' },
    name: 'Agenda + lookbook',
    hook: { es: 'La clienta elige el diseño de la galería y reserva con ese diseño.', en: 'Clients pick a design from the gallery and book with it.' },
    star: {
      title: { es: 'Reserva con el diseño escogido + depósito', en: 'Booking with the chosen design + deposit' },
      text: {
        es: 'La técnica sabe qué diseño viene y cuánto tiempo apartar. Un depósito pequeño evita las citas que no llegan, y si alguien cancela, la lista de espera recibe el aviso al momento.',
        en: 'The tech knows which design is coming and how long to block. A small deposit stops no-shows, and when someone cancels, the waitlist is notified right away.',
      },
    },
    tiers: {
      basico: { es: ['Servicios, precios y galería', 'Reserva por WhatsApp', 'Mapa y reseñas'], en: ['Services, prices and gallery', 'Booking on WhatsApp', 'Map and reviews'] },
      vip: { es: ['Reserva por técnica, servicio y hora', 'Lookbook de diseños', 'Recordatorio automático'], en: ['Booking by tech, service and time', 'Design lookbook', 'Automatic reminders'] },
      premium: { es: ['Depósito al reservar', 'Lista de espera automática', 'Tarjetas de regalo'], en: ['Deposit at booking', 'Automatic waitlist', 'Gift cards'] },
    },
    mock: 'belleza',
  },
];

export const STEPS = [
  { es: ['Te enseñamos tu página', 'Hacemos una demo con tu nombre, tu logo y tus fotos antes de que pagues un dólar.'], en: ['We show you your site', 'We build a demo with your name, logo and photos before you pay a dollar.'] },
  { es: ['Escoges tu plan', 'Básico, VIP o Premium. Firmas y das el primer pago.'], en: ['You pick a plan', 'Basic, VIP or Premium. Sign and make the first payment.'] },
  { es: ['La construimos', 'Fotos con IA, textos en español e inglés y la herramienta de tu negocio.'], en: ['We build it', 'AI photos, Spanish and English copy, and your business tool.'] },
  { es: ['Sale al aire', 'Tu dominio, tu QR y el equipo pendiente cada mes.'], en: ['It goes live', 'Your domain, your QR and the team on it every month.'] },
];

// Fotos reales de Unsplash (licencia gratis para uso comercial), servidas desde su CDN.
export const ph = (id, w, ratio = 4 / 3) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${Math.round(w * ratio)}&fit=crop&crop=entropy&auto=format&q=72`;
