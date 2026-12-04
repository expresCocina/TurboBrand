import type { Metadata } from 'next';
import ConfirmedPage from '@/components/Agenda/ConfirmedPage';
import { alternatesFor } from '@/lib/i18n';

export const metadata: Metadata = {
    title: 'Meeting confirmation',
    description: 'Confirmation of your meeting with the Turbo Brand team.',
    robots: { index: false },
    alternates: alternatesFor('/agenda/confirmada', 'en'),
};

export default function Page() {
    return <ConfirmedPage />;
}
