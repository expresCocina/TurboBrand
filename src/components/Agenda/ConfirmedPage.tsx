"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { Check, Mail, X } from "lucide-react";
import { useI18n } from "@/contexts/LangContext";

/* Resultado de confirmar una reunión desde el correo. La usan (es)/agenda/confirmada/page.tsx
   y (en)/en/agenda/confirmada/page.tsx. */

function ConfirmedContent() {
  const { t, href } = useI18n();
  const params = useSearchParams();
  const ok = params.get("ok");
  const already = params.get("already");
  const error = params.get("error");
  const [show, setShow] = useState(false);

  // La tarjeta entra con una transición suave en el primer cuadro tras montarse.
  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const isError = !!error;
  const isAlready = !!already;
  // Sin resultado en la dirección (alguien abrió la página directamente): no se afirma nada.
  const isEmpty = !error && !already && !ok;
  const tone = isError
    ? { color: "#ff8a8a", background: "rgba(255,80,80,0.1)", border: "rgba(255,80,80,0.4)" }
    : isEmpty
    ? { color: "rgba(255,255,255,0.75)", background: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.22)" }
    : { color: "#57c98d", background: "rgba(87,201,141,0.12)", border: "rgba(87,201,141,0.5)" };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#141414",
      padding: "2rem",
      fontFamily: "var(--font-outfit), sans-serif",
    }}>
      <div style={{
        background: "#1c1c1e",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px",
        padding: "3rem 2.5rem",
        maxWidth: "480px",
        width: "100%",
        textAlign: "center",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}>
        <div aria-hidden="true" style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "56px",
          height: "56px",
          marginBottom: "1.25rem",
          borderRadius: "50%",
          color: tone.color,
          background: tone.background,
          border: `1px solid ${tone.border}`,
        }}>
          {isError ? <X size={28} /> : isEmpty ? <Mail size={26} /> : <Check size={28} />}
        </div>
        <h1 style={{
          color: "#fff",
          fontSize: "1.75rem",
          fontWeight: 700,
          margin: "0 0 1rem",
        }}>
          {isError
            ? error === "2"
              ? t("Reunión cancelada", "Meeting canceled")
              : t("Algo salió mal", "Something went wrong")
            : isAlready
            ? t("¡Ya estaba confirmada!", "Already confirmed")
            : isEmpty
            ? t("Confirma desde tu correo", "Confirm from your email")
            : t("¡Reunión confirmada!", "Meeting confirmed")}
        </h1>
        <p style={{
          color: "rgba(255,255,255,0.6)",
          fontSize: "1rem",
          lineHeight: 1.7,
          margin: "0 0 2rem",
        }}>
          {isError
            ? error === "2"
              ? t("Esta reunión ya fue cancelada. Contáctanos por WhatsApp si necesitas reagendar.", "This meeting has already been canceled. Contact us on WhatsApp if you need to reschedule.")
              : t("No pudimos confirmar tu reunión. El enlace puede haber expirado. Contáctanos por WhatsApp.", "We couldn't confirm your meeting. The link may have expired. Contact us on WhatsApp.")
            : isAlready
            ? t("Tu reunión ya estaba registrada como confirmada. ¡Nos vemos pronto!", "Your meeting was already recorded as confirmed. See you soon!")
            : isEmpty
            ? t("Para confirmar tu reunión, usa el botón del correo que te enviamos al agendar. Si no lo encuentras, escríbenos por WhatsApp.", "To confirm your meeting, use the button in the email we sent you when you booked. If you can’t find it, message us on WhatsApp.")
            : t("Tu asistencia ha sido registrada exitosamente. ¡Nos vemos en la reunión!", "Your attendance has been recorded. See you at the meeting!")}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "center" }}>
          <a
            href="https://wa.me/573007543238"
            style={{
              display: "inline-block",
              padding: "0.85rem 2rem",
              background: "#9E0060",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "1rem",
            }}
          >
            {t("Contactar por WhatsApp", "Contact us on WhatsApp")}
          </a>
          <Link
            href={href("/")}
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            {t("← Volver al inicio", "← Back to home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmadaPage() {
  return (
    <Suspense>
      <ConfirmedContent />
    </Suspense>
  );
}
