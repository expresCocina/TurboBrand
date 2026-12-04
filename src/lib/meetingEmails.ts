/*
 * Correos que recibe la persona que agenda una reunión, en su idioma (español o inglés):
 *   1. requestEmail   — al agendar: le pide confirmar con un botón.
 *   2. confirmedEmail — al confirmar: resumen y, si existe, el enlace de Google Meet.
 *
 * Los correos internos (al equipo) siguen en español y viven en las rutas de /api/meetings.
 */
import { SITE_URL, type Lang } from '@/lib/i18n';
import { meetingTypeLabel } from '@/lib/meetingTypes';

const WHATSAPP = 'https://wa.me/573007543238';
const BRAND = '#9E0060';
const OK = '#00796B';

const MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Texto escrito por el visitante, seguro para ponerlo dentro del HTML de un correo. */
export function esc(value: unknown): string {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** '2026-12-04' → '4 de diciembre de 2026' / 'December 4, 2026'. */
export function formatDate(dateStr: string, lang: Lang = 'es'): string {
    const [year, month, day] = dateStr.split('-');
    const i = parseInt(month, 10) - 1;
    return lang === 'en'
        ? `${MONTHS_EN[i]} ${parseInt(day, 10)}, ${year}`
        : `${parseInt(day, 10)} de ${MONTHS_ES[i]} de ${year}`;
}

/** '14:00' → '2:00 PM'. */
export function formatTime(timeStr: string): string {
    const [hh, mm] = timeStr.split(':');
    const h = parseInt(hh, 10);
    return `${h % 12 || 12}:${mm} ${h >= 12 ? 'PM' : 'AM'}`;
}

type Details = { meeting_type: string; date: string; time: string };

function detailsTable(d: Details, lang: Lang): string {
    const en = lang === 'en';
    const label = 'color:rgba(255,255,255,0.55);font-size:13px;text-transform:uppercase;letter-spacing:1px;';
    const value = 'color:#fff;font-size:15px;font-weight:600;';
    const rows: [string, string][] = [
        [en ? 'Date' : 'Fecha', formatDate(d.date, lang)],
        [en ? 'Time' : 'Hora', `${formatTime(d.time.substring(0, 5))} ${en ? '(Colombia time, GMT-5)' : '(hora Colombia)'}`],
        [en ? 'Type' : 'Tipo', esc(meetingTypeLabel(d.meeting_type, lang))],
    ];
    return `
            <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;margin-bottom:28px;">
              <tr><td style="padding:24px;">
                <table width="100%" cellpadding="8" cellspacing="0">
                  ${rows.map(([k, v], i) => `<tr><td style="${label}${i === 0 ? 'width:40%;' : ''}">${k}</td><td style="${value}">${v}</td></tr>`).join('\n                  ')}
                </table>
              </td></tr>
            </table>`;
}

function button(href: string, text: string, color: string): string {
    return `
            <div style="text-align:center;margin-bottom:28px;">
              <a href="${href}" style="display:inline-block;padding:16px 40px;background:${color};color:#fff;text-decoration:none;border-radius:10px;font-weight:700;font-size:17px;">${text}</a>
            </div>`;
}

function whatsappButton(lang: Lang): string {
    return `
            <div style="text-align:center;">
              <a href="${WHATSAPP}" style="display:inline-block;padding:12px 28px;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.8);text-decoration:none;border-radius:8px;font-weight:600;font-size:14px;border:1px solid rgba(255,255,255,0.14);">${lang === 'en' ? 'Contact us on WhatsApp' : 'Contactar por WhatsApp'}</a>
            </div>`;
}

function shell({ lang, title, heading, color, body }: { lang: Lang; title: string; heading: string; color: string; body: string }): string {
    const year = new Date().getFullYear();
    const tagline = lang === 'en' ? 'Digital Marketing 5.0' : 'Marketing Digital 5.0';
    return `<!DOCTYPE html>
<html lang="${lang}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title></head>
<body style="margin:0;padding:0;font-family:'Outfit',Arial,sans-serif;background:#f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#0a0a0a;border-radius:16px;overflow:hidden;max-width:600px;width:100%;">
        <tr>
          <td style="background:${color};padding:40px 40px 30px;text-align:center;">
            <p style="margin:0;color:#fff;font-size:14px;letter-spacing:3px;text-transform:uppercase;opacity:0.85;">Turbo Brand</p>
            <h1 style="margin:12px 0 0;color:#fff;font-size:26px;font-weight:700;">${heading}</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:40px;">${body}
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid rgba(255,255,255,0.08);padding:24px 40px;text-align:center;">
            <p style="color:rgba(255,255,255,0.45);font-size:13px;margin:0;">© ${year} Turbo Brand · ${tagline} · Medellín, Colombia</p>
            <p style="color:rgba(255,255,255,0.35);font-size:12px;margin:8px 0 0;">${SITE_URL.replace('https://', '')}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

const lead = 'color:rgba(255,255,255,0.85);font-size:16px;line-height:1.6;margin:0 0 28px;';
const note = 'color:rgba(255,255,255,0.55);font-size:13px;line-height:1.6;margin:0 0 28px;text-align:center;';

/** Correo al agendar: pide confirmar la cita con un botón. */
export function requestEmail(data: Details & { lang: Lang; name: string; confirmUrl: string }): { subject: string; html: string } {
    const { lang } = data;
    const en = lang === 'en';
    const type = meetingTypeLabel(data.meeting_type, lang);
    const name = `<strong style="color:#fff;">${esc(data.name)}</strong>`;
    const body = `
            <p style="${lead}">${en
        ? `Hi ${name}, we received your meeting request. Please confirm your attendance with the button below:`
        : `Hola ${name}, hemos recibido tu solicitud de reunión. Por favor confirma tu asistencia haciendo clic en el botón:`}</p>${button(data.confirmUrl, en ? 'Confirm meeting' : 'Confirmar Cita', BRAND)}${detailsTable(data, lang)}
            <p style="${note}">${en
        ? 'If you didn’t request this meeting, you can ignore this email. If you need help, contact us on WhatsApp.'
        : 'Si no solicitaste esta reunión, ignora este correo. Si necesitas ayuda contáctanos por WhatsApp.'}</p>${whatsappButton(lang)}`;
    return {
        subject: en ? `Confirm your meeting: ${type} | Turbo Brand` : `Confirma tu cita — ${type} | Turbo Brand`,
        html: shell({
            lang,
            title: en ? 'Confirm your meeting' : 'Confirma tu Reunión',
            heading: en ? 'Confirm your meeting' : '¡Confirma tu cita!',
            color: BRAND,
            body,
        }),
    };
}

/** Correo al confirmar: resumen de la reunión y el enlace de Google Meet si existe. */
export function confirmedEmail(data: Details & { lang: Lang; name: string; meetLink?: string }): { subject: string; html: string } {
    const { lang } = data;
    const en = lang === 'en';
    const type = meetingTypeLabel(data.meeting_type, lang);
    const name = `<strong style="color:#fff;">${esc(data.name)}</strong>`;
    const meet = data.meetLink
        ? button(esc(data.meetLink), en ? 'Join the meeting on Google Meet' : 'Unirse a la reunión por Google Meet', OK)
        : '';
    const body = `
            <p style="${lead}">${en
        ? `Hi ${name}, your confirmation is recorded. We’re all set to meet.`
        : `Hola ${name}, hemos registrado tu confirmación. ¡Todo listo para vernos!`}</p>${detailsTable(data, lang)}${meet}${whatsappButton(lang)}`;
    return {
        subject: en ? `Meeting confirmed: ${type} | Turbo Brand` : `¡Reunión confirmada! — ${type} | Turbo Brand`,
        html: shell({
            lang,
            title: en ? 'Meeting confirmed' : '¡Reunión Confirmada!',
            heading: en ? 'Your meeting is confirmed' : '¡Tu reunión está confirmada!',
            color: OK,
            body,
        }),
    };
}
