import type { Metadata } from 'next';
import AgendaPage from '@/components/Agenda/AgendaPage';
import { alternatesFor } from '@/lib/i18n';

/* La descripción es la general del sitio. Aquí van el título propio (antes salía el de la
   portada), la dirección de la página y su par en inglés. */
export const metadata: Metadata = {
    title: 'Agendar Reunión',
    alternates: alternatesFor('/agenda', 'es'),
};

export default function Page() {
    return <AgendaPage />;
}
