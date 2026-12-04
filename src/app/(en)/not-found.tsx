import type { Metadata } from 'next';
import NotFound from '@/components/NotFound/NotFound';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFoundPage() {
    return <NotFound lang="en" />;
}
