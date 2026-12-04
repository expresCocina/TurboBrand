/* Contenido de la página de Turbi. Textos tomados tal cual de la landing turbi.turbobrand.co. */
import type { Lang } from '@/lib/i18n';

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
    { q: '¿Puedo personalizar la voz y el conocimiento de Turbi?', a: 'Sí. Se configura con información de tu negocio, productos, servicios, estilo de marca y criterios de atención. Atiende en español, inglés o portugués, y también podemos definir una personalidad propia para tu empresa.' },
    { q: '¿Cuánto cuesta y qué incluye la implementación?', a: 'No trabajamos con una tarifa universal: la cotización depende de tus módulos, usuarios, volumen, integraciones y personalización. En la demo revisamos tus necesidades y definimos implementación, soporte, costos de servicios externos y derechos de uso por contrato.' },
];

/* ==========================================================================================
   Inglés (/en/turbi).
   El español de arriba no se toca. Cada bloque tiene aquí su par, con el mismo orden y la misma
   forma, y turbiContent(lang) entrega el juego completo del idioma pedido.
   ========================================================================================== */

export const WA_DEMO_EN = turbiWa('Hello, Turbo Brand. I would like to book a demo of Turbi + CRM for my business.');
export const WA_PREGUNTA_EN = turbiWa('Hello, Turbo Brand. I have a question about Turbi + CRM.');

export const FRANJA_EN = ['Official WhatsApp API', '24/7 AI agent', 'Built-in CRM', 'Neuro-linguistic selling', 'Control and traceability'];

export const PUNTOS_EN = [
    { n: '01', title: 'All your chats, under control.', text: 'Centralize your WhatsApp conversations. Find any contact by name, company or phone number and organize your inbox with tags.' },
    { n: '02', title: 'More context. Better conversations.', text: 'Turbi guides, summarizes and helps qualify prospects as MQL or SQL. Answers configured with the knowledge of your business.' },
    { n: '03', title: 'AI handles it. You decide.', text: 'Take over manually whenever you need to, reply from the Chatcenter and hand the conversation back to the bot in one click.' },
    { n: '04', title: 'From message to next step.', text: 'Create opportunities right from the conversation and connect each prospect to your sales process. Without starting over.' },
];

export const CHAT_EN: ReadonlyArray<{ from: 'cliente' | 'turbi'; text: string }> = [
    { from: 'cliente', text: 'I get a lot of messages and I am losing customers.' },
    { from: 'turbi', text: 'I understand. Do you handle those messages on your own today, or do you have a sales team?' },
    { from: 'cliente', text: 'There are three of us, but everything is disorganized.' },
    { from: 'turbi', text: 'Then it is not only about replying faster. You need everyone to have the context and know who to follow up with.' },
    { from: 'turbi', text: 'With Chatcenter + Turbi and the CRM, you connect conversations and opportunities in one place. Want to see it in a demo?' },
];

export const MODULOS_EN = [
    ['Dashboard', 'Overview'], ['Leads', 'Acquisition'], ['Customers', 'Relationships'], ['Pipeline', 'Opportunities'],
    ['Chatcenter', 'Conversations'], ['Calendar', 'Appointments'], ['Catalog', 'Products'], ['Reports', 'Performance'],
    ['Email Marketing', 'Campaigns'], ['WhatsApp', 'Templates'], ['Email Templates', 'Messages'],
];

export const CRM_PUNTOS_EN = [
    { title: 'Everything connected', text: 'Leads, customers, conversations and opportunities share the same context.' },
    { title: 'Your process, visible', text: 'Pipeline, calendar and follow-up so every next step has an owner.' },
    { title: 'Informed decisions', text: 'Dashboard and reports to understand how your sales operation is moving.' },
    { title: 'Relationships that continue', text: 'Catalog, email marketing, WhatsApp and templates to stay close to your contacts.' },
];

/* Las voces: se traduce todo menos el saludo, que es la muestra del tono de cada región y se
   queda en español (la página lo avisa). Imagen y medidas, las mismas. */
const CULTURAS_EN_TEXT: Record<string, Pick<Cultura, 'name' | 'short' | 'region' | 'location' | 'description' | 'alt' | 'note'>> = {
    original: {
        name: 'Original', short: 'base',
        region: 'The essence of Turbo Brand', location: 'Colombia · an identity tailored to you',
        description: 'The main Turbi: magenta hoodie, a friendly attitude and the full Turbo Brand identity. Its language adapts to the tone of your business, with a clear, professional Colombian voice.',
        alt: 'Turbi Original with a magenta Turbo Brand hoodie, green eyes, headphones and a holographic tablet',
        note: 'One technology. The personality that connects best with your customers.',
    },
    paisa: {
        name: 'Paisa', short: 'Medellín',
        region: 'Medellín · warmth that moves you forward', location: 'Medellín · Antioquia',
        description: 'Speaks in the typical Medellín style: natural voseo (the local “vos” form of address), paisa expressions and a warmth that invites conversation. Direct, friendly and eager to help you move your business forward.',
        alt: 'Turbi Paisa with a white hat, a mustache, a white poncho and a leather carriel bag from Antioquia',
        note: 'Voseo, warmth and Medellín expressions. Always adapted to the context of your brand.',
    },
    costeno: {
        name: 'Costeño', short: 'Caribbean coast',
        region: 'Colombian Caribbean · energy that connects', location: 'Caribbean coast · Barranquilla as the reference',
        description: 'Speaks with the warmth and typical expressions of Colombia’s Caribbean coast. Spontaneous, cheerful and approachable: a conversation with Caribbean energy that stays clear and professional.',
        alt: 'Turbi Costeño in a marimonda carnival costume, with red ears, a yellow nose and a multicolored vest',
        note: 'Caribbean flavor, a friendly manner and sales energy. Every conversation keeps its context.',
    },
    cachaco: {
        name: 'Bogotano', short: 'Bogotá D.C.',
        region: 'Bogotá · trust in every word', location: 'Bogotá D.C. · the capital',
        description: 'Speaks like someone from the capital: a courteous manner, Bogotá expressions and a clear, attentive style. It combines Bogotá’s warmth with a professional conversation that builds trust.',
        alt: 'Turbi Bogotano in a black tuxedo, bow tie and top hat, holding a holographic tablet',
        note: 'Courteous, clear and attentive, in the style of the capital. Also known as Turbi Cachaco.',
    },
};

export const CULTURAS_EN: Cultura[] = CULTURAS.map((c) => ({ ...c, ...CULTURAS_EN_TEXT[c.id] }));

export const INC_PUNTOS_EN = [
    { n: '01', title: 'From reactive to proactive.', text: 'It does not just wait for questions. It asks useful ones to understand the need and qualify the prospect.' },
    { n: '02', title: 'Objections with context.', text: 'When it hears “it’s too expensive,” it explores the real concern and communicates value. Without confronting or pressuring.' },
    { n: '03', title: 'A path of value, not a rigid script.', text: 'It connects need, solution and next step naturally. The customer stays in control of the decision.' },
];

export const OBJECIONES_EN = [
    {
        label: '“It’s too expensive”',
        old: 'These are our prices. Would you like to buy?',
        reply: 'I understand you want to protect your investment. What is it costing you today to lose inquiries or follow up by hand? Let’s check whether the scope you need delivers the value you are looking for.',
        principle: 'Explore value, do not argue about price.',
    },
    {
        label: '“Let me think about it”',
        old: 'All right. We will be here.',
        reply: 'Of course, it is an important decision. So you can evaluate it clearly, what would you like to understand better: how it works, what it includes or the investment? We can go over it with no commitment.',
        principle: 'Clarify the doubt that has not been voiced yet.',
    },
    {
        label: '“Next week”',
        old: 'OK, we will message you later.',
        reply: 'Perfect, I respect your time. How about we set a time for the team to follow up? That way we pick it back up with a clear goal and no unnecessary messages.',
        principle: 'Propose follow-up with permission, not insistence.',
    },
];

export const CAPAS_EN = [
    { title: ['ALGORITHMIC CONVERSION', 'NEUROMARKETING'], text: 'Understand motivations and communicate the benefits that matter for each inquiry.' },
    { title: ['LINGUISTIC PERSUASION', 'MODELING'], text: 'Configure tone, questions and arguments that help clear up doubts.' },
    { title: ['COGNITIVE CLOSING', 'ARCHITECTURE'], text: 'Define a path to the demo, the proposal or the purchase, depending on the integrations in your plan.' },
];

export const REFERENTES_EN = [
    { tag: 'NEUROSELLING', name: 'Jürgen Klaric', text: 'Understand the need before offering the solution.' },
    { tag: 'OBJECTION HANDLING', name: 'Alex Dey', text: 'Turn doubts into a conversation that moves forward.' },
    { tag: 'SALES FOLLOW-UP', name: 'Grant Cardone', text: 'Keep things moving without letting opportunities be forgotten.' },
    { tag: 'CONVERSATION WITH DIRECTION', name: 'Jordan Belfort', text: 'Guide every interaction toward a clear next step.' },
    { tag: 'CONNECTION AND PERSUASION', name: 'Blair Warren', text: 'Choose words that build empathy and trust.' },
];

export const A_MEDIDA_EN = [
    { title: 'Tailored architecture', text: 'Configuration, integrations and scope defined with you.' },
    { title: 'Control of your operation', text: 'Response rules, contact limits and human handoff.' },
    { title: 'An agent that evolves', text: 'Knowledge, flows and modules based on your business.' },
];

type Propuesta = { tab: string; title: string; text: string; items: readonly string[] };

export const PROPUESTA_EN: Record<keyof typeof PROPUESTA, Propuesta> = {
    chat: {
        tab: 'Chatcenter + AI',
        title: 'An agent that works with you.',
        text: 'Centralize your customer service and turn every conversation into a next step.',
        items: ['WhatsApp Chatcenter', 'AI agent with knowledge of your business', 'MQL / SQL prospect qualification', 'Manual takeover and handoff back to the bot', 'Your brand’s personality and tone'],
    },
    crm: {
        tab: 'Full CRM',
        title: 'Your whole process, in one place.',
        text: 'Give your team a complete view of customers, opportunities and follow-up.',
        items: ['Leads, customers and sales pipeline', 'Chatcenter, calendar and catalog', 'Dashboard and reports', 'Email marketing and email templates', 'WhatsApp and connected sales context'],
    },
};

export const PASOS_IMPL_EN = ['We learn your business', 'We configure your solution', 'We support the launch'];

export const FAQ_EN = [
    { q: 'Is Turbi a chatbot or an AI agent?', a: 'Turbi is designed as a configurable sales agent: it interprets context, guides the conversation, qualifies prospects and supports the next step. You define its knowledge, tone and rules; your team can take over whenever it needs to.' },
    { q: 'Can I get only Chatcenter + AI, or only the CRM?', a: 'Yes. We assess your operation to set up Chatcenter + the Turbi AI agent, the full CRM, or the integrated ecosystem. The proposal and scope are quoted based on your needs.' },
    { q: 'Does it connect to my WhatsApp?', a: 'The commercial implementation includes integration with the official WhatsApp API, subject to Meta’s requirements and your account setup. The interactive demo is not connected to WhatsApp or to real CRM data.' },
    { q: 'Does the anti-ban protection guarantee my number will never be banned?', a: 'No. Contact limits and best practices are defined to reduce risk and respect WhatsApp’s policies. No tool can guarantee you will never be banned or replace your contacts’ consent.' },
    { q: 'Can I customize Turbi’s voice and knowledge?', a: 'Yes. It is configured with information about your business, products, services, brand style and service guidelines. It works in English, Spanish or Portuguese, and we can also define a personality of its own for your company.' },
    { q: 'How much does it cost, and what does implementation include?', a: 'We do not work with a one-size-fits-all rate: the quote depends on your modules, users, volume, integrations and customization. In the demo we review your needs and define implementation, support, third-party service costs and usage rights by contract.' },
];

/** Todo el contenido de la página en un idioma. Los componentes leen de aquí, no de las constantes sueltas. */
export type TurbiContent = {
    waDemo: string;
    waPregunta: string;
    franja: readonly string[];
    puntos: ReadonlyArray<{ n: string; title: string; text: string }>;
    chat: ReadonlyArray<{ from: 'cliente' | 'turbi'; text: string }>;
    modulos: ReadonlyArray<readonly string[]>;
    crmPuntos: ReadonlyArray<{ title: string; text: string }>;
    culturas: readonly Cultura[];
    incPuntos: ReadonlyArray<{ n: string; title: string; text: string }>;
    objeciones: ReadonlyArray<{ label: string; old: string; reply: string; principle: string }>;
    capas: ReadonlyArray<{ title: readonly string[]; text: string }>;
    referentes: ReadonlyArray<{ tag: string; name: string; text: string }>;
    aMedida: ReadonlyArray<{ title: string; text: string }>;
    propuesta: Record<keyof typeof PROPUESTA, Propuesta>;
    pasosImpl: readonly string[];
    faq: ReadonlyArray<{ q: string; a: string }>;
};

const CONTENT: Record<Lang, TurbiContent> = {
    es: {
        waDemo: WA_DEMO, waPregunta: WA_PREGUNTA,
        franja: FRANJA, puntos: PUNTOS, chat: CHAT, modulos: MODULOS, crmPuntos: CRM_PUNTOS, culturas: CULTURAS,
        incPuntos: INC_PUNTOS, objeciones: OBJECIONES, capas: CAPAS, referentes: REFERENTES, aMedida: A_MEDIDA,
        propuesta: PROPUESTA, pasosImpl: PASOS_IMPL, faq: FAQ,
    },
    en: {
        waDemo: WA_DEMO_EN, waPregunta: WA_PREGUNTA_EN,
        franja: FRANJA_EN, puntos: PUNTOS_EN, chat: CHAT_EN, modulos: MODULOS_EN, crmPuntos: CRM_PUNTOS_EN, culturas: CULTURAS_EN,
        incPuntos: INC_PUNTOS_EN, objeciones: OBJECIONES_EN, capas: CAPAS_EN, referentes: REFERENTES_EN, aMedida: A_MEDIDA_EN,
        propuesta: PROPUESTA_EN, pasosImpl: PASOS_IMPL_EN, faq: FAQ_EN,
    },
};

export const turbiContent = (lang: Lang): TurbiContent => CONTENT[lang];
