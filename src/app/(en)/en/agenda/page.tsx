import AgendaPage from '@/components/Agenda/AgendaPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    path: '/agenda',
    lang: 'en',
    title: 'Book a Meeting',
    description: 'Book a free session with the Turbo Brand team. We review your business and present a strategy tailored to you.',
});

export default function Page() {
    return <AgendaPage />;
}
