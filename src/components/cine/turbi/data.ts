/* Contenido de la página de Turbi. Textos tomados tal cual de la landing turbi.turbobrand.co. */

export const TURBI_WA = '573217762598';
export const TURBI_EMAIL = 'gerencia@turbobrandcol.com';
export const TURBI_PHONE = '+57 321 776 2598';

/** Demo interactiva (chat con IA y recorrido del CRM): vive en la landing original. */
export const TURBI_DEMO = 'https://turbi.turbobrand.co/';

export const turbiWa = (text = 'Hola, Turbo Brand. Quiero agendar una demo de Turbi + CRM para mi negocio.') =>
    `https://wa.me/${TURBI_WA}?text=${encodeURIComponent(text)}`;

export const WA_DEMO = turbiWa();
export const WA_PREGUNTA = turbiWa('Hola, Turbo Brand. Tengo una pregunta sobre Turbi + CRM.');

export const FRANJA = ['WhatsApp API oficial', 'Agente IA 24/7', 'CRM integrado', 'PNL comercial', 'Control y trazabilidad'];

export const PUNTOS = [
    { n: '01', title: 'Todos tus chats, bajo control.', text: 'Centraliza conversaciones de WhatsApp. Encuentra cada contacto por nombre, empresa o teléfono y organiza la atención con etiquetas.' },
    { n: '02', title: 'Más contexto. Mejores conversaciones.', text: 'Turbi orienta, resume y ayuda a calificar prospectos como MQL o SQL. Respuestas configuradas con el conocimiento de tu negocio.' },
    { n: '03', title: 'La IA atiende. Tú decides.', text: 'Pasa a atención manual cuando lo necesites, responde desde el Chatcenter y devuelve la conversación al bot con un clic.' },
    { n: '04', title: 'Del mensaje al siguiente paso.', text: 'Crea oportunidades desde la conversación y conecta cada prospecto con tu proceso comercial. Sin volver a empezar.' },
];

export const CHAT = [
    { from: 'cliente', text: 'Tengo muchos mensajes y se me están perdiendo los clientes.' },
    { from: 'turbi', text: 'Te entiendo. ¿Hoy atiendes esos mensajes solo o tienes un equipo comercial?' },
    { from: 'cliente', text: 'Somos tres personas, pero todo está desordenado.' },
    { from: 'turbi', text: 'Entonces no se trata solo de responder más rápido. Necesitas que todos tengan el contexto y sepan a quién hacer seguimiento.' },
    { from: 'turbi', text: 'Con Chatcenter + Turbi y CRM, conectas atención y oportunidades en un solo lugar. ¿Lo vemos en una demo?' },
] as const;

export const MODULOS = [
    ['Dashboard', 'Resumen'], ['Leads', 'Captación'], ['Clientes', 'Relaciones'], ['Pipeline', 'Oportunidades'],
    ['Chat Center', 'Conversaciones'], ['Agenda', 'Citas'], ['Catálogo', 'Productos'], ['Reportes', 'Rendimiento'],
    ['Email Marketing', 'Campañas'], ['WhatsApp', 'Plantillas'], ['Plantillas de correo', 'Mensajes'],
];

export const CRM_PUNTOS = [
    { title: 'Todo conectado', text: 'Leads, clientes, conversaciones y oportunidades comparten el mismo contexto.' },
    { title: 'Tu proceso, visible', text: 'Pipeline, agenda y seguimiento para que cada próximo paso tenga un responsable.' },
    { title: 'Decisiones con información', text: 'Dashboard y reportes para entender cómo se mueve tu operación comercial.' },
    { title: 'Relaciones que continúan', text: 'Catálogo, email marketing, WhatsApp y plantillas para acompañar a tus contactos.' },
];

export type Cultura = {
    id: string; name: string; short: string; region: string; location: string;
    description: string; alt: string; greeting: string; note: string;
    src: string; depth: string; width: number; height: number;
};

export const CULTURAS: Cultura[] = [
    {
        id: 'original', name: 'Original', short: 'base',
        region: 'La esencia de Turbo Brand', location: 'Colombia · identidad a tu medida',
        description: 'El Turbi principal: hoodie magenta, actitud cercana y toda la identidad de Turbo Brand. Su lenguaje se adapta al tono de tu negocio, con una voz colombiana clara y profesional.',
        alt: 'Turbi Original con hoodie magenta de Turbo Brand, ojos verdes, audífonos y tablet holográfica',
        greeting: '¡Hola! Soy Turbi, tu nuevo aliado comercial. Cuéntame qué quieres lograr con tu negocio y le ponemos el turbo.',
        note: 'Una sola tecnología. La personalidad que mejor conecta con tus clientes.',
        src: '/turbi/turbi-original.webp', depth: '/turbi/turbi-original-depth.webp?v=2', width: 1000, height: 1333,
    },
    {
        id: 'paisa', name: 'Paisa', short: 'Medellín',
        region: 'Medellín · cercanía que impulsa', location: 'Medellín · Antioquia',
        description: 'Habla con el estilo típico de Medellín: voseo natural, expresiones paisas y una cercanía que invita a conversar. Directo, cálido y con ganas de ayudarte a sacar tu negocio adelante.',
        alt: 'Turbi Paisa con sombrero blanco, bigote, poncho blanco y carriel de cuero antioqueño',
        greeting: '¡Quiubo, pues! Contame qué querés mejorar en tu negocio y miramos cómo le ponemos el turbo. ¿Qué necesitás, parcero?',
        note: 'Voseo, calidez y expresiones de Medellín. Adaptado siempre al contexto de tu marca.',
        src: '/turbi/turbi-paisa.webp', depth: '/turbi/turbi-paisa-depth.webp?v=2', width: 900, height: 1200,
    },
    {
        id: 'costeno', name: 'Costeño', short: 'Costa Caribe',
        region: 'Caribe colombiano · energía que conecta', location: 'Costa Caribe · Barranquilla como referencia',
        description: 'Habla con la calidez y las expresiones típicas de la costa Caribe colombiana. Espontáneo, alegre y cercano: una conversación con energía caribeña, sin perder claridad ni profesionalismo.',
        alt: 'Turbi Costeño con traje de marimonda, orejas rojas, nariz amarilla y chaleco multicolor de carnaval',
        greeting: '¡Ajá, cómo va la cosa! Cuéntame qué necesita tu negocio y vemos cómo lo ponemos a moverse. ¿Por dónde empezamos, compae?',
        note: 'Sabor caribeño, trato amable y energía comercial. Cada conversación conserva su contexto.',
        src: '/turbi/turbi-costeno.webp', depth: '/turbi/turbi-costeno-depth.webp?v=2', width: 900, height: 1200,
    },
    {
        id: 'cachaco', name: 'Bogotano', short: 'Bogotá D. C.',
        region: 'Bogotá · confianza en cada palabra', location: 'Bogotá D. C. · la capital',
        description: 'Habla como un habitante de la capital: trato cordial, expresiones bogotanas y un estilo claro y atento. Combina la cercanía de Bogotá con una conversación profesional que genera confianza.',
        alt: 'Turbi Bogotano con smoking negro, corbatín, sombrero de copa y tablet holográfica',
        greeting: '¡Buenas! ¿Cómo va todo? Cuénteme qué necesita su negocio y con mucho gusto le ayudo a encontrar la mejor opción. ¿En qué le colaboro?',
        note: 'Cordial, claro y atento, con el estilo de la capital. También conocido como Turbi Cachaco.',
        src: '/turbi/turbi-cachaco.webp', depth: '/turbi/turbi-cachaco-depth.webp?v=2', width: 1000, height: 1333,
    },
];

export const INC_PUNTOS = [
    { n: '01', title: 'De reactivo a proactivo.', text: 'No solo espera preguntas. Formula preguntas útiles para entender la necesidad y calificar el prospecto.' },
    { n: '02', title: 'Objeciones con contexto.', text: 'Ante un “está muy caro”, explora la preocupación real y comunica valor. Sin confrontar ni presionar.' },
    { n: '03', title: 'Una ruta de valor, no un guion rígido.', text: 'Conecta necesidad, solución y próximo paso con naturalidad. El cliente conserva el control de su decisión.' },
];

export const OBJECIONES = [
    {
        label: '“Está muy caro”',
        old: 'Estos son nuestros precios. ¿Deseas comprar?',
        reply: 'Entiendo que quieras cuidar tu inversión. ¿Qué te está costando hoy perder consultas o hacer el seguimiento a mano? Revisemos si el alcance que necesitas aporta el valor que buscas.',
        principle: 'Explorar valor, no discutir el precio.',
    },
    {
        label: '“Déjame lo pienso”',
        old: 'De acuerdo. Quedamos atentos.',
        reply: 'Claro, es una decisión importante. Para que puedas evaluarla con claridad, ¿qué te gustaría entender mejor: cómo funciona, qué incluye o la inversión? Lo revisamos sin compromiso.',
        principle: 'Aclarar la duda que aún no se ha dicho.',
    },
    {
        label: '“La próxima semana”',
        old: 'Vale, te escribimos luego.',
        reply: 'Perfecto, respetemos tu tiempo. ¿Te parece si coordinamos un próximo contacto con el equipo? Así retomamos con un objetivo claro y sin mensajes innecesarios.',
        principle: 'Proponer seguimiento con permiso, no insistencia.',
    },
];

export const CAPAS = [
    { title: ['NEUROMARKETING ALGORÍTMICO', 'DE CONVERSIÓN'], text: 'Comprender motivaciones y comunicar beneficios relevantes para cada consulta.' },
    { title: ['MODELADO LINGÜÍSTICO', 'DE PERSUASIÓN · MLP'], text: 'Configurar tono, preguntas y argumentos que ayuden a disipar dudas con claridad.' },
    { title: ['ARQUITECTURA DE', 'CIERRE COGNITIVO · ACC'], text: 'Definir una ruta hacia la demo, la propuesta o la compra, según las integraciones contratadas.' },
];

export const REFERENTES = [
    { tag: 'NEUROVENTAS', name: 'Jürgen Klaric', text: 'Entender la necesidad antes de ofrecer la solución.' },
    { tag: 'MANEJO DE OBJECIONES', name: 'Alex Dey', text: 'Convertir las dudas en una conversación que avanza.' },
    { tag: 'SEGUIMIENTO COMERCIAL', name: 'Grant Cardone', text: 'Dar continuidad sin dejar oportunidades en el olvido.' },
    { tag: 'CONVERSACIÓN CON DIRECCIÓN', name: 'Jordan Belfort', text: 'Guiar cada interacción hacia un siguiente paso claro.' },
    { tag: 'CONEXIÓN Y PERSUASIÓN', name: 'Blair Warren', text: 'Elegir palabras que construyen empatía y confianza.' },
];

export const A_MEDIDA = [
    { title: 'Arquitectura a la medida', text: 'Configuración, integraciones y alcance definidos contigo.' },
    { title: 'Control de tu operación', text: 'Reglas de atención, límites de contacto y traspaso humano.' },
    { title: 'Un agente que evoluciona', text: 'Conocimiento, flujos y módulos según tu negocio.' },
];

export const PROPUESTA = {
    chat: {
        tab: 'Chatcenter + IA',
        title: 'Un agente que trabaja contigo.',
        text: 'Centraliza la atención y convierte cada conversación en un siguiente paso.',
        items: ['Chatcenter de WhatsApp', 'Agente IA con conocimiento de tu negocio', 'Calificación de prospectos MQL / SQL', 'Control manual y devolución al bot', 'Personalidad y tono de tu marca'],
    },
    crm: {
        tab: 'CRM completo',
        title: 'Todo tu proceso, en un lugar.',
        text: 'Dale a tu equipo una visión completa de clientes, oportunidades y seguimiento.',
        items: ['Leads, clientes y pipeline comercial', 'Chatcenter, agenda y catálogo', 'Dashboard y reportes', 'Email marketing y plantillas de correo', 'WhatsApp y contexto comercial conectado'],
    },
} as const;

export const PASOS_IMPL = ['Entendemos tu negocio', 'Configuramos tu solución', 'Acompañamos el arranque'];

export const FAQ = [
    { q: '¿Turbi es un chatbot o un agente de IA?', a: 'Turbi se plantea como un agente comercial configurable: interpreta el contexto, orienta la conversación, califica prospectos y acompaña el siguiente paso. Tú defines su conocimiento, tono y reglas; tu equipo puede tomar el control cuando lo necesite.' },
    { q: '¿Puedo contratar solo Chatcenter + IA o solo el CRM?', a: 'Sí. Evaluamos tu operación para configurar Chatcenter + Agente IA Turbi, CRM completo o el ecosistema integrado. La propuesta y el alcance se cotizan a medida.' },
    { q: '¿Se conecta con mi WhatsApp?', a: 'La implementación comercial contempla integración con WhatsApp API oficial, sujeta a los requisitos de Meta y a la configuración de tu cuenta. La demo interactiva no está conectada a WhatsApp ni a datos reales del CRM.' },
    { q: '¿La protección anti-ban garantiza que no habrá bloqueos?', a: 'No. Se definen límites de contacto y buenas prácticas para reducir riesgos y respetar las políticas de WhatsApp. Ninguna herramienta puede garantizar ausencia de bloqueos ni sustituir el consentimiento de tus contactos.' },
    { q: '¿Puedo personalizar la voz y el conocimiento de Turbi?', a: 'Sí. Se configura con información de tu negocio, productos, servicios, estilo de marca y criterios de atención. Las versiones culturales son ejemplos de tono; también podemos definir una personalidad propia para tu empresa.' },
    { q: '¿Cuánto cuesta y qué incluye la implementación?', a: 'No trabajamos con una tarifa universal: la cotización depende de tus módulos, usuarios, volumen, integraciones y personalización. En la demo revisamos tus necesidades y definimos implementación, soporte, costos de servicios externos y derechos de uso por contrato.' },
];
