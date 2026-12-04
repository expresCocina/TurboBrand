'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, CreditCard, Minus, Plus, X } from 'lucide-react';
import { useI18n } from '@/contexts/LangContext';
import { useStudio } from './AppStudio';
import { kinds, money, type Item } from './data';
import { AppBar, BenefitsBody, HomeBody, Notice, Phone, Photo, StatusBar, TabBar, type Tab } from './screens';

/**
 * La app, funcionando: el visitante agrega productos (o elige una cita o una visita y su horario),
 * paga y recibe la notificación que recibiría su cliente. Nada sale de la página.
 */
function MiniApp() {
    const { shown, mark, kind } = useStudio();
    const { lang, t } = useI18n();
    const k = kinds(lang)[kind];
    const price = money(lang);

    const [tab, setTab] = useState<Tab>('home');
    const [cart, setCart] = useState<Record<string, number>>({});
    const [sheet, setSheet] = useState(false);
    const [slot, setSlot] = useState<string | null>(null);
    const [pickup, setPickup] = useState(false);
    const [done, setDone] = useState(false);
    const [notice, setNotice] = useState(false);
    const timer = useRef<number | null>(null);

    useEffect(() => () => {
        if (timer.current) window.clearTimeout(timer.current);
    }, []);

    const lines = k.items.filter((it) => cart[it.id]);
    const count = lines.reduce((n, it) => n + cart[it.id], 0);
    const total = lines.reduce((n, it) => n + cart[it.id] * it.price, 0);
    const charged = total > 0;

    const add = (it: Item) => {
        if (k.booking) {
            // Una sola opción: al elegirla se pasa directo al horario.
            setCart({ [it.id]: 1 });
            setSheet(true);
            return;
        }
        setCart((c) => ({ ...c, [it.id]: (c[it.id] ?? 0) + 1 }));
    };
    const less = (it: Item) => {
        setCart((c) => {
            const next = { ...c };
            if ((next[it.id] ?? 0) > 1) next[it.id] -= 1;
            else delete next[it.id];
            return next;
        });
    };
    const pay = () => {
        setSheet(false);
        setDone(true);
        timer.current = window.setTimeout(() => setNotice(true), 900);
    };
    const restart = () => {
        if (timer.current) window.clearTimeout(timer.current);
        setCart({});
        setSlot(null);
        setPickup(false);
        setDone(false);
        setNotice(false);
        setTab('home');
    };
    const again = () => {
        const [first, , , fourth] = k.items;
        setCart(k.booking || !fourth ? { [first.id]: 1 } : { [first.id]: 1, [fourth.id]: 1 });
        setTab('home');
        setSheet(true);
    };

    const canPay = count > 0 && (!k.booking || slot !== null);
    const showBar = tab === 'home' && count > 0 && !sheet && !done;
    const doneText = k.booking ? `${slot}. ${k.done.text}` : pickup ? k.done.pickup : k.done.text;

    return (
        <div className="ap-ui ap-app">
            <StatusBar />
            <AppBar name={shown} mark={mark} place={k.place} />

            <div className={`ap-app__body ap-app__body--scroll${showBar ? ' has-bar' : ''}`}>
                {tab === 'home' && <HomeBody kind={kind} qty={cart} onAdd={add} />}

                {tab === 'history' && (
                    <>
                        <p className="ap-app__label">{t('Lo último', 'Latest')}</p>
                        <div className="ap-last">
                            {k.last.img && <span className="ap-last__pic"><Photo src={k.last.img} /></span>}
                            <p><b>{k.last.title}</b><span>{k.last.detail}</span></p>
                            <button type="button" className="ap-btn" onClick={again}>{k.words.again}</button>
                        </div>
                        <p className="ap-app__label">{t('Anteriores', 'Earlier')}</p>
                        <ul className="ap-rows">
                            {k.older.map((o) => <li key={o.k}><b>{o.k}</b><span>{o.v}</span></li>)}
                        </ul>
                    </>
                )}

                {tab === 'benefits' && <BenefitsBody kind={kind} />}
            </div>

            {showBar && (
                <button type="button" className="ap-cartbar" onClick={() => setSheet(true)}>
                    <span>{k.words.bar}{k.booking ? '' : ` · ${count}`}</span>
                    <b>{charged ? price(total) : lines[0]?.name}</b>
                </button>
            )}

            <TabBar kind={kind} tab={tab} onTab={setTab} />

            {sheet && (
                <div className="ap-sheet" role="dialog" aria-label={k.words.sheet}>
                    <div className="ap-sheet__in">
                        <div className="ap-sheet__head">
                            <b>{k.words.sheet}</b>
                            <button type="button" onClick={() => setSheet(false)} aria-label={t('Cerrar', 'Close')}><X aria-hidden="true" /></button>
                        </div>
                        <ul className="ap-lines">
                            {lines.map((it) => (
                                <li key={it.id}>
                                    {it.img && <span className="ap-lines__pic"><Photo src={it.img} /></span>}
                                    <p><b>{it.name}</b><span>{it.priceLabel ?? price(it.price)}</span></p>
                                    {!k.booking && (
                                        <span className="ap-qty">
                                            <button type="button" onClick={() => less(it)} aria-label={t(`Quitar una unidad de ${it.name}`, `Remove one ${it.name}`)}><Minus aria-hidden="true" /></button>
                                            {cart[it.id]}
                                            <button type="button" onClick={() => add(it)} aria-label={t(`Agregar otra unidad de ${it.name}`, `Add one more ${it.name}`)}><Plus aria-hidden="true" /></button>
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {k.booking ? (
                            <>
                                <p className="ap-sheet__label">{k.slotsLabel}</p>
                                <div className="ap-slots" role="group" aria-label={k.slotsLabel}>
                                    {k.slots.map((s) => (
                                        <button key={s} type="button" aria-pressed={s === slot} onClick={() => setSlot(s)}>{s}</button>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="ap-seg" role="group" aria-label={t('Entrega', 'Delivery method')}>
                                <button type="button" aria-pressed={!pickup} onClick={() => setPickup(false)}>{t('Domicilio', 'Delivery')}</button>
                                <button type="button" aria-pressed={pickup} onClick={() => setPickup(true)}>{t('Recoger en sede', 'Pickup')}</button>
                            </div>
                        )}

                        {charged && (
                            <>
                                <p className="ap-paywith"><CreditCard aria-hidden="true" /><span>{t('Tarjeta terminada en 4821', 'Card ending in 4821')}</span></p>
                                <p className="ap-sheet__total"><span>Total</span><b>{price(total)}</b></p>
                            </>
                        )}
                        <button type="button" className="ap-btn ap-btn--full" onClick={pay} disabled={!canPay}>
                            {k.booking && !slot ? t('Elige un horario', 'Choose a time') : charged ? `${k.words.pay} ${price(total)}` : k.words.pay}
                        </button>
                    </div>
                </div>
            )}

            {done && (
                <div className="ap-done" role="status">
                    <span className="ap-done__ok"><Check aria-hidden="true" /></span>
                    <b>{k.done.title}</b>
                    <p>{doneText}</p>
                    <p className="ap-done__code">{k.done.code}</p>
                    <ol className="ap-track">
                        {k.done.steps.map((s, i) => (
                            <li key={s} className={i === 0 ? 'is-done' : i === 1 ? 'is-next' : ''}>{s}</li>
                        ))}
                    </ol>
                    <button type="button" className="ap-btn" onClick={restart}>{t('Volver al inicio', 'Back to home')}</button>
                </div>
            )}

            {notice && (
                <Notice
                    className="ap-note--toast"
                    name={shown}
                    mark={mark}
                    message={!k.booking && pickup ? k.push.pickup : k.push.after}
                />
            )}

            <span className="ap-homebar ap-homebar--dark" />
        </div>
    );
}

/** El celular interactivo. Al cambiar de sector la app arranca de cero. */
export default function DemoPhone() {
    const { hex, kind, shown } = useStudio();
    const { t } = useI18n();
    return (
        <Phone hex={hex} label={t(`App de ${shown}`, `${shown} app`)} className="ap-phone--demo">
            <MiniApp key={kind} />
        </Phone>
    );
}
