import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * Candado de las rutas de la API que solo usa el panel de administración.
 *
 * Devuelve null si la llamada trae una sesión válida de Supabase (la misma con la que se entra a
 * /admin); si no, devuelve la respuesta 401 que la ruta debe retornar tal cual:
 *
 *     const denied = await requireAdmin(req);
 *     if (denied) return denied;
 *
 * El panel envía la sesión con adminFetch (src/lib/adminFetch.ts). Sin esto, cualquiera que
 * conociera la dirección podía leer o borrar las reuniones agendadas.
 */
export async function requireAdmin(req: Request): Promise<NextResponse | null> {
    const header = req.headers.get('authorization') ?? '';
    const token = /^Bearer\s+(.+)$/i.exec(header)?.[1]?.trim();

    if (token) {
        try {
            // Supabase comprueba que el token sea de un usuario real y que no haya vencido.
            const { data, error } = await supabaseAdmin.auth.getUser(token);
            if (!error && data.user) return null;
        } catch {
            /* se trata como no autorizado */
        }
    }

    return NextResponse.json({ success: false, error: 'No autorizado.' }, { status: 401 });
}
