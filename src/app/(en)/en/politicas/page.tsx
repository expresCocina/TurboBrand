import LegalPolicies from '@/components/LegalPolicies/LegalPolicies';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    path: '/politicas',
    lang: 'en',
    title: 'Policies and Terms',
    description: 'Terms and conditions, privacy policy and terms of service of Turbo Brand.',
});

export default function PoliciesPage() {
    return <LegalPolicies />;
}
