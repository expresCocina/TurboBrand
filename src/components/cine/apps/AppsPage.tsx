import type { Metadata } from 'next';
import Link from 'next/link';
import CineRuntime from '@/components/cine/CineRuntime';
import { Arrow, Chevron } from '@/components/cine/icons';
import { d } from '@/components/cine/site';
import AppHeroShot from '@/components/cine/apps/AppHeroShot';
import AppStory from '@/components/cine/apps/AppStory';
import { AppStudioProvider, StudioColor, StudioKind, StudioName, StudioShown, StudioWa } from '@/components/cine/apps/AppStudio';
import DemoPhone from '@/components/cine/apps/MiniApp';
import { conApp, faqApps, funciones, proceso, sectores, sinApp } from '@/components/cine/apps/data';
import { alternatesFor, localePath, tr, type Lang } from '@/lib/i18n';
import '@/components/cine/cine.css';
import '@/components/cine/turbi/turbi.css';
import '@/components/cine/apps/apps.css';

/*
 * Apps para empresas (iPhone y Android).
 * La página arma la app del visitante delante de él: escribe el nombre de su empresa y lo ve en el
 * celular de la foto, la usa más abajo y el botón de WhatsApp sale con esa app ya descrita.
 * Misma tipografía, color y botones que /turbi (cine.css y turbi.css).
 *
 * La usan las dos rutas: (es)/apps/page.tsx y (en)/en/apps/page.tsx, cada una con su idioma.
 */

/** Metadatos de la página en el idioma pedido (los exporta cada ruta). */
export function appsMetadata(lang: Lang): Metadata {
    const t = tr(lang);
    return {
        title: t('Apps para empresas: iPhone y Android', 'Business apps: iPhone and Android'),
        description: t(
            'Diseñamos y desarrollamos apps a la medida para empresas: pedidos, pagos, agendamiento y notificaciones que traen al cliente de vuelta. Escribe el nombre de tu empresa y mírala funcionar.',
            'We design and build custom apps for companies: orders, payments, booking and notifications that bring customers back. Type your company name and watch it work.',
        ),
        alternates: alternatesFor('/apps', lang),
        openGraph: {
            title: t('Apps para empresas: iPhone y Android | Turbo Brand', 'Business apps: iPhone and Android | Turbo Brand'),
            description: t(
                'No es tener una app. Es tener un canal de ventas que es tuyo. Mira cómo se vería la de tu empresa.',
                'It’s not about having an app. It’s about having a sales channel that’s yours. See what your company’s app would look like.',
            ),
            url: `https://turbobrandcol.com${localePath('/apps', lang)}`,
            siteName: 'Turbo Brand',
            locale: t('es_CO', 'en_US'),
            type: 'website',
            images: [{
                url: '/apps/og.jpg',
                width: 1200,
                height: 630,
                alt: t(
                    'El personaje de Turbo Brand muestra un celular frente a Medellín de noche',
                    'The Turbo Brand character holds up a phone in front of Medellín at night',
                ),
            }],
        },
    };
}

export default function AppsPage({ lang }: { lang: Lang }) {
    const t = tr(lang);
    const company = t('tu empresa', 'your company');
    return (
        <div className="cine">
            <AppStudioProvider>
                <main className="cine-main tb ap" id="contenido">

                    {/* ---------- Portada ---------- */}
                    <section className="scene scene--hero ap-hero">
                        <div className="wrap scene__in">
                            <div className="col">
                                <p className="eyebrow">{t('APPS PARA EMPRESAS · IPHONE Y ANDROID', 'BUSINESS APPS · IPHONE AND ANDROID')}</p>
                                <h1 className="title title--xl">
                                    <span className="ln"><span>{t('No es tener una app.', 'It’s not about having an app.')}</span></span>
                                    <span className="ln"><span>{t('Es tener un canal de', 'It’s about having a sales')}</span></span>
                                    <span className="ln"><span>{t('ventas', 'channel')} <em>{t('que es tuyo.', 'that’s yours.')}</em></span></span>
                                </h1>
                                <p className="lede">
                                    {t(
                                        'Diseñamos y desarrollamos la app de tu empresa, a la medida: pedidos, pagos, agendamiento y notificaciones que traen al cliente de vuelta.',
                                        'We design and build a custom app for your company: orders, payments, booking and notifications that bring customers back.',
                                    )}{' '}
                                    <strong>{t('Escribe el nombre de tu empresa y mírala en el celular.', 'Type your company name and see it on the phone.')}</strong>
                                </p>
                                <AppHeroShot />
                                <StudioName />
                                <div className="actions">
                                    <StudioWa className="btn btn--solid">{t('Hablemos de tu app', 'Let’s talk about your app')} <Arrow /></StudioWa>
                                    <a className="btn btn--ghost" href="#tu-app">{t('Ver la app', 'See the app')}</a>
                                </div>
                                <ul className="tb-chips">
                                    <li>{t('iPhone y Android', 'iPhone and Android')}</li>
                                    <li>{t('A la medida', 'Custom-built')}</li>
                                    <li>{t('Conectada a tus sistemas', 'Connected to your systems')}</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <div className="tb-body">

                        <div className="tb-strip">
                            <ul className="wrap" aria-label={t('Sectores para los que desarrollamos apps', 'Industries we build apps for')}>
                                {sectores(lang).map((s) => <li key={s}>{s}</li>)}
                            </ul>
                        </div>

                        {/* ---------- La app, en uso ---------- */}
                        <section className="tb-sec" id="tu-app" data-reveal>
                            <div className="wrap ap-demo">
                                <div className="ap-demo__copy">
                                    <p className="eyebrow rise" style={d(0)}>{t('ASÍ SE VERÍA LA TUYA', 'HERE’S HOW YOURS WOULD LOOK')}</p>
                                    <h2 className="title">
                                        <span className="ln"><span>{t('Tócala.', 'Tap it.')}</span></span>
                                        <span className="ln"><span><em>{t('Ya tiene tu nombre.', 'It already has your name.')}</em></span></span>
                                    </h2>
                                    <p className="lede rise" style={d(3)}>
                                        {t(
                                            'Elige tu sector y el color de tu marca. Lo que ves en el celular funciona: compra, paga o agenda, y mira lo que recibe tu cliente.',
                                            'Pick your industry and your brand color. What you see on the phone works: buy, pay or book, and see what your customer receives.',
                                        )}
                                    </p>
                                    <div className="ap-controls rise" style={d(4)}>
                                        <StudioName />
                                        <StudioKind />
                                        <StudioColor />
                                        <div className="actions">
                                            <StudioWa className="btn btn--solid">{t('Quiero esta app para mi empresa', 'I want this app for my company')} <Arrow /></StudioWa>
                                        </div>
                                    </div>
                                </div>
                                <div className="ap-demo__phone rise" style={d(3)}>
                                    <DemoPhone />
                                    <p className="tb-fine">
                                        {t(
                                            'Pantallas de muestra con datos ilustrativos. El diseño y el alcance de tu app se definen con tu equipo.',
                                            'The screens shown use illustrative data. The design and scope of your app are defined with your team.',
                                        )}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* ---------- Recorrido de una venta ---------- */}
                        <section className="tb-sec" id="ventas" data-reveal>
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>{t('POR QUÉ VENDE', 'WHY IT SELLS')}</p>
                                <h2 className="title">
                                    <span className="ln"><span>{t('De la primera compra', 'From the first purchase')}</span></span>
                                    <span className="ln"><span>{t('a la que', 'to the')} <em>{t('se repite.', 'repeat purchase.')}</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    {t(
                                        'Esto es lo que pasa en el celular de tu cliente desde que instala la app de',
                                        'This is what happens on your customer’s phone from the moment they install the app from',
                                    )}{' '}
                                    <StudioShown fallback={company} />.
                                </p>
                                <AppStory />
                                <p className="tb-fine">
                                    {t(
                                        'Las notificaciones llegan a quienes las tienen activadas en su celular. Pantallas y cifras ilustrativas.',
                                        'Notifications reach customers who have them turned on. Screens and figures are illustrative.',
                                    )}
                                </p>
                            </div>
                        </section>

                        {/* ---------- Pauta + app ---------- */}
                        <section className="tb-sec" data-reveal aria-labelledby="pauta-app">
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>{t('DONDE ENCAJA CON TU PAUTA', 'WHERE IT FITS WITH YOUR ADS')}</p>
                                <h2 className="title" id="pauta-app">
                                    <span className="ln"><span>{t('La pauta trae al cliente.', 'Ads bring the customer in.')}</span></span>
                                    <span className="ln"><span><em>{t('La app hace que vuelva.', 'The app brings them back.')}</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    {t(
                                        'No reemplaza tus redes ni tus campañas: les saca más provecho. Lo que pagaste por conseguir un cliente rinde más cuando ese cliente regresa.',
                                        'It doesn’t replace your social media or your campaigns: it gets more out of them. What you paid to win a customer goes further when that customer comes back.',
                                    )}
                                </p>
                                <div className="ap-vs rise" style={d(4)}>
                                    <div className="ap-vs__no">
                                        <h3>{t('Solo con redes y pauta', 'With social media and ads alone')}</h3>
                                        <ul>{sinApp(lang).map((line) => <li key={line}>{line}</li>)}</ul>
                                    </div>
                                    <div className="ap-vs__yes">
                                        <h3>{t('Con tu app', 'With your app')}</h3>
                                        <ul>{conApp(lang).map((line) => <li key={line}>{line}</li>)}</ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ---------- Funciones y proceso ---------- */}
                        <section className="tb-sec" data-reveal aria-labelledby="funciones">
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>{t('HECHA PARA TU OPERACIÓN', 'BUILT FOR YOUR OPERATION')}</p>
                                <h2 className="title" id="funciones">
                                    <span className="ln"><span>{t('Lo que tu app', 'What your app')}</span></span>
                                    <span className="ln"><span><em>{t('puede hacer por ti.', 'can do for you.')}</em></span></span>
                                </h2>
                                <ul className="tb-three ap-six rise" style={d(3)}>
                                    {funciones(lang).map((f) => (
                                        <li key={f.title}>
                                            <h3>{f.title}</h3>
                                            <p>{f.text}</p>
                                        </li>
                                    ))}
                                </ul>
                                <p className="tb-label rise" style={d(4)}>{t('CÓMO LA HACEMOS', 'HOW WE BUILD IT')}</p>
                                <ol className="tb-impl rise" style={d(4)}>
                                    {proceso(lang).map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, '0')}</b>{p}</li>)}
                                </ol>
                                <p className="tb-fine rise" style={d(5)}>
                                    {t(
                                        'Las funciones, las integraciones, los derechos de uso y la propiedad del desarrollo se definen según el alcance y quedan establecidos por contrato.',
                                        'Features, integrations, usage rights and ownership of the development are defined according to the scope and set out in the contract.',
                                    )}
                                </p>
                            </div>
                        </section>

                        {/* ---------- Preguntas ---------- */}
                        <section className="tb-sec" id="preguntas" data-reveal>
                            <div className="wrap tb-faq">
                                <div>
                                    <p className="eyebrow rise" style={d(0)}>{t('ANTES DE EMPEZAR', 'BEFORE WE START')}</p>
                                    <h2 className="title title--long">
                                        <span className="ln"><span>{t('Lo que casi todos', 'What almost everyone')}</span></span>
                                        <span className="ln"><span><em>{t('nos preguntan.', 'asks us.')}</em></span></span>
                                    </h2>
                                    <p className="lede rise" style={d(3)}>
                                        {t('¿Tienes otra pregunta? Hablemos directamente de tu empresa.', 'Have another question? Let’s talk directly about your company.')}
                                    </p>
                                    <div className="actions rise" style={d(4)}>
                                        <StudioWa className="btn btn--ghost">{t('Escríbenos por WhatsApp', 'Message us on WhatsApp')} <Arrow /></StudioWa>
                                    </div>
                                </div>
                                <div className="tb-faq__list rise" style={d(4)}>
                                    {faqApps(lang).map((f) => (
                                        <details key={f.q}>
                                            <summary>{f.q}<Chevron /></summary>
                                            <p>{f.a}</p>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* ---------- Cierre ---------- */}
                        <section className="tb-sec tb-end" data-reveal aria-labelledby="cierre-apps">
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>{t('TU APP YA TIENE NOMBRE', 'YOUR APP ALREADY HAS A NAME')}</p>
                                <h2 className="title title--xl" id="cierre-apps">
                                    <span className="ln"><span>{t('Solo falta', 'All that’s left is')}</span></span>
                                    <span className="ln"><span><em>{t('ponerla a vender.', 'to get it selling.')}</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    {t('Cuéntanos de', 'Tell us about')} <StudioShown fallback={company} /> {t('y te mostramos cómo sería tu app.', 'and we’ll show you what your app would look like.')}
                                </p>
                                <div className="actions rise" style={d(4)}>
                                    <StudioWa className="btn btn--solid">{t('Hablemos de tu app', 'Let’s talk about your app')} <Arrow /></StudioWa>
                                    <Link className="btn btn--ghost" href={localePath('/agenda', lang)}>{t('Agendar reunión', 'Book a meeting')}</Link>
                                </div>
                            </div>
                        </section>

                    </div>
                </main>
            </AppStudioProvider>

            <CineRuntime />
        </div>
    );
}
