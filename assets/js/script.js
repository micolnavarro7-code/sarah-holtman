/* =========================================================
   PRIVATE CONCIERGE — interactions + bilingual (EN / ES)
   ========================================================= */

/* ---------------------------------------------------------
   CONFIG — EDITA AQUÍ los datos reales
   --------------------------------------------------------- */
const CONFIG = {
  brandName:  "Sarah Holtman",
  email:      "sarahholtmanmanagement@gmail.com",  // ← email real (provisional hasta activar buzón del dominio)
  phone:      "+34 681 080 700",                   // ← teléfono real (mostrado)
  whatsapp:   "34681080700",                       // ← WhatsApp SIN + ni espacios (país+número)
  waText: {
    en: "Hello, I would like to make a private enquiry.",
    es: "Hola, me gustaría realizar una consulta privada.",
    fr: "Bonjour, je souhaiterais faire une demande privée.",
    it: "Salve, vorrei fare una richiesta privata."
  }
};

/* ---------------------------------------------------------
   DICCIONARIO DE TRADUCCIONES
   --------------------------------------------------------- */
const I18N = {
  en: {
    "brand.tag": "Private Concierge · Lifestyle Management · Private Acquisitions",
    "nav.about": "About", "nav.services": "Services", "nav.destinations": "Destinations",
    "nav.experience": "Experience", "nav.contact": "Contact",

    "hero.eyebrow": "Private Concierge · Lifestyle Management · Private Acquisitions",
    "hero.place": "Costa Blanca · Ibiza · Monaco",
    "hero.sub": "A trusted person, a world of possibilities.",
    "hero.sub2": "We take care of every detail so that you only have to enjoy your time.",
    "hero.cta": "Discover our services",
    "hero.cta2": "Make an enquiry",
    "hero.foot": "Whatever you need. Wherever you need it. We make it possible.",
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
    "svc.5.g": "Works of art",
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
    "footer.tagline": "Private Concierge · Lifestyle Management · Private Acquisitions · Costa Blanca · Ibiza · Monaco"
  },

  es: {
    "brand.tag": "Conserjería Privada · Gestión de Estilo de Vida · Compras Exclusivas",
    "nav.about": "Nosotros", "nav.services": "Servicios", "nav.destinations": "Destinos",
    "nav.experience": "Cómo trabajamos", "nav.contact": "Contacto",

    "hero.eyebrow": "Conserjería Privada · Gestión de Estilo de Vida · Compras Exclusivas",
    "hero.place": "Costa Blanca · Ibiza · Mónaco",
    "hero.sub": "Una persona de confianza, un mundo de posibilidades.",
    "hero.sub2": "Nos ocupamos de cada detalle para que tú solo tengas que disfrutar de tu tiempo.",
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
    "svc.5.g": "Piezas de arte",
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
    "footer.tagline": "Conserjería Privada · Gestión de Estilo de Vida · Compras Exclusivas · Costa Blanca · Ibiza · Mónaco"
  },

  fr: {
    "brand.tag": "Conciergerie Privée · Lifestyle Management · Acquisitions Privées",
    "nav.about": "À propos", "nav.services": "Services", "nav.destinations": "Destinations",
    "nav.experience": "Notre méthode", "nav.contact": "Contact",

    "hero.eyebrow": "Conciergerie Privée · Lifestyle Management · Acquisitions Privées",
    "hero.place": "Costa Blanca · Ibiza · Monaco",
    "hero.sub": "Une personne de confiance, un monde de possibilités.",
    "hero.sub2": "Nous nous occupons de chaque détail pour que vous n'ayez qu'à profiter de votre temps.",
    "hero.cta": "Découvrir nos services",
    "hero.cta2": "Faire une demande",
    "hero.foot": "Ce dont vous avez besoin. Où que vous soyez. Nous le rendons possible.",
    "hero.scroll": "Défiler",

    "intro.lead": "Un accès exceptionnel. Une attention personnelle. Une discrétion absolue.",
    "intro.body": "Des voyages privés et des séjours exclusifs aux expériences sur mesure, acquisitions et demandes personnelles, nous prenons soin de chaque détail à travers un réseau de confiance de partenaires soigneusement sélectionnés.",
    "intro.single": "Un seul interlocuteur pour tout ce qui compte.",

    "about.index": "À propos",
    "about.title": "Le vrai luxe, c'est la confiance.",
    "about.lead": "Nous croyons que le vrai luxe, c'est d'avoir quelqu'un à qui confier tout.",
    "about.p1": "Nous offrons un service de conciergerie personnalisé, conçu autour des besoins individuels de chaque client. Grâce à un réseau de partenaires de confiance soigneusement développé, nous coordonnons des expériences exceptionnelles, des démarches privées et des demandes quotidiennes avec le plus haut niveau d'attention, de discrétion et de professionnalisme.",
    "about.mission": "Notre mission est simple : rendre tout plus facile.",
    "about.v1": "Un service personnalisé et une relation directe.",
    "about.v2": "Un réseau privé de prestataires et partenaires de confiance.",
    "about.v4": "Attention aux clients nationaux et internationaux.",
    "about.v5": "Confidentialité pour chaque demande.",
    "about.v6": "La capacité de gérer des besoins complexes et des demandes spéciales.",
    "about.portrait": "Votre photo ici",
    "about.portraitCap": "Votre interlocutrice personnelle",

    "services.index": "Nos Services",
    "services.title": "Tout, pris en charge.",
    "services.sub": "Six domaines, un seul interlocuteur. Organisé pour que rien ne soit jamais hors de portée.",
    "svc.1.title": "Voyages Privés & Aviation",
    "svc.1.a": "Vols privés et commerciaux", "svc.1.b": "Jets privés et vols sur mesure",
    "svc.1.c": "Hélicoptères", "svc.1.d": "Transferts privés et chauffeurs",
    "svc.1.e": "Transport terrestre et maritime", "svc.1.f": "Services VIP en aéroport",
    "svc.1.g": "Organisation complète de voyages",
    "svc.2.title": "Hébergement de Luxe & Immobilier",
    "svc.2.a": "Location de villas privées", "svc.2.b": "Hôtels et resorts exclusifs",
    "svc.2.c": "Séjours personnalisés", "svc.2.d": "Locations de longue durée",
    "svc.2.e": "Recherche et acquisition de propriétés", "svc.2.f": "Accompagnement immobilier par des professionnels spécialisés",
    "svc.3.title": "Yachts & Services Maritimes",
    "svc.3.a": "Location de yachts", "svc.3.b": "Achat et vente de bateaux",
    "svc.3.c": "Expériences nautiques sur mesure", "svc.3.d": "Équipage et services complémentaires",
    "svc.3.e": "Transferts maritimes",
    "svc.4.title": "Événements & Expériences",
    "svc.4.a": "Organisation d'événements privés", "svc.4.b": "Célébrations et événements d'entreprise",
    "svc.4.c": "Dîners privés et chefs à domicile", "svc.4.d": "Expériences VIP",
    "svc.4.e": "Réservations exclusives", "svc.4.f": "Occasions spéciales, organisées",
    "svc.5.title": "Achats Privés & Acquisitions",
    "svc.5.a": "Recherche de montres exclusives", "svc.5.b": "Articles de luxe",
    "svc.5.c": "Personal shopping", "svc.5.d": "Recherche de pièces rares et spéciales",
    "svc.5.e": "Acquisition de véhicules haut de gamme", "svc.5.f": "Intermédiation d'achats spéciaux via des partenaires spécialisés",
    "svc.5.g": "Œuvres d'art",
    "svc.6.title": "Assistance Personnelle & Demandes Sur Mesure",
    "svc.6.a": "Recherche et coordination d'avocats", "svc.6.b": "Gestion administrative",
    "svc.6.c": "Assistance personnelle", "svc.6.d": "Recherche de professionnels et spécialistes",
    "svc.6.e": "Solutions pour besoins professionnels et personnels", "svc.6.f": "Demandes spéciales et sur mesure",
    "services.note": "« Aucune demande n'est trop spécifique. Dites-nous ce dont vous avez besoin et nous explorerons comment le rendre possible. »",
    "services.disclaimer": "Les démarches juridiques, immobilières et autres activités réglementées sont toujours réalisées par des professionnels dûment habilités. Nous assurons la coordination et l'accès au spécialiste adéquat.",

    "dest.index": "Nos Destinations",
    "dest.title": "Où nous intervenons.",
    "dest.costablanca": "Notre foyer méditerranéen. Villas privées, propriétés exclusives, yachting et services de style de vie personnalisés.",
    "dest.monaco": "Accès à un réseau exceptionnel de services de luxe, d'expériences privées et d'opportunités exclusives.",
    "dest.ibiza": "Séjours sur mesure, événements privés, yachts et expériences méditerranéennes inoubliables.",
    "dest.note": "Notre réseau s'étend au-delà de ces destinations. Où que vos besoins vous mènent, nous sommes prêts à vous assister.",

    "exp.index": "Notre méthode",
    "exp.title": "Comment nous travaillons.",
    "exp.1.title": "Votre Demande", "exp.1.text": "Vous nous partagez vos besoins, préférences et attentes.",
    "exp.2.title": "Curation Personnalisée", "exp.2.text": "Nous identifions les solutions les plus adaptées grâce à notre réseau de confiance.",
    "exp.3.title": "Coordination", "exp.3.text": "Nous gérons les réservations et coordonnons chaque détail.",
    "exp.4.title": "Expérience Impeccable", "exp.4.text": "Vous profitez du résultat pendant que nous nous occupons du processus.",

    "disc.index": "Confiance & Discrétion",
    "disc.title": "Votre vie privée est notre priorité.",
    "disc.lead": "Nous comprenons que la confiance est le fondement de toute relation.",
    "disc.p1": "Chaque demande est traitée avec la plus grande discrétion, le professionnalisme et le respect de votre vie privée. Nous valorisons les relations à long terme fondées sur la confiance, la transparence et l'attention personnelle.",
    "disc.p2": "Vos affaires sont personnelles pour nous. Votre vie privée est respectée à chaque étape.",
    "disc.pil1.t": "Confidentialité", "disc.pil1.p": "Accords de confidentialité le cas échéant et communication sécurisée pour chaque démarche.",
    "disc.pil2.t": "Données Protégées", "disc.pil2.p": "Accès limité aux données personnelles et traitement soigneux de vos informations à tout moment.",
    "disc.pil3.t": "Partenaires de Confiance", "disc.pil3.p": "Un réseau de prestataires rigoureusement sélectionné pour sa fiabilité et sa discrétion.",

    "contact.index": "Contact",
    "contact.title": "Laissez-nous nous en occuper.",
    "contact.lead": "Quoi que vous ayez en tête, nous sommes là pour vous aider.",
    "contact.p": "Partagez votre demande et votre interlocutrice vous répondra de manière personnelle et discrète.",
    "contact.phone": "Téléphone", "contact.based": "Localisation",
    "contact.wa": "Écrivez-nous sur WhatsApp",
    "form.name": "Nom", "form.email": "Email", "form.phone": "Téléphone",
    "form.message": "Comment pouvons-nous vous aider ?", "form.send": "Envoyer une demande privée",
    "form.ok": "Merci. Votre demande est prête à être envoyée depuis votre messagerie.",
    "form.err": "Veuillez compléter les champs obligatoires.",

    "footer.rights": "Tous droits réservés.",
    "footer.tagline": "Conciergerie Privée · Lifestyle Management · Acquisitions Privées · Costa Blanca · Ibiza · Monaco"
  },

  it: {
    "brand.tag": "Concierge Privato · Lifestyle Management · Acquisizioni Private",
    "nav.about": "Chi siamo", "nav.services": "Servizi", "nav.destinations": "Destinazioni",
    "nav.experience": "Come lavoriamo", "nav.contact": "Contatti",

    "hero.eyebrow": "Concierge Privato · Lifestyle Management · Acquisizioni Private",
    "hero.place": "Costa Blanca · Ibiza · Monaco",
    "hero.sub": "Una persona di fiducia, un mondo di possibilità.",
    "hero.sub2": "Ci occupiamo di ogni dettaglio perché tu debba solo goderti il tuo tempo.",
    "hero.cta": "Scopri i nostri servizi",
    "hero.cta2": "Richiedi assistenza",
    "hero.foot": "Qualunque cosa ti serva. Ovunque ti serva. Noi la rendiamo possibile.",
    "hero.scroll": "Scorri",

    "intro.lead": "Accesso eccezionale. Attenzione personale. Discrezione assoluta.",
    "intro.body": "Dai viaggi privati e i soggiorni esclusivi alle esperienze su misura, acquisizioni e richieste personali, ci prendiamo cura di ogni dettaglio attraverso una rete di fiducia di partner accuratamente selezionati.",
    "intro.single": "Un unico punto di contatto per tutto ciò che conta.",

    "about.index": "Chi siamo",
    "about.title": "Il vero lusso è la fiducia.",
    "about.lead": "Crediamo che il vero lusso sia avere qualcuno a cui affidare tutto.",
    "about.p1": "Offriamo un servizio di concierge personalizzato, pensato attorno alle esigenze individuali di ogni cliente. Attraverso una rete di partner di fiducia accuratamente sviluppata, coordiniamo esperienze eccezionali, gestioni private e richieste quotidiane con il massimo livello di attenzione, discrezione e professionalità.",
    "about.mission": "La nostra missione è semplice: rendere tutto facile.",
    "about.v1": "Servizio personalizzato e rapporto diretto.",
    "about.v2": "Una rete privata di fornitori e partner di fiducia.",
    "about.v4": "Attenzione ai clienti nazionali e internazionali.",
    "about.v5": "Riservatezza in ogni richiesta.",
    "about.v6": "La capacità di gestire esigenze complesse e richieste speciali.",
    "about.portrait": "La tua foto qui",
    "about.portraitCap": "La tua persona di contatto",

    "services.index": "I Nostri Servizi",
    "services.title": "Tutto, gestito.",
    "services.sub": "Sei aree, un unico punto di contatto. Organizzato affinché nulla sia mai fuori portata.",
    "svc.1.title": "Viaggi Privati & Aviazione",
    "svc.1.a": "Voli privati e commerciali", "svc.1.b": "Jet privati e voli su misura",
    "svc.1.c": "Elicotteri", "svc.1.d": "Transfer privati e autisti",
    "svc.1.e": "Trasporto terrestre e marittimo", "svc.1.f": "Servizi VIP in aeroporto",
    "svc.1.g": "Organizzazione completa dei viaggi",
    "svc.2.title": "Alloggi di Lusso & Immobiliare",
    "svc.2.a": "Affitto di ville private", "svc.2.b": "Hotel e resort esclusivi",
    "svc.2.c": "Soggiorni personalizzati", "svc.2.d": "Affitti a lungo termine",
    "svc.2.e": "Ricerca e acquisizione di immobili", "svc.2.f": "Assistenza immobiliare tramite professionisti specializzati",
    "svc.3.title": "Yacht & Servizi Marittimi",
    "svc.3.a": "Noleggio di yacht", "svc.3.b": "Compravendita di imbarcazioni",
    "svc.3.c": "Esperienze nautiche su misura", "svc.3.d": "Equipaggio e servizi aggiuntivi",
    "svc.3.e": "Transfer marittimi",
    "svc.4.title": "Eventi & Esperienze",
    "svc.4.a": "Organizzazione di eventi privati", "svc.4.b": "Celebrazioni ed eventi aziendali",
    "svc.4.c": "Cene private e chef personali", "svc.4.d": "Esperienze VIP",
    "svc.4.e": "Prenotazioni esclusive", "svc.4.f": "Occasioni speciali, organizzate",
    "svc.5.title": "Shopping Privato & Acquisizioni",
    "svc.5.a": "Ricerca di orologi esclusivi", "svc.5.b": "Articoli di lusso",
    "svc.5.c": "Personal shopping", "svc.5.d": "Ricerca di pezzi rari e speciali",
    "svc.5.e": "Acquisizione di veicoli di alta gamma", "svc.5.f": "Intermediazione di acquisti speciali tramite partner specializzati",
    "svc.5.g": "Opere d'arte",
    "svc.6.title": "Assistenza Personale & Richieste Su Misura",
    "svc.6.a": "Ricerca e coordinamento di avvocati", "svc.6.b": "Gestioni amministrative",
    "svc.6.c": "Assistenza personale", "svc.6.d": "Ricerca di professionisti e specialisti",
    "svc.6.e": "Soluzioni per esigenze aziendali e personali", "svc.6.f": "Richieste speciali e su misura",
    "services.note": "«Nessuna richiesta è troppo specifica. Dicci di cosa hai bisogno ed esploreremo come renderlo possibile.»",
    "services.disclaimer": "Le pratiche legali, immobiliari e altre attività regolamentate vengono sempre svolte tramite professionisti debitamente abilitati. Noi offriamo il coordinamento e l'accesso allo specialista adeguato.",

    "dest.index": "Le Nostre Destinazioni",
    "dest.title": "Dove operiamo.",
    "dest.costablanca": "La nostra casa mediterranea. Ville private, proprietà esclusive, yachting e servizi di lifestyle personalizzati.",
    "dest.monaco": "Accesso a una rete eccezionale di servizi di lusso, esperienze private e opportunità esclusive.",
    "dest.ibiza": "Soggiorni su misura, eventi privati, yacht ed esperienze mediterranee indimenticabili.",
    "dest.note": "La nostra rete va oltre queste destinazioni. Ovunque ti portino le tue esigenze, siamo pronti ad assisterti.",

    "exp.index": "Come lavoriamo",
    "exp.title": "Il nostro metodo.",
    "exp.1.title": "La Tua Richiesta", "exp.1.text": "Ci condividi le tue esigenze, preferenze e aspettative.",
    "exp.2.title": "Selezione Personalizzata", "exp.2.text": "Individuiamo le soluzioni più adatte attraverso la nostra rete di fiducia.",
    "exp.3.title": "Coordinamento", "exp.3.text": "Gestiamo le prenotazioni e coordiniamo ogni dettaglio.",
    "exp.4.title": "Esperienza Impeccabile", "exp.4.text": "Tu godi del risultato mentre noi ci occupiamo del processo.",

    "disc.index": "Fiducia & Riservatezza",
    "disc.title": "La tua privacy è la nostra priorità.",
    "disc.lead": "Comprendiamo che la fiducia è il fondamento di ogni relazione.",
    "disc.p1": "Ogni richiesta viene gestita con la massima discrezione, professionalità e rispetto per la tua privacy. Valorizziamo le relazioni a lungo termine costruite sulla fiducia, la trasparenza e l'attenzione personale.",
    "disc.p2": "I tuoi affari sono personali per noi. La tua privacy è rispettata a ogni passo.",
    "disc.pil1.t": "Riservatezza", "disc.pil1.p": "Accordi di riservatezza quando opportuno e comunicazione sicura per ogni gestione.",
    "disc.pil2.t": "Dati Protetti", "disc.pil2.p": "Accesso limitato ai dati personali e trattamento accurato delle tue informazioni in ogni momento.",
    "disc.pil3.t": "Partner di Fiducia", "disc.pil3.p": "Una rete di fornitori rigorosamente selezionata per affidabilità e discrezione.",

    "contact.index": "Contatti",
    "contact.title": "Lascia fare a noi.",
    "contact.lead": "Qualunque cosa tu abbia in mente, siamo qui per aiutarti.",
    "contact.p": "Condividi la tua richiesta e la tua persona di contatto ti risponderà in modo personale e discreto.",
    "contact.phone": "Telefono", "contact.based": "Sede",
    "contact.wa": "Scrivici su WhatsApp",
    "form.name": "Nome", "form.email": "Email", "form.phone": "Telefono",
    "form.message": "Come possiamo aiutarti?", "form.send": "Invia una richiesta privata",
    "form.ok": "Grazie. La tua richiesta è pronta per essere inviata dal tuo client di posta.",
    "form.err": "Per favore, compila i campi obbligatori.",

    "footer.rights": "Tutti i diritti riservati.",
    "footer.tagline": "Concierge Privato · Lifestyle Management · Acquisizioni Private · Costa Blanca · Ibiza · Monaco"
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
