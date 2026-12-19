import { Translations } from "./en";

export const es: Translations = {
  nav: {
    projects: "Proyectos",
    services: "Servicios",
    about: "Sobre Mí",
    contact: "Contacto",
    cv: "CV / Resumé",
  },
  hero: {
    name: "Luis Andrés",
    role: "Desarrollador Web · IA & Automatización",
    available: "Disponible para trabajar",
    selectedWorks: "Proyectos Seleccionados · 2026",
    titleLine1: "Hey, soy",
    titleLine2: "Luis Andrés.",
    downloadCv: "Descargar CV",
    exploreProjects: "Explorar Proyectos",
    bioPart1: "Desarrollo web, IA y automatización para ",
    bioHighlight: "startups y agencias",
    bioPart2:
      ": WordPress (Elementor, Bricks), Next.js/React, agentes de IA, flujos en n8n y servidores VPS con Docker y Coolify. También 3D y motion.",
    experienceLabel: "Experiencia",
    experienceValue: "6 Años",
    locationLabel: "Ubicación",
    locationValue: "Remoto · Todo el mundo",
  },
  work: {
    title: "Proyectos Destacados",
    counter: "001 - 004",
    featuredBadge: "Destacado",
    vitreousTitle: "Next Era Developments",
    vitreousTag: "Diseño UI/UX · Desarrollo Web",
    nexusTitle: "VIVAVIA",
    nexusTag: "Diseño UI/UX · Web de Agencia de Viajes",
    ecorceTitle: "VeraVetalize",
    ecorceTag: "Diseño UI/UX · Hero Section Cosmética",
    monolithTitle: "Scoop Doggy Dog",
    monolithTag: "Diseño UI/UX · Marca y Sitio Web",
    tonalaTitle: "Casa Tonalá",
    tonalaTag: "3D · Identidad & Producción de Video",
    viewAllProjects: "Ver galería completa de proyectos →",
  },
  projectsPage: {
    backToHome: "← Volver al Inicio",
    title: "Galería de Proyectos",
    searchPlaceholder: "Buscar proyectos por nombre, cliente, tecnología o disciplina...",
    filterByTech: "Filtrar por tecnología:",
    allTechs: "Todas las Tecnologías",
    noResults: "No se encontraron proyectos con ese criterio de búsqueda.",
    resetFilters: "Restablecer filtros",
    tabs: {
      all: "Todos los Proyectos",
      web: "Diseño UI/UX & Web",
      ui: "Diseño UI/UX",
      "3d": "3D & Modelado",
      animation: "Animación / VFX / Postproducción",
      photo: "Edición de Foto & Redes Sociales",
      devops: "DevOps & Nube",
    },
    items: [
      {
        id: "next-era",
        title: "Next Era Developments",
        category: "web",
        categoryLabel: "Desarrollo Web",
        tag: "Diseño UI/UX · Desarrollo Web",
        description:
          "Plataforma inmobiliaria moderna construida con Next.js y Webflow enfocada en la presentación de bienes raíces.",
        image: "workVitreous",
      },
      {
        id: "vivavia",
        title: "Agencia de Viajes VIVAVIA",
        category: "ui",
        categoryLabel: "Diseño UI/UX",
        tag: "UI/UX · Plataforma de Viajes",
        description:
          "Experiencia intuitiva de reservación e identidad visual para una agencia internacional de viajes.",
        image: "workNexus",
      },
      {
        id: "veravetalize",
        title: "VeraVetalize Cosmética",
        category: "web",
        categoryLabel: "Desarrollo Web",
        tag: "Diseño Web · Experiencia Hero",
        description:
          "Sección hero editorial de alto impacto y exhibición de productos para una marca premium de cosméticos.",
        image: "workEditorial",
      },
      {
        id: "scoop-doggy",
        title: "Scoop Doggy Dog",
        category: "ui",
        categoryLabel: "Diseño UI/UX",
        tag: "Branding · UI/UX",
        description:
          "Identidad visual completa y servicio digital de reservaciones para empresa de limpieza de mascotas.",
        image: "workBrutalist",
      },
      {
        id: "casa-tonala",
        title: "Casa Tonalá Marca y Video",
        category: "animation",
        categoryLabel: "Animación / VFX / Postproducción",
        tag: "Animación · Producción de Video",
        description:
          "Producción de video artístico y animaciones en movimiento reflejando la autenticidad de la marca.",
        image: "workVitreous",
      },
      {
        id: "linux-sysadmin",
        title: "Infraestructura de Servidores Linux",
        category: "devops",
        categoryLabel: "DevOps & Nube",
        tag: "SysAdmin · NGINX / Docker",
        description:
          "Despliegue personalizado de servidores Linux, seguridad SSL, proxy inverso NGINX y monitoreo continuo.",
        image: "workEditorial",
      },
      {
        id: "art-toy-conejo",
        title: "Art Toy Conejo · Escultura & Personaje 3D",
        category: "3d",
        categoryLabel: "3D & Modelado",
        tag: "Modelado 3D · Art Toy & Escultura Digital",
        description:
          "Diseño de personaje, modelado 3D en Blender y renders de estudio para un Art Toy coleccionable primaveral.",
        image: "/uploads/art-toy-conejo-cover.webp",
      },
    ],
  },
  ticker: {
    items: [
      "Desarrollo Web",
      "IA & Automatización n8n",
      "Agentes IA · Chatbots · RAG",
      "Next.js · React · TypeScript",
      "WordPress · Elementor · Bricks",
      "WooCommerce",
      "Docker · Coolify · VPS Linux",
      "Astro · PHP · Node.js",
      "SEO & Performance",
      "3D & Motion",
    ],
  },
  services: {
    title: "Servicios",
    subtitle:
      "Desarrollo web, IA, automatización, servidores y 3D. De Figma a producción, con un solo interlocutor.",
    items: [
      {
        number: "01",
        title: "Desarrollo Web",
        tagline: "Webs y plataformas a medida, rápidas y fáciles de gestionar.",
        description:
          "WordPress (Elementor, Bricks, WooCommerce) o Next.js y React para plataformas a medida.",
        stack: "WordPress · Elementor · Bricks · WooCommerce · Next.js · React",
      },
      {
        number: "02",
        title: "IA, Agentes & Automatización",
        tagline: "Automatiza tareas y atiende a tus clientes con IA.",
        description:
          "Flujos en n8n, agentes de IA y chatbots conectados a WhatsApp, Telegram, Slack o tu CRM.",
        stack: "n8n · OpenAI · Claude · Gemini · DeepSeek · RAG · MCP",
      },
      {
        number: "03",
        title: "Servidores & Infraestructura",
        tagline: "Tu web en un VPS propio, segura y sin sustos.",
        description:
          "Docker, Coolify, Traefik o Nginx con SSL, respaldos automáticos y monitoreo en tu VPS Linux.",
        stack: "VPS Linux · Docker · Coolify · Traefik · Nginx · SSL",
      },
      {
        number: "04",
        title: "Diseño UI/UX & Producto",
        tagline: "Interfaces claras que convierten visitas en clientes.",
        description:
          "Interfaz, sistema de diseño y flujos en Figma, con foco en claridad, usabilidad y conversión.",
        stack: "Figma · Sistemas de diseño · Prototipado · CRO · Usabilidad",
      },
      {
        number: "05",
        title: "3D & Motion Graphics",
        tagline: "El plus visual: 3D, animación y video para tu marca.",
        description:
          "Modelado y animación en Blender, motion graphics y piezas WebGL con Three.js cuando el proyecto lo pide.",
        stack: "Blender · After Effects · Motion Graphics · Three.js · WebGL",
      },
    ],
  },
  showreel: {
    badge: "Showreel · Video de Introducción",
    title: "Mi Proceso & Trabajo en Movimiento",
    subtitle:
      "Una mirada rápida a mis proyectos de desarrollo web, diseño de interfaces UI/UX, gráficos en movimiento y producciones 3D.",
    playLabel: "Reproducir Video de Presentación",
  },
  testimonials: {
    title: "Testimonios de Clientes",
    subheader: "Opiniones & Valoraciones de Clientes",
    items: [
      {
        name: "Romina Medina",
        role: "Diseñadora & Emprendedora Digital",
        country: "AR",
        tag: "UI/UX & Migración Full-Stack",
        content:
          "Eficiencia Senior y Migración Impecable. No es fácil encontrar a alguien que conecte el diseño UI/UX con un desarrollo web full-stack tan prolijo. Luis realizó la migración de mi sitio web con una limpieza técnica admirable; todo funciona con una velocidad y fluidez asombrosas.",
      },
      {
        name: "NAXINE",
        role: "Founder & CEO en NAXINE",
        country: "ES",
        tag: "Plataforma Web SaaS & Marketplace",
        content:
          "Excelente experiencia trabajando con Luis. Ha desarrollado una plataforma compleja con un diseño impecable y una estructura técnica muy sólida. Su nivel de conocimiento, profesionalidad y compromiso han sido excepcionales desde el primer día.",
      },
      {
        name: "TekSolutionz",
        role: "Director de Tecnología @ TekSolutionz",
        country: "US",
        tag: "Desarrollo Web & Custom Builders",
        content:
          "Luis did an amazing job. His attention to detail and fluency is unsurpassed. Extremely professional customer service and exceptional quality of delivery. Looking forward to continuing to work with him. Thank you again.",
      },
      {
        name: "Hector P.",
        role: "Project Manager",
        country: "US",
        tag: "Desarrollo Web & Performance",
        content:
          "Increíble trabajo y entrega rápida. Exactamente según lo diseñado. Luis demostró gran profesionalismo, velocidad y excelente dominio técnico tanto en código como en inglés fluido.",
      },
      {
        name: "Marina González",
        role: "Fundadora de Casa Tonalá",
        country: "MX",
        tag: "3D & Motion Graphics",
        content:
          "Me encantó el video que hizo. Entendió justo lo que quería transmitir y lo convirtió en algo que se siente auténtico y profesional a la vez. Súper fácil trabajar con él, te escucha y aporta muy buenas ideas.",
      },
      {
        name: "Kati Caro",
        role: "Creative Specialist",
        country: "GB",
        tag: "Diseño Web & Branding",
        content:
          "Desde un inicio entendió lo que quería, es muy profesional en lo que hace y entrega con una calidad impecable. Lo recomiendo mucho.",
      },
      {
        name: "Beatriz Cruz",
        role: "Fundadora de Next Era Developments",
        country: "ES",
        tag: "Rediseño Web Corporativo",
        content:
          "Nuestro sitio anterior ya se sentía viejo y no nos representaba. Luis lo transformó por completo: ahora se ve moderno, claro y mucho más atractivo. Supo darle una nueva vida sin perder nuestra esencia.",
      },
      {
        name: "Slain84",
        role: "Emprendedor Digital",
        country: "ES",
        tag: "Desarrollo Web & Optimización",
        content:
          "Es un excelente profesional y se entrega al máximo a que el proyecto salga lo mejor posible. Comunicación impecable y soluciones rápidas durante todo el desarrollo.",
      },
    ],
  },
  studio: {
    label: "Sobre Mí",
    experienceYears: "6 Años de Experiencia",
    moreAboutMe: "Conoce mi trayectoria y experiencia →",
    statementPart1:
      "Soluciones digitales de alto impacto construidas con precisión técnica, interfaces intuitivas, ",
    statementHighlight: "automatización con IA e infraestructura confiable en la nube.",
    devLabel: "Desarrollo Web & Frontend",
    devCopy:
      "WordPress (Elementor, Bricks, WooCommerce), Next.js, React, TypeScript, Astro y Node.js, diseñados para velocidad, SEO y conversión.",
    interfaceLabel: "Diseño & UI/UX",
    interfaceCopy:
      "Diseño de producto e interfaz en Figma enfocados en claridad, sistemas de diseño y flujos de usuario orientados a conversión.",
    motionLabel: "IA, Automatización & Servidores",
    motionCopy:
      "Flujos en n8n, agentes de IA y chatbots (RAG, MCP), servidores VPS Linux con Docker, Coolify, Traefik/Nginx y respaldos automáticos.",
  },
  aboutPage: {
    backToHome: "← Volver al Inicio",
    title: "Sobre Mí y Mi Trayectoria",
    subtitle:
      "Diseño y construyo productos digitales para startups y agencias, de Figma a servidor: desarrollo web, IA y automatización con n8n, servidores y 3D, con más de 6 años de experiencia.",
    storyTitle: "Mi Historia y Enfoque",
    storyP1:
      "Soy desarrollador web y diseñador UI/UX con experiencia en WordPress (Elementor, Bricks Builder y WooCommerce), Next.js, React, TypeScript, Astro, PHP, Node.js, Webflow y GHL (GoHighLevel). Construyo desde webs corporativas fáciles de gestionar hasta plataformas y aplicaciones web a medida.",
    storyP2:
      "Además, diseño automatizaciones y flujos complejos en n8n (webhooks, sub-workflows, cron, reintentos y alertas) y agentes de IA y chatbots con OpenAI, Claude, Gemini y DeepSeek, incluyendo RAG y MCP. Los conecto con WhatsApp Business API, Telegram, Slack, Discord, SMTP y CRM, y despliego los proyectos en servidores VPS Linux con Docker, Coolify y Traefik o Nginx con SSL y respaldos automáticos.",
    experienceTitle: "Experiencia Laboral",
    trustedSubtitle:
      "Estas empresas han confiado en mis servicios. Apasionados de crear conexiones con múltiples empresas.",
    partnerCta: "¡Hay que asociarnos!",
    experiences: [
      {
        role: "Programador Web Full Stack",
        company: "NEEXIS",
        location: "España",
        period: "2026 - Presente",
        description:
          "Desarrollador web full stack enfocado en la creación y optimización de aplicaciones y plataformas web escalables.",
        achievements: [
          "Desarrollo frontend y backend de soluciones digitales de alta eficiencia.",
          "Integración de sistemas y optimización de arquitectura web.",
        ],
      },
      {
        role: "Web Designer & SEO Manager",
        company: "CORNERSTONE MEDIA",
        location: "USA",
        period: "2024 - 2026",
        description:
          "Encargado de planear, diseñar y configurar sitios web para múltiples clientes, con enfoque en la experiencia del usuario, SEO, obtención de leads y conversiones.",
        achievements: [
          "Diseño de sitios web estratégicos orientados a la conversión y captación de clientes.",
          "Estrategias de optimización SEO técnica y experiencia de usuario (UX).",
        ],
      },
      {
        role: "Diseñador y Desarrollador Web",
        company: "FREELANCE",
        location: "Remoto",
        period: "2020 - Presente",
        description:
          "Durante estos años he trabajado en proyectos de diseño web, desarrollo web y diseño gráfico enfocado mayormente a social media.",
        achievements: [
          "Diseño e implementación de identidades visuales y gráficos para redes sociales.",
          "Desarrollo web a la medida para clientes y negocios independientes.",
        ],
      },
    ],
  },
  contact: {
    tagline: "Trabajemos juntos",
    badge: "Disponible · 2026",
    titleLine1: "Construyamos algo",
    titleLine2: "excepcional juntos.",
    subtitle:
      "¿Tienes un proyecto en mente, necesitas una aplicación web a medida o quieres automatizar tu negocio con IA, n8n o chatbots? También puedo ayudarte con servidores VPS, Docker y Coolify. Envía un mensaje o escríbeme directamente.",
    nameLabel: "Tu Nombre",
    namePlaceholder: "Juan Pérez",
    emailLabel: "Correo Electrónico",
    emailPlaceholder: "juan@empresa.com",
    serviceLabel: "Estoy interesado en...",
    services: {
      web: "Desarrollo Web",
      ia: "IA & Automatización",
      devops: "DevOps & Servidores",
      ui: "Diseño UI/UX",
      other: "Otro / Consulta",
    },
    messageLabel: "Detalles del Proyecto",
    messagePlaceholder: "Cuéntame sobre los objetivos, plazos y requerimientos de tu proyecto...",
    submitBtn: "Enviar Mensaje →",
    submittingBtn: "Enviando Mensaje...",
    whatsappBtn: "Chatear por WhatsApp",
    successMessage: "¡Gracias! Tu mensaje ha sido enviado exitosamente. Te responderé en breve.",
    directEmailLabel: "O comunícate directamente",
    emailCopied: "¡Dirección de correo copiada al portapapeles!",
    freeCallBadge:
      "La primera consulta o videollamada es 100% gratuita para analizar tu negocio o proyecto.",
    next: {
      title: "Qué pasa después",
      steps: [
        {
          title: "Me escribes o agendas una llamada",
          description: "Cuéntame tu proyecto en unas líneas, o reserva un hueco directamente.",
        },
        {
          title: "Llamada gratis de 30 min",
          description: "Revisamos objetivos, alcance y tiempos. Sin compromiso.",
        },
        {
          title: "Propuesta y arranque",
          description: "Recibes una propuesta clara con plazos y presupuesto. Y empezamos.",
        },
      ],
    },
    copyright: "© 2026 Luis Andrés. Todos los derechos reservados",
  },
  ui: {
    home: "Inicio",
    available: "Disponible",
    availableForWork: "Disponible para proyectos",
    availableForProjects2026: "Disponible para Proyectos · 2026",
    openCommissions2026: "Comisiones Abiertas · 2026",
    copied: "Copiado",
    copy: "Copiar",
    socialsTitle: "Redes & Presencia Digital",
    getInTouch: "Contactar",
    viewCase: "Ver caso",
    selectedPortfolio: "Portafolio Seleccionado",
    exploreProject: "Explorar Proyecto",
    service: "SERVICIO",
    verifiedRating: "Valoración de Clientes",
    verifiedReviews: "Reseñas de Clientes",
    pauseRotation: "Pausar rotación automática",
    resumeRotation: "Reanudar rotación automática",
    prevTestimonial: "Testimonio anterior",
    nextTestimonial: "Siguiente testimonio",
    goToSlide: "Ir al slide",
    loadingExperience: "Cargando experiencia",
    enterNow: "Entrar ahora",
    viewProject: "VER PROYECTO ↗",
    project: "Proyecto",
    projects: "Proyectos",
    duration: "Duración",
    priceRange: "Inversión",
    loading3d: "Cargando motor 3D interactivo...",
    clientFeedback: "Testimonio del Cliente",
    clickToExpand: "Haz clic para ampliar",
    openEnlarged: "abrir imagen ampliada",
    enlargedGallery: "Galería ampliada",
    closeLightbox: "Cerrar",
    prevImage: "Imagen anterior",
    nextImage: "Imagen siguiente",
    viewCategory: "Ver categoría →",
    webPortfolio: "Portafolio Web",
    webPortfolioUi: "Portafolio Web & UI",
    designPortfolio: "Portafolio Diseño",
    threeDPortfolio: "Portafolio 3D",
    caseStudy: "Caso de Estudio",
    visualIdentityBrand: "Identidad Visual & Marca",
    creativeDirectionTag: "Dirección Creativa · 3D · Motion · Código",
    toggleAutoRotate: "Alternar auto-rotación",
    resetCamera: "Centrar vista",
    dragToOrbit: "Arrastra para rotar · Rueda para zoom",
    dragToOrbitTouch: "Arrastra para rotar · Pellizca",
    finishMaterial: "Acabado / Material:",
    viewInAr: "Ver en AR",
    liveSite: "En Vivo",
  },
  process: {
    label: "Cómo Trabajo",
    title: "De la primera llamada al lanzamiento",
    subtitle:
      "Un proceso claro y sin fricción. Siempre sabes qué viene después, y qué recibes en cada paso.",
    freeBadge: "Gratis",
    steps: [
      {
        number: "01",
        title: "Escuchar y entender",
        description:
          "Una llamada gratis de 30 minutos para entender tu negocio, tu objetivo y tu público. Primero escucho: entiendo la necesidad antes de proponer nada.",
      },
      {
        number: "02",
        title: "Definir la solución",
        description:
          "Traduzco esa necesidad en un plan a medida: desarrollo web, automatización con IA, servidores, diseño, 3D o una combinación. Con alcance, plazos y presupuesto claros.",
      },
      {
        number: "03",
        title: "Diseñar y construir",
        description:
          "Llevo la solución a la práctica por etapas, desde la dirección visual y la interfaz hasta el código. Revisas y apruebas cada avance antes de seguir.",
      },
      {
        number: "04",
        title: "Lanzar y acompañar",
        description:
          "Lo pongo en producción, mido resultados y me quedo cerca para ajustar y mantener. Tu proyecto sale en vivo y sigue funcionando.",
      },
    ],
    ctaTitle: "¿Listo para empezar?",
    ctaSubtitle:
      "Agenda una llamada gratis de 30 minutos, sin compromiso. Definimos alcance, plazos y siguientes pasos.",
    ctaButton: "Agendar llamada gratis",
  },
  idCard: {
    role: "Desarrollador Web · IA & Automatización",
    idLabel: "ID · 2026",
    basedIn: "Ubicación",
    basedInValue: "Remoto · Todo el mundo",
    focus: "Enfoque",
    focusValue: "Web · IA/n8n · Servidores · 3D",
    status: "Disponible",
  },
  projectDetailPage: {
    backToGallery: "Volver a Galería de Proyectos",
    clientLabel: "Cliente",
    roleLabel: "Rol / Servicio",
    yearLabel: "Año",
    liveSite: "Ver Sitio Web",
    privateProject: "Proyecto Privado",
    techStackLabel: "Tecnologías & Herramientas:",
    overviewLabel: "Visión General",
    challengeLabel: "El Desafío",
    solutionLabel: "La Solución",
    deliverablesLabel: "Entregables Clave",
    metricsLabel: "Resultados e Impacto",
    galleryLabel: "Galería Visual & Detalles",
    prevProject: "Proyecto Anterior",
    nextProject: "Siguiente Proyecto",
    relatedTitle: "Proyectos Relacionados",
    exploreMore: "Explora más proyectos en esta disciplina",
    playVideo: "Reproducir Video del Proyecto",
    notFoundTitle: "Proyecto No Encontrado",
    notFoundSubtitle: "El proyecto que buscas no existe o ha sido movido.",
    backToProjects: "Volver a Proyectos",
  },
};
