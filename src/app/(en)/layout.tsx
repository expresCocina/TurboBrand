import { RootShell, rootMetadata, rootViewport } from '../RootShell';

/* Layout raíz de las páginas en inglés: todo lo que cuelga de /en. */
export const metadata = rootMetadata('en');
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
