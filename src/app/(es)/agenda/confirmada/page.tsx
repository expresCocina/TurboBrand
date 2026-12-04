import type { Metadata } from 'next';
import ConfirmedPage from '@/components/Agenda/ConfirmedPage';
import { alternatesFor } from '@/lib/i18n';

export const metadata: Metadata = {
    alternates: alternatesFor('/agenda/confirmada', 'es'),
};

export default function Page() {
    return <ConfirmedPage />;
}
