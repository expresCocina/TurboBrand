"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { Check, X } from "lucide-react";

function ConfirmedContent() {
  const params = useSearchParams();
  const ok = params.get("ok");
  const already = params.get("already");
  const error = params.get("error");
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  const isError = !!error;
  const isAlready = !!already;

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
          color: isError ? "#ff8a8a" : "#57c98d",
          background: isError ? "rgba(255,80,80,0.1)" : "rgba(87,201,141,0.12)",
          border: `1px solid ${isError ? "rgba(255,80,80,0.4)" : "rgba(87,201,141,0.5)"}`,
        }}>
          {isError ? <X size={28} /> : <Check size={28} />}
        </div>
        <h1 style={{
          color: "#fff",
          fontSize: "1.75rem",
          fontWeight: 700,
          margin: "0 0 1rem",
        }}>
          {isError
            ? error === "2"
              ? "Reunión cancelada"
              : "Algo salió mal"
            : isAlready
            ? "¡Ya estaba confirmada!"
            : "¡Reunión confirmada!"}
        </h1>
        <p style={{
          color: "rgba(255,255,255,0.6)",
          fontSize: "1rem",
          lineHeight: 1.7,
          margin: "0 0 2rem",
        }}>
          {isError
            ? error === "2"
              ? "Esta reunión ya fue cancelada. Contáctanos por WhatsApp si necesitas reagendar."
              : "No pudimos confirmar tu reunión. El enlace puede haber expirado. Contáctanos por WhatsApp."
            : isAlready
            ? "Tu reunión ya estaba registrada como confirmada. ¡Nos vemos pronto!"
            : "Tu asistencia ha sido registrada exitosamente. ¡Nos vemos en la reunión!"}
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
            Contactar por WhatsApp
          </a>
          <Link
            href="/"
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            ← Volver al inicio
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
