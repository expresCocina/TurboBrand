import { supabase } from '@/lib/supabase';

/**
 * fetch para el panel de administración: añade la sesión de quien inició sesión, para que la API
 * pueda comprobar que la llamada viene del panel (ver requireAdmin en src/lib/adminAuth.ts).
 * Solo para componentes de cliente.
 */
export async function adminFetch(input: string, init: RequestInit = {}): Promise<Response> {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    const headers = new Headers(init.headers);
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return fetch(input, { ...init, headers });
}
