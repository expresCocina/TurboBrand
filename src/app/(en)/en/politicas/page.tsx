import type { Metadata } from 'next';
import LegalPolicies from '@/components/LegalPolicies/LegalPolicies';
import { alternatesFor } from '@/lib/i18n';

export const metadata: Metadata = {
    title: 'Policies and Terms',
    description: 'Terms and conditions, privacy policy and terms of service of Turbo Brand.',
    alternates: alternatesFor('/politicas', 'en'),
};

export default function PoliciesPage() {
    return <LegalPolicies />;
}
