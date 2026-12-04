import LegalPolicies from '@/components/LegalPolicies/LegalPolicies';
import { alternatesFor } from '@/lib/i18n';

export const metadata = {
    title: 'Políticas y Términos',   // el layout ya añade "| Turbo Brand"
    description: 'Términos y condiciones, política de privacidad y términos de servicio de Turbo Brand.',
    alternates: alternatesFor('/politicas', 'es'),
};

export default function PoliticasPage() {
    return <LegalPolicies />;
}
