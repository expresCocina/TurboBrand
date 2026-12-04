import TurbiPage from '@/components/cine/turbi/TurbiPage';
import { pageMetadata } from '@/lib/seo';

/* /turbi en español. La página en sí está en components/cine/turbi/TurbiPage (sirve a los dos idiomas). */

export const metadata = pageMetadata({
    path: '/turbi',
    lang: 'es',
    title: 'Turbi | CRM + Agente de IA para ventas',
    description: 'Conoce a Turbi. Tu agente comercial 24/7 con enfoque INC y un CRM completo. Menos conversaciones perdidas. Más oportunidades para tu negocio.',
    shareTitle: 'Turbi by Turbo Brand | CRM + Agente de IA para ventas',
    shareDescription: 'No es un chatbot. Es un agente IA para cerrar ventas. Chatcenter + Agente IA y CRM completo, hechos a la medida de tu negocio.',
    image: { url: '/turbi/og.jpg', width: 1200, height: 630, alt: 'Turbi, el agente de IA de Turbo Brand' },
});

export default function Page() {
    return <TurbiPage lang="es" />;
}
