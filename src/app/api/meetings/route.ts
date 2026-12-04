import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { Resend } from 'resend';
import { google } from 'googleapis';
import { getGoogleBusyIntervals, isSlotBusy } from '@/lib/googleCalendar';
import { esc, formatDate, formatTime, requestEmail } from '@/lib/meetingEmails';
import { SITE_URL, type Lang } from '@/lib/i18n';
import { requireAdmin } from '@/lib/adminAuth';

const resend = new Resend(process.env.RESEND_API_KEY);

// ─── Email templates ────────────────────────────────────────────────────────
// El correo al cliente (en su idioma) está en src/lib/meetingEmails.ts. Aquí queda el interno.

function ownerEmailHtml(data: {
  name: string;
  email: string;
  phone: string;
  meeting_type: string;
  date: string;
  time: string;
  message?: string;
  scheduled_by: string;
  meetLink?: string;
  calendarFailed?: boolean;
}) {
  return `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Nueva Solicitud de Reunión</title></head>
<body style="margin:0;padding:0;font-family:Arial,sans-serif;background:#f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#0a0a0a;border-radius:16px;overflow:hidden;max-width:600px;width:100%;">
        <tr>
          <td style="background:linear-gradient(135deg,#1a1a2e 0%,#9E0060 100%);padding:30px 40px;text-align:center;">
            <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;">🗓️ Nueva Solicitud de Reunión</h1>
            <p style="margin:8px 0 0;color:rgba(255,255,255,0.7);font-size:14px;">
              Agendada por: <strong style="color:#FF0080;">${data.scheduled_by === 'admin' ? 'Administrador' : 'Cliente'}</strong>
              &nbsp;&middot;&nbsp;
              <strong style="color:#FFD700;">⏳ Pendiente de confirmación del cliente</strong>
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:32px 40px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
              <tr><td style="padding:24px;">
                <table width="100%" cellpadding="10" cellspacing="0">
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;width:35%;">👤 Nombre</td>
                    <td style="color:#fff;font-weight:600;">${esc(data.name)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;">📧 Correo</td>
                    <td style="color:#fff;">${esc(data.email)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;">📱 Teléfono</td>
                    <td style="color:#fff;">${esc(data.phone)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;">📅 Fecha</td>
                    <td style="color:#fff;">${formatDate(data.date)}</td>
                  </tr>
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;">⏰ Hora</td>
                    <td style="color:#fff;">${formatTime(data.time)} (Colombia)</td>
                  </tr>
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;">🎯 Tipo</td>
                    <td style="color:#FF0080;font-weight:600;">${esc(data.meeting_type)}</td>
                  </tr>
                  ${data.meetLink ? `
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;">🎥 Google Meet</td>
                    <td style="padding:6px 0;"><a href="${esc(data.meetLink)}" style="color:#00BCD4;font-weight:600;word-break:break-all;">${esc(data.meetLink)}</a></td>
                  </tr>` : ''}
                  ${data.calendarFailed ? `
                  <tr style="border-bottom:1px solid rgba(255,255,255,0.07);">
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;vertical-align:top;">Calendario</td>
                    <td style="color:#FFD700;font-weight:600;">No se pudo crear el evento en Google Calendar ni el enlace de Meet. Créalo a mano y revisa las credenciales de Google.</td>
                  </tr>` : ''}
                  ${data.message ? `
                  <tr>
                    <td style="color:rgba(255,255,255,0.5);font-size:13px;vertical-align:top;padding-top:14px;">💬 Mensaje</td>
                    <td style="color:rgba(255,255,255,0.85);padding-top:14px;">${esc(data.message)}</td>
                  </tr>` : ''}
                </table>
              </td></tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid rgba(255,255,255,0.08);padding:20px 40px;text-align:center;">
            <p style="color:rgba(255,255,255,0.4);font-size:12px;margin:0;">Turbo Brand — Panel Administrativo</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ─── POST /api/meetings ──────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, meeting_type, message, date, time } = body;
    // Solo el panel (con sesión) puede marcar una reunión como agendada por el administrador.
    const scheduled_by = body.scheduled_by === 'admin' && !(await requireAdmin(req)) ? 'admin' : 'client';
    // Idioma de la página desde la que se agendó (/agenda o /en/agenda): define el idioma del
    // correo que recibe la persona. No se guarda en la base de datos; viaja en el enlace de confirmar.
    const lang: Lang = body.lang === 'en' ? 'en' : 'es';

    // Validation
    if (!name || !email || !phone || !meeting_type || !date || !time) {
      return NextResponse.json({ error: 'Faltan campos requeridos.' }, { status: 400 });
    }

    // ── Verificar doble booking ───────────────────────────────────────────────
    const { data: existing } = await supabaseAdmin
      .from('meetings')
      .select('id')
      .eq('date', date)
      .eq('time', time)
      .neq('status', 'cancelled')
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({
        error: 'Este horario ya está reservado. Por favor elige otra fecha u hora.',
        code: 'SLOT_TAKEN',
      }, { status: 409 });
    }

    // ── Verificar contra Google Calendar (eventos creados manualmente) ──────────
    const busyIntervals = await getGoogleBusyIntervals(date);
    if (isSlotBusy(date, time, busyIntervals)) {
      return NextResponse.json({
        error: 'Este horario ya está reservado. Por favor elige otra fecha u hora.',
        code: 'SLOT_TAKEN',
      }, { status: 409 });
    }

    // ── PASO 1: Guardar en Supabase ──────────────────────────────────────────
    const { data: meeting, error: dbError } = await supabaseAdmin
      .from('meetings')
      .insert([{ name, email, phone, meeting_type, message: message || null, date, time, status: 'pending', scheduled_by }])
      .select()
      .single();

    if (dbError) {
      console.error('[meetings] Supabase error:', dbError);
      return NextResponse.json({ error: 'No pudimos guardar tu reunión. Intenta de nuevo en unos minutos.' }, { status: 500 });
    }

    // Desde aquí la reunión ya está guardada y el horario quedó ocupado. Si falla el calendario o
    // un correo, no se responde con error: la persona reintentaría y se encontraría con su propio
    // horario "ya reservado". Se sigue, se avisa al equipo y se devuelve la advertencia.
    const warnings: string[] = [];

    // ── PASO 2: Crear evento en Google Calendar ──────────────────────────────
    let meetLink: string | undefined;
    let calendarFailed = false;
    try {
      const clientId = process.env.GOOGLE_CLIENT_ID;
      const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
      const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;
      const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';

      if (clientId && clientSecret && refreshToken) {
        const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
        oauth2Client.setCredentials({ refresh_token: refreshToken });

        const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

        // Build datetime strings in America/Bogota (UTC-5)
        const startIso = `${date}T${time}:00`;
        const [hh, mm] = time.split(':').map(Number);
        const endHH = String(hh + 1).padStart(2, '0');
        const endIso = `${date}T${endHH}:${String(mm).padStart(2, '0')}:00`;

        const calEvent = await calendar.events.insert({
          calendarId,
          // conferenceDataVersion=1 enables Google Meet generation
          conferenceDataVersion: 1,
          requestBody: {
            summary: `Reunión con ${name} — Turbo Brand`,
            description: `Tipo: ${meeting_type}\nTeléfono: ${phone}${message ? `\nMensaje: ${message}` : ''}`,
            start: { dateTime: startIso, timeZone: 'America/Bogota' },
            end: { dateTime: endIso, timeZone: 'America/Bogota' },
            attendees: [{ email }],
            conferenceData: {
              createRequest: {
                requestId: meeting.id,
                conferenceSolutionKey: { type: 'hangoutsMeet' },
              },
            },
          },
        });

        // Extract the Meet link from the response
        const entryPoints = calEvent.data.conferenceData?.entryPoints ?? [];
        const videoEntry = entryPoints.find((ep) => ep.entryPointType === 'video');
        meetLink = videoEntry?.uri ?? entryPoints[0]?.uri ?? undefined;

        if (meetLink) {
          console.log('[meetings] Google Meet link generated:', meetLink);
          // Persist meet_link in Supabase so it's available when client confirms
          await supabaseAdmin
            .from('meetings')
            .update({ meet_link: meetLink })
            .eq('id', meeting.id);
        }
      } else {
        console.warn('[meetings] Google Calendar credentials not configured — skipping calendar event');
      }
    } catch (calErr) {
      console.error('[meetings] Google Calendar error:', calErr);
      calendarFailed = true;
      warnings.push('calendar');
    }

    // ── PASO 3: Enviar correos con Resend ────────────────────────────────────
    const fromEmail = process.env.EMAIL_FROM || 'noreply@send.turbobrandcol.com';
    const notifyEmail = process.env.MEETINGS_NOTIFY_EMAIL || fromEmail;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || SITE_URL;
    const confirmUrl = `${appUrl}/api/meetings/confirm?id=${meeting.id}${lang === 'en' ? '&lang=en' : ''}`;
    const clientEmail = requestEmail({ lang, name, meeting_type, date, time, confirmUrl });

    const emailResults = await Promise.allSettled([
      // Email al cliente con botón de confirmación
      resend.emails.send({
        from: `Turbo Brand <${fromEmail}>`,
        to: email,
        subject: clientEmail.subject,
        html: clientEmail.html,
      }),
      // Email al dueño
      resend.emails.send({
        from: `Turbo Brand <${fromEmail}>`,
        to: notifyEmail,
        subject: `🗓️ Nueva solicitud: ${name} — ${meeting_type}`,
        html: ownerEmailHtml({ name, email, phone, meeting_type, date, time, message, scheduled_by, meetLink, calendarFailed }),
      }),
      // CC fijo a gerencia
      resend.emails.send({
        from: `Turbo Brand <${fromEmail}>`,
        to: 'gerencia@turbobrandcol.com',
        subject: `🗓️ Nueva solicitud: ${name} — ${meeting_type}`,
        html: ownerEmailHtml({ name, email, phone, meeting_type, date, time, message, scheduled_by, meetLink, calendarFailed }),
      }),
    ]);

    // Resend no lanza error cuando un envío falla: devuelve { error }. Se revisan las dos formas.
    const emailErrors = emailResults.map((r) =>
      r.status === 'rejected' ? String(r.reason) : r.value.error ? r.value.error.message : null,
    );
    if (emailErrors.some(Boolean)) {
      console.error('[meetings] Email errors:', emailErrors.filter(Boolean));
    }
    // El primero es el correo de la persona: si no salió, la página se lo dice.
    if (emailErrors[0]) warnings.push('email');

    return NextResponse.json({ success: true, meeting, warnings });
  } catch (err) {
    console.error('[meetings] Unexpected error:', err);
    return NextResponse.json({ error: 'Error interno del servidor.' }, { status: 500 });
  }
}

// ─── GET /api/meetings (para el panel admin) ─────────────────────────────────
// Devuelve nombres, correos y teléfonos: solo con sesión del panel.

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  try {
    const { data, error } = await supabaseAdmin
      .from('meetings')
      .select('*')
      .order('date', { ascending: true })
      .order('time', { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, meetings: data });
  } catch (err) {
    console.error('[meetings] GET error:', err);
    return NextResponse.json({ error: 'Error interno del servidor.' }, { status: 500 });
  }
}

// ─── DELETE /api/meetings ────────────────────────────────────────────────────

export async function DELETE(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID requerido' }, { status: 400 });

    const { error } = await supabaseAdmin.from('meetings').delete().eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[meetings] DELETE error:', err);
    return NextResponse.json({ error: 'Error interno del servidor.' }, { status: 500 });
  }
}
