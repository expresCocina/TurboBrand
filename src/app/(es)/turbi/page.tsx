import type { Metadata } from 'next';
import TurbiPage from '@/components/cine/turbi/TurbiPage';
import { alternatesFor } from '@/lib/i18n';

/* /turbi en español. La página en sí está en components/cine/turbi/TurbiPage (sirve a los dos idiomas). */

export const metadata: Metadata = {
    title: 'Turbi | CRM + Agente de IA para ventas',
    description: 'Conoce a Turbi. Tu agente comercial 24/7 con enfoque INC y un CRM completo. Menos conversaciones perdidas. Más oportunidades para tu negocio.',
    alternates: alternatesFor('/turbi', 'es'),
    openGraph: {
        title: 'Turbi by Turbo Brand | CRM + Agente de IA para ventas',
        description: 'No es un chatbot. Es un agente IA para cerrar ventas. Chatcenter + Agente IA y CRM completo, hechos a la medida de tu negocio.',
        url: 'https://turbobrandcol.com/turbi',
        siteName: 'Turbo Brand',
        locale: 'es_CO',
        type: 'website',
        images: [{ url: '/turbi/turbi-original.webp', width: 1000, height: 1333, alt: 'Turbi, el agente de IA de Turbo Brand' }],
    },
};

export default function Page() {
    return <TurbiPage lang="es" />;
}
