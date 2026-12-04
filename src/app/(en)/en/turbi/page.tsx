import type { Metadata } from 'next';
import TurbiPage from '@/components/cine/turbi/TurbiPage';
import { alternatesFor } from '@/lib/i18n';

/* /en/turbi: la misma página de Turbi, en inglés. */

export const metadata: Metadata = {
    title: 'Turbi | CRM + AI Sales Agent',
    description: 'Meet Turbi. Your 24/7 sales agent with the INC approach and a full CRM. Fewer lost conversations. More opportunities for your business.',
    alternates: alternatesFor('/turbi', 'en'),
    openGraph: {
        title: 'Turbi by Turbo Brand | CRM + AI Sales Agent',
        description: 'It’s not a chatbot. It’s an AI agent built to close sales. Chatcenter + AI Agent and a full CRM, tailored to your business.',
        url: 'https://turbobrandcol.com/en/turbi',
        siteName: 'Turbo Brand',
        locale: 'en_US',
        type: 'website',
        images: [{ url: '/turbi/turbi-original.webp', width: 1000, height: 1333, alt: 'Turbi, the AI agent by Turbo Brand' }],
    },
};

export default function Page() {
    return <TurbiPage lang="en" />;
}
