import LegalPolicies from '@/components/LegalPolicies/LegalPolicies';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    path: '/politicas',
    lang: 'es',
    title: 'Políticas y Términos',   // el layout ya añade "| Turbo Brand"
    description: 'Términos y condiciones, política de privacidad y términos de servicio de Turbo Brand.',
});

export default function PoliticasPage() {
    return <LegalPolicies />;
}
