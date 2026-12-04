/* Contenido de la página de apps (/apps).
   La app del celular usa datos ilustrativos (marcas, productos, precios y cifras) y así se indica en la página. */

import { wa } from '@/components/cine/site';
import type { Lang } from '@/lib/i18n';

export type KindId = 'retail' | 'salud' | 'inmobiliaria' | 'restaurantes';
export type IconId = 'stethoscope' | 'heart' | 'baby' | 'eye';

export type Item = {
    id: string;
    name: string;
    note: string;
    /** En pesos (en dólares en la versión en inglés). 0 cuando no se cobra (por ejemplo, una visita). */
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

/* La misma app en inglés (/en/apps): mismos sectores, fotos y estructura; textos en inglés,
   precios en dólares y sedes de ejemplo en el sur de la Florida. Datos igual de ilustrativos. */
export const KINDS_EN: Record<KindId, Kind> = {
    retail: {
        label: 'Retail',
        hint: 'Chains, brands and multi-location stores',
        place: 'Ship to Miami',
        banner: { tag: 'NEW SEASON', title: '2027 Collection', text: 'Presale only in the app', img: ui('retail-5') },
        chips: ['All', 'Women', 'Men', 'Shoes', 'Accessories'],
        listTitle: 'Best sellers',
        layout: 'grid',
        items: [
            { id: 'r1', name: 'Leather sneakers', note: 'Sizes 5 to 12', price: 129, img: ui('retail-1') },
            { id: 'r2', name: 'Crossbody bag', note: 'Leather · 3 colors', price: 119, img: ui('retail-2') },
            { id: 'r3', name: 'Bomber jacket', note: 'Midnight blue', price: 89, img: ui('retail-3') },
            { id: 'r4', name: 'Classic watch', note: 'Leather strap', price: 189, img: ui('retail-4') },
        ],
        booking: false,
        slots: [],
        slotsLabel: '',
        words: { add: 'Add', bar: 'View bag', sheet: 'Your bag', pay: 'Pay', history: 'Orders', again: 'Buy again', benefits: 'Rewards' },
        done: {
            title: 'Order confirmed',
            text: 'We’ll keep you posted at every step.',
            pickup: 'We’ll let you know when it’s ready at the Brickell store.',
            code: 'Order No. 20481',
            steps: ['Confirmed', 'Being packed', 'On the way', 'Delivered'],
        },
        push: {
            hero: 'Presale is open: the new collection, first for app customers.',
            after: 'Your order is on the way. It arrives today before 6:00 PM.',
            pickup: 'Your order is ready. Pick it up at the Brickell store.',
            promo: 'Your size is back: the sneakers you saved are available again.',
        },
        last: { title: 'Leather sneakers + Classic watch', detail: 'Delivered on November 12', img: ui('retail-1') },
        older: [{ k: 'October 28', v: '$119.00' }, { k: 'October 3', v: '$218.00' }],
        card: { label: 'GOLD TIER', big: '2,450 points', text: 'You’re 550 points away from Platinum.', progress: 82, code: 'Show this code at checkout' },
        perksTitle: 'Your rewards',
        perks: [{ k: 'Free shipping', v: 'Active' }, { k: 'Collection presales', v: 'Active' }, { k: 'Free exchanges', v: '30 days' }],
        owner: {
            label: 'Today’s sales · 12 stores and app',
            big: '$184,600',
            sub: '1,284 orders · 38% from the app',
            rowsTitle: 'By channel',
            rows: [{ k: 'Stores', v: '$96.3K' }, { k: 'App', v: '$70.1K' }, { k: 'Website', v: '$18.2K' }],
        },
    },
    salud: {
        label: 'Healthcare',
        hint: 'Clinics, medical centers and labs',
        place: 'Brickell clinic',
        banner: { tag: 'ONLINE BOOKING', title: 'Your visit in a minute', text: 'No calls, no lines', img: ui('spaces-6') },
        chips: ['Appointments', 'Lab', 'Vaccines', 'Urgent care'],
        listTitle: 'Specialties',
        layout: 'rows',
        items: [
            { id: 's1', name: 'Primary care', note: 'Today from 2:30 PM', price: 60, icon: 'stethoscope' },
            { id: 's2', name: 'Cardiology', note: 'Tomorrow from 8:00 AM', price: 150, icon: 'heart' },
            { id: 's3', name: 'Pediatrics', note: 'Today from 4:00 PM', price: 90, icon: 'baby' },
            { id: 's4', name: 'Ophthalmology', note: 'Thursday from 10:00 AM', price: 120, icon: 'eye' },
        ],
        booking: true,
        slots: ['Today 2:30 PM', 'Today 4:00 PM', 'Tomorrow 8:00 AM', 'Tomorrow 10:30 AM'],
        slotsLabel: 'Available times',
        words: { add: 'Select', bar: 'Choose a time', sheet: 'Your appointment', pay: 'Book and pay', history: 'Appointments', again: 'Book again', benefits: 'My health' },
        done: {
            title: 'Appointment booked',
            text: 'We’ll remind you a day before and an hour before.',
            pickup: '',
            code: 'Brickell clinic · Office 304',
            steps: ['Booked', 'Reminder', 'Check-in', 'Visit'],
        },
        push: {
            hero: 'Your cardiology appointment is tomorrow at 8:00 AM. Can you confirm?',
            after: 'Appointment confirmed. Arrive 15 minutes early at the Brickell clinic.',
            pickup: '',
            promo: 'Your lab results are now available.',
        },
        last: { title: 'Primary care', detail: '3 months ago · Brickell clinic' },
        older: [{ k: 'Lab work', v: 'August 14' }, { k: 'Ophthalmology', v: 'June 2' }],
        card: { label: 'FAMILY PLAN', big: '4 members', text: 'Coverage active through December 2027.', progress: null, code: 'Your digital ID card' },
        perksTitle: 'Your records',
        perks: [{ k: 'Lab results', v: '2 new' }, { k: 'Prescriptions', v: '1 active' }, { k: 'Next appointment', v: 'Thu · 9:00 AM' }],
        owner: {
            label: 'Today’s appointments · 6 locations',
            big: '1,342 appointments',
            sub: '92% attendance · 61% booked in the app',
            rowsTitle: 'By location',
            rows: [{ k: 'Brickell', v: '412' }, { k: 'Coral Gables', v: '356' }, { k: 'Doral', v: '298' }],
        },
    },
    inmobiliaria: {
        label: 'Real estate',
        hint: 'Developers, projects and sales centers',
        place: 'Miami and Fort Lauderdale',
        banner: { tag: 'NEW RELEASE', title: 'Tower 2 is now selling', text: 'Book your tour', img: ui('spaces-4') },
        chips: ['Projects', 'Under construction', 'Move-in ready', 'Calculator'],
        listTitle: 'Projects',
        layout: 'big',
        items: [
            { id: 'i1', name: 'Mirador Tower', note: 'Brickell · 2 and 3 bedrooms', price: 0, priceLabel: 'From $680,000', img: ui('spaces-1') },
            { id: 'i2', name: 'Garden Reserve', note: 'Coral Gables · 3 bedrooms', price: 0, priceLabel: 'From $540,000', img: ui('spaces-2') },
            { id: 'i3', name: 'Alto Estates', note: 'Weston · single-family homes', price: 0, priceLabel: 'From $920,000', img: ui('spaces-3') },
        ],
        booking: true,
        slots: ['Sat 10:00 AM', 'Sat 2:00 PM', 'Sun 11:00 AM', 'Mon 4:30 PM'],
        slotsLabel: 'Available tours',
        words: { add: 'Select', bar: 'Book a tour', sheet: 'Your tour', pay: 'Book tour', history: 'Tours', again: 'Book another tour', benefits: 'My property' },
        done: {
            title: 'Tour booked',
            text: 'An advisor will be waiting for you at the sales center.',
            pickup: '',
            code: 'Sales center · we’ll send you the location',
            steps: ['Tour booked', 'Walkthrough', 'Quote', 'Reservation'],
        },
        push: {
            hero: 'Tower 2 is now selling. Book your tour before the launch.',
            after: 'Your tour is booked. We sent you the sales center location.',
            pickup: '',
            promo: 'Your building is 64% complete. See this week’s photos.',
        },
        last: { title: 'Mirador Tower', detail: 'You visited the sales center on November 8', img: ui('spaces-1') },
        older: [{ k: 'Quote sent', v: 'November 9' }, { k: 'Financing estimate', v: 'November 9' }],
        card: { label: 'TOWER 2 · UNIT 1204', big: '64% complete', text: 'Estimated delivery: second half of 2027.', progress: 64, code: null },
        perksTitle: 'Your purchase',
        perks: [{ k: 'Next payment', v: 'December 15' }, { k: 'Documents', v: '2 to sign' }, { k: 'Your advisor', v: 'Chat open' }],
        owner: {
            label: 'Tours booked this month · 5 projects',
            big: '412 tours',
            sub: '37 reservations · 58% came through the app',
            rowsTitle: 'By project',
            rows: [{ k: 'Mirador Tower', v: '164' }, { k: 'Garden Reserve', v: '139' }, { k: 'Alto Estates', v: '109' }],
        },
    },
    restaurantes: {
        label: 'Restaurants',
        hint: 'Chains and franchises',
        place: 'Delivery to Wynwood',
        banner: { tag: 'APP ONLY', title: '2-for-1 Tuesdays', text: 'At all locations', img: ui('food-5') },
        chips: ['All', 'Burgers', 'Bowls', 'Pizzas', 'Drinks'],
        listTitle: 'Most ordered',
        layout: 'grid',
        items: [
            { id: 'f1', name: 'Classic burger', note: 'With rustic fries', price: 14.5, img: ui('food-1') },
            { id: 'f2', name: 'Salmon bowl', note: 'Rice and avocado', price: 16, img: ui('food-2') },
            { id: 'f3', name: 'Margherita pizza', note: 'Sourdough crust', price: 15, img: ui('food-3') },
            { id: 'f4', name: 'Coconut limeade', note: '16 oz', price: 5.5, img: ui('food-4') },
        ],
        booking: false,
        slots: [],
        slotsLabel: '',
        words: { add: 'Add', bar: 'View order', sheet: 'Your order', pay: 'Pay', history: 'Orders', again: 'Order again', benefits: 'Rewards' },
        done: {
            title: 'Order confirmed',
            text: 'We’re already preparing it.',
            pickup: 'Pick it up at the Brickell location in 20 minutes.',
            code: 'Order No. 8317',
            steps: ['Confirmed', 'Being prepared', 'On the way', 'Delivered'],
        },
        push: {
            hero: 'Today: 2-for-1 burgers, only when you order in the app.',
            after: 'Your order is on the way. It arrives in 20 minutes.',
            pickup: 'Your order is ready. We’ll see you at the Brickell location.',
            promo: 'It’s Friday: your usual order, one tap away.',
        },
        last: { title: 'Classic burger + Coconut limeade', detail: 'Delivered last Friday', img: ui('food-1') },
        older: [{ k: 'November 21', v: '$30.50' }, { k: 'November 14', v: '$20.00' }],
        card: { label: 'GOLD TIER', big: '1,180 points', text: 'You’re 320 points away from a free combo.', progress: 78, code: 'Show this code at checkout' },
        perksTitle: 'Your rewards',
        perks: [{ k: 'Free delivery', v: 'Active' }, { k: 'Birthday dessert', v: 'Active' }, { k: 'Order ahead', v: 'Active' }],
        owner: {
            label: 'Today’s sales · 18 restaurants',
            big: '$96,400',
            sub: '3,210 orders · 44% from the app',
            rowsTitle: 'By location',
            rows: [{ k: 'Brickell', v: '$9.8K' }, { k: 'Wynwood', v: '$8.1K' }, { k: 'Doral', v: '$7.6K' }],
        },
    },
};

/** Los sectores de la app, en el idioma pedido. */
export const kinds = (lang: Lang): Record<KindId, Kind> => (lang === 'en' ? KINDS_EN : KINDS);

/** Colores de marca que el visitante puede probar. Todos aguantan texto blanco encima. */
export const COLORS = [
    { id: 'magenta', name: 'Magenta', en: 'Magenta', hex: '#9E0060' },
    { id: 'rojo', name: 'Rojo', en: 'Red', hex: '#C62828' },
    { id: 'naranja', name: 'Naranja', en: 'Orange', hex: '#C2410C' },
    { id: 'verde', name: 'Verde', en: 'Green', hex: '#0B7A4B' },
    { id: 'azul', name: 'Azul', en: 'Blue', hex: '#1D4ED8' },
    { id: 'negro', name: 'Negro', en: 'Black', hex: '#18181B' },
] as const;

export type ColorId = (typeof COLORS)[number]['id'];

export const DEFAULT_NAME = 'Tu empresa';
export const DEFAULT_NAME_EN = 'Your company';
export const defaultName = (lang: Lang) => (lang === 'en' ? DEFAULT_NAME_EN : DEFAULT_NAME);

/** Nombre del color en el idioma pedido. */
export const colorName = (c: (typeof COLORS)[number], lang: Lang): string => (lang === 'en' ? c.en : c.name);

/** Dos letras para el ícono: "Grupo Aurora" -> "GA". Sin nombre, las del nombre por defecto. */
export function initials(name: string, lang: Lang = 'es'): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return lang === 'en' ? 'YC' : 'TE';
    if (words.length === 1) return Array.from(words[0]).slice(0, 2).join('').toUpperCase();
    return (Array.from(words[0])[0] + Array.from(words[1])[0]).toUpperCase();
}

export const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
/** Formato de precio de la app: pesos en español, dólares en inglés. */
export const money = (lang: Lang) => (lang === 'en' ? usd : cop);

/** Mensaje de WhatsApp con la app que el visitante armó. */
export function appWa(name: string, kind: KindId, color: ColorId, lang: Lang = 'es'): string {
    const clean = name.trim();
    if (lang === 'en') {
        const brand = COLORS.find((c) => c.id === color)?.en ?? '';
        const parts = [
            clean ? `Hello, Turbo Brand. We would like an app for our company: ${clean}.` : 'Hello, Turbo Brand. We would like an app for our company.',
            `Industry: ${KINDS_EN[kind].label}.`,
            brand ? `Brand color: ${brand}.` : '',
        ];
        return wa(parts.filter(Boolean).join(' '));
    }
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

/* ---------- Textos de la página, en inglés ---------- */

export const SECTORES_EN = ['Retail', 'Healthcare', 'Real estate', 'Restaurants', 'Education', 'Financial services', 'Logistics'];

export const PASOS_EN = [
    { n: '01', title: 'Your brand, on your customers’ home screen.', text: 'Whoever installs the app keeps your icon next to the apps they open every day. You no longer depend on them searching for you, finding you in an ad or remembering your handle.' },
    { n: '02', title: 'Buying, booking or paying takes three taps.', text: 'Catalog, availability and payment in one place, connected to your operation. Customers don’t message anyone or wait for a rep: they handle it on their own, at any time.' },
    { n: '03', title: 'A direct channel you don’t rent.', text: 'A notification lands on the phone screen: a launch, a reminder, an order on its way. You decide who gets it and when, without paying for every impression.' },
    { n: '04', title: 'Customers come back because they have reasons to.', text: 'Tiers, points, benefits or their information always at hand. Keeping a customer usually costs less than winning a new one, and the app works on that every day.' },
    { n: '05', title: 'Your team sees the whole business.', text: 'Sales by location and by channel, customer behavior and the results of each campaign, in one dashboard. The data belongs to your company, not to a platform.' },
] as const;

export const SIN_APP_EN = [
    'You pay for every visit, even from customers who already bought from you.',
    'Sales depend on reps and chats.',
    'Customer data stays with the platforms.',
    'When the algorithm changes, so does your reach.',
];

export const CON_APP_EN = [
    'You sell again to the customers you already have, with a notification.',
    'They buy, book and pay on their own, at any time.',
    'You know who buys, what they buy and how often.',
    'A channel of your own that doesn’t depend on third parties.',
];

export const FUNCIONES_EN = [
    { title: 'Connected to your systems', text: 'Inventory, CRM, billing and payment gateway: the app works with what your company already uses.' },
    { title: 'Many locations, one app', text: 'Catalog, prices, hours and availability by location or by city.' },
    { title: 'Orders, payments and booking', text: 'Customers buy, reserve or book inside the app and follow every step.' },
    { title: 'Segmented notifications', text: 'A different message for each type of customer, based on what they buy and where they are.' },
    { title: 'Loyalty', text: 'Tiers, points and benefits designed for your brand.' },
    { title: 'Dashboard and analytics', text: 'Sales, customers and campaigns in one dashboard for your team.' },
];

export const PROCESO_EN = [
    'We learn your business and your goals',
    'We design the experience and you validate it in a prototype',
    'We build for iPhone and Android',
    'We test and publish on the App Store and Google Play',
    'We measure, support and grow it',
];

export const FAQ_APPS_EN = [
    {
        q: 'Does it work on iPhone and Android?',
        a: 'Yes. The app is published on the App Store and on Google Play, with the same design and the same features on both.',
    },
    {
        q: 'Does it integrate with the systems we already use?',
        a: 'That is part of the work. In the first stage we review with your team which systems are involved (inventory, CRM, billing, payments) and define how the app connects to each one.',
    },
    {
        q: 'How much does it cost and how long does it take?',
        a: 'It depends on the scope. That is why we start by understanding what the app needs to do, and we give you a proposal with cost, stages and timelines before we begin.',
    },
    {
        q: 'Who owns the app and the data?',
        a: 'The publishing accounts, your customers’ data and ownership of the development are defined by contract from the start.',
    },
    {
        q: 'What happens after launch?',
        a: 'An app is measured and improved. We agree with you on support, updates and new features based on the results.',
    },
];

/* ---------- Lo mismo, según el idioma ---------- */

type Titled = { title: string; text: string };

export const sectores = (lang: Lang): string[] => (lang === 'en' ? SECTORES_EN : SECTORES);
export const pasos = (lang: Lang): ReadonlyArray<Titled & { n: string }> => (lang === 'en' ? PASOS_EN : PASOS);
export const sinApp = (lang: Lang): string[] => (lang === 'en' ? SIN_APP_EN : SIN_APP);
export const conApp = (lang: Lang): string[] => (lang === 'en' ? CON_APP_EN : CON_APP);
export const funciones = (lang: Lang): Titled[] => (lang === 'en' ? FUNCIONES_EN : FUNCIONES);
export const proceso = (lang: Lang): string[] => (lang === 'en' ? PROCESO_EN : PROCESO);
export const faqApps = (lang: Lang): { q: string; a: string }[] => (lang === 'en' ? FAQ_APPS_EN : FAQ_APPS);
