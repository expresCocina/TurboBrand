import type { Metadata } from 'next';
import Link from 'next/link';
import CineRuntime from '@/components/cine/CineRuntime';
import { Arrow, Chevron } from '@/components/cine/icons';
import { d } from '@/components/cine/site';
import AppHeroShot from '@/components/cine/apps/AppHeroShot';
import AppStory from '@/components/cine/apps/AppStory';
import { AppStudioProvider, StudioColor, StudioKind, StudioName, StudioShown, StudioWa } from '@/components/cine/apps/AppStudio';
import DemoPhone from '@/components/cine/apps/MiniApp';
import { CON_APP, FAQ_APPS, FUNCIONES, PROCESO, SECTORES, SIN_APP } from '@/components/cine/apps/data';
import '@/components/cine/cine.css';
import '@/components/cine/turbi/turbi.css';
import '@/components/cine/apps/apps.css';

/*
 * Apps para empresas (iPhone y Android).
 * La página arma la app del visitante delante de él: escribe el nombre de su empresa y lo ve en el
 * celular de la foto, la usa más abajo y el botón de WhatsApp sale con esa app ya descrita.
 * Misma tipografía, color y botones que /turbi (cine.css y turbi.css).
 */

export const metadata: Metadata = {
    title: 'Apps para empresas: iPhone y Android',
    description: 'Diseñamos y desarrollamos apps a la medida para empresas: pedidos, pagos, agendamiento y notificaciones que traen al cliente de vuelta. Escribe el nombre de tu empresa y mírala funcionar.',
    alternates: { canonical: '/apps' },
    openGraph: {
        title: 'Apps para empresas: iPhone y Android | Turbo Brand',
        description: 'No es tener una app. Es tener un canal de ventas que es tuyo. Mira cómo se vería la de tu empresa.',
        url: 'https://turbobrandcol.com/apps',
        siteName: 'Turbo Brand',
        locale: 'es_CO',
        type: 'website',
        images: [{ url: '/apps/og.jpg', width: 1200, height: 630, alt: 'El personaje de Turbo Brand muestra un celular frente a Medellín de noche' }],
    },
};

export default function AppsPage() {
    return (
        <div className="cine">
            <AppStudioProvider>
                <main className="cine-main tb ap" id="contenido">

                    {/* ---------- Portada ---------- */}
                    <section className="scene scene--hero ap-hero">
                        <div className="wrap scene__in">
                            <div className="col">
                                <p className="eyebrow">APPS PARA EMPRESAS · IPHONE Y ANDROID</p>
                                <h1 className="title title--xl">
                                    <span className="ln"><span>No es tener una app.</span></span>
                                    <span className="ln"><span>Es tener un canal de</span></span>
                                    <span className="ln"><span>ventas <em>que es tuyo.</em></span></span>
                                </h1>
                                <p className="lede">
                                    Diseñamos y desarrollamos la app de tu empresa, a la medida: pedidos, pagos, agendamiento
                                    y notificaciones que traen al cliente de vuelta. <strong>Escribe el nombre de tu empresa y mírala en el celular.</strong>
                                </p>
                                <AppHeroShot />
                                <StudioName />
                                <div className="actions">
                                    <StudioWa className="btn btn--solid">Hablemos de tu app <Arrow /></StudioWa>
                                    <a className="btn btn--ghost" href="#tu-app">Ver la app</a>
                                </div>
                                <ul className="tb-chips">
                                    <li>iPhone y Android</li>
                                    <li>A la medida</li>
                                    <li>Conectada a tus sistemas</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <div className="tb-body">

                        <div className="tb-strip">
                            <ul className="wrap" aria-label="Sectores para los que desarrollamos apps">
                                {SECTORES.map((s) => <li key={s}>{s}</li>)}
                            </ul>
                        </div>

                        {/* ---------- La app, en uso ---------- */}
                        <section className="tb-sec" id="tu-app" data-reveal>
                            <div className="wrap ap-demo">
                                <div className="ap-demo__copy">
                                    <p className="eyebrow rise" style={d(0)}>ASÍ SE VERÍA LA TUYA</p>
                                    <h2 className="title">
                                        <span className="ln"><span>Tócala.</span></span>
                                        <span className="ln"><span><em>Ya tiene tu nombre.</em></span></span>
                                    </h2>
                                    <p className="lede rise" style={d(3)}>
                                        Elige tu sector y el color de tu marca. Lo que ves en el celular funciona:
                                        compra, paga o agenda, y mira lo que recibe tu cliente.
                                    </p>
                                    <div className="ap-controls rise" style={d(4)}>
                                        <StudioName />
                                        <StudioKind />
                                        <StudioColor />
                                        <div className="actions">
                                            <StudioWa className="btn btn--solid">Quiero esta app para mi empresa <Arrow /></StudioWa>
                                        </div>
                                    </div>
                                </div>
                                <div className="ap-demo__phone rise" style={d(3)}>
                                    <DemoPhone />
                                    <p className="tb-fine">
                                        Pantallas de muestra con datos ilustrativos.
                                        El diseño y el alcance de tu app se definen con tu equipo.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* ---------- Recorrido de una venta ---------- */}
                        <section className="tb-sec" id="ventas" data-reveal>
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>POR QUÉ VENDE</p>
                                <h2 className="title">
                                    <span className="ln"><span>De la primera compra</span></span>
                                    <span className="ln"><span>a la que <em>se repite.</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    Esto es lo que pasa en el celular de tu cliente desde que instala la app
                                    de <StudioShown fallback="tu empresa" />.
                                </p>
                                <AppStory />
                                <p className="tb-fine">
                                    Las notificaciones llegan a quienes las tienen activadas en su celular. Pantallas y cifras ilustrativas.
                                </p>
                            </div>
                        </section>

                        {/* ---------- Pauta + app ---------- */}
                        <section className="tb-sec" data-reveal aria-labelledby="pauta-app">
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>DONDE ENCAJA CON TU PAUTA</p>
                                <h2 className="title" id="pauta-app">
                                    <span className="ln"><span>La pauta trae al cliente.</span></span>
                                    <span className="ln"><span><em>La app hace que vuelva.</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    No reemplaza tus redes ni tus campañas: les saca más provecho.
                                    Lo que pagaste por conseguir un cliente rinde más cuando ese cliente regresa.
                                </p>
                                <div className="ap-vs rise" style={d(4)}>
                                    <div className="ap-vs__no">
                                        <h3>Solo con redes y pauta</h3>
                                        <ul>{SIN_APP.map((t) => <li key={t}>{t}</li>)}</ul>
                                    </div>
                                    <div className="ap-vs__yes">
                                        <h3>Con tu app</h3>
                                        <ul>{CON_APP.map((t) => <li key={t}>{t}</li>)}</ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ---------- Funciones y proceso ---------- */}
                        <section className="tb-sec" data-reveal aria-labelledby="funciones">
                            <div className="wrap">
                                <p className="eyebrow rise" style={d(0)}>HECHA PARA TU OPERACIÓN</p>
                                <h2 className="title" id="funciones">
                                    <span className="ln"><span>Lo que tu app</span></span>
                                    <span className="ln"><span><em>puede hacer por ti.</em></span></span>
                                </h2>
                                <ul className="tb-three ap-six rise" style={d(3)}>
                                    {FUNCIONES.map((f) => (
                                        <li key={f.title}>
                                            <h3>{f.title}</h3>
                                            <p>{f.text}</p>
                                        </li>
                                    ))}
                                </ul>
                                <p className="tb-label rise" style={d(4)}>CÓMO LA HACEMOS</p>
                                <ol className="tb-impl rise" style={d(4)}>
                                    {PROCESO.map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, '0')}</b>{p}</li>)}
                                </ol>
                                <p className="tb-fine rise" style={d(5)}>
                                    Las funciones, las integraciones, los derechos de uso y la propiedad del desarrollo se definen según el alcance y quedan establecidos por contrato.
                                </p>
                            </div>
                        </section>

                        {/* ---------- Preguntas ---------- */}
                        <section className="tb-sec" id="preguntas" data-reveal>
                            <div className="wrap tb-faq">
                                <div>
                                    <p className="eyebrow rise" style={d(0)}>ANTES DE EMPEZAR</p>
                                    <h2 className="title title--long">
                                        <span className="ln"><span>Lo que casi todos</span></span>
                                        <span className="ln"><span><em>nos preguntan.</em></span></span>
                                    </h2>
                                    <p className="lede rise" style={d(3)}>
                                        ¿Tienes otra pregunta? Hablemos directamente de tu empresa.
                                    </p>
                                    <div className="actions rise" style={d(4)}>
                                        <StudioWa className="btn btn--ghost">Escríbenos por WhatsApp <Arrow /></StudioWa>
                                    </div>
                                </div>
                                <div className="tb-faq__list rise" style={d(4)}>
                                    {FAQ_APPS.map((f) => (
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
                                <p className="eyebrow rise" style={d(0)}>TU APP YA TIENE NOMBRE</p>
                                <h2 className="title title--xl" id="cierre-apps">
                                    <span className="ln"><span>Solo falta</span></span>
                                    <span className="ln"><span><em>ponerla a vender.</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    Cuéntanos de <StudioShown fallback="tu empresa" /> y te mostramos cómo sería tu app.
                                </p>
                                <div className="actions rise" style={d(4)}>
                                    <StudioWa className="btn btn--solid">Hablemos de tu app <Arrow /></StudioWa>
                                    <Link className="btn btn--ghost" href="/agenda">Agendar reunión</Link>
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
