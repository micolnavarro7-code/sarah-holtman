/* =========================================================
   PRIVATE CONCIERGE — interactions + bilingual (EN / ES)
   ========================================================= */

/* ---------------------------------------------------------
   CONFIG — EDITA AQUÍ los datos reales
   --------------------------------------------------------- */
const CONFIG = {
  brandName:  "Sarah Holtman",
  email:      "hello@yourbrand.com",      // ← email real
  phone:      "+34 600 000 000",          // ← teléfono real (mostrado)
  whatsapp:   "34600000000",              // ← WhatsApp SIN + ni espacios (país+número)
  waText: {
    en: "Hello, I would like to make a private enquiry.",
    es: "Hola, me gustaría realizar una consulta privada."
  }
};

/* ---------------------------------------------------------
   DICCIONARIO DE TRADUCCIONES
   --------------------------------------------------------- */
const I18N = {
  en: {
    "brand.tag": "Private Concierge",
    "nav.about": "About", "nav.services": "Services", "nav.destinations": "Destinations",
    "nav.experience": "Experience", "nav.contact": "Contact",

    "hero.eyebrow": "Private Concierge · Lifestyle Management · Costa Blanca · Monaco · Ibiza",
    "hero.title1": "Beyond expectations.",
    "hero.title2": "Beyond ordinary.",
    "hero.sub": "Your private access to exceptional experiences and personalised lifestyle services.",
    "hero.cta": "Discover our services",
    "hero.cta2": "Make an enquiry",
    "hero.foot": "Whatever you need. Wherever you need it. We make it happen.",
    "hero.scroll": "Scroll",

    "intro.lead": "Exceptional access. Personal attention. Absolute discretion.",
    "intro.body": "From private travel and exclusive stays to bespoke experiences, acquisitions and personal requests, we take care of every detail through a trusted network of carefully selected partners.",
    "intro.single": "A single point of contact for everything that matters.",

    "about.index": "About",
    "about.title": "True luxury is trust.",
    "about.lead": "We believe true luxury is having someone you can trust with everything.",
    "about.p1": "We provide a personalised concierge service designed around the individual needs of each client. Through a carefully developed network of trusted partners, we coordinate exceptional experiences, private arrangements and everyday requests with the highest level of attention, discretion and professionalism.",
    "about.mission": "Our mission is simple: to make everything effortless.",
    "about.v1": "Personalised service and a direct, personal relationship.",
    "about.v2": "A private network of trusted providers and partners.",
    "about.v3": "In-depth knowledge of Costa Blanca, Monaco and Ibiza.",
    "about.v4": "Attention to both national and international clients.",
    "about.v5": "Confidentiality in every request.",
    "about.v6": "The ability to handle complex needs and special requests.",
    "about.portrait": "Your photo here",
    "about.portraitCap": "Your personal point of contact",

    "services.index": "Our Services",
    "services.title": "Everything, taken care of.",
    "services.sub": "Six departments, one dedicated contact. Organised so nothing is ever out of reach.",
    "svc.1.title": "Private Travel & Aviation",
    "svc.1.a": "Private and commercial flights", "svc.1.b": "Private jets and tailor-made flights",
    "svc.1.c": "Helicopters", "svc.1.d": "Private transfers and chauffeurs",
    "svc.1.e": "Land and maritime transport", "svc.1.f": "VIP airport services",
    "svc.1.g": "End-to-end travel planning",
    "svc.2.title": "Luxury Accommodation & Real Estate",
    "svc.2.a": "Private villa rentals", "svc.2.b": "Exclusive hotels and resorts",
    "svc.2.c": "Personalised stays", "svc.2.d": "Long-term rentals",
    "svc.2.e": "Property search and acquisition", "svc.2.f": "Real-estate support through specialist professionals",
    "svc.3.title": "Yachts & Maritime Services",
    "svc.3.a": "Yacht charter", "svc.3.b": "Purchase and sale of vessels",
    "svc.3.c": "Bespoke nautical experiences", "svc.3.d": "Crew and additional services",
    "svc.3.e": "Maritime transfers",
    "svc.4.title": "Events & Experiences",
    "svc.4.a": "Private event planning", "svc.4.b": "Celebrations and corporate events",
    "svc.4.c": "Private dinners and personal chefs", "svc.4.d": "VIP experiences",
    "svc.4.e": "Exclusive reservations", "svc.4.f": "Special occasions, arranged",
    "svc.5.title": "Private Shopping & Acquisitions",
    "svc.5.a": "Sourcing of exclusive watches", "svc.5.b": "Luxury goods",
    "svc.5.c": "Personal shopping", "svc.5.d": "Search for rare and special pieces",
    "svc.5.e": "High-end vehicle acquisitions", "svc.5.f": "Brokerage of special purchases via specialist partners",
    "svc.6.title": "Personal Assistance & Bespoke Requests",
    "svc.6.a": "Sourcing and coordination of lawyers", "svc.6.b": "Administrative management",
    "svc.6.c": "Personal assistance", "svc.6.d": "Finding professionals and specialists",
    "svc.6.e": "Solutions for business and personal needs", "svc.6.f": "Special and tailor-made requests",
    "services.note": "“No request is too specific. Tell us what you need, and we will explore how to make it happen.”",
    "services.disclaimer": "Legal, real-estate and other regulated matters are always carried out through duly qualified professionals. We provide the coordination and access to the right specialist.",

    "dest.index": "Our Destinations",
    "dest.title": "Where we work.",
    "dest.costablanca": "Our Mediterranean home. Private villas, exclusive properties, yachting and personalised lifestyle services.",
    "dest.monaco": "Access to an exceptional network of luxury services, private experiences and exclusive opportunities.",
    "dest.ibiza": "Bespoke stays, private events, yachts and unforgettable Mediterranean experiences.",
    "dest.note": "Our network extends beyond these destinations. Wherever your needs take you, we are ready to assist.",

    "exp.index": "The Experience",
    "exp.title": "How we work.",
    "exp.1.title": "Your Request", "exp.1.text": "You share your needs, preferences and expectations with us.",
    "exp.2.title": "Personalised Curation", "exp.2.text": "We identify the most suitable solutions through our trusted network.",
    "exp.3.title": "Coordination", "exp.3.text": "We manage the arrangements and coordinate every detail.",
    "exp.4.title": "Seamless Experience", "exp.4.text": "You enjoy the result while we take care of the process.",

    "disc.index": "Discretion & Trust",
    "disc.title": "Your privacy is our priority.",
    "disc.lead": "We understand that trust is the foundation of every relationship.",
    "disc.p1": "Every request is handled with the utmost discretion, professionalism and respect for your privacy. We value long-term relationships built on confidence, transparency and personal attention.",
    "disc.p2": "Your business is personal to us. Your privacy is respected at every step.",
    "disc.pil1.t": "Confidentiality", "disc.pil1.p": "Confidentiality agreements where appropriate and secure communication for every arrangement.",
    "disc.pil2.t": "Protected Data", "disc.pil2.p": "Limited access to personal data and careful handling of your information at all times.",
    "disc.pil3.t": "Trusted Partners", "disc.pil3.p": "A rigorously selected network of providers, chosen for reliability and discretion.",

    "contact.index": "Contact",
    "contact.title": "Let us take care of it.",
    "contact.lead": "Whatever you have in mind, we are here to assist.",
    "contact.p": "Share your request and your dedicated contact will reply personally and discreetly.",
    "contact.phone": "Phone", "contact.based": "Based in",
    "contact.wa": "Message us on WhatsApp",
    "form.name": "Name", "form.email": "Email", "form.phone": "Phone",
    "form.message": "How can we help you?", "form.send": "Send a private enquiry",
    "form.ok": "Thank you. Your enquiry is ready to send in your email client.",
    "form.err": "Please complete the required fields.",

    "footer.rights": "All rights reserved.",
    "footer.tagline": "Private Concierge & Lifestyle Management · Costa Blanca · Monaco · Ibiza"
  },

  es: {
    "brand.tag": "Conserjería Privada",
    "nav.about": "Nosotros", "nav.services": "Servicios", "nav.destinations": "Destinos",
    "nav.experience": "Cómo trabajamos", "nav.contact": "Contacto",

    "hero.eyebrow": "Conserjería Privada · Gestión de Estilo de Vida · Costa Blanca · Mónaco · Ibiza",
    "hero.title1": "Más allá de lo esperado.",
    "hero.title2": "Más allá de lo ordinario.",
    "hero.sub": "Tu acceso privado a experiencias excepcionales y servicios de estilo de vida personalizados.",
    "hero.cta": "Descubre nuestros servicios",
    "hero.cta2": "Solicitar asistencia",
    "hero.foot": "Lo que necesites. Donde lo necesites. Nosotros lo hacemos posible.",
    "hero.scroll": "Desliza",

    "intro.lead": "Acceso excepcional. Atención personal. Discreción absoluta.",
    "intro.body": "Desde viajes privados y estancias exclusivas hasta experiencias a medida, adquisiciones y peticiones personales, cuidamos cada detalle a través de una red de confianza de colaboradores cuidadosamente seleccionados.",
    "intro.single": "Una única persona de contacto para todo lo que importa.",

    "about.index": "Nosotros",
    "about.title": "El verdadero lujo es la confianza.",
    "about.lead": "Creemos que el verdadero lujo es tener a alguien en quien confiar para todo.",
    "about.p1": "Ofrecemos un servicio de conserjería personalizado, diseñado en torno a las necesidades individuales de cada cliente. A través de una red de colaboradores de confianza cuidadosamente desarrollada, coordinamos experiencias excepcionales, gestiones privadas y peticiones cotidianas con el máximo nivel de atención, discreción y profesionalidad.",
    "about.mission": "Nuestra misión es sencilla: hacer que todo resulte fácil.",
    "about.v1": "Servicio personalizado y trato directo.",
    "about.v2": "Red privada de proveedores y colaboradores de confianza.",
    "about.v3": "Conocimiento profundo de Costa Blanca, Mónaco e Ibiza.",
    "about.v4": "Atención a clientes nacionales e internacionales.",
    "about.v5": "Confidencialidad en cada solicitud.",
    "about.v6": "Capacidad de gestionar necesidades complejas y peticiones especiales.",
    "about.portrait": "Tu foto aquí",
    "about.portraitCap": "Tu persona de contacto",

    "services.index": "Nuestros Servicios",
    "services.title": "Todo, resuelto.",
    "services.sub": "Seis áreas, una única persona de contacto. Organizado para que nada quede fuera de tu alcance.",
    "svc.1.title": "Viajes Privados y Aviación",
    "svc.1.a": "Vuelos privados y comerciales", "svc.1.b": "Jets privados y vuelos a medida",
    "svc.1.c": "Helicópteros", "svc.1.d": "Transfers privados y chóferes",
    "svc.1.e": "Transporte terrestre y marítimo", "svc.1.f": "Servicios VIP en aeropuertos",
    "svc.1.g": "Organización integral de viajes",
    "svc.2.title": "Alojamiento de Lujo e Inmobiliario",
    "svc.2.a": "Alquiler de villas privadas", "svc.2.b": "Hoteles y resorts exclusivos",
    "svc.2.c": "Estancias personalizadas", "svc.2.d": "Alquileres de larga duración",
    "svc.2.e": "Búsqueda y adquisición de propiedades", "svc.2.f": "Asistencia inmobiliaria mediante profesionales especializados",
    "svc.3.title": "Yates y Servicios Marítimos",
    "svc.3.a": "Alquiler de yates", "svc.3.b": "Compra y venta de embarcaciones",
    "svc.3.c": "Experiencias náuticas a medida", "svc.3.d": "Tripulación y servicios adicionales",
    "svc.3.e": "Transfers marítimos",
    "svc.4.title": "Eventos y Experiencias",
    "svc.4.a": "Organización de eventos privados", "svc.4.b": "Celebraciones y eventos corporativos",
    "svc.4.c": "Cenas privadas y chefs personales", "svc.4.d": "Experiencias VIP",
    "svc.4.e": "Reservas exclusivas", "svc.4.f": "Organización de ocasiones especiales",
    "svc.5.title": "Compras Privadas y Adquisiciones",
    "svc.5.a": "Compra y búsqueda de relojes exclusivos", "svc.5.b": "Artículos de lujo",
    "svc.5.c": "Personal shopping", "svc.5.d": "Búsqueda de piezas especiales",
    "svc.5.e": "Adquisición de vehículos de alta gama", "svc.5.f": "Intermediación en compras especiales con colaboradores especializados",
    "svc.6.title": "Asistencia Personal y Peticiones a Medida",
    "svc.6.a": "Búsqueda y coordinación de abogados", "svc.6.b": "Gestiones administrativas",
    "svc.6.c": "Asistencia personal", "svc.6.d": "Búsqueda de profesionales y especialistas",
    "svc.6.e": "Soluciones para necesidades empresariales y personales", "svc.6.f": "Peticiones especiales y solicitudes a medida",
    "services.note": "«Ninguna petición es demasiado específica. Dinos qué necesitas y exploraremos cómo hacerlo posible.»",
    "services.disclaimer": "Las gestiones legales, inmobiliarias y otras actividades reguladas se realizan siempre a través de profesionales debidamente habilitados. Nosotros ofrecemos la coordinación y el acceso al especialista adecuado.",

    "dest.index": "Nuestros Destinos",
    "dest.title": "Dónde trabajamos.",
    "dest.costablanca": "Nuestro hogar mediterráneo. Villas privadas, propiedades exclusivas, yates y servicios de estilo de vida personalizados.",
    "dest.monaco": "Acceso a una red excepcional de servicios de lujo, experiencias privadas y oportunidades exclusivas.",
    "dest.ibiza": "Estancias a medida, eventos privados, yates y experiencias mediterráneas inolvidables.",
    "dest.note": "Nuestra red va más allá de estos destinos. Allá donde te lleven tus necesidades, estamos listos para asistirte.",

    "exp.index": "Cómo trabajamos",
    "exp.title": "Nuestro método.",
    "exp.1.title": "Tu Solicitud", "exp.1.text": "Nos compartes tus necesidades, preferencias y expectativas.",
    "exp.2.title": "Curación Personalizada", "exp.2.text": "Identificamos las soluciones más adecuadas a través de nuestra red de confianza.",
    "exp.3.title": "Coordinación", "exp.3.text": "Gestionamos las reservas y coordinamos cada detalle.",
    "exp.4.title": "Experiencia Impecable", "exp.4.text": "Tú disfrutas del resultado mientras nosotros nos ocupamos del proceso.",

    "disc.index": "Confianza y Privacidad",
    "disc.title": "Tu privacidad es nuestra prioridad.",
    "disc.lead": "Entendemos que la confianza es la base de toda relación.",
    "disc.p1": "Cada solicitud se gestiona con la máxima discreción, profesionalidad y respeto por tu privacidad. Valoramos las relaciones a largo plazo construidas sobre la confianza, la transparencia y la atención personal.",
    "disc.p2": "Tus asuntos son personales para nosotros. Tu privacidad se respeta en cada paso.",
    "disc.pil1.t": "Confidencialidad", "disc.pil1.p": "Acuerdos de confidencialidad cuando corresponde y comunicación segura en cada gestión.",
    "disc.pil2.t": "Datos Protegidos", "disc.pil2.p": "Acceso limitado a los datos personales y tratamiento cuidadoso de tu información en todo momento.",
    "disc.pil3.t": "Colaboradores de Confianza", "disc.pil3.p": "Una red de proveedores rigurosamente seleccionada por su fiabilidad y discreción.",

    "contact.index": "Contacto",
    "contact.title": "Déjalo en nuestras manos.",
    "contact.lead": "Sea lo que sea lo que tengas en mente, estamos aquí para ayudarte.",
    "contact.p": "Comparte tu solicitud y tu persona de contacto te responderá de forma personal y discreta.",
    "contact.phone": "Teléfono", "contact.based": "Ubicación",
    "contact.wa": "Escríbenos por WhatsApp",
    "form.name": "Nombre", "form.email": "Email", "form.phone": "Teléfono",
    "form.message": "¿En qué podemos ayudarte?", "form.send": "Enviar consulta privada",
    "form.ok": "Gracias. Tu consulta está lista para enviarse desde tu correo.",
    "form.err": "Por favor, completa los campos obligatorios.",

    "footer.rights": "Todos los derechos reservados.",
    "footer.tagline": "Conserjería Privada y Gestión de Estilo de Vida · Costa Blanca · Mónaco · Ibiza"
  }
};

/* ---------------------------------------------------------
   APPLY LANGUAGE
   --------------------------------------------------------- */
let currentLang = localStorage.getItem("lang") || "en";

function applyLang(lang){
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll(".lang button").forEach(b =>
    b.classList.toggle("active", b.dataset.lang === lang)
  );

  updateWhatsApp();
  localStorage.setItem("lang", lang);
}

function updateWhatsApp(){
  const msg = encodeURIComponent(CONFIG.waText[currentLang] || CONFIG.waText.en);
  const link = `https://wa.me/${CONFIG.whatsapp}?text=${msg}`;
  const wa = document.getElementById("waBtn");
  if (wa) wa.href = link;
}

document.querySelectorAll(".lang button").forEach(btn => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

/* ---------------------------------------------------------
   HEADER on scroll
   --------------------------------------------------------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive:true });
onScroll();

/* ---------------------------------------------------------
   MOBILE MENU
   --------------------------------------------------------- */
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
burger.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  burger.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
});
mobileMenu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    burger.classList.remove("open");
    document.body.style.overflow = "";
  })
);

/* ---------------------------------------------------------
   REVEAL ON SCROLL
   --------------------------------------------------------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold:0.12, rootMargin:"0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------------------------------------------------------
   CONTACT FORM  (mailto fallback — sin backend)
   --------------------------------------------------------- */
const form = document.getElementById("enquiryForm");
const formMsg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get("name") || "").trim();
  const email = (data.get("email") || "").trim();
  const phone = (data.get("phone") || "").trim();
  const message = (data.get("message") || "").trim();

  if (!name || !email || !message){
    formMsg.textContent = I18N[currentLang]["form.err"];
    return;
  }
  const subject = encodeURIComponent(`Private enquiry — ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
  );
  window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  formMsg.textContent = I18N[currentLang]["form.ok"];
  form.reset();
});

/* ---------------------------------------------------------
   INIT
   --------------------------------------------------------- */
document.getElementById("year").textContent = "2026";
// Rellena email/teléfono desde CONFIG (mantiene el HTML y los datos sincronizados)
(function syncContact(){
  const mail = document.querySelector('.contact__detail a[href^="mailto"]');
  if (mail){ mail.href = `mailto:${CONFIG.email}`; mail.childNodes[mail.childNodes.length-1].textContent = " " + CONFIG.email; }
  const tel = document.querySelector('.contact__detail a[href^="tel"]');
  if (tel){ tel.href = `tel:${CONFIG.phone.replace(/\s/g,"")}`; tel.childNodes[tel.childNodes.length-1].textContent = " " + CONFIG.phone; }
})();

applyLang(currentLang);
