export type Lang = "es" | "en";

export const t = {
  // ─── Navbar ────────────────────────────────────────────────────────────
  nav: {
    services:  { es: "Servicios",      en: "Services" },
    bundle:    { es: "Paquete Integral", en: "Trinity Bundle" },
    portfolio: { es: "Portafolio",     en: "Portfolio" },
    about:     { es: "Nosotros",       en: "About" },
    contact:   { es: "Contacto",       en: "Contact" },
    cta:       { es: "Agendar Llamada", en: "Book a Call" },
  },

  // ─── Hero ───────────────────────────────────────────────────────────────
  hero: {
    badge:       { es: "Agencia Triple-Motor para PYMES en Latinoamérica", en: "Triple-Engine Agency for Latin America SMEs" },
    h1a:         { es: "Transformando PYMES", en: "Transforming SMEs" },
    h1b:         { es: "con Procesos,",       en: "with Process," },
    h1c:         { es: "Rentabilidad y Código.", en: "Profit & Code." },
    sub1:        { es: "Somos la única agencia en Latinoamérica que combina", en: "We are the only agency in Latin America combining" },
    sub2:        { es: "operaciones certificadas", en: "certified operations" },
    sub3:        { es: ", marketing orientado al", en: ", " },
    sub4:        { es: "ROI", en: "ROI-driven marketing" },
    sub5:        { es: " y", en: ", and" },
    sub6:        { es: "automatización con IA de vanguardia", en: "cutting-edge AI automation" },
    sub7:        { es: " en un solo Paquete Integral.", en: " into one Integral Package." },
    pillar1:     { es: "Operaciones",          en: "Operations" },
    pillar2:     { es: "Finanzas & Marketing", en: "Finance & Marketing" },
    pillar3:     { es: "IA & Tecnología",      en: "AI & Tech" },
    ctaPrimary:  { es: "Consulta Gratuita",    en: "Book a Free Consultation" },
    ctaSecondary:{ es: "Explorar Servicios",   en: "Explore Services" },
    scroll:      { es: "Desplazar",            en: "Scroll" },
    stat1v:      { es: "50+",   en: "50+" },
    stat1l:      { es: "PYMES Transformadas",  en: "SMEs Transformed" },
    stat2v:      { es: "3x",    en: "3x" },
    stat2l:      { es: "Crecimiento Promedio de Ingresos", en: "Avg. Revenue Growth" },
    stat3v:      { es: "98%",   en: "98%" },
    stat3l:      { es: "Retención de Clientes", en: "Client Retention" },
    stat4v:      { es: "LATAM", en: "LATAM" },
    stat4l:      { es: "Enfoque de Mercado",   en: "Market Focus" },
  },

  // ─── Services ───────────────────────────────────────────────────────────
  services: {
    sectionLabel:{ es: "El Modelo Trinidad",  en: "The Trinity Model" },
    h2a:         { es: "Tres Motores.",        en: "Three Engines." },
    h2b:         { es: "Una Misión.",          en: "One Mission." },
    intro:       {
      es: "La mayoría de agencias hacen una sola cosa. Nosotros operamos tres en sincronía perfecta — porque la transformación empresarial real requiere procesos, estrategia de rentabilidad Y tecnología trabajando juntos.",
      en: "Most agencies do one thing. We run three in perfect sync — because real business transformation requires process, profit strategy, AND technology working together.",
    },

    s1subtitle:  { es: "Motor de Eficiencia",  en: "The Efficiency Engine" },
    s1title:     { es: "Operaciones & Procesos Certificados", en: "Operations & Certified Processes" },
    s1desc:      {
      es: "Mapeamos, optimizamos y certificamos tus flujos de trabajo usando metodologías LEAN e ISO. Sin cuellos de botella — solo procesos escalables y repetibles que funcionan como un reloj.",
      en: "We map, optimize, and certify your business workflows using LEAN and ISO methodologies. No more bottlenecks — just scalable, repeatable processes that run like clockwork.",
    },
    s1f1: { es: "Mapeo y rediseño de procesos de negocio", en: "Business process mapping & redesign" },
    s1f2: { es: "Consultoría de certificación LEAN e ISO", en: "LEAN & ISO certification consulting" },
    s1f3: { es: "Estrategia de automatización de flujos",  en: "Workflow automation strategy" },
    s1f4: { es: "Dashboards de KPIs y sistemas de rendimiento", en: "KPI dashboards & performance systems" },
    s1f5: { es: "Diseño de estructura organizacional",    en: "Organizational structure design" },
    s1hl: { es: "Reducción promedio del 40% en costos operativos", en: "Average 40% operational cost reduction" },

    s2subtitle:  { es: "Motor de Crecimiento",  en: "The Growth Engine" },
    s2title:     { es: "Finanzas & Marketing Estratégico", en: "Financial & Strategic Marketing" },
    s2desc:      {
      es: "Estrategias obsesionadas con el ROI que convierten tu presupuesto de marketing en ingresos medibles. Desde planeación financiera hasta growth hacking, hacemos que cada peso trabaje más duro para tu negocio.",
      en: "ROI-obsessed strategies that turn your marketing budget into measurable revenue. From financial planning to growth hacking, we make every dollar work harder for your business.",
    },
    s2f1: { es: "Campañas de marketing digital orientadas al ROI", en: "ROI-focused digital marketing campaigns" },
    s2f2: { es: "Modelado financiero y planeación de flujo de caja", en: "Financial modeling & cash flow planning" },
    s2f3: { es: "Growth hacking para presupuestos PYME",  en: "Growth hacking for SME budgets" },
    s2f4: { es: "Sistemas de adquisición y retención de clientes", en: "Customer acquisition & retention systems" },
    s2f5: { es: "Posicionamiento de marca en mercados LATAM", en: "Brand positioning in LATAM markets" },
    s2hl: { es: "3x crecimiento promedio de ingresos en clientes", en: "3x average revenue growth for clients" },

    s3subtitle:  { es: "Motor de Innovación",  en: "The Innovation Engine" },
    s3title:     { es: "Tecnología de Vanguardia & IA", en: "Cutting-Edge Tech & AI" },
    s3desc:      {
      es: "Apps móviles, videojuegos educativos, plataformas web y automatización con IA impulsada por n8n y LLMs. No solo te mantenemos al día — te ponemos por delante de la competencia.",
      en: "Mobile apps, educational video games, web platforms, and AI automation powered by n8n and LLMs. We don't just keep you up to date — we put you ahead of the competition.",
    },
    s3f1: { es: "Apps móviles nativas y multiplataforma", en: "Native & cross-platform mobile apps" },
    s3f2: { es: "Videojuegos educativos y gamificación",  en: "Educational video games & gamification" },
    s3f3: { es: "Automatización con IA: n8n y LLMs",     en: "AI automation with n8n & LLMs" },
    s3f4: { es: "Plataformas web y soluciones e-commerce", en: "Web platforms & e-commerce solutions" },
    s3f5: { es: "Desarrollo de software a medida",       en: "Custom software development" },
    s3hl: { es: "Automatizaciones de IA en vivo desde el Día 1", en: "Live AI automations from Day 1" },
  },

  // ─── Bundle ─────────────────────────────────────────────────────────────
  bundle: {
    sectionLabel: { es: "Nuestra Ventaja Competitiva", en: "Our Competitive Advantage" },
    h2a:          { es: "El Paquete Integral",          en: "The Full-Power" },
    h2b:          { es: "Full-Power",                   en: "Integral Bundle" },
    intro:        {
      es: "¿Por qué contratar tres proveedores por separado cuando un solo equipo puede hacerlo todo — y en sincronía? El Paquete Integral es nuestra oferta insignia, diseñada para PYMES ambiciosas listas para dar el gran salto. Estrategia, finanzas y tecnología, moviéndose como uno.",
      en: "Why hire three separate vendors when one team can do it all — and do it in sync? The Integral Bundle is our flagship offering, designed for ambitious SMEs ready to leap to the next level. Strategy, finance, and tech, moving as one.",
    },
    f1title: { es: "Auditoría Completa de Operaciones", en: "Full Operations Audit" },
    f1desc:  {
      es: "Análisis profundo de tus procesos actuales, identificando desperdicios y oportunidades de optimización.",
      en: "Deep-dive into your current processes, identifying waste and optimization opportunities.",
    },
    f2title: { es: "Plan de Crecimiento a 90 Días", en: "90-Day Growth Blueprint" },
    f2desc:  {
      es: "Una hoja de ruta respaldada por datos que combina estrategia financiera y campañas de marketing para escalar rápido.",
      en: "A data-backed roadmap combining financial strategy and marketing campaigns for rapid scale.",
    },
    f3title: { es: "Stack de Automatización IA", en: "AI Automation Stack" },
    f3desc:  {
      es: "Flujos de trabajo n8n personalizados e integraciones LLM que automatizan tareas repetitivas desde el primer día.",
      en: "Custom n8n workflows and LLM integrations that automate repetitive tasks from day one.",
    },
    f4title: { es: "Acceso a CTO Dedicado", en: "Dedicated CTO Access" },
    f4desc:  {
      es: "Sesiones mensuales de estrategia tech con nuestro CTO para alinear la tecnología con tus objetivos de negocio.",
      en: "Monthly tech strategy sessions with our CTO to align technology with your business goals.",
    },
    cta:     { es: "Solicitar Paquete Integral", en: "Request Integral Package" },
    cardTitle:{ es: "PAQUETE INTEGRAL",          en: "INTEGRAL BUNDLE" },
    cardBadge:{ es: "MEJOR VALOR",               en: "BEST VALUE" },
    cardSub:  { es: "Estrategia + Tech + IA — completamente sincronizados", en: "Strategy + Tech + AI — fully synchronized" },
    tableFeature:  { es: "Característica",        en: "Feature" },
    tableSingle:   { es: "Servicio Individual",   en: "Single Service" },
    tableBundle:   { es: "Paquete Integral",      en: "Integral Bundle" },
    savings:       {
      es: "Ahorra hasta el <em>35%</em> frente a servicios separados — y obtén resultados 2x más rápido.",
      en: "Save up to <em>35%</em> compared to separate services — and get results 2x faster.",
    },
    cmpA: { es: "Estrategia Operacional",         en: "Operational Strategy" },
    cmpB: { es: "Modelado Financiero",            en: "Financial Modeling" },
    cmpC: { es: "Campañas de Marketing ROI",      en: "ROI Marketing Campaigns" },
    cmpD: { es: "Software / Apps a Medida",       en: "Custom Software / Apps" },
    cmpE: { es: "Automatización IA (n8n/LLMs)",   en: "AI Automation (n8n/LLMs)" },
    cmpF: { es: "Revisiones Estratégicas Mensuales", en: "Monthly Strategy Reviews" },
    cmpG: { es: "Sinergia entre los tres motores", en: "Cross-engine Synergy" },
  },

  // ─── Portfolio ──────────────────────────────────────────────────────────
  portfolio: {
    sectionLabel: { es: "Nuestro Trabajo",       en: "Our Work" },
    h2a:          { es: "Construido para",        en: "Built to" },
    h2b:          { es: "Probar el Modelo",       en: "Prove the Model" },
    intro:        {
      es: "Cada proyecto es una demostración en vivo de nuestro enfoque Triple-Motor en acción.",
      en: "Every project is a live demonstration of our Triple-Engine approach in action.",
    },
    cat1: { es: "Apps Móviles",         en: "Mobile Apps" },
    cat2: { es: "Juegos Educativos",    en: "Educational Games" },
    cat3: { es: "Automatizaciones IA",  en: "AI Automations" },
    result: { es: "Resultado", en: "Result" },
    bottomPrompt: { es: "¿Quieres ver tu proyecto aquí?", en: "Want to see your project here?" },
    bottomCta:    { es: "Construyamos Juntos",           en: "Let's Build Together" },

    p1title: { es: "OperaFlow",                  en: "OperaFlow" },
    p1sub:   { es: "App de Gestión de Operaciones", en: "Operations Management App" },
    p1desc:  {
      es: "Plataforma mobile-first que permite a dueños de PYMES rastrear KPIs, gestionar flujos de trabajo y ver dashboards operativos en tiempo real — todo desde su celular.",
      en: "A mobile-first platform that lets SME owners track KPIs, manage workflows, and view real-time operational dashboards — all from their phone.",
    },
    p1metric: { es: "40% de ganancia en eficiencia", en: "40% efficiency gain" },

    p2title: { es: "StockSense",                 en: "StockSense" },
    p2sub:   { es: "App de Control de Inventario", en: "Inventory Control App" },
    p2desc:  {
      es: "Gestión inteligente de inventario con escaneo de códigos de barras, alertas de proveedores y disparadores automáticos de reorden — diseñado para PYMES de retail.",
      en: "Smart inventory management with barcode scanning, supplier alerts, and automated reorder triggers — designed for retail SMEs.",
    },
    p2metric: { es: "Cero desabastecimientos en 6 meses", en: "Zero stockouts in 6 months" },

    p3title: { es: "EcoQuest",                   en: "EcoQuest" },
    p3sub:   { es: "Juego Educativo Ambiental",   en: "Environmental Edu-Game" },
    p3desc:  {
      es: "Juego educativo 2D que enseña a niños sobre sostenibilidad y ecología a través de misiones interactivas. Usado por 12 colegios en Colombia.",
      en: "A 2D educational game teaching children about sustainability and ecology through interactive quests. Used by 12 schools across Colombia.",
    },
    p3metric: { es: "Más de 15,000 estudiantes impactados", en: "15,000+ students engaged" },

    p4title: { es: "MathBattle",                 en: "MathBattle" },
    p4sub:   { es: "Aprendizaje de Matemáticas Gamificado", en: "Gamified Math Learning" },
    p4desc:  {
      es: "Batallas de matemáticas multijugador en tiempo real que transforman el currículo aburrido en competencia de alto impacto. Calificaciones promedio +28% en un semestre.",
      en: "Real-time multiplayer math battles that transform dry curriculum into high-stakes competition. Avg. test scores up 28% within one semester.",
    },
    p4metric: { es: "+28% en calificaciones", en: "+28% test scores" },

    p5title: { es: "LeadFlow IA",                en: "LeadFlow AI" },
    p5sub:   { es: "Pipeline de Leads con n8n",  en: "n8n-Powered Lead Pipeline" },
    p5desc:  {
      es: "Automatización integral de captación de leads: captura prospectos de redes sociales, los califica con un LLM y agenda llamadas — cero trabajo manual.",
      en: "End-to-end lead nurturing automation: captures leads from social media, qualifies them with an LLM, and books calls — zero manual work.",
    },
    p5metric: { es: "3x tasa de conversión de leads", en: "3x lead conversion rate" },

    p6title: { es: "InvoiceBot",                 en: "InvoiceBot" },
    p6sub:   { es: "Sistema de Automatización AP", en: "AP Automation System" },
    p6desc:  {
      es: "Procesamiento de facturas con IA que extrae datos, cruza órdenes de compra y registra en software contable — reduciendo el tiempo de procesamiento AP en un 85%.",
      en: "AI-powered invoice processing that extracts data, matches POs, and posts to accounting software — reducing AP processing time by 85%.",
    },
    p6metric: { es: "85% reducción de tiempo", en: "85% time reduction" },
  },

  // ─── About ──────────────────────────────────────────────────────────────
  about: {
    sectionLabel: { es: "Quiénes Somos",         en: "Who We Are" },
    h2a:          { es: "Tu Socio en",            en: "Your Partner in" },
    h2b:          { es: "Transformación Integral", en: "Integral Transformation" },
    p1:           {
      es: "Krenovai Solutions nació de una frustración simple: las PYMES en Latinoamérica eran atendidas por consultores generalistas que no entendían la tecnología, o por agencias tech que no entendían el negocio. Construimos el puente.",
      en: "Krenovai Solutions was born from a simple frustration: SMEs in Latin America were being served by generalist consultants who didn't understand tech, or tech agencies that didn't understand business. We built the bridge.",
    },
    p2:           {
      es: "Nuestro equipo fundador reúne experiencia en operaciones empresariales, estrategia financiera, ingeniería móvil y automatización con IA — una combinación que nos permite pasar del tablero al software funcional sin perder el contexto del negocio.",
      en: "Our founding team brings together expertise in business operations, financial strategy, mobile engineering, and AI automation — a rare combination that lets us move from whiteboard to working software without losing the business context.",
    },
    quote: {
      es: "Fundamos Krenovai porque vimos demasiados negocios brillantes en Latinoamérica frenados no por falta de ambición — sino por procesos rotos, tecnología obsoleta y estrategia dispersa.",
      en: "We founded Krenovai because we saw too many brilliant Latin American businesses held back not by ambition — but by broken processes, outdated tech, and scattered strategy.",
    },
    founderRole: { es: "CTO & Cofundador, Krenovai Solutions", en: "CTO & Co-Founder, Krenovai Solutions" },
    v1title: { es: "Excelencia Certificada",  en: "Certified Excellence" },
    v1desc:  {
      es: "Cada proceso que diseñamos está fundamentado en estándares internacionales — ISO, LEAN y más.",
      en: "Every process we design is grounded in international standards — ISO, LEAN, and beyond.",
    },
    v2title: { es: "Socios, No Proveedores", en: "Partner, Not Vendor" },
    v2desc:  {
      es: "Nos integramos a tu negocio, medimos lo que importa y nos quedamos hasta que los resultados aparezcan.",
      en: "We embed ourselves in your business, measure what matters, and stay until results show.",
    },
    v3title: { es: "Mentalidad Tech-First",  en: "Tech-First Mindset" },
    v3desc:  {
      es: "Desde agentes de IA hasta apps móviles, construimos herramientas que multiplican la capacidad de tu equipo — no la reemplazan.",
      en: "From AI agents to mobile apps, we build tools that multiply your team's capacity — not replace it.",
    },
    v4title: { es: "Nativos de Latinoamérica", en: "Latin America Native" },
    v4desc:  {
      es: "Entendemos el mercado LATAM — las regulaciones, la cultura y las oportunidades únicas de la región.",
      en: "We understand the LATAM market — the regulations, the culture, and the opportunities unique to the region.",
    },
    floatLabel1: { es: "Enfoque de mercado",     en: "Market focus" },
    floatLabel2: { es: "Modelo triple-motor",    en: "Triple-engine model" },
  },

  // ─── Contact ─────────────────────────────────────────────────────────────
  contact: {
    sectionLabel: { es: "Construyamos Algo Juntos", en: "Let's Build Something" },
    h2a:          { es: "¿Listo para",              en: "Ready to" },
    h2b:          { es: "Transformar tu Negocio?",  en: "Transform Your Business?" },
    intro:        {
      es: "Agenda una llamada estratégica gratuita de 30 minutos. Sin presentaciones de ventas. Solo una conversación real sobre lo que frena tu negocio — y lo que podemos hacer al respecto.",
      en: "Book a free 30-minute strategy call. No pitch decks. Just a real conversation about what's holding your business back — and what we can do about it.",
    },
    opt1title: { es: "Llamada Estratégica",    en: "Strategy Call" },
    opt1desc:  { es: "Sesión de 30 min para mapear tus oportunidades de crecimiento", en: "30-min session to map your growth opportunities" },
    opt2title: { es: "Brief de Proyecto",      en: "Project Brief" },
    opt2desc:  { es: "Comparte tu idea y recibe una propuesta personalizada", en: "Share your project idea and get a custom proposal" },
    opt3title: { es: "Consulta General",       en: "General Inquiry" },
    opt3desc:  { es: "Preguntas sobre nuestros servicios o equipo", en: "Questions about our services or team" },
    aiLabel:   { es: "Recepción Potenciada por IA", en: "AI-Powered Intake" },
    aiDesc:    {
      es: "Tu solicitud es procesada por nuestra automatización n8n — califica tus necesidades y las enruta al especialista correcto en minutos.",
      en: "Your submission is processed by our n8n AI automation — qualifying your needs and routing to the right specialist in minutes.",
    },
    labelName:    { es: "Nombre Completo",      en: "Full Name" },
    labelCompany: { es: "Empresa",              en: "Company" },
    labelEmail:   { es: "Correo Electrónico",   en: "Email" },
    labelService: { es: "Me Interesa",          en: "I'm Interested In" },
    labelMessage: { es: "Cuéntanos tu Proyecto", en: "Tell Us About Your Project" },
    placeName:    { es: "Juan Pérez",            en: "John Doe" },
    placeCompany: { es: "Tu Empresa",            en: "Your Company" },
    placeEmail:   { es: "tu@empresa.com",        en: "you@company.com" },
    placeService: { es: "Selecciona un servicio...", en: "Select a service..." },
    placeMsg:     {
      es: "Describe tus desafíos actuales, objetivos o lo que quieres construir...",
      en: "Describe your current challenges, goals, or what you'd like to build...",
    },
    optOps:     { es: "Operaciones & Procesos",       en: "Operations & Processes" },
    optFin:     { es: "Finanzas & Marketing",         en: "Finance & Marketing" },
    optTech:    { es: "App Móvil / Desarrollo Web",   en: "Mobile App / Web Development" },
    optGames:   { es: "Videojuegos Educativos",       en: "Educational Video Games" },
    optAI:      { es: "Automatización IA (n8n / LLMs)", en: "AI Automation (n8n / LLMs)" },
    optBundle:  { es: "Paquete Integral (los tres)",  en: "Integral Bundle (All Three)" },
    submit:     { es: "Enviar Mensaje y Agendar Llamada", en: "Send Message & Book a Call" },
    submitting: { es: "Enviando...",                  en: "Sending..." },
    disclaimer: { es: "Respondemos en menos de 24 horas. Sin spam, jamás.", en: "We respond within 24 hours. No spam, ever." },
    errorGeneral: {
      es: "Algo salió mal. Inténtalo de nuevo o escríbenos directamente.",
      en: "Something went wrong. Please try again or email us directly.",
    },
    successTitle: { es: "¡Mensaje Recibido!",    en: "Message Received!" },
    successDesc:  {
      es: "Nuestro sistema de IA ya está procesando tu solicitud. Te contactaremos en menos de 24 horas.",
      en: "Our AI intake system is already processing your request. You'll hear from us within 24 hours.",
    },
    successBtn:   { es: "Enviar Otro Mensaje",   en: "Send Another Message" },
    errName:      { es: "El nombre es obligatorio", en: "Name is required" },
    errEmail:     { es: "Ingresa un correo válido", en: "A valid email is required" },
    errMsg:       { es: "Cuéntanos algo sobre tu proyecto", en: "Tell us a bit about your project" },
  },

  // ─── Footer ──────────────────────────────────────────────────────────────
  footer: {
    tagline:    {
      es: "Transformando PYMES en toda Latinoamérica a través de operaciones certificadas, finanzas estratégicas y tecnología con IA de vanguardia.",
      en: "Transforming SMEs across Latin America through certified operations, strategic finance, and cutting-edge AI technology.",
    },
    colServices:  { es: "Servicios",  en: "Services" },
    colCompany:   { es: "Empresa",    en: "Company" },
    colRegions:   { es: "Regiones",   en: "Regions" },
    lnkOps:       { es: "Operaciones & Procesos",    en: "Operations & Processes" },
    lnkFin:       { es: "Finanzas & Marketing",      en: "Finance & Marketing" },
    lnkAI:        { es: "IA & Tecnología",            en: "AI & Tech" },
    lnkBundle:    { es: "Paquete Integral",           en: "Integral Bundle" },
    lnkAbout:     { es: "Nosotros",                  en: "About Us" },
    lnkPortfolio: { es: "Portafolio",                en: "Portfolio" },
    lnkContact:   { es: "Contacto",                  en: "Contact" },
    copyright:    { es: "Todos los derechos reservados.", en: "All rights reserved." },
    builtWith:    { es: "Construido con Automatización IA · Next.js & n8n", en: "Built with AI Automation · Powered by n8n & Next.js" },
  },
} as const;

export type TranslationKey = typeof t;
