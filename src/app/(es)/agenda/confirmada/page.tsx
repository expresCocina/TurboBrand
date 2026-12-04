import ConfirmedPage from '@/components/Agenda/ConfirmedPage';
import { pageMetadata } from '@/lib/seo';

/* Página a la que llega quien confirma su reunión desde el correo: no debe salir en buscadores. */
export const metadata = pageMetadata({
    path: '/agenda/confirmada',
    lang: 'es',
    title: 'Confirmación de reunión',
    description: 'Confirmación de tu reunión con el equipo de Turbo Brand.',
    noindex: true,
});

export default function Page() {
    return <ConfirmedPage />;
}
