"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";
import { useI18n } from "@/contexts/LangContext";
import { isTranslatedPath, switchLangPath, type Lang } from "@/lib/i18n";

type NavItem = { label: string; href: string };

export default function Navbar() {
  const pathname = usePathname();
  const { t, href, lang } = useI18n();
  const home = href("/");                 // "/" en español, "/en" en inglés
  const onHome = pathname === home;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const items: NavItem[] = useMemo(
    () => [
      { label: t("Nosotros", "About"), href: "#nosotros" },
      { label: t("Servicios", "Services"), href: "#servicios" },
      { label: t("Clientes", "Clients"), href: "#clientes" },
      { label: "Tu Local Digital", href: "#tu-local-digital" },
      { label: "Turbi", href: href("/turbi") },
      { label: "Apps", href: href("/apps") },
      { label: t("Agendar Reunión", "Book a Meeting"), href: href("/agenda") },
    ],
    [t, href]
  );

  /* Selector de idioma: la misma página en el otro idioma. Son enlaces normales (no <Link>):
     cada idioma tiene su propio layout raíz y el cambio recarga la página entera. */
  const langs: { id: Lang; short: string; name: string }[] = [
    { id: "es", short: "ES", name: "Español" },
    { id: "en", short: "EN", name: "English" },
  ];
  /* Al hacer clic se conserva lo que venga después de la ruta (?ok=1, #contacto): sin eso, la
     página de confirmación de una reunión perdería su resultado al cambiar de idioma. Se añade
     en el clic y no en el href para que el HTML del servidor y el del navegador sean iguales. */
  const keepQuery = (e: React.MouseEvent<HTMLAnchorElement>, to: Lang) => {
    if (!isTranslatedPath(pathname)) return;
    e.currentTarget.href = switchLangPath(pathname, to) + window.location.search + window.location.hash;
  };
  const langSwitch = (className: string) => (
    <div className={className} role="group" aria-label={t("Idioma", "Language")}>
      {langs.map((l) => (
        <a
          key={l.id}
          href={switchLangPath(pathname, l.id)}
          onClick={(e) => keepQuery(e, l.id)}
          hrefLang={l.id}
          lang={l.id}
          aria-label={l.name}
          aria-current={l.id === lang ? "true" : undefined}
          className={styles.langOpt}
        >
          {l.short}
        </a>
      ))}
    </div>
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToAnchor = useCallback((href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }, []);

  const handleAnchor = (href: string) => (e: React.MouseEvent) => {
    if (!href.startsWith("#")) return;
    
    // Si no estamos en el index de la web, deja que <Link href="/#id"> haga la navegación normal
    if (pathname && !onHome) {
      setMobileOpen(false);
      return;
    }

    // Si estamos en el home, hacemos scroll suave local
    e.preventDefault();
    scrollToAnchor(href);
  };

  const toggleMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <nav
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      style={{ display: isAdminRoute ? 'none' : 'block' }}
    >
      <div className={styles.navContainer}>
        <Link
          href={onHome ? "#home" : home}
          onClick={handleAnchor("#home")}
          className={styles.logoWrapper}
          aria-label={t("Ir al inicio", "Go to home")}
        >
          <Image
            src="/LogoTurboBrand-opt.webp"
            alt="Turbo Brand Logo"
            width={55}
            height={55}
            priority
            className={styles.logoImage}
          />
        </Link>

        <div className={styles.links} aria-label={t("Navegación principal", "Main navigation")}>
          {items.map((it) => {
            const isAnchor = it.href.startsWith("#");
            const finalHref = isAnchor && !onHome ? `${home}${it.href}` : it.href;
            return (
              <Link
                key={it.href}
                href={finalHref}
                onClick={handleAnchor(it.href)}
                className={styles.link}
              >
                {it.label}
              </Link>
            );
          })}
          <Link
            href={onHome ? "#contacto" : `${home}#contacto`}
            onClick={handleAnchor("#contacto")}
            className={styles.cta}
          >
            {t("Contacto", "Contact")}
          </Link>
        </div>

        <div className={styles.end}>
          {langSwitch(styles.lang)}

          <button
            className={styles.menuBtn}
            onClick={toggleMenu}
            aria-label={mobileOpen ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")}
            aria-expanded={mobileOpen}
            type="button"
            style={{ display: mobileOpen ? 'none' : undefined }}
          >
            <span className={styles.menuIcon} aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99999,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'stretch'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '320px',
              maxWidth: '85vw',
              background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.98) 0%, rgba(30, 30, 30, 0.98) 100%)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.5)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Image
                src="/LogoTurboBrand.webp"
                alt="Turbo Brand"
                width={120}
                height={40}
                style={{ maxHeight: '40px', width: 'auto' }}
              />
              <button
                onClick={() => setMobileOpen(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'white',
                  fontSize: '24px'
                }}
                aria-label={t("Cerrar menú", "Close menu")}
              >
                ×
              </button>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              {items.map((it) => (
                <Link
                  key={it.href}
                  href={it.href.startsWith("#") && !onHome ? `${home}${it.href}` : it.href}
                  onClick={handleAnchor(it.href)}
                  style={{
                    textDecoration: 'none',
                    color: 'rgba(255, 255, 255, 0.85)',
                    padding: '16px',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: 600
                  }}
                >
                  {it.label}
                </Link>
              ))}
              <Link
                href={onHome ? "#contacto" : `${home}#contacto`}
                onClick={handleAnchor("#contacto")}
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  padding: '16px',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  background: '#9E0060',
                  textAlign: 'center',
                  marginTop: '16px'
                }}
              >
                {t("Contacto", "Contact")}
              </Link>
            </nav>

            {langSwitch(`${styles.lang} ${styles.langPanel}`)}
          </div>
        </div>
      )}
    </nav>
  );
}
