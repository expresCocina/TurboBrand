import { RootShell, rootMetadata, rootViewport } from '../RootShell';

/* Layout raíz de las páginas en español (el idioma por defecto, sin prefijo en la dirección). */
export const metadata = rootMetadata('es');
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
