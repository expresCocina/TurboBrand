import TurbiPage from '@/components/cine/turbi/TurbiPage';
import { pageMetadata } from '@/lib/seo';

/* /en/turbi: la misma página de Turbi, en inglés. */

export const metadata = pageMetadata({
    path: '/turbi',
    lang: 'en',
    title: 'Turbi | CRM + AI Sales Agent',
    description: 'Meet Turbi. Your 24/7 sales agent with the INC method and a full CRM. Fewer lost conversations. More opportunities for your business.',
    shareTitle: 'Turbi by Turbo Brand | CRM + AI Sales Agent',
    shareDescription: 'It’s not a chatbot. It’s an AI agent built to close sales. Chatcenter + AI Agent and a full CRM, tailored to your business.',
    image: { url: '/turbi/og.jpg', width: 1200, height: 630, alt: 'Turbi, the AI agent by Turbo Brand' },
});

export default function Page() {
    return <TurbiPage lang="en" />;
}
