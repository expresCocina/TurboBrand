import AgendaPage from '@/components/Agenda/AgendaPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    path: '/agenda',
    lang: 'es',
    title: 'Agendar Reunión',
    description: 'Agenda una sesión gratuita con el equipo de Turbo Brand. Revisamos tu negocio y te presentamos una estrategia a tu medida.',
});

export default function Page() {
    return <AgendaPage />;
}
