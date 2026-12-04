import type { Metadata } from 'next';
import AgendaPage from '@/components/Agenda/AgendaPage';
import { alternatesFor } from '@/lib/i18n';

export const metadata: Metadata = {
    title: 'Book a Meeting',
    description: 'Book a free session with the Turbo Brand team. We review your business and present a strategy tailored to you.',
    alternates: alternatesFor('/agenda', 'en'),
};

export default function Page() {
    return <AgendaPage />;
}
