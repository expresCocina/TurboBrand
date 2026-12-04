import ConfirmedPage from '@/components/Agenda/ConfirmedPage';
import { pageMetadata } from '@/lib/seo';

/* Where people land after confirming their meeting from the email: kept out of search engines. */
export const metadata = pageMetadata({
    path: '/agenda/confirmada',
    lang: 'en',
    title: 'Meeting confirmation',
    description: 'Confirmation of your meeting with the Turbo Brand team.',
    noindex: true,
});

export default function Page() {
    return <ConfirmedPage />;
}
