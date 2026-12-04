/* Contenido de la página de apps (/apps).
   La app del celular usa datos ilustrativos (marcas, productos, precios y cifras) y así se indica en la página. */

import { wa } from '@/components/cine/site';

export type KindId = 'retail' | 'salud' | 'inmobiliaria' | 'restaurantes';
export type IconId = 'stethoscope' | 'heart' | 'baby' | 'eye';

export type Item = {
    id: string;
    name: string;
    note: string;
    /** En pesos. 0 cuando no se cobra (por ejemplo, una visita). */
    price: number;
    /** Texto que reemplaza al precio ("Desde $540 millones"). */
    priceLabel?: string;
    img?: string;
    icon?: IconId;
};

type Pair = { k: string; v: string };

export type Kind = {
    label: string;
    hint: string;
    /** Línea bajo el nombre, en la barra de la app. */
    place: string;
    banner: { tag: string; title: string; text: string; img: string };
    chips: string[];
    listTitle: string;
    /** grid: tarjetas con foto en dos columnas. rows: filas. big: filas con foto grande. */
    layout: 'grid' | 'rows' | 'big';
    items: Item[];
    /** Si es true se elige una sola opción y un horario; si no, es un carrito. */
    booking: boolean;
    slots: string[];
    slotsLabel: string;
    words: { add: string; bar: string; sheet: string; pay: string; history: string; again: string; benefits: string };
    done: { title: string; text: string; pickup: string; code: string; steps: string[] };
    /** Notificaciones que recibe el cliente. */
    push: { hero: string; after: string; pickup: string; promo: string };
    last: { title: string; detail: string; img?: string };
    older: Pair[];
    card: { label: string; big: string; text: string; progress: number | null; code: string | null };
    perksTitle: string;
    perks: Pair[];
    /** Panel de la empresa. */
    owner: { label: string; big: string; sub: string; rowsTitle: string; rows: Pair[] };
};

export const KIND_IDS: KindId[] = ['retail', 'salud', 'inmobiliaria', 'restaurantes'];

const ui = (name: string) => `/apps/ui/${name}.webp`;

export const KINDS: Record<KindId, Kind> = {
    retail: {
        label: 'Retail',
        hint: 'Cadenas, marcas y tiendas con varias sedes',
        place: 'Enviar a Medellín',
        banner: { tag: 'NUEVA TEMPORADA', title: 'Colección 2027', text: 'Preventa solo en la app', img: ui('retail-5') },
        chips: ['Todo', 'Mujer', 'Hombre', 'Calzado', 'Accesorios'],
        listTitle: 'Lo más vendido',
        layout: 'grid',
        items: [
            { id: 'r1', name: 'Tenis de cuero', note: 'Tallas 35 a 44', price: 329000, img: ui('retail-1') },
            { id: 'r2', name: 'Bolso cruzado', note: 'Cuero · 3 colores', price: 289000, img: ui('retail-2') },
            { id: 'r3', name: 'Chaqueta bomber', note: 'Azul noche', price: 359000, img: ui('retail-3') },
            { id: 'r4', name: 'Reloj clásico', note: 'Correa de cuero', price: 449000, img: ui('retail-4') },
        ],
        booking: false,
        slots: [],
        slotsLabel: '',
        words: { add: 'Agregar', bar: 'Ver bolsa', sheet: 'Tu bolsa', pay: 'Pagar', history: 'Pedidos', again: 'Comprar de nuevo', benefits: 'Beneficios' },
        done: {
            title: 'Pedido confirmado',
            text: 'Te avisamos en cada paso.',
            pickup: 'Te avisamos cuando esté listo en la tienda El Poblado.',
            code: 'Pedido N.º 20481',
            steps: ['Confirmado', 'En alistamiento', 'En camino', 'Entregado'],
        },
        push: {
            hero: 'Preventa abierta: la nueva colección, primero para clientes de la app.',
            after: 'Tu pedido va en camino. Llega hoy antes de las 6:00 p. m.',
            pickup: 'Tu pedido está listo. Recógelo en la tienda El Poblado.',
            promo: 'Volvió tu talla: los tenis que guardaste ya están disponibles.',
        },
        last: { title: 'Tenis de cuero + Reloj clásico', detail: 'Entregado el 12 de noviembre', img: ui('retail-1') },
        older: [{ k: '28 de octubre', v: '$289.000' }, { k: '3 de octubre', v: '$688.000' }],
        card: { label: 'NIVEL ORO', big: '2.450 puntos', text: 'Te faltan 550 puntos para Platino.', progress: 82, code: 'Muestra este código en caja' },
        perksTitle: 'Tus beneficios',
        perks: [{ k: 'Envío gratis', v: 'Activo' }, { k: 'Preventa de colecciones', v: 'Activo' }, { k: 'Cambios sin costo', v: '30 días' }],
        owner: {
            label: 'Ventas de hoy · 12 tiendas y app',
            big: '$184.600.000',
            sub: '1.284 pedidos · 38% desde la app',
            rowsTitle: 'Por canal',
            rows: [{ k: 'Tiendas', v: '$96,3 M' }, { k: 'App', v: '$70,1 M' }, { k: 'Sitio web', v: '$18,2 M' }],
        },
    },
    salud: {
        label: 'Salud',
        hint: 'Clínicas, centros médicos y laboratorios',
        place: 'Sede El Poblado',
        banner: { tag: 'AGENDA EN LÍNEA', title: 'Tu cita en un minuto', text: 'Sin llamadas ni filas', img: ui('spaces-6') },
        chips: ['Citas', 'Laboratorio', 'Vacunación', 'Urgencias'],
        listTitle: 'Especialidades',
        layout: 'rows',
        items: [
            { id: 's1', name: 'Medicina general', note: 'Hoy desde las 2:30 p. m.', price: 85000, icon: 'stethoscope' },
            { id: 's2', name: 'Cardiología', note: 'Mañana desde las 8:00 a. m.', price: 160000, icon: 'heart' },
            { id: 's3', name: 'Pediatría', note: 'Hoy desde las 4:00 p. m.', price: 120000, icon: 'baby' },
            { id: 's4', name: 'Oftalmología', note: 'Jueves desde las 10:00 a. m.', price: 140000, icon: 'eye' },
        ],
        booking: true,
        slots: ['Hoy 2:30 p. m.', 'Hoy 4:00 p. m.', 'Mañana 8:00 a. m.', 'Mañana 10:30 a. m.'],
        slotsLabel: 'Horarios disponibles',
        words: { add: 'Elegir', bar: 'Elegir horario', sheet: 'Tu cita', pay: 'Agendar y pagar', history: 'Citas', again: 'Agendar de nuevo', benefits: 'Mi salud' },
        done: {
            title: 'Cita agendada',
            text: 'Te la recordamos un día antes y una hora antes.',
            pickup: '',
            code: 'Sede El Poblado · Consultorio 304',
            steps: ['Agendada', 'Recordatorio', 'Llegada a la sede', 'Atención'],
        },
        push: {
            hero: 'Tu cita de cardiología es mañana a las 8:00 a. m. ¿La confirmas?',
            after: 'Cita confirmada. Llega 15 minutos antes a la Sede El Poblado.',
            pickup: '',
            promo: 'Tus resultados de laboratorio ya están disponibles.',
        },
        last: { title: 'Medicina general', detail: 'Hace 3 meses · Sede El Poblado' },
        older: [{ k: 'Laboratorio clínico', v: '14 de agosto' }, { k: 'Oftalmología', v: '2 de junio' }],
        card: { label: 'PLAN FAMILIAR', big: '4 beneficiarios', text: 'Cobertura vigente hasta diciembre de 2027.', progress: null, code: 'Tu carné digital' },
        perksTitle: 'Tu historial',
        perks: [{ k: 'Resultados de laboratorio', v: '2 nuevos' }, { k: 'Fórmulas médicas', v: '1 vigente' }, { k: 'Próxima cita', v: 'Jue · 9:00 a. m.' }],
        owner: {
            label: 'Citas de hoy · 6 sedes',
            big: '1.342 citas',
            sub: '92% de asistencia · 61% agendadas en la app',
            rowsTitle: 'Por sede',
            rows: [{ k: 'El Poblado', v: '412' }, { k: 'Laureles', v: '356' }, { k: 'Envigado', v: '298' }],
        },
    },
    inmobiliaria: {
        label: 'Inmobiliaria',
        hint: 'Constructoras, proyectos y salas de ventas',
        place: 'Medellín y Oriente',
        banner: { tag: 'LANZAMIENTO', title: 'Torre 2 ya está en ventas', text: 'Agenda tu visita', img: ui('spaces-4') },
        chips: ['Proyectos', 'En obra', 'Entrega inmediata', 'Simulador'],
        listTitle: 'Proyectos',
        layout: 'big',
        items: [
            { id: 'i1', name: 'Torre Mirador', note: 'El Poblado · 2 y 3 alcobas', price: 0, priceLabel: 'Desde $680 millones', img: ui('spaces-1') },
            { id: 'i2', name: 'Reserva Jardín', note: 'Envigado · 3 alcobas', price: 0, priceLabel: 'Desde $540 millones', img: ui('spaces-2') },
            { id: 'i3', name: 'Casas del Alto', note: 'Rionegro · casas campestres', price: 0, priceLabel: 'Desde $920 millones', img: ui('spaces-3') },
        ],
        booking: true,
        slots: ['Sáb 10:00 a. m.', 'Sáb 2:00 p. m.', 'Dom 11:00 a. m.', 'Lun 4:30 p. m.'],
        slotsLabel: 'Visitas disponibles',
        words: { add: 'Elegir', bar: 'Agendar visita', sheet: 'Tu visita', pay: 'Agendar visita', history: 'Visitas', again: 'Agendar otra visita', benefits: 'Mi proyecto' },
        done: {
            title: 'Visita agendada',
            text: 'Un asesor te espera en la sala de ventas.',
            pickup: '',
            code: 'Sala de ventas · te enviamos la ubicación',
            steps: ['Visita agendada', 'Recorrido', 'Cotización', 'Separación'],
        },
        push: {
            hero: 'Torre 2 ya está en ventas. Agenda tu visita antes del lanzamiento.',
            after: 'Tu visita quedó agendada. Te enviamos la ubicación de la sala de ventas.',
            pickup: '',
            promo: 'Tu obra avanzó al 64%. Mira las fotos de esta semana.',
        },
        last: { title: 'Torre Mirador', detail: 'Visitaste la sala de ventas el 8 de noviembre', img: ui('spaces-1') },
        older: [{ k: 'Cotización enviada', v: '9 de noviembre' }, { k: 'Simulación de crédito', v: '9 de noviembre' }],
        card: { label: 'TORRE 2 · APTO 1204', big: 'Obra al 64%', text: 'Entrega estimada: segundo semestre de 2027.', progress: 64, code: null },
        perksTitle: 'Tu compra',
        perks: [{ k: 'Próxima cuota', v: '15 de diciembre' }, { k: 'Documentos', v: '2 por firmar' }, { k: 'Tu asesora', v: 'Chat abierto' }],
        owner: {
            label: 'Visitas agendadas este mes · 5 proyectos',
            big: '412 visitas',
            sub: '37 separaciones · 58% llegó por la app',
            rowsTitle: 'Por proyecto',
            rows: [{ k: 'Torre Mirador', v: '164' }, { k: 'Reserva Jardín', v: '139' }, { k: 'Casas del Alto', v: '109' }],
        },
    },
    restaurantes: {
        label: 'Restaurantes',
        hint: 'Cadenas y franquicias',
        place: 'Entrega en Laureles',
        banner: { tag: 'SOLO EN LA APP', title: '2x1 los martes', text: 'En todas las sedes', img: ui('food-5') },
        chips: ['Todo', 'Hamburguesas', 'Bowls', 'Pizzas', 'Bebidas'],
        listTitle: 'Los más pedidos',
        layout: 'grid',
        items: [
            { id: 'f1', name: 'Hamburguesa clásica', note: 'Con papas rústicas', price: 32000, img: ui('food-1') },
            { id: 'f2', name: 'Bowl de salmón', note: 'Arroz y aguacate', price: 38000, img: ui('food-2') },
            { id: 'f3', name: 'Pizza margarita', note: 'Masa madre', price: 36000, img: ui('food-3') },
            { id: 'f4', name: 'Limonada de coco', note: '16 oz', price: 12000, img: ui('food-4') },
        ],
        booking: false,
        slots: [],
        slotsLabel: '',
        words: { add: 'Agregar', bar: 'Ver pedido', sheet: 'Tu pedido', pay: 'Pagar', history: 'Pedidos', again: 'Pedir de nuevo', benefits: 'Beneficios' },
        done: {
            title: 'Pedido confirmado',
            text: 'Ya lo estamos preparando.',
            pickup: 'Recógelo en la sede El Poblado en 20 minutos.',
            code: 'Pedido N.º 8317',
            steps: ['Confirmado', 'En preparación', 'En camino', 'Entregado'],
        },
        push: {
            hero: 'Hoy 2x1 en hamburguesas, solo pidiendo por la app.',
            after: 'Tu pedido va en camino. Llega en 20 minutos.',
            pickup: 'Tu pedido está listo. Te esperamos en la sede El Poblado.',
            promo: 'Es viernes: tu pedido de siempre, a un toque.',
        },
        last: { title: 'Hamburguesa clásica + Limonada de coco', detail: 'Entregado el viernes pasado', img: ui('food-1') },
        older: [{ k: '21 de noviembre', v: '$70.000' }, { k: '14 de noviembre', v: '$44.000' }],
        card: { label: 'NIVEL ORO', big: '1.180 puntos', text: 'Te faltan 320 puntos para un combo gratis.', progress: 78, code: 'Muestra este código en caja' },
        perksTitle: 'Tus beneficios',
        perks: [{ k: 'Domicilio gratis', v: 'Activo' }, { k: 'Postre de cumpleaños', v: 'Activo' }, { k: 'Pedido anticipado', v: 'Activo' }],
        owner: {
            label: 'Ventas de hoy · 18 restaurantes',
            big: '$96.400.000',
            sub: '3.210 pedidos · 44% desde la app',
            rowsTitle: 'Por sede',
            rows: [{ k: 'El Poblado', v: '$9,8 M' }, { k: 'Laureles', v: '$8,1 M' }, { k: 'Envigado', v: '$7,6 M' }],
        },
    },
};

/** Colores de marca que el visitante puede probar. Todos aguantan texto blanco encima. */
export const COLORS = [
    { id: 'magenta', name: 'Magenta', hex: '#9E0060' },
    { id: 'rojo', name: 'Rojo', hex: '#C62828' },
    { id: 'naranja', name: 'Naranja', hex: '#C2410C' },
    { id: 'verde', name: 'Verde', hex: '#0B7A4B' },
    { id: 'azul', name: 'Azul', hex: '#1D4ED8' },
    { id: 'negro', name: 'Negro', hex: '#18181B' },
] as const;

export type ColorId = (typeof COLORS)[number]['id'];

export const DEFAULT_NAME = 'Tu empresa';

/** Dos letras para el ícono: "Grupo Aurora" -> "GA". */
export function initials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return 'TE';
    if (words.length === 1) return Array.from(words[0]).slice(0, 2).join('').toUpperCase();
    return (Array.from(words[0])[0] + Array.from(words[1])[0]).toUpperCase();
}

export const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;

/** Mensaje de WhatsApp con la app que el visitante armó. */
export function appWa(name: string, kind: KindId, color: ColorId): string {
    const clean = name.trim();
    const colorName = COLORS.find((c) => c.id === color)?.name ?? '';
    const parts = [
        clean ? `Hola, Turbo Brand. Queremos una app para nuestra empresa: ${clean}.` : 'Hola, Turbo Brand. Queremos una app para nuestra empresa.',
        `Sector: ${KINDS[kind].label}.`,
        colorName ? `Color de marca: ${colorName}.` : '',
    ];
    return wa(parts.filter(Boolean).join(' '));
}

/* ---------- Textos de la página ---------- */

export const SECTORES = ['Retail', 'Salud', 'Inmobiliaria', 'Restaurantes', 'Educación', 'Servicios financieros', 'Logística'];

export const PASOS = [
    { n: '01', title: 'Tu marca, en la pantalla de inicio de tus clientes.', text: 'Quien instala la app deja tu ícono junto a las aplicaciones que abre todos los días. Ya no dependes de que te busque, te encuentre en un anuncio o se acuerde de tu usuario.' },
    { n: '02', title: 'Comprar, agendar o pagar toma tres toques.', text: 'Catálogo, disponibilidad y pago en un mismo lugar, conectados a tu operación. El cliente no escribe ni espera a un asesor: resuelve solo, a cualquier hora.' },
    { n: '03', title: 'Un canal directo que no se alquila.', text: 'Una notificación llega a la pantalla del celular: un lanzamiento, un recordatorio, un pedido en camino. Tú decides a quién y cuándo, sin pagar por cada impresión.' },
    { n: '04', title: 'El cliente vuelve porque tiene motivos.', text: 'Niveles, puntos, beneficios o su información siempre a la mano. Retener a un cliente suele costar menos que conseguir uno nuevo, y la app trabaja en eso todos los días.' },
    { n: '05', title: 'Tu equipo ve el negocio completo.', text: 'Ventas por sede y por canal, comportamiento de los clientes y resultado de cada campaña, en un panel. Los datos son de tu empresa, no de una plataforma.' },
] as const;

export const SIN_APP = [
    'Cada visita se paga, incluso la del cliente que ya te compró.',
    'La venta depende de asesores y de chats.',
    'Los datos del cliente se quedan en las plataformas.',
    'Si cambia el algoritmo, cambia tu alcance.',
];

export const CON_APP = [
    'Al cliente que ya tienes le vuelves a vender con una notificación.',
    'Compra, agenda y paga solo, a cualquier hora.',
    'Sabes quién compra, qué compra y cada cuánto.',
    'Un canal propio, que no depende de terceros.',
];

export const FUNCIONES = [
    { title: 'Conectada a tus sistemas', text: 'Inventario, CRM, facturación y pasarela de pagos: la app trabaja con lo que tu empresa ya usa.' },
    { title: 'Varias sedes, una sola app', text: 'Catálogo, precios, horarios y disponibilidad por sede o por ciudad.' },
    { title: 'Pedidos, pagos y agenda', text: 'El cliente compra, reserva o agenda dentro de la app y sigue cada paso.' },
    { title: 'Notificaciones segmentadas', text: 'Un mensaje distinto para cada tipo de cliente, según lo que compra y dónde está.' },
    { title: 'Fidelización', text: 'Niveles, puntos y beneficios diseñados para tu marca.' },
    { title: 'Panel y analítica', text: 'Ventas, clientes y campañas en un panel para tu equipo.' },
];

export const PROCESO = [
    'Entendemos tu operación y tus objetivos',
    'Diseñamos la experiencia y la validas en un prototipo',
    'Desarrollamos para iPhone y Android',
    'Probamos y publicamos en App Store y Google Play',
    'Medimos, damos soporte y la hacemos crecer',
];

export const FAQ_APPS = [
    {
        q: '¿Funciona en iPhone y en Android?',
        a: 'Sí. La app se publica en App Store y en Google Play, con el mismo diseño y las mismas funciones en los dos.',
    },
    {
        q: '¿Se integra con los sistemas que ya usamos?',
        a: 'Es parte del trabajo. En la primera etapa revisamos con tu equipo qué sistemas intervienen (inventario, CRM, facturación, pagos) y definimos cómo se conecta la app con cada uno.',
    },
    {
        q: '¿Cuánto cuesta y cuánto tarda?',
        a: 'Depende del alcance. Por eso empezamos por entender qué debe hacer la app y te entregamos una propuesta con valor, etapas y tiempos antes de iniciar.',
    },
    {
        q: '¿De quién son la app y los datos?',
        a: 'Las cuentas de publicación, los datos de tus clientes y la propiedad del desarrollo quedan definidos por contrato desde el inicio.',
    },
    {
        q: '¿Qué pasa después del lanzamiento?',
        a: 'Una app se mide y se mejora. Acordamos contigo el soporte, las actualizaciones y las nuevas funciones según los resultados.',
    },
];
