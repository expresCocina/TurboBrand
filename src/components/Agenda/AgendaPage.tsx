"use client";

import { useState, useCallback, useEffect } from "react";
import { Target, TrendingUp, BadgeCheck, MessageCircle, Check } from "lucide-react";
import { useI18n } from "@/contexts/LangContext";
import { MEETING_TYPES } from "@/lib/meetingTypes";
import styles from "./AgendaPage.module.css";

/*
 * Página de agenda, en los dos idiomas: la usan (es)/agenda/page.tsx y (en)/en/agenda/page.tsx.
 * Los tipos de reunión están en src/lib/meetingTypes (los comparte con los correos de la reserva).
 */
const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00",
];

function formatTimeLabel(t: string) {
  const [hh] = t.split(":");
  const h = parseInt(hh);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:00 ${ampm}`;
}

function getTodayStr() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

function isWeekend(dateStr: string) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const day = new Date(y, m - 1, d).getDay();
  return day === 0 || day === 6;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  meeting_type: string;
  message: string;
  date: string;
  time: string;
}

const INITIAL: FormData = {
  name: "", email: "", phone: "",
  meeting_type: "", message: "",
  date: "", time: "",
};

export default function AgendaPage() {
  const { t, lang } = useI18n();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [emailFailed, setEmailFailed] = useState(false);
  const [apiError, setApiError] = useState("");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const fetchSlots = useCallback(async (date: string) => {
    if (!date) { setBookedSlots([]); return; }
    setLoadingSlots(true);
    try {
      const res = await fetch(`/api/meetings/slots?date=${date}`);
      const data = await res.json();
      setBookedSlots(data.booked ?? []);
    } catch {
      setBookedSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  // Preload slots once component mounts if date already set
  useEffect(() => {
    if (form.date) fetchSlots(form.date);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = useCallback((field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }, []);

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim())        e.name = t("El nombre es requerido.", "Name is required.");
    if (!form.email.trim())       e.email = t("El correo es requerido.", "Email is required.");
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = t("Correo inválido.", "Invalid email.");
    if (!form.phone.trim())       e.phone = t("El teléfono es requerido.", "Phone is required.");
    if (!form.meeting_type)       e.meeting_type = t("Selecciona el tipo de reunión.", "Select the meeting type.");
    if (!form.date)               e.date = t("Selecciona una fecha.", "Select a date.");
    else if (form.date < getTodayStr()) e.date = t("La fecha no puede ser en el pasado.", "The date can't be in the past.");
    else if (isWeekend(form.date))      e.date = t("Solo se permiten días hábiles (lunes a viernes).", "Only business days are available (Monday to Friday).");
    if (!form.time)               e.time = t("Selecciona una hora.", "Select a time.");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, scheduled_by: "client", lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'SLOT_TAKEN') {
          setErrors((prev) => ({ ...prev, time: t('Este horario ya está reservado. Elige otra hora o fecha.', 'This time slot is already booked. Choose another time or date.') }));
          // Refresh slots to reflect any new bookings
          await fetchSlots(form.date);
        } else {
          // El detalle que devuelve la API viene en español: en inglés se muestra el mensaje general.
          setApiError(t(data.error || "Ocurrió un error. Intenta nuevamente.", "Something went wrong. Please try again."));
        }
        return;
      }
      // La reunión quedó guardada; si el correo de confirmación no salió, se avisa en el resultado.
      setEmailFailed(Array.isArray(data.warnings) && data.warnings.includes('email'));
      setSuccess(true);
      setForm(INITIAL);
    } catch {
      setApiError(t("Error de conexión. Por favor intenta nuevamente.", "Connection error. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.splitContainer}>
        {/* Left Column: Hero + Info */}
        <section className={styles.leftCol}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>{t("Agenda tu reunión", "Book your meeting")}</span>
            <h1 className={styles.heroTitle}>
              {t("Hablemos de hacer", "Let's talk about")}<br />
              <span className={styles.gradient}>{t("crecer tu marca", "growing your brand")}</span>
            </h1>
            <p className={styles.heroSub}>
              {t(
                "Reserva una sesión gratuita con nuestro equipo. Analizamos tu negocio y te presentamos una estrategia personalizada.",
                "Book a free session with our team. We review your business and present a strategy tailored to you.",
              )}
            </p>
          </div>

          <aside className={styles.sideInfo}>
            <h3>{t("¿Por qué reunirte con nosotros?", "Why meet with us?")}</h3>
            <ul className={styles.benefitList}>
              <li>
                <span className={styles.benefitIcon} aria-hidden="true"><Target size={22} /></span>
                <div>
                  <strong>{t("Estrategia personalizada", "A tailored strategy")}</strong>
                  <p>{t("Analizamos tu negocio y te damos un plan de acción claro.", "We review your business and give you a clear action plan.")}</p>
                </div>
              </li>
              <li>
                <span className={styles.benefitIcon} aria-hidden="true"><TrendingUp size={22} /></span>
                <div>
                  <strong>{t("Expertos en Marketing 5.0", "Marketing 5.0 experts")}</strong>
                  <p>{t("IA + creatividad para escalar marcas en Colombia.", "AI + creativity to scale brands.")}</p>
                </div>
              </li>
              <li>
                <span className={styles.benefitIcon} aria-hidden="true"><BadgeCheck size={22} /></span>
                <div>
                  <strong>{t("Resultados comprobados", "Proven results")}</strong>
                  <p>{t("Clientes con crecimiento real en ventas y reconocimiento.", "Clients with real growth in sales and brand awareness.")}</p>
                </div>
              </li>
              <li>
                <span className={styles.benefitIcon} aria-hidden="true"><MessageCircle size={22} /></span>
                <div>
                  <strong>{t("Sin compromisos", "No strings attached")}</strong>
                  <p>{t("La primera sesión es completamente gratuita.", "The first session is completely free.")}</p>
                </div>
              </li>
            </ul>
          </aside>
        </section>

        {/* Right Column: Form */}
        <section className={styles.rightCol}>
          <div className={styles.formCard}>
            {success ? (
              <div className={styles.successState}>
                <div className={styles.successIcon} aria-hidden="true"><Check size={28} /></div>
                <h2>{t("¡Reunión agendada exitosamente!", "Your meeting is booked")}</h2>
                <p>
                  {emailFailed
                    ? t(
                        "Tu reunión quedó registrada, pero no pudimos enviarte el correo de confirmación. Escríbenos por WhatsApp para confirmarla.",
                        "Your meeting is saved, but we couldn’t send you the confirmation email. Message us on WhatsApp to confirm it.",
                      )
                    : t(
                        "Recibirás un correo de confirmación con los detalles de tu cita. Si necesitas cambiar algo, contáctanos por WhatsApp.",
                        "You'll receive a confirmation email with the details of your appointment. If you need to change anything, contact us on WhatsApp.",
                      )}
                </p>
                <div className={styles.successActions}>
                  <a
                    href="https://wa.me/573007543238"
                    className={styles.whatsappBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Contactar por WhatsApp", "Contact us on WhatsApp")}
                  </a>
                  <button
                    className={styles.newBtn}
                    onClick={() => setSuccess(false)}
                  >
                    {t("Agendar otra reunión", "Book another meeting")}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.formHeader}>
                  <h2 className={styles.formTitle}>{t("Completa tus datos", "Fill in your details")}</h2>
                  <p className={styles.formSub}>{t("Todos los campos marcados con * son requeridos.", "All fields marked with * are required.")}</p>
                </div>

                {apiError && (
                  <div className={styles.apiError}>
                    {apiError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  <div className={styles.row}>
                    {/* Nombre */}
                    <div className={styles.field}>
                      <label htmlFor="ag-name">{t("Nombre completo *", "Full name *")}</label>
                      <input
                        id="ag-name"
                        type="text"
                        placeholder={t("Juan Pérez", "John Smith")}
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        className={errors.name ? styles.inputError : ""}
                      />
                      {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className={styles.field}>
                      <label htmlFor="ag-email">{t("Correo electrónico *", "Email *")}</label>
                      <input
                        id="ag-email"
                        type="email"
                        placeholder={t("juan@empresa.com", "john@company.com")}
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        className={errors.email ? styles.inputError : ""}
                      />
                      {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
                    </div>
                  </div>

                  <div className={styles.row}>
                    {/* Teléfono */}
                    <div className={styles.field}>
                      <label htmlFor="ag-phone">{t("Teléfono *", "Phone *")}</label>
                      <input
                        id="ag-phone"
                        type="tel"
                        placeholder={t("+57 300 000 0000", "+1 305 555 0100")}
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className={errors.phone ? styles.inputError : ""}
                      />
                      {errors.phone && <span className={styles.errorMsg}>{errors.phone}</span>}
                    </div>

                    {/* Tipo de reunión */}
                    <div className={styles.field}>
                      <label htmlFor="ag-type">{t("Tipo de reunión *", "Meeting type *")}</label>
                      <select
                        id="ag-type"
                        value={form.meeting_type}
                        onChange={(e) => set("meeting_type", e.target.value)}
                        className={errors.meeting_type ? styles.inputError : ""}
                      >
                        <option value="">{t("Selecciona una opción...", "Choose one...")}</option>
                        {MEETING_TYPES.map((m) => (
                          <option key={m.value} value={m.value}>{t(m.value, m.en)}</option>
                        ))}
                      </select>
                      {errors.meeting_type && <span className={styles.errorMsg}>{errors.meeting_type}</span>}
                    </div>
                  </div>

                  <div className={styles.row}>
                    {/* Fecha */}
                    <div className={styles.field}>
                      <label htmlFor="ag-date">{t("Fecha *", "Date *")}</label>
                      <input
                        id="ag-date"
                        type="date"
                        min={getTodayStr()}
                        value={form.date}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val && isWeekend(val)) {
                            setErrors((prev) => ({ ...prev, date: t("Solo se permiten días hábiles (lunes a viernes).", "Only business days are available (Monday to Friday).") }));
                            set("date", val);
                          } else {
                            set("date", val);
                            // Reset time when date changes and fetch new slots
                            setForm((prev) => ({ ...prev, date: val, time: "" }));
                            setErrors((prev) => ({ ...prev, date: "", time: "" }));
                            fetchSlots(val);
                          }
                        }}
                        className={errors.date ? styles.inputError : ""}
                      />
                      {errors.date && <span className={styles.errorMsg}>{errors.date}</span>}
                      {!errors.date && <span className={styles.hint}>{t("Solo días hábiles (lun–vie)", "Business days only (Mon–Fri)")}</span>}
                    </div>

                    {/* Hora */}
                    <div className={styles.field}>
                      <label htmlFor="ag-time">
                        {t("Hora *", "Time *")}{loadingSlots && <span className={styles.hint}>{t(" Cargando disponibilidad...", " Checking availability...")}</span>}
                      </label>
                      <select
                        id="ag-time"
                        value={form.time}
                        onChange={(e) => set("time", e.target.value)}
                        className={errors.time ? styles.inputError : ""}
                        disabled={!form.date || loadingSlots}
                      >
                        <option value="">
                          {!form.date ? t("Selecciona primero una fecha", "Pick a date first") : t("Selecciona una hora...", "Select a time...")}
                        </option>
                        {TIME_SLOTS.map((slot) => {
                          const isBooked = bookedSlots.includes(slot);
                          return (
                            <option key={slot} value={slot} disabled={isBooked}>
                              {formatTimeLabel(slot)}{isBooked ? t(" (ocupado)", " (booked)") : ""}
                            </option>
                          );
                        })}
                      </select>
                      {errors.time && <span className={styles.errorMsg}>{errors.time}</span>}
                      {!errors.time && <span className={styles.hint}>{t("Zona horaria: Colombia (GMT-5)", "Times are in Colombia time (GMT-5)")}</span>}
                    </div>
                  </div>

                  {/* Mensaje */}
                  <div className={styles.field}>
                    <label htmlFor="ag-message">{t("Mensaje", "Message")} <span className={styles.optional}>{t("(opcional)", "(optional)")}</span></label>
                    <textarea
                      id="ag-message"
                      rows={3}
                      placeholder={t("Cuéntanos brevemente sobre tu negocio y qué esperas de esta reunión...", "Tell us briefly about your business and what you expect from this meeting...")}
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={loading}
                  >
                    {loading ? (
                      <span className={styles.spinner}>{t("Agendando...", "Booking...")}</span>
                    ) : (
                      t("Agendar Reunión", "Book a Meeting")
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
