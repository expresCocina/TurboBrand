import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { Resend } from 'resend';
import { confirmedEmail, esc, formatDate, formatTime } from '@/lib/meetingEmails';
import { localePath, type Lang } from '@/lib/i18n';

const resend = new Resend(process.env.RESEND_API_KEY);

// GET /api/meetings/confirm?id=UUID[&lang=en]
// Called when the client clicks "Confirmar Cita" / "Confirm meeting" in their email.
// "lang" viene del enlace del correo: quien agendó en inglés vuelve a la página en inglés
// y recibe la confirmación en inglés.
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const lang: Lang = searchParams.get('lang') === 'en' ? 'en' : 'es';
  const done = (query: string) => NextResponse.redirect(new URL(`${localePath('/agenda/confirmada', lang)}?${query}`, req.url));

  if (!id) {
    return done('error=1');
  }

  // Fetch ALL fields needed for emails
  const { data: meeting, error: fetchError } = await supabaseAdmin
    .from('meetings')
    .select('id, status, name, email, phone, meeting_type, date, time, message, scheduled_by')
    .eq('id', id)
    .single();

  if (fetchError || !meeting) {
    return done('error=1');
  }

  if (meeting.status === 'confirmed') {
    return done('already=1');
  }

  if (meeting.status === 'cancelled') {
    return done('error=2');
  }

  // Update to confirmed
  const { error: updateError } = await supabaseAdmin
    .from('meetings')
    .update({ status: 'confirmed' })
    .eq('id', id);

  if (updateError) {
    console.error('[meetings/confirm] Update error:', updateError);
    return done('error=1');
  }

  // ── Send emails (non-blocking — don't let email failure block the redirect) ──
  try {
    const fromEmail = process.env.EMAIL_FROM || 'noreply@send.turbobrandcol.com';
    const notifyEmail = process.env.MEETINGS_NOTIFY_EMAIL || fromEmail;
    const gerencia = 'gerencia@turbobrandcol.com';

    // Enlace de Google Meet guardado al agendar. Se lee en una consulta aparte: si la columna
    // no existiera, esta consulta falla sola y el correo sale sin el botón, sin afectar la confirmación.
    let meetLink: string | undefined;
    try {
      const { data: linkRow } = await supabaseAdmin
        .from('meetings')
        .select('meet_link')
        .eq('id', id)
        .maybeSingle();
      const link = (linkRow as { meet_link?: string | null } | null)?.meet_link;
      if (typeof link === 'string' && link.startsWith('https://')) meetLink = link;
    } catch {
      /* sin enlace */
    }

    const clientEmail = confirmedEmail({
      lang,
      name: meeting.name,
      meeting_type: meeting.meeting_type,
      date: meeting.date,
      time: meeting.time,
      meetLink,
    });

    const ownerHtml = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Reunión Confirmada por Cliente</title></head>
<body style="margin:0;padding:0;font-family:Arial,sans-serif;background:#f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;"><tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background:#0a0a0a;border-radius:16px;overflow:hidden;max-width:600px;width:100%;">
      <tr><td style="background:linear-gradient(135deg,#00897B 0%,#00BCD4 100%);padding:28px 40px;text-align:center;">
        <h1 style="margin:0;color:#fff;font-size:20px;font-weight:700;">✅ Reunión Confirmada por el Cliente</h1>
      </td></tr>
      <tr><td style="padding:28px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
          <tr><td style="padding:20px;">
            <table width="100%" cellpadding="9" cellspacing="0">
              <tr><td style="color:rgba(255,255,255,0.5);font-size:13px;width:35%;">👤 Nombre</td><td style="color:#fff;font-weight:600;">${esc(meeting.name)}</td></tr>
              <tr><td style="color:rgba(255,255,255,0.5);font-size:13px;">📧 Correo</td><td style="color:#fff;">${esc(meeting.email)}</td></tr>
              <tr><td style="color:rgba(255,255,255,0.5);font-size:13px;">📱 Teléfono</td><td style="color:#fff;">${esc(meeting.phone)}</td></tr>
              <tr><td style="color:rgba(255,255,255,0.5);font-size:13px;">📅 Fecha</td><td style="color:#fff;">${formatDate(meeting.date)}</td></tr>
              <tr><td style="color:rgba(255,255,255,0.5);font-size:13px;">⏰ Hora</td><td style="color:#fff;">${formatTime(meeting.time.substring(0,5))} (Colombia)</td></tr>
              <tr><td style="color:rgba(255,255,255,0.5);font-size:13px;">🎯 Tipo</td><td style="color:#FF0080;font-weight:600;">${esc(meeting.meeting_type)}</td></tr>
              ${meetLink ? `<tr><td style="color:rgba(255,255,255,0.5);font-size:13px;">🎥 Google Meet</td><td><a href="${esc(meetLink)}" style="color:#00BCD4;font-weight:600;">${esc(meetLink)}</a></td></tr>` : ''}
              ${meeting.message ? `<tr><td style="color:rgba(255,255,255,0.5);font-size:13px;vertical-align:top;padding-top:12px;">💬 Mensaje</td><td style="color:rgba(255,255,255,0.85);padding-top:12px;">${esc(meeting.message)}</td></tr>` : ''}
            </table>
          </td></tr>
        </table>
      </td></tr>
      <tr><td style="border-top:1px solid rgba(255,255,255,0.08);padding:16px 40px;text-align:center;">
        <p style="color:rgba(255,255,255,0.35);font-size:12px;margin:0;">Turbo Brand — Panel Administrativo</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;

    const subject = `✅ ${meeting.name} confirmó su reunión — ${meeting.meeting_type}`;

    await Promise.allSettled([
      // Email de confirmación al cliente (con Meet link si existe)
      resend.emails.send({
        from: `Turbo Brand <${fromEmail}>`,
        to: meeting.email,
        subject: clientEmail.subject,
        html: clientEmail.html,
      }),
      // Notificación al dueño
      resend.emails.send({
        from: `Turbo Brand <${fromEmail}>`,
        to: notifyEmail,
        subject,
        html: ownerHtml,
      }),
      // CC fijo a gerencia
      resend.emails.send({
        from: `Turbo Brand <${fromEmail}>`,
        to: gerencia,
        subject,
        html: ownerHtml,
      }),
    ]);
  } catch (emailErr) {
    console.error('[meetings/confirm] Email error (non-blocking):', emailErr);
  }

  return done('ok=1');
}

