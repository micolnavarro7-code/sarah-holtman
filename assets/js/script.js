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
    "brand.tag": "Private Concierge\u00a0· Lifestyle Management\u00a0· Private Acquisitions",
    "nav.about": "About", "nav.services": "Services", "nav.destinations": "Destinations",
    "nav.experience": "Experience", "nav.contact": "Contact",

    "hero.eyebrow": "Private Concierge\u00a0· Lifestyle Management\u00a0· Private Acquisitions",
    "hero.place": "Costa Blanca\u00a0· Ibiza\u00a0· Monaco",
    "hero.sub": "A trusted person, a world of\u00a0possibilities.",
    "hero.sub2": "We take care of every detail so that you only have to enjoy your\u00a0time.",
    "hero.cta": "Discover our\u00a0services",
    "hero.cta2": "Make an\u00a0enquiry",
    "hero.foot": "Whatever you need. Wherever you need it. We make it\u00a0possible.",
    "hero.scroll": "Scroll",

    "intro.lead": "Exceptional access. Personal attention. Absolute\u00a0discretion.",
    "intro.body": "From private travel and exclusive stays to bespoke experiences, acquisitions and personal requests, we take care of every detail through a trusted network of carefully selected\u00a0partners.",
    "intro.single": "A single point of contact for everything that\u00a0matters.",

    "about.index": "About",
    "about.title": "True luxury is\u00a0trust.",
    "about.lead": "We believe true luxury is having someone you can trust with\u00a0everything.",
    "about.p1": "We provide a personalised concierge service designed around the individual needs of each client. Through a carefully developed network of trusted partners, we coordinate exceptional experiences, private arrangements and everyday requests with the highest level of attention, discretion and\u00a0professionalism.",
    "about.mission": "Our mission is simple: to make everything\u00a0effortless.",
    "about.v1": "Personalised service and a direct, personal\u00a0relationship.",
    "about.v2": "A private network of trusted providers and\u00a0partners.",
    "about.v4": "Attention to both national and international\u00a0clients.",
    "about.v5": "Confidentiality in every\u00a0request.",
    "about.v6": "The ability to handle complex needs and special\u00a0requests.",
    "about.portrait": "Your photo\u00a0here",
    "about.portraitCap": "Your personal point of\u00a0contact",

    "services.index": "Our\u00a0Services",
    "services.title": "Everything, taken care\u00a0of.",
    "services.sub": "Six departments, one dedicated contact. Organised so nothing is ever out of\u00a0reach.",
    "svc.1.title": "Private Travel &\u00a0Aviation",
    "svc.1.a": "Private and commercial\u00a0flights", "svc.1.b": "Private jets and tailor-made\u00a0flights",
    "svc.1.c": "Helicopters", "svc.1.d": "Private transfers and\u00a0chauffeurs",
    "svc.1.e": "Land and maritime\u00a0transport", "svc.1.f": "VIP airport\u00a0services",
    "svc.1.g": "End-to-end travel\u00a0planning",
    "svc.2.title": "Luxury Accommodation & Real\u00a0Estate",
    "svc.2.a": "Private villa\u00a0rentals", "svc.2.b": "Exclusive hotels and\u00a0resorts",
    "svc.2.c": "Personalised\u00a0stays", "svc.2.d": "Long-term\u00a0rentals",
    "svc.2.e": "Property search and\u00a0acquisition", "svc.2.f": "Real-estate support through specialist\u00a0professionals",
    "svc.3.title": "Yachts & Maritime\u00a0Services",
    "svc.3.a": "Yacht\u00a0charter", "svc.3.b": "Purchase and sale of\u00a0vessels",
    "svc.3.c": "Bespoke nautical\u00a0experiences", "svc.3.d": "Crew and additional\u00a0services",
    "svc.3.e": "Maritime\u00a0transfers",
    "svc.4.title": "Events &\u00a0Experiences",
    "svc.4.a": "Private event\u00a0planning", "svc.4.b": "Celebrations and corporate\u00a0events",
    "svc.4.c": "Private dinners and personal\u00a0chefs", "svc.4.d": "VIP\u00a0experiences",
    "svc.4.e": "Exclusive\u00a0reservations", "svc.4.f": "Special occasions,\u00a0arranged",
    "svc.5.title": "Private Shopping &\u00a0Acquisitions",
    "svc.5.a": "Sourcing of exclusive\u00a0watches", "svc.5.b": "Luxury\u00a0goods",
    "svc.5.c": "Personal\u00a0shopping", "svc.5.d": "Search for rare and special\u00a0pieces",
    "svc.5.e": "High-end vehicle\u00a0acquisitions", "svc.5.f": "Brokerage of special purchases via specialist\u00a0partners",
    "svc.5.g": "Works of\u00a0art",
    "svc.6.title": "Personal Assistance & Bespoke\u00a0Requests",
    "svc.6.a": "Sourcing and coordination of\u00a0lawyers", "svc.6.b": "Administrative\u00a0management",
    "svc.6.c": "Personal\u00a0assistance", "svc.6.d": "Finding professionals and\u00a0specialists",
    "svc.6.e": "Solutions for business and personal\u00a0needs", "svc.6.f": "Special and tailor-made\u00a0requests",
    "services.note": "“No request is too specific. Tell us what you need, and we will explore how to make it\u00a0happen.”",
    "services.disclaimer": "Legal, real-estate and other regulated matters are always carried out through duly qualified professionals. We provide the coordination and access to the right\u00a0specialist.",

    "dest.index": "Our\u00a0Destinations",
    "dest.title": "Where we\u00a0work.",
    "dest.costablanca": "Our Mediterranean home. Private villas, exclusive properties, yachting and personalised lifestyle\u00a0services.",
    "dest.monaco": "Access to an exceptional network of luxury services, private experiences and exclusive\u00a0opportunities.",
    "dest.ibiza": "Bespoke stays, private events, yachts and unforgettable Mediterranean\u00a0experiences.",
    "dest.note": "Our network extends beyond these destinations. Wherever your needs take you, we are ready to\u00a0assist.",

    "exp.index": "The\u00a0Experience",
    "exp.title": "How we\u00a0work.",
    "exp.1.title": "Your\u00a0Request", "exp.1.text": "You share your needs, preferences and expectations with\u00a0us.",
    "exp.2.title": "Personalised\u00a0Curation", "exp.2.text": "We identify the most suitable solutions through our trusted\u00a0network.",
    "exp.3.title": "Coordination", "exp.3.text": "We manage the arrangements and coordinate every\u00a0detail.",
    "exp.4.title": "Seamless\u00a0Experience", "exp.4.text": "You enjoy the result while we take care of the\u00a0process.",

    "disc.index": "Discretion &\u00a0Trust",
    "disc.title": "Your privacy is our\u00a0priority.",
    "disc.lead": "We understand that trust is the foundation of every\u00a0relationship.",
    "disc.p1": "Every request is handled with the utmost discretion, professionalism and respect for your privacy. We value long-term relationships built on confidence, transparency and personal\u00a0attention.",
    "disc.p2": "Your business is personal to us. Your privacy is respected at every\u00a0step.",
    "disc.pil1.t": "Confidentiality", "disc.pil1.p": "Confidentiality agreements where appropriate and secure communication for every\u00a0arrangement.",
    "disc.pil2.t": "Protected\u00a0Data", "disc.pil2.p": "Limited access to personal data and careful handling of your information at all\u00a0times.",
    "disc.pil3.t": "Trusted\u00a0Partners", "disc.pil3.p": "A rigorously selected network of providers, chosen for reliability and\u00a0discretion.",

    "contact.index": "Contact",
    "contact.title": "Let us take care of\u00a0it.",
    "contact.lead": "Whatever you have in mind, we are here to\u00a0assist.",
    "contact.p": "Share your request and your dedicated contact will reply personally and\u00a0discreetly.",
    "contact.phone": "Phone", "contact.based": "Based\u00a0in",
    "contact.wa": "Message us on\u00a0WhatsApp",
    "form.name": "Name", "form.email": "Email", "form.phone": "Phone",
    "form.message": "How can we help\u00a0you?", "form.send": "Send a private\u00a0enquiry",
    "form.ok": "Thank you. Your enquiry is ready to send in your email\u00a0client.",
    "form.err": "Please complete the required\u00a0fields.",

    "footer.rights": "All rights\u00a0reserved.",
    "footer.tagline": "Private Concierge\u00a0· Lifestyle Management\u00a0· Private Acquisitions\u00a0· Costa Blanca\u00a0· Ibiza\u00a0· Monaco"
  },

  es: {
    "brand.tag": "Conserjería Privada\u00a0· Gestión de Estilo de Vida\u00a0· Compras Exclusivas",
    "nav.about": "Nosotros", "nav.services": "Servicios", "nav.destinations": "Destinos",
    "nav.experience": "Cómo\u00a0trabajamos", "nav.contact": "Contacto",

    "hero.eyebrow": "Conserjería Privada\u00a0· Gestión de Estilo de Vida\u00a0· Compras Exclusivas",
    "hero.place": "Costa Blanca\u00a0· Ibiza\u00a0· Mónaco",
    "hero.sub": "Una persona de confianza, un mundo de\u00a0posibilidades.",
    "hero.sub2": "Nos ocupamos de cada detalle para que tú solo tengas que disfrutar de tu\u00a0tiempo.",
    "hero.cta": "Descubre nuestros\u00a0servicios",
    "hero.cta2": "Solicitar\u00a0asistencia",
    "hero.foot": "Lo que necesites. Donde lo necesites. Nosotros lo hacemos\u00a0posible.",
    "hero.scroll": "Desliza",

    "intro.lead": "Acceso excepcional. Atención personal. Discreción\u00a0absoluta.",
    "intro.body": "Desde viajes privados y estancias exclusivas hasta experiencias a medida, adquisiciones y peticiones personales, cuidamos cada detalle a través de una red de confianza de colaboradores cuidadosamente\u00a0seleccionados.",
    "intro.single": "Una única persona de contacto para todo lo que\u00a0importa.",

    "about.index": "Nosotros",
    "about.title": "El verdadero lujo es la\u00a0confianza.",
    "about.lead": "Creemos que el verdadero lujo es tener a alguien en quien confiar para\u00a0todo.",
    "about.p1": "Ofrecemos un servicio de conserjería personalizado, diseñado en torno a las necesidades individuales de cada cliente. A través de una red de colaboradores de confianza cuidadosamente desarrollada, coordinamos experiencias excepcionales, gestiones privadas y peticiones cotidianas con el máximo nivel de atención, discreción y\u00a0profesionalidad.",
    "about.mission": "Nuestra misión es sencilla: hacer que todo resulte\u00a0fácil.",
    "about.v1": "Servicio personalizado y trato\u00a0directo.",
    "about.v2": "Red privada de proveedores y colaboradores de\u00a0confianza.",
    "about.v4": "Atención a clientes nacionales e\u00a0internacionales.",
    "about.v5": "Confidencialidad en cada\u00a0solicitud.",
    "about.v6": "Capacidad de gestionar necesidades complejas y peticiones\u00a0especiales.",
    "about.portrait": "Tu foto\u00a0aquí",
    "about.portraitCap": "Tu persona de\u00a0contacto",

    "services.index": "Nuestros\u00a0Servicios",
    "services.title": "Todo,\u00a0resuelto.",
    "services.sub": "Seis áreas, una única persona de contacto. Organizado para que nada quede fuera de tu\u00a0alcance.",
    "svc.1.title": "Viajes Privados y\u00a0Aviación",
    "svc.1.a": "Vuelos privados y\u00a0comerciales", "svc.1.b": "Jets privados y vuelos a\u00a0medida",
    "svc.1.c": "Helicópteros", "svc.1.d": "Transfers privados y\u00a0chóferes",
    "svc.1.e": "Transporte terrestre y\u00a0marítimo", "svc.1.f": "Servicios VIP en\u00a0aeropuertos",
    "svc.1.g": "Organización integral de\u00a0viajes",
    "svc.2.title": "Alojamiento de Lujo e\u00a0Inmobiliario",
    "svc.2.a": "Alquiler de villas\u00a0privadas", "svc.2.b": "Hoteles y resorts\u00a0exclusivos",
    "svc.2.c": "Estancias\u00a0personalizadas", "svc.2.d": "Alquileres de larga\u00a0duración",
    "svc.2.e": "Búsqueda y adquisición de\u00a0propiedades", "svc.2.f": "Asistencia inmobiliaria mediante profesionales\u00a0especializados",
    "svc.3.title": "Yates y Servicios\u00a0Marítimos",
    "svc.3.a": "Alquiler de\u00a0yates", "svc.3.b": "Compra y venta de\u00a0embarcaciones",
    "svc.3.c": "Experiencias náuticas a\u00a0medida", "svc.3.d": "Tripulación y servicios\u00a0adicionales",
    "svc.3.e": "Transfers\u00a0marítimos",
    "svc.4.title": "Eventos y\u00a0Experiencias",
    "svc.4.a": "Organización de eventos\u00a0privados", "svc.4.b": "Celebraciones y eventos\u00a0corporativos",
    "svc.4.c": "Cenas privadas y chefs\u00a0personales", "svc.4.d": "Experiencias\u00a0VIP",
    "svc.4.e": "Reservas\u00a0exclusivas", "svc.4.f": "Organización de ocasiones\u00a0especiales",
    "svc.5.title": "Compras Privadas y\u00a0Adquisiciones",
    "svc.5.a": "Compra y búsqueda de relojes\u00a0exclusivos", "svc.5.b": "Artículos de\u00a0lujo",
    "svc.5.c": "Personal\u00a0shopping", "svc.5.d": "Búsqueda de piezas\u00a0especiales",
    "svc.5.e": "Adquisición de vehículos de alta\u00a0gama", "svc.5.f": "Intermediación en compras especiales con colaboradores\u00a0especializados",
    "svc.5.g": "Piezas de\u00a0arte",
    "svc.6.title": "Asistencia Personal y Peticiones a\u00a0Medida",
    "svc.6.a": "Búsqueda y coordinación de\u00a0abogados", "svc.6.b": "Gestiones\u00a0administrativas",
    "svc.6.c": "Asistencia\u00a0personal", "svc.6.d": "Búsqueda de profesionales y\u00a0especialistas",
    "svc.6.e": "Soluciones para necesidades empresariales y\u00a0personales", "svc.6.f": "Peticiones especiales y solicitudes a\u00a0medida",
    "services.note": "«Ninguna petición es demasiado específica. Dinos qué necesitas y exploraremos cómo hacerlo\u00a0posible.»",
    "services.disclaimer": "Las gestiones legales, inmobiliarias y otras actividades reguladas se realizan siempre a través de profesionales debidamente habilitados. Nosotros ofrecemos la coordinación y el acceso al especialista\u00a0adecuado.",

    "dest.index": "Nuestros\u00a0Destinos",
    "dest.title": "Dónde\u00a0trabajamos.",
    "dest.costablanca": "Nuestro hogar mediterráneo. Villas privadas, propiedades exclusivas, yates y servicios de estilo de vida\u00a0personalizados.",
    "dest.monaco": "Acceso a una red excepcional de servicios de lujo, experiencias privadas y oportunidades\u00a0exclusivas.",
    "dest.ibiza": "Estancias a medida, eventos privados, yates y experiencias mediterráneas\u00a0inolvidables.",
    "dest.note": "Nuestra red va más allá de estos destinos. Allá donde te lleven tus necesidades, estamos listos para\u00a0asistirte.",

    "exp.index": "Cómo\u00a0trabajamos",
    "exp.title": "Nuestro\u00a0método.",
    "exp.1.title": "Tu\u00a0Solicitud", "exp.1.text": "Nos compartes tus necesidades, preferencias y\u00a0expectativas.",
    "exp.2.title": "Curación\u00a0Personalizada", "exp.2.text": "Identificamos las soluciones más adecuadas a través de nuestra red de\u00a0confianza.",
    "exp.3.title": "Coordinación", "exp.3.text": "Gestionamos las reservas y coordinamos cada\u00a0detalle.",
    "exp.4.title": "Experiencia\u00a0Impecable", "exp.4.text": "Tú disfrutas del resultado mientras nosotros nos ocupamos del\u00a0proceso.",

    "disc.index": "Confianza y\u00a0Privacidad",
    "disc.title": "Tu privacidad es nuestra\u00a0prioridad.",
    "disc.lead": "Entendemos que la confianza es la base de toda\u00a0relación.",
    "disc.p1": "Cada solicitud se gestiona con la máxima discreción, profesionalidad y respeto por tu privacidad. Valoramos las relaciones a largo plazo construidas sobre la confianza, la transparencia y la atención\u00a0personal.",
    "disc.p2": "Tus asuntos son personales para nosotros. Tu privacidad se respeta en cada\u00a0paso.",
    "disc.pil1.t": "Confidencialidad", "disc.pil1.p": "Acuerdos de confidencialidad cuando corresponde y comunicación segura en cada\u00a0gestión.",
    "disc.pil2.t": "Datos\u00a0Protegidos", "disc.pil2.p": "Acceso limitado a los datos personales y tratamiento cuidadoso de tu información en todo\u00a0momento.",
    "disc.pil3.t": "Colaboradores de\u00a0Confianza", "disc.pil3.p": "Una red de proveedores rigurosamente seleccionada por su fiabilidad y\u00a0discreción.",

    "contact.index": "Contacto",
    "contact.title": "Déjalo en nuestras\u00a0manos.",
    "contact.lead": "Sea lo que sea lo que tengas en mente, estamos aquí para\u00a0ayudarte.",
    "contact.p": "Comparte tu solicitud y tu persona de contacto te responderá de forma personal y\u00a0discreta.",
    "contact.phone": "Teléfono", "contact.based": "Ubicación",
    "contact.wa": "Escríbenos por\u00a0WhatsApp",
    "form.name": "Nombre", "form.email": "Email", "form.phone": "Teléfono",
    "form.message": "¿En qué podemos\u00a0ayudarte?", "form.send": "Enviar consulta\u00a0privada",
    "form.ok": "Gracias. Tu consulta está lista para enviarse desde tu\u00a0correo.",
    "form.err": "Por favor, completa los campos\u00a0obligatorios.",

    "footer.rights": "Todos los derechos\u00a0reservados.",
    "footer.tagline": "Conserjería Privada\u00a0· Gestión de Estilo de Vida\u00a0· Compras Exclusivas\u00a0· Costa Blanca\u00a0· Ibiza\u00a0· Mónaco"
  },

  fr: {
    "brand.tag": "Conciergerie Privée\u00a0· Lifestyle Management\u00a0· Acquisitions Privées",
    "nav.about": "À\u00a0propos", "nav.services": "Services", "nav.destinations": "Destinations",
    "nav.experience": "Notre\u00a0méthode", "nav.contact": "Contact",

    "hero.eyebrow": "Conciergerie Privée\u00a0· Lifestyle Management\u00a0· Acquisitions Privées",
    "hero.place": "Costa Blanca\u00a0· Ibiza\u00a0· Monaco",
    "hero.sub": "Une personne de confiance, un monde de\u00a0possibilités.",
    "hero.sub2": "Nous nous occupons de chaque détail pour que vous n'ayez qu'à profiter de votre\u00a0temps.",
    "hero.cta": "Découvrir nos\u00a0services",
    "hero.cta2": "Faire une\u00a0demande",
    "hero.foot": "Ce dont vous avez besoin. Où que vous soyez. Nous le rendons\u00a0possible.",
    "hero.scroll": "Défiler",

    "intro.lead": "Un accès exceptionnel. Une attention personnelle. Une discrétion\u00a0absolue.",
    "intro.body": "Des voyages privés et des séjours exclusifs aux expériences sur mesure, acquisitions et demandes personnelles, nous prenons soin de chaque détail à travers un réseau de confiance de partenaires soigneusement\u00a0sélectionnés.",
    "intro.single": "Un seul interlocuteur pour tout ce qui\u00a0compte.",

    "about.index": "À\u00a0propos",
    "about.title": "Le vrai luxe, c'est la\u00a0confiance.",
    "about.lead": "Nous croyons que le vrai luxe, c'est d'avoir quelqu'un à qui confier\u00a0tout.",
    "about.p1": "Nous offrons un service de conciergerie personnalisé, conçu autour des besoins individuels de chaque client. Grâce à un réseau de partenaires de confiance soigneusement développé, nous coordonnons des expériences exceptionnelles, des démarches privées et des demandes quotidiennes avec le plus haut niveau d'attention, de discrétion et de\u00a0professionnalisme.",
    "about.mission": "Notre mission est simple : rendre tout plus\u00a0facile.",
    "about.v1": "Un service personnalisé et une relation\u00a0directe.",
    "about.v2": "Un réseau privé de prestataires et partenaires de\u00a0confiance.",
    "about.v4": "Attention aux clients nationaux et\u00a0internationaux.",
    "about.v5": "Confidentialité pour chaque\u00a0demande.",
    "about.v6": "La capacité de gérer des besoins complexes et des demandes\u00a0spéciales.",
    "about.portrait": "Votre photo\u00a0ici",
    "about.portraitCap": "Votre interlocutrice\u00a0personnelle",

    "services.index": "Nos\u00a0Services",
    "services.title": "Tout, pris en\u00a0charge.",
    "services.sub": "Six domaines, un seul interlocuteur. Organisé pour que rien ne soit jamais hors de\u00a0portée.",
    "svc.1.title": "Voyages Privés &\u00a0Aviation",
    "svc.1.a": "Vols privés et\u00a0commerciaux", "svc.1.b": "Jets privés et vols sur\u00a0mesure",
    "svc.1.c": "Hélicoptères", "svc.1.d": "Transferts privés et\u00a0chauffeurs",
    "svc.1.e": "Transport terrestre et\u00a0maritime", "svc.1.f": "Services VIP en\u00a0aéroport",
    "svc.1.g": "Organisation complète de\u00a0voyages",
    "svc.2.title": "Hébergement de Luxe &\u00a0Immobilier",
    "svc.2.a": "Location de villas\u00a0privées", "svc.2.b": "Hôtels et resorts\u00a0exclusifs",
    "svc.2.c": "Séjours\u00a0personnalisés", "svc.2.d": "Locations de longue\u00a0durée",
    "svc.2.e": "Recherche et acquisition de\u00a0propriétés", "svc.2.f": "Accompagnement immobilier par des professionnels\u00a0spécialisés",
    "svc.3.title": "Yachts & Services\u00a0Maritimes",
    "svc.3.a": "Location de\u00a0yachts", "svc.3.b": "Achat et vente de\u00a0bateaux",
    "svc.3.c": "Expériences nautiques sur\u00a0mesure", "svc.3.d": "Équipage et services\u00a0complémentaires",
    "svc.3.e": "Transferts\u00a0maritimes",
    "svc.4.title": "Événements &\u00a0Expériences",
    "svc.4.a": "Organisation d'événements\u00a0privés", "svc.4.b": "Célébrations et événements\u00a0d'entreprise",
    "svc.4.c": "Dîners privés et chefs à\u00a0domicile", "svc.4.d": "Expériences\u00a0VIP",
    "svc.4.e": "Réservations\u00a0exclusives", "svc.4.f": "Occasions spéciales,\u00a0organisées",
    "svc.5.title": "Achats Privés &\u00a0Acquisitions",
    "svc.5.a": "Recherche de montres\u00a0exclusives", "svc.5.b": "Articles de\u00a0luxe",
    "svc.5.c": "Personal\u00a0shopping", "svc.5.d": "Recherche de pièces rares et\u00a0spéciales",
    "svc.5.e": "Acquisition de véhicules haut de\u00a0gamme", "svc.5.f": "Intermédiation d'achats spéciaux via des partenaires\u00a0spécialisés",
    "svc.5.g": "Œuvres\u00a0d'art",
    "svc.6.title": "Assistance Personnelle & Demandes Sur\u00a0Mesure",
    "svc.6.a": "Recherche et coordination\u00a0d'avocats", "svc.6.b": "Gestion\u00a0administrative",
    "svc.6.c": "Assistance\u00a0personnelle", "svc.6.d": "Recherche de professionnels et\u00a0spécialistes",
    "svc.6.e": "Solutions pour besoins professionnels et\u00a0personnels", "svc.6.f": "Demandes spéciales et sur\u00a0mesure",
    "services.note": "« Aucune demande n'est trop spécifique. Dites-nous ce dont vous avez besoin et nous explorerons comment le rendre possible.\u00a0»",
    "services.disclaimer": "Les démarches juridiques, immobilières et autres activités réglementées sont toujours réalisées par des professionnels dûment habilités. Nous assurons la coordination et l'accès au spécialiste\u00a0adéquat.",

    "dest.index": "Nos\u00a0Destinations",
    "dest.title": "Où nous\u00a0intervenons.",
    "dest.costablanca": "Notre foyer méditerranéen. Villas privées, propriétés exclusives, yachting et services de style de vie\u00a0personnalisés.",
    "dest.monaco": "Accès à un réseau exceptionnel de services de luxe, d'expériences privées et d'opportunités\u00a0exclusives.",
    "dest.ibiza": "Séjours sur mesure, événements privés, yachts et expériences méditerranéennes\u00a0inoubliables.",
    "dest.note": "Notre réseau s'étend au-delà de ces destinations. Où que vos besoins vous mènent, nous sommes prêts à vous\u00a0assister.",

    "exp.index": "Notre\u00a0méthode",
    "exp.title": "Comment nous\u00a0travaillons.",
    "exp.1.title": "Votre\u00a0Demande", "exp.1.text": "Vous nous partagez vos besoins, préférences et\u00a0attentes.",
    "exp.2.title": "Curation\u00a0Personnalisée", "exp.2.text": "Nous identifions les solutions les plus adaptées grâce à notre réseau de\u00a0confiance.",
    "exp.3.title": "Coordination", "exp.3.text": "Nous gérons les réservations et coordonnons chaque\u00a0détail.",
    "exp.4.title": "Expérience\u00a0Impeccable", "exp.4.text": "Vous profitez du résultat pendant que nous nous occupons du\u00a0processus.",

    "disc.index": "Confiance &\u00a0Discrétion",
    "disc.title": "Votre vie privée est notre\u00a0priorité.",
    "disc.lead": "Nous comprenons que la confiance est le fondement de toute\u00a0relation.",
    "disc.p1": "Chaque demande est traitée avec la plus grande discrétion, le professionnalisme et le respect de votre vie privée. Nous valorisons les relations à long terme fondées sur la confiance, la transparence et l'attention\u00a0personnelle.",
    "disc.p2": "Vos affaires sont personnelles pour nous. Votre vie privée est respectée à chaque\u00a0étape.",
    "disc.pil1.t": "Confidentialité", "disc.pil1.p": "Accords de confidentialité le cas échéant et communication sécurisée pour chaque\u00a0démarche.",
    "disc.pil2.t": "Données\u00a0Protégées", "disc.pil2.p": "Accès limité aux données personnelles et traitement soigneux de vos informations à tout\u00a0moment.",
    "disc.pil3.t": "Partenaires de\u00a0Confiance", "disc.pil3.p": "Un réseau de prestataires rigoureusement sélectionné pour sa fiabilité et sa\u00a0discrétion.",

    "contact.index": "Contact",
    "contact.title": "Laissez-nous nous en\u00a0occuper.",
    "contact.lead": "Quoi que vous ayez en tête, nous sommes là pour vous\u00a0aider.",
    "contact.p": "Partagez votre demande et votre interlocutrice vous répondra de manière personnelle et\u00a0discrète.",
    "contact.phone": "Téléphone", "contact.based": "Localisation",
    "contact.wa": "Écrivez-nous sur\u00a0WhatsApp",
    "form.name": "Nom", "form.email": "Email", "form.phone": "Téléphone",
    "form.message": "Comment pouvons-nous vous aider\u00a0?", "form.send": "Envoyer une demande\u00a0privée",
    "form.ok": "Merci. Votre demande est prête à être envoyée depuis votre\u00a0messagerie.",
    "form.err": "Veuillez compléter les champs\u00a0obligatoires.",

    "footer.rights": "Tous droits\u00a0réservés.",
    "footer.tagline": "Conciergerie Privée\u00a0· Lifestyle Management\u00a0· Acquisitions Privées\u00a0· Costa Blanca\u00a0· Ibiza\u00a0· Monaco"
  },

  it: {
    "brand.tag": "Concierge Privato\u00a0· Lifestyle Management\u00a0· Acquisizioni Private",
    "nav.about": "Chi\u00a0siamo", "nav.services": "Servizi", "nav.destinations": "Destinazioni",
    "nav.experience": "Come\u00a0lavoriamo", "nav.contact": "Contatti",

    "hero.eyebrow": "Concierge Privato\u00a0· Lifestyle Management\u00a0· Acquisizioni Private",
    "hero.place": "Costa Blanca\u00a0· Ibiza\u00a0· Monaco",
    "hero.sub": "Una persona di fiducia, un mondo di\u00a0possibilità.",
    "hero.sub2": "Ci occupiamo di ogni dettaglio perché tu debba solo goderti il tuo\u00a0tempo.",
    "hero.cta": "Scopri i nostri\u00a0servizi",
    "hero.cta2": "Richiedi\u00a0assistenza",
    "hero.foot": "Qualunque cosa ti serva. Ovunque ti serva. Noi la rendiamo\u00a0possibile.",
    "hero.scroll": "Scorri",

    "intro.lead": "Accesso eccezionale. Attenzione personale. Discrezione\u00a0assoluta.",
    "intro.body": "Dai viaggi privati e i soggiorni esclusivi alle esperienze su misura, acquisizioni e richieste personali, ci prendiamo cura di ogni dettaglio attraverso una rete di fiducia di partner accuratamente\u00a0selezionati.",
    "intro.single": "Un unico punto di contatto per tutto ciò che\u00a0conta.",

    "about.index": "Chi\u00a0siamo",
    "about.title": "Il vero lusso è la\u00a0fiducia.",
    "about.lead": "Crediamo che il vero lusso sia avere qualcuno a cui affidare\u00a0tutto.",
    "about.p1": "Offriamo un servizio di concierge personalizzato, pensato attorno alle esigenze individuali di ogni cliente. Attraverso una rete di partner di fiducia accuratamente sviluppata, coordiniamo esperienze eccezionali, gestioni private e richieste quotidiane con il massimo livello di attenzione, discrezione e\u00a0professionalità.",
    "about.mission": "La nostra missione è semplice: rendere tutto\u00a0facile.",
    "about.v1": "Servizio personalizzato e rapporto\u00a0diretto.",
    "about.v2": "Una rete privata di fornitori e partner di\u00a0fiducia.",
    "about.v4": "Attenzione ai clienti nazionali e\u00a0internazionali.",
    "about.v5": "Riservatezza in ogni\u00a0richiesta.",
    "about.v6": "La capacità di gestire esigenze complesse e richieste\u00a0speciali.",
    "about.portrait": "La tua foto\u00a0qui",
    "about.portraitCap": "La tua persona di\u00a0contatto",

    "services.index": "I Nostri\u00a0Servizi",
    "services.title": "Tutto,\u00a0gestito.",
    "services.sub": "Sei aree, un unico punto di contatto. Organizzato affinché nulla sia mai fuori\u00a0portata.",
    "svc.1.title": "Viaggi Privati &\u00a0Aviazione",
    "svc.1.a": "Voli privati e\u00a0commerciali", "svc.1.b": "Jet privati e voli su\u00a0misura",
    "svc.1.c": "Elicotteri", "svc.1.d": "Transfer privati e\u00a0autisti",
    "svc.1.e": "Trasporto terrestre e\u00a0marittimo", "svc.1.f": "Servizi VIP in\u00a0aeroporto",
    "svc.1.g": "Organizzazione completa dei\u00a0viaggi",
    "svc.2.title": "Alloggi di Lusso &\u00a0Immobiliare",
    "svc.2.a": "Affitto di ville\u00a0private", "svc.2.b": "Hotel e resort\u00a0esclusivi",
    "svc.2.c": "Soggiorni\u00a0personalizzati", "svc.2.d": "Affitti a lungo\u00a0termine",
    "svc.2.e": "Ricerca e acquisizione di\u00a0immobili", "svc.2.f": "Assistenza immobiliare tramite professionisti\u00a0specializzati",
    "svc.3.title": "Yacht & Servizi\u00a0Marittimi",
    "svc.3.a": "Noleggio di\u00a0yacht", "svc.3.b": "Compravendita di\u00a0imbarcazioni",
    "svc.3.c": "Esperienze nautiche su\u00a0misura", "svc.3.d": "Equipaggio e servizi\u00a0aggiuntivi",
    "svc.3.e": "Transfer\u00a0marittimi",
    "svc.4.title": "Eventi &\u00a0Esperienze",
    "svc.4.a": "Organizzazione di eventi\u00a0privati", "svc.4.b": "Celebrazioni ed eventi\u00a0aziendali",
    "svc.4.c": "Cene private e chef\u00a0personali", "svc.4.d": "Esperienze\u00a0VIP",
    "svc.4.e": "Prenotazioni\u00a0esclusive", "svc.4.f": "Occasioni speciali,\u00a0organizzate",
    "svc.5.title": "Shopping Privato &\u00a0Acquisizioni",
    "svc.5.a": "Ricerca di orologi\u00a0esclusivi", "svc.5.b": "Articoli di\u00a0lusso",
    "svc.5.c": "Personal\u00a0shopping", "svc.5.d": "Ricerca di pezzi rari e\u00a0speciali",
    "svc.5.e": "Acquisizione di veicoli di alta\u00a0gamma", "svc.5.f": "Intermediazione di acquisti speciali tramite partner\u00a0specializzati",
    "svc.5.g": "Opere\u00a0d'arte",
    "svc.6.title": "Assistenza Personale & Richieste Su\u00a0Misura",
    "svc.6.a": "Ricerca e coordinamento di\u00a0avvocati", "svc.6.b": "Gestioni\u00a0amministrative",
    "svc.6.c": "Assistenza\u00a0personale", "svc.6.d": "Ricerca di professionisti e\u00a0specialisti",
    "svc.6.e": "Soluzioni per esigenze aziendali e\u00a0personali", "svc.6.f": "Richieste speciali e su\u00a0misura",
    "services.note": "«Nessuna richiesta è troppo specifica. Dicci di cosa hai bisogno ed esploreremo come renderlo\u00a0possibile.»",
    "services.disclaimer": "Le pratiche legali, immobiliari e altre attività regolamentate vengono sempre svolte tramite professionisti debitamente abilitati. Noi offriamo il coordinamento e l'accesso allo specialista\u00a0adeguato.",

    "dest.index": "Le Nostre\u00a0Destinazioni",
    "dest.title": "Dove\u00a0operiamo.",
    "dest.costablanca": "La nostra casa mediterranea. Ville private, proprietà esclusive, yachting e servizi di lifestyle\u00a0personalizzati.",
    "dest.monaco": "Accesso a una rete eccezionale di servizi di lusso, esperienze private e opportunità\u00a0esclusive.",
    "dest.ibiza": "Soggiorni su misura, eventi privati, yacht ed esperienze mediterranee\u00a0indimenticabili.",
    "dest.note": "La nostra rete va oltre queste destinazioni. Ovunque ti portino le tue esigenze, siamo pronti ad\u00a0assisterti.",

    "exp.index": "Come\u00a0lavoriamo",
    "exp.title": "Il nostro\u00a0metodo.",
    "exp.1.title": "La Tua\u00a0Richiesta", "exp.1.text": "Ci condividi le tue esigenze, preferenze e\u00a0aspettative.",
    "exp.2.title": "Selezione\u00a0Personalizzata", "exp.2.text": "Individuiamo le soluzioni più adatte attraverso la nostra rete di\u00a0fiducia.",
    "exp.3.title": "Coordinamento", "exp.3.text": "Gestiamo le prenotazioni e coordiniamo ogni\u00a0dettaglio.",
    "exp.4.title": "Esperienza\u00a0Impeccabile", "exp.4.text": "Tu godi del risultato mentre noi ci occupiamo del\u00a0processo.",

    "disc.index": "Fiducia &\u00a0Riservatezza",
    "disc.title": "La tua privacy è la nostra\u00a0priorità.",
    "disc.lead": "Comprendiamo che la fiducia è il fondamento di ogni\u00a0relazione.",
    "disc.p1": "Ogni richiesta viene gestita con la massima discrezione, professionalità e rispetto per la tua privacy. Valorizziamo le relazioni a lungo termine costruite sulla fiducia, la trasparenza e l'attenzione\u00a0personale.",
    "disc.p2": "I tuoi affari sono personali per noi. La tua privacy è rispettata a ogni\u00a0passo.",
    "disc.pil1.t": "Riservatezza", "disc.pil1.p": "Accordi di riservatezza quando opportuno e comunicazione sicura per ogni\u00a0gestione.",
    "disc.pil2.t": "Dati\u00a0Protetti", "disc.pil2.p": "Accesso limitato ai dati personali e trattamento accurato delle tue informazioni in ogni\u00a0momento.",
    "disc.pil3.t": "Partner di\u00a0Fiducia", "disc.pil3.p": "Una rete di fornitori rigorosamente selezionata per affidabilità e\u00a0discrezione.",

    "contact.index": "Contatti",
    "contact.title": "Lascia fare a\u00a0noi.",
    "contact.lead": "Qualunque cosa tu abbia in mente, siamo qui per\u00a0aiutarti.",
    "contact.p": "Condividi la tua richiesta e la tua persona di contatto ti risponderà in modo personale e\u00a0discreto.",
    "contact.phone": "Telefono", "contact.based": "Sede",
    "contact.wa": "Scrivici su\u00a0WhatsApp",
    "form.name": "Nome", "form.email": "Email", "form.phone": "Telefono",
    "form.message": "Come possiamo\u00a0aiutarti?", "form.send": "Invia una richiesta\u00a0privata",
    "form.ok": "Grazie. La tua richiesta è pronta per essere inviata dal tuo client di\u00a0posta.",
    "form.err": "Per favore, compila i campi\u00a0obbligatori.",

    "footer.rights": "Tutti i diritti\u00a0riservati.",
    "footer.tagline": "Concierge Privato\u00a0· Lifestyle Management\u00a0· Acquisizioni Private\u00a0· Costa Blanca\u00a0· Ibiza\u00a0· Monaco"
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
