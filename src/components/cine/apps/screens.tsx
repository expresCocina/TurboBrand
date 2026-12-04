'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import Image from 'next/image';
import {
    Baby, BatteryFull, Bell, CalendarCheck, Check, Eye, Gift, HeartPulse, House, MapPin, Plus, Receipt, Search,
    Signal, Stethoscope, Wifi,
} from 'lucide-react';
import { appColor } from './AppStudio';
import { KINDS, cop, type IconId, type Item, type KindId } from './data';

/* Pantallas del celular. Todas se dibujan con medidas relativas al ancho de la pantalla
   (variable --u en apps.css), así que la misma pantalla sirve en la foto de la portada,
   en el celular grande y en el del recorrido. */

/* ---------- Reloj ---------- */
function clockNow(): string {
    const d = new Date();
    const time = `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`;
    const date = d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
    return `${time}|${date}`;
}
function everyHalfMinute(onChange: () => void) {
    const id = window.setInterval(onChange, 30000);
    return () => window.clearInterval(id);
}
const clockOnServer = () => '9:41|';

/** Hora y fecha del visitante; en el servidor, una hora fija para no descuadrar la página. */
export function useClock(): { time: string; date: string } {
    const [time, date] = useSyncExternalStore(everyHalfMinute, clockNow, clockOnServer).split('|');
    return { time, date };
}

/* ---------- Piezas ---------- */
export function StatusBar() {
    const { time } = useClock();
    return (
        <div className="ap-status">
            <span>{time}</span>
            <i className="ap-status__island" />
            <span className="ap-status__icons">
                <Signal aria-hidden="true" />
                <Wifi aria-hidden="true" />
                <BatteryFull aria-hidden="true" />
            </span>
        </div>
    );
}

const ICONS: Record<IconId, typeof Stethoscope> = { stethoscope: Stethoscope, heart: HeartPulse, baby: Baby, eye: Eye };

/** Foto dentro de la app. Decorativa: el nombre va siempre al lado en texto. */
export function Photo({ src }: { src: string }) {
    return <Image src={src} alt="" width={640} height={538} sizes="(max-width: 900px) 44vw, 170px" />;
}

/** Notificación de la empresa (pantalla bloqueada y aviso dentro de la app). */
export function Notice({ name, mark, message, className = '' }: { name: string; mark: string; message: string; className?: string }) {
    return (
        <div className={`ap-note ${className}`}>
            <span className="ap-icon">{mark}</span>
            <div>
                <p className="ap-note__top"><b>{name}</b><span>ahora</span></p>
                <p className="ap-note__msg">{message}</p>
            </div>
        </div>
    );
}

/* ---------- Pantalla bloqueada con la notificación ---------- */
export function LockScreen({ name, mark, message }: { name: string; mark: string; message: string }) {
    const { time, date } = useClock();
    return (
        <div className="ap-ui ap-lock">
            <StatusBar />
            <p className="ap-lock__date">{date || ' '}</p>
            <p className="ap-lock__time">{time}</p>
            <Notice name={name} mark={mark} message={message} />
            <span className="ap-homebar" />
        </div>
    );
}

/* ---------- Pantalla de inicio del teléfono, con el ícono de la empresa ---------- */
export function Springboard({ name, mark }: { name: string; mark: string }) {
    return (
        <div className="ap-ui ap-spring">
            <StatusBar />
            <ul className="ap-spring__grid">
                {Array.from({ length: 20 }, (_, i) => (
                    i === 5 ? (
                        <li key={i} className="ap-spring__own">
                            <span className="ap-icon">{mark}<i>1</i></span>
                            <em>{name}</em>
                        </li>
                    ) : (
                        <li key={i}><span /></li>
                    )
                ))}
            </ul>
            <ul className="ap-spring__dock">
                <li /><li /><li /><li />
            </ul>
            <span className="ap-homebar" />
        </div>
    );
}

/* ---------- Barra de la app ---------- */
export function AppBar({ name, mark, place }: { name: string; mark: string; place: string }) {
    return (
        <header className="ap-bar">
            <span className="ap-icon">{mark}</span>
            <p className="ap-bar__id">
                <b>{name}</b>
                <span><MapPin aria-hidden="true" />{place}</span>
            </p>
            <span className="ap-bar__act"><Search aria-hidden="true" /></span>
            <span className="ap-bar__act ap-bar__act--dot"><Bell aria-hidden="true" /></span>
        </header>
    );
}

/* ---------- Inicio: campaña, categorías y catálogo ---------- */
export function HomeBody({ kind, qty, onAdd }: { kind: KindId; qty?: Record<string, number>; onAdd?: (it: Item) => void }) {
    const k = KINDS[kind];
    return (
        <>
            <div className="ap-banner">
                <p>
                    <span>{k.banner.tag}</span>
                    <b>{k.banner.title}</b>
                    <em>{k.banner.text}</em>
                </p>
                <Photo src={k.banner.img} />
            </div>
            <ul className="ap-chips">
                {k.chips.map((c, i) => <li key={c} className={i === 0 ? 'is-on' : ''}>{c}</li>)}
            </ul>
            <p className="ap-app__label">{k.listTitle}</p>
            <ul className={`ap-cat ap-cat--${k.layout}`}>
                {k.items.map((it) => {
                    const n = qty?.[it.id] ?? 0;
                    const sign = n ? (k.booking ? <Check aria-hidden="true" /> : n) : <Plus aria-hidden="true" />;
                    const Icon = it.icon ? ICONS[it.icon] : null;
                    return (
                        <li key={it.id} className={n ? 'is-on' : ''}>
                            <span className="ap-cat__pic">
                                {it.img ? <Photo src={it.img} /> : Icon && <Icon aria-hidden="true" />}
                            </span>
                            <p>
                                <b>{it.name}</b>
                                <span>{it.note}</span>
                                <em>{it.priceLabel ?? cop(it.price)}</em>
                            </p>
                            {onAdd ? (
                                <button
                                    type="button"
                                    className="ap-add"
                                    onClick={() => onAdd(it)}
                                    aria-label={`${k.words.add} ${it.name}${n && !k.booking ? `, llevas ${n}` : ''}`}
                                    aria-pressed={k.booking ? n > 0 : undefined}
                                >
                                    <i className={n ? 'is-on' : ''}>{sign}</i>
                                </button>
                            ) : (
                                <span className="ap-add"><i className={n ? 'is-on' : ''}>{sign}</i></span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </>
    );
}

/* ---------- Pestañas de abajo ---------- */
export type Tab = 'home' | 'history' | 'benefits';

export function TabBar({ kind, tab, onTab }: { kind: KindId; tab: Tab; onTab?: (t: Tab) => void }) {
    const k = KINDS[kind];
    const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
        { id: 'home', label: 'Inicio', icon: <House aria-hidden="true" /> },
        { id: 'history', label: k.words.history, icon: k.booking ? <CalendarCheck aria-hidden="true" /> : <Receipt aria-hidden="true" /> },
        { id: 'benefits', label: k.words.benefits, icon: <Gift aria-hidden="true" /> },
    ];
    if (!onTab) {
        return (
            <div className="ap-tabs">
                {tabs.map((t) => <span key={t.id} className={t.id === tab ? 'is-on' : ''}>{t.icon}{t.label}</span>)}
            </div>
        );
    }
    return (
        <nav className="ap-tabs" aria-label="Secciones de la app">
            {tabs.map((t) => (
                <button key={t.id} type="button" className={t.id === tab ? 'is-on' : ''} aria-pressed={t.id === tab} onClick={() => onTab(t.id)}>
                    {t.icon}{t.label}
                </button>
            ))}
        </nav>
    );
}

/* ---------- Beneficios / cuenta del cliente ---------- */
export function BenefitsBody({ kind }: { kind: KindId }) {
    const k = KINDS[kind];
    return (
        <>
            <div className="ap-card">
                <p className="ap-card__label">{k.card.label}</p>
                <p className="ap-card__big">{k.card.big}</p>
                {k.card.progress !== null && <span className="ap-card__bar"><i style={{ width: `${k.card.progress}%` }} /></span>}
                <p className="ap-card__text">{k.card.text}</p>
                {k.card.code && (
                    <p className="ap-card__code"><i aria-hidden="true" /><span>{k.card.code}</span></p>
                )}
            </div>
            <p className="ap-app__label">{k.perksTitle}</p>
            <ul className="ap-rows">
                {k.perks.map((p) => <li key={p.k}><b>{p.k}</b><span>{p.v}</span></li>)}
            </ul>
        </>
    );
}

/* ---------- Vistas fijas para el recorrido ---------- */
export function CatalogScreen({ name, mark, kind }: { name: string; mark: string; kind: KindId }) {
    const k = KINDS[kind];
    const first = k.items[0];
    return (
        <div className="ap-ui ap-app">
            <StatusBar />
            <AppBar name={name} mark={mark} place={k.place} />
            <div className="ap-app__body">
                <HomeBody kind={kind} qty={{ [first.id]: 1 }} />
            </div>
            <p className="ap-cartbar">
                <span>{k.words.bar}{k.booking ? '' : ' · 1'}</span>
                <b>{first.price ? cop(first.price) : first.name}</b>
            </p>
            <TabBar kind={kind} tab="home" />
            <span className="ap-homebar ap-homebar--dark" />
        </div>
    );
}

export function BenefitsScreen({ name, mark, kind }: { name: string; mark: string; kind: KindId }) {
    const k = KINDS[kind];
    return (
        <div className="ap-ui ap-app">
            <StatusBar />
            <AppBar name={name} mark={mark} place={k.place} />
            <div className="ap-app__body">
                <BenefitsBody kind={kind} />
            </div>
            <TabBar kind={kind} tab="benefits" />
            <span className="ap-homebar ap-homebar--dark" />
        </div>
    );
}

/* ---------- Panel de la empresa ---------- */
const WEEK = [52, 61, 57, 72, 68, 90, 100];
const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export function OwnerScreen({ name, mark, kind }: { name: string; mark: string; kind: KindId }) {
    const o = KINDS[kind].owner;
    return (
        <div className="ap-ui ap-app">
            <StatusBar />
            <header className="ap-bar">
                <span className="ap-icon">{mark}</span>
                <p className="ap-bar__id"><b>{name}</b><span>Panel de gerencia</span></p>
            </header>
            <div className="ap-app__body">
                <div className="ap-kpi">
                    <p>{o.label}</p>
                    <b>{o.big}</b>
                    <span>{o.sub}</span>
                </div>
                <p className="ap-app__label">Últimos 7 días</p>
                <ul className="ap-bars" aria-hidden="true">
                    {WEEK.map((h, i) => (
                        <li key={i} className={i === WEEK.length - 1 ? 'is-on' : ''}>
                            <i style={{ height: `${h}%` }} />
                            <span>{DAYS[i]}</span>
                        </li>
                    ))}
                </ul>
                <p className="ap-app__label">{o.rowsTitle}</p>
                <ul className="ap-rows">
                    {o.rows.map((r) => <li key={r.k}><b>{r.k}</b><span>{r.v}</span></li>)}
                </ul>
            </div>
            <span className="ap-homebar ap-homebar--dark" />
        </div>
    );
}

/* ---------- Marco del teléfono ---------- */
export function Phone({ hex, label, className = '', children }: { hex: string; label?: string; className?: string; children: ReactNode }) {
    return (
        <div className={`ap-phone ${className}`} style={appColor(hex)} role={label ? 'group' : undefined} aria-label={label}>
            <div className="ap-screen">{children}</div>
        </div>
    );
}
