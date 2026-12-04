import { notFound } from 'next/navigation';

/* Cualquier dirección que no exista cae aquí y muestra (es)/not-found.tsx con el menú y el pie.
   Las rutas reales siempre ganan: esta es la de menor prioridad. */
export default function CatchAll() {
    notFound();
}
