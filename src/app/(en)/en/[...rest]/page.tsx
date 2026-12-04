import { notFound } from 'next/navigation';

/* Any unknown address under /en lands here and shows (en)/not-found.tsx with the menu and footer. */
export default function CatchAll() {
    notFound();
}
