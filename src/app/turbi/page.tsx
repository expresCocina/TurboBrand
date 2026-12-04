import type { Metadata } from 'next';
import Image from 'next/image';
import CineRuntime from '@/components/cine/CineRuntime';
import TurbiRelief from '@/components/cine/TurbiRelief';
import { Arrow, Chevron } from '@/components/cine/icons';
import { d } from '@/components/cine/site';
import TurbiCultures from '@/components/cine/turbi/TurbiCultures';
import TurbiObjections from '@/components/cine/turbi/TurbiObjections';
import TurbiProposal from '@/components/cine/turbi/TurbiProposal';
import {
    A_MEDIDA, CAPAS, CHAT, CRM_PUNTOS, FAQ, FRANJA, INC_PUNTOS, MODULOS, PASOS_IMPL, PUNTOS, REFERENTES,
    TURBI_DEMO, TURBI_EMAIL, TURBI_PHONE, WA_DEMO, WA_PREGUNTA, turbiWa,
} from '@/components/cine/turbi/data';
import '@/components/cine/film.css';
import '@/components/cine/cine.css';
import '@/components/cine/turbi/turbi.css';

/*
 * Turbi: el CRM + agente de IA de Turbo Brand.
 * Misma tipografía, color y botones que el resto del sitio; de fondo, Medellín de noche con la
 * misma profundidad que la portada, y Turbi en relieve. Textos de la landing turbi.turbobrand.co.
 */

export const metadata: Metadata = {
    title: 'Turbi | CRM + Agente de IA para ventas',
    description: 'Conoce a Turbi. Tu agente comercial 24/7 con enfoque INC y un CRM completo. Menos conversaciones perdidas. Más oportunidades para tu negocio.',
    alternates: { canonical: '/turbi' },
    openGraph: {
        title: 'Turbi by Turbo Brand | CRM + Agente de IA para ventas',
        description: 'No es un chatbot. Es un agente IA para cerrar ventas. Chatcenter + Agente IA y CRM completo, hechos a la medida de tu negocio.',
        url: 'https://turbobrandcol.com/turbi',
        siteName: 'Turbo Brand',
        locale: 'es_CO',
        type: 'website',
        images: [{ url: '/turbi/turbi-original.webp', width: 1000, height: 1333, alt: 'Turbi, el agente de IA de Turbo Brand' }],
    },
};

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function TurbiPage() {
    return (
        <div className="cine">
            {/* Fondo: Medellín de noche, con la misma profundidad que la portada. */}
            <div className="film" aria-hidden="true">
                <div
                    className="shot shot--tb"
                    data-src="/cine/turbi-bg.webp"
                    data-src-m="/cine/turbi-bg-m.webp"
                    data-depth="/cine/turbi-bg-depth.webp"
                    data-kind="std"
                    data-scrim="deep"
                    data-pos="40 62"
                    style={{ '--pos': '40% 62%' } as React.CSSProperties}
                />
                <canvas className="film__gl" />
                <div className="scrim scrim--deep" />
                <div className="film__grain" />
                <div className="film__vignette" />
            </div>

            <main className="cine-main tb" id="contenido">

                {/* ---------- Portada ---------- */}
                <section className="scene scene--hero tb-hero">
                    <div className="wrap scene__in tb-hero__in">
                        <div className="col">
                            <p className="eyebrow rise" style={d(0)}>EL FUTURO DE TUS VENTAS YA ESTÁ AQUÍ</p>
                            <h1 className="title title--xl">
                                <span className="ln"><span>No es un chatbot.</span></span>
                                <span className="ln"><span>Es un agente IA</span></span>
                                <span className="ln"><span>para <em>cerrar ventas.</em></span></span>
                            </h1>
                            <p className="lede rise" style={d(4)}>
                                Conoce a <strong>Turbi</strong>. Tu agente comercial 24/7 con enfoque INC y un CRM completo.
                                Menos conversaciones perdidas. Más oportunidades para tu negocio.
                            </p>
                            <div className="actions rise" style={d(5)}>
                                <a className="btn btn--solid" href={TURBI_DEMO} {...ext}>Ver demo interactiva <Arrow /></a>
                                <a className="btn btn--ghost" href={WA_DEMO} {...ext}>Quiero mi agente a la medida</a>
                            </div>
                            <ul className="tb-chips rise" style={d(6)}>
                                <li>Tecnología propia</li>
                                <li>Hecho para tu negocio</li>
                                <li>ADN colombiano</li>
                            </ul>
                        </div>

                        <div className="tb-stage">
                            <TurbiRelief
                                src="/turbi/turbi-original.webp"
                                depth="/turbi/turbi-original-depth.webp?v=2"
                                alt="Turbi principal de Turbo Brand con hoodie magenta, ojos verdes, audífonos y tablet holográfica"
                                width={1000}
                                height={1333}
                                priority
                            />
                            <p className="tb-float tb-float--a"><b>Chatcenter + IA</b>Un equipo. Un solo lugar.</p>
                            <p className="tb-float tb-float--b"><b>De conversación a oportunidad</b>Turbi conecta el siguiente paso</p>
                            <p className="tb-float tb-float--c"><b>Hola, soy Turbi.</b>TU NUEVO ALIADO COMERCIAL</p>
                        </div>
                    </div>
                </section>

                <div className="tb-body">

                    {/* ---------- Franja ---------- */}
                    <div className="tb-strip">
                        <ul className="wrap" aria-label="Lo que incluye Turbi">
                            {FRANJA.map((f) => <li key={f}>{f}</li>)}
                        </ul>
                    </div>

                    {/* ---------- Soluciones ---------- */}
                    <section className="tb-sec" id="soluciones" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>UN ECOSISTEMA. DOS SUPERPODERES.</p>
                            <h2 className="title">
                                <span className="ln"><span>Conversa mejor.</span></span>
                                <span className="ln"><span><em>Gestiona todo.</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                No necesitas más herramientas desconectadas.
                                Necesitas que tu atención y tu operación comercial trabajen como un solo equipo.
                            </p>
                            <div className="tb-duo rise" style={d(4)}>
                                <a className="tb-card" href="#turbi">
                                    <span className="tag">01 / CONVERSACIONES</span>
                                    <div className="tb-mini tb-mini--chat">
                                        <p className="tb-mini__status">TURBI ESTÁ EN LÍNEA</p>
                                        <p className="tb-bub">Hola, ¿me pueden ayudar con una cotización?</p>
                                        <p className="tb-bub tb-bub--turbi">¡Claro! Cuéntame qué necesitas.</p>
                                        <p className="tb-bub tb-bub--turbi">Encontremos la mejor opción para ti.</p>
                                        <p className="tb-mini__pill">Prospecto calificado <b>MQL</b></p>
                                    </div>
                                    <h3>Chatcenter + Agente IA</h3>
                                    <p>Atiende, califica y acompaña a tus prospectos. Turbi conversa; tu equipo mantiene el control.</p>
                                    <span className="tb-card__go">Quiero vender con Turbi <Arrow className="" /></span>
                                </a>
                                <a className="tb-card" href="#crm">
                                    <span className="tag">02 / OPERACIÓN COMERCIAL</span>
                                    <div className="tb-mini tb-mini--pipe">
                                        <div><span>NUEVOS LEADS</span><i>AC</i><i>JM</i></div>
                                        <div><span>EN NEGOCIACIÓN</span><i>LM</i><i>DV</i></div>
                                        <div><span>GANADOS</span><i className="is-won">✓</i></div>
                                        <p className="tb-mini__pill">Tu proceso, conectado</p>
                                    </div>
                                    <h3>CRM completo</h3>
                                    <p>Del primer contacto al cierre. Leads, pipeline, agenda, catálogo y marketing en una sola plataforma.</p>
                                    <span className="tb-card__go">Quiero organizar mi negocio <Arrow className="" /></span>
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* ---------- Chatcenter + IA ---------- */}
                    <section className="tb-sec" id="turbi" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>01 — CHATCENTER + INTELIGENCIA ARTIFICIAL</p>
                            <h2 className="title">
                                <span className="ln"><span>Que tu próxima venta</span></span>
                                <span className="ln"><span>no se quede <em>en «visto».</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                Un centro de conversaciones. Un agente que entiende el contexto.
                                Un equipo humano que toma el control cuando importa.
                            </p>
                            <div className="tb-split">
                                <ol className="tb-points rise" style={d(4)}>
                                    {PUNTOS.map((p) => (
                                        <li key={p.n}>
                                            <span>{p.n}</span>
                                            <div>
                                                <h3>{p.title}</h3>
                                                <p>{p.text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                                <div className="tb-chat rise">
                                    <div className="tb-chat__in">
                                        <div className="tb-chat__head">
                                            <Image src="/turbi/turbi-original.webp" alt="" width={96} height={128} sizes="48px" />
                                            <p><b>Turbi</b>Agente comercial · Ejemplo de conversación</p>
                                        </div>
                                        <p className="tb-label">ASÍ PODRÍA VERSE TU PRÓXIMA OPORTUNIDAD</p>
                                        {CHAT.map((m, i) => (
                                            <p key={i} className={`tb-bub${m.from === 'turbi' ? ' tb-bub--turbi' : ''}`}>{m.text}</p>
                                        ))}
                                        <p className="tb-chat__found">
                                            <span>Turbi detecta una necesidad</span>
                                            Atención en equipo + seguimiento de leads <b>SQL</b>
                                        </p>
                                        <a className="btn btn--solid btn--sm" href={TURBI_DEMO} {...ext}>Ahora prueba tu propia conversación <Arrow /></a>
                                    </div>
                                </div>
                            </div>
                            <dl className="tb-facts rise" style={d(5)}>
                                <div><dt>atención configurada para tu negocio</dt><dd>24/7</dd></div>
                                <div><dt>Respuesta objetivo</dt><dd>&lt;15 s*</dd></div>
                                <div><dt>Buenas prácticas de WhatsApp</dt><dd>API oficial</dd></div>
                            </dl>
                            <p className="tb-fine rise" style={d(6)}>
                                *Objetivo de respuesta sujeto a integración, disponibilidad y carga. La configuración de contactos reduce riesgos; no garantiza ausencia de bloqueos.
                            </p>
                        </div>
                    </section>

                    {/* ---------- CRM ---------- */}
                    <section className="tb-sec" id="crm" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>02 — TU OPERACIÓN, SIN PUNTOS CIEGOS</p>
                            <h2 className="title">
                                <span className="ln"><span>No más leads sueltos.</span></span>
                                <span className="ln"><span>Un CRM <em>de verdad.</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                Todo lo que tu equipo necesita para gestionar relaciones, avanzar oportunidades y tomar decisiones.
                            </p>
                            <div className="actions rise" style={d(4)}>
                                <a className="btn btn--ghost" href={`${TURBI_DEMO}#crm`} {...ext}>Explora la plataforma <Arrow /></a>
                            </div>

                            <div className="tb-screen rise">
                                <figure>
                                    <div className="tb-screen__frame">
                                        <div className="tb-screen__bar"><i /><i /><i /><span>turbi / tu espacio comercial</span></div>
                                        <Image
                                            src="/turbi/chatcenter.webp"
                                            alt="Interfaz de referencia anonimizada del Chatcenter de Turbo Brand"
                                            width={1600}
                                            height={686}
                                            sizes="(max-width: 900px) 100vw, 1200px"
                                        />
                                    </div>
                                    <figcaption className="tb-fine">
                                        Captura aportada por Turbo Brand, anonimizada para esta presentación pública.
                                    </figcaption>
                                </figure>
                            </div>

                            <p className="tb-label rise" style={d(5)}>EXPLORA LOS MÓDULOS</p>
                            <ul className="tb-mods rise" style={d(5)}>
                                {MODULOS.map(([name, sub]) => <li key={name}><b>{name}</b>{sub}</li>)}
                            </ul>
                            <ul className="tb-quad rise" style={d(6)}>
                                {CRM_PUNTOS.map((p) => (
                                    <li key={p.title}>
                                        <h3>{p.title}</h3>
                                        <p>{p.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* ---------- Culturas ---------- */}
                    <section className="tb-sec" id="culturas" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>CULTURAS / VOZ DE TURBI</p>
                            <h2 className="title">
                                <span className="ln"><span>Un país. Muchas formas</span></span>
                                <span className="ln"><span>de <em>conectar.</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                El mismo conocimiento comercial puede sonar distinto cuando reconoce la cercanía, el ritmo y las palabras de cada región.
                            </p>
                            <div className="rise" style={d(4)}>
                                <TurbiCultures />
                            </div>
                        </div>
                    </section>

                    {/* ---------- INC ---------- */}
                    <section className="tb-sec" id="inc" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>EL DIFERENCIAL TURBI / INC</p>
                            <h2 className="title">
                                <span className="ln"><span>No fue pensado para chatear.</span></span>
                                <span className="ln"><span>Fue pensado <em>para avanzar.</em></span></span>
                            </h2>
                            <div className="tb-inc rise" style={d(3)}>
                                <div className="tb-inc__mark">
                                    <b>INC</b>
                                    <span>by TURBO BRAND</span>
                                </div>
                                <div>
                                    <h3>INGENIERÍA NEUROLINGÜÍSTICA CONVERSACIONAL</h3>
                                    <p>
                                        Así llamamos a nuestro enfoque de configuración comercial: conocimiento de tu negocio,
                                        patrones de lenguaje y una ruta de conversación orientada al siguiente paso.
                                    </p>
                                    <blockquote>
                                        “No instalamos un bot de respuestas vacías. Diseñamos conversaciones que escuchan,
                                        entienden las objeciones y presentan una solución relevante.{' '}
                                        <strong>No es responder por responder. Es acompañar una decisión de compra.</strong>”
                                    </blockquote>
                                </div>
                            </div>
                            <ol className="tb-three rise" style={d(4)}>
                                {INC_PUNTOS.map((p) => (
                                    <li key={p.n}>
                                        <span className="tag">{p.n}</span>
                                        <h3>{p.title}</h3>
                                        <p>{p.text}</p>
                                    </li>
                                ))}
                            </ol>
                            <p className="fact rise" style={d(5)}>
                                <b>INSPIRACIÓN PARA EL DISEÑO COMERCIAL · SPIN · Sandler · PNL comercial</b>
                                Preguntas de diagnóstico, acuerdos claros y lenguaje de valor. La urgencia solo se comunica cuando es real y verificable.
                            </p>
                        </div>
                    </section>

                    <section className="tb-sec tb-sec--tight" data-reveal aria-labelledby="laboratorio">
                        <div className="wrap">
                            <div className="tb-panel">
                                <p className="eyebrow rise" style={d(0)}>LABORATORIO DE CONVERSACIONES · EJEMPLO</p>
                                <h2 className="title title--long" id="laboratorio">
                                    <span className="ln"><span>Una objeción.</span></span>
                                    <span className="ln"><span>Una mejor <em>conversación.</em></span></span>
                                </h2>
                                <div className="rise" style={d(3)}>
                                    <TurbiObjections />
                                </div>
                                <div className="actions rise" style={d(4)}>
                                    <a className="btn btn--ghost" href={`${TURBI_DEMO}#inc`} {...ext}>Pon a prueba una objeción en el chat IA <Arrow /></a>
                                </div>
                            </div>

                            <p className="tb-label rise" style={d(5)}>UN ENFOQUE. TRES CAPAS DE DISEÑO.</p>
                            <ul className="tb-three rise" style={d(5)}>
                                {CAPAS.map((c) => (
                                    <li key={c.title[0]}>
                                        <h3 className="tb-caps">{c.title[0]}<br />{c.title[1]}</h3>
                                        <p>{c.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="tb-fine rise" style={d(6)}>
                                INC y las capas descritas son denominaciones comerciales de este enfoque, no disciplinas científicas ni garantías de conversión.
                                Los ejemplos son ilustrativos; el comportamiento real depende del conocimiento, las reglas y las integraciones configuradas.
                            </p>
                        </div>
                    </section>

                    {/* ---------- Metodología ---------- */}
                    <section className="tb-sec" id="metodologia" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>EL PODER NO ESTÁ SOLO EN RESPONDER</p>
                            <h2 className="title">
                                <span className="ln"><span>Una conversación</span></span>
                                <span className="ln"><span>con <em>intención.</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                PNL comercial y metodologías de venta como inspiración para escuchar,
                                entender objeciones y proponer el siguiente paso. No para presionar.
                            </p>
                            <ul className="tb-refs rise" style={d(4)}>
                                {REFERENTES.map((r) => (
                                    <li key={r.name}>
                                        <span className="tag">{r.tag}</span>
                                        <h3>{r.name}</h3>
                                        <p>{r.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="tb-fine rise" style={d(5)}>
                                Referentes citados como inspiración comercial, sin afiliación ni aval.
                                Las metodologías no implican garantía de ventas ni eficacia científica de la PNL.
                            </p>
                        </div>
                    </section>

                    {/* ---------- A la medida ---------- */}
                    <section className="tb-sec" data-reveal aria-labelledby="a-medida">
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>TECNOLOGÍA PROPIA. POSIBILIDADES REALES.</p>
                            <h2 className="title" id="a-medida">
                                <span className="ln"><span>No te adaptes al software.</span></span>
                                <span className="ln"><span>Hagamos que <em>se adapte a ti.</em></span></span>
                            </h2>
                            <div className="actions rise" style={d(3)}>
                                <a className="btn btn--solid" href={turbiWa('Hola, Turbo Brand. Quiero hablar de mi proyecto con Turbi + CRM.')} {...ext}>
                                    Hablemos de tu proyecto <Arrow />
                                </a>
                            </div>
                            <ul className="tb-three rise" style={d(4)}>
                                {A_MEDIDA.map((a) => (
                                    <li key={a.title}>
                                        <h3>{a.title}</h3>
                                        <p>{a.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="tb-fine rise" style={d(5)}>
                                Derechos de uso, propiedad de desarrollos y servicios incluidos se establecen por contrato.
                            </p>
                        </div>
                    </section>

                    {/* ---------- Propuesta ---------- */}
                    <section className="tb-sec" id="demo" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>LA SOLUCIÓN CORRECTA NO ES UNA TALLA ÚNICA</p>
                            <h2 className="title">
                                <span className="ln"><span>Tu negocio marca el ritmo.</span></span>
                                <span className="ln"><span><em>Nosotros ponemos el turbo.</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>Elige por dónde empezar. Diseñamos el alcance y la propuesta contigo.</p>
                            <div className="rise" style={d(4)}>
                                <TurbiProposal />
                            </div>
                            <ol className="tb-impl rise" style={d(5)}>
                                {PASOS_IMPL.map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, '0')}</b>{p}</li>)}
                            </ol>
                        </div>
                    </section>

                    {/* ---------- Preguntas ---------- */}
                    <section className="tb-sec" id="preguntas" data-reveal>
                        <div className="wrap tb-faq">
                            <div>
                                <p className="eyebrow rise" style={d(0)}>SIN LETRA PEQUEÑA. SIN TECNICISMOS.</p>
                                <h2 className="title title--long">
                                    <span className="ln"><span>Buenas preguntas.</span></span>
                                    <span className="ln"><span><em>Respuestas claras.</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    ¿Tienes una pregunta diferente? Hablemos directamente de tu negocio.
                                </p>
                                <div className="actions rise" style={d(4)}>
                                    <a className="btn btn--ghost" href={WA_PREGUNTA} {...ext}>Escríbenos por WhatsApp <Arrow /></a>
                                </div>
                            </div>
                            <div className="tb-faq__list rise" style={d(4)}>
                                {FAQ.map((f) => (
                                    <details key={f.q}>
                                        <summary>{f.q}<Chevron /></summary>
                                        <p>{f.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ---------- Cierre ---------- */}
                    <section className="tb-sec tb-end" data-reveal aria-labelledby="cierre-turbi">
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>MENOS FRICCIÓN. MÁS DIRECCIÓN.</p>
                            <h2 className="title title--xl" id="cierre-turbi">
                                <span className="ln"><span>Lleva tu marca</span></span>
                                <span className="ln"><span>al <em>siguiente nivel.</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>Tu próximo aliado comercial tiene nombre. <strong>Turbi.</strong></p>
                            <div className="actions rise" style={d(4)}>
                                <a className="btn btn--solid" href={WA_DEMO} {...ext}>Agendar demo con Turbi <Arrow /></a>
                                <a className="btn btn--ghost" href={WA_DEMO} {...ext}>Hablemos por WhatsApp</a>
                            </div>
                            <p className="tb-contact rise" style={d(5)}>
                                <a className="link" href={`mailto:${TURBI_EMAIL}`}>{TURBI_EMAIL}</a>
                                <a className="link" href={WA_DEMO} {...ext}>{TURBI_PHONE}</a>
                            </p>
                        </div>
                    </section>

                </div>
            </main>

            <CineRuntime />
        </div>
    );
}
