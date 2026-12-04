import AppsPage, { appsMetadata } from '@/components/cine/apps/AppsPage';

export const metadata = appsMetadata('en');

export default function Page() {
    return <AppsPage lang="en" />;
}
