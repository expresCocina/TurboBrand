import type { Lang } from '@/lib/i18n';

/*
 * Tipos de reunión de /agenda.
 *
 * "value" es lo que se envía a /api/meetings y se guarda en la base de datos: siempre en español,
 * porque el panel de administración y los correos internos lo usan tal cual. "en" es solo el nombre
 * que ve el visitante en inglés (en el formulario y en los correos que recibe).
 */
export const MEETING_TYPES = [
    { value: 'Consultoría Estratégica', en: 'Strategic Consulting' },
    { value: 'Pauta Digital', en: 'Paid Media' },
    { value: 'Ingeniería Web', en: 'Web Engineering' },
    { value: 'Automatización', en: 'Automation' },
    { value: 'Clases Personalizadas', en: 'One-on-One Training' },
    { value: 'Otro', en: 'Other' },
];

/** Nombre del tipo de reunión para mostrar en un idioma (el valor guardado está en español). */
export function meetingTypeLabel(value: string, lang: Lang): string {
    if (lang !== 'en') return value;
    return MEETING_TYPES.find((m) => m.value === value)?.en ?? value;
}
