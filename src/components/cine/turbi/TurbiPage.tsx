import Image from 'next/image';
import CineRuntime from '@/components/cine/CineRuntime';
import TurbiRelief from '@/components/cine/TurbiRelief';
import { Arrow, Chevron } from '@/components/cine/icons';
import { d } from '@/components/cine/site';
import TurbiLanguages from '@/components/cine/turbi/TurbiLanguages';
import TurbiObjections from '@/components/cine/turbi/TurbiObjections';
import TurbiProposal from '@/components/cine/turbi/TurbiProposal';
import { TURBI_DEMO, TURBI_EMAIL, TURBI_PHONE, turbiContent, turbiWa } from '@/components/cine/turbi/data';
import { tr, type Lang } from '@/lib/i18n';
import '@/components/cine/film.css';
import '@/components/cine/cine.css';
import '@/components/cine/turbi/turbi.css';

/*
 * Turbi: el CRM + agente de IA de Turbo Brand.
 * Misma tipografía, color y botones que el resto del sitio; de fondo, Medellín de noche con la
 * misma profundidad que la portada, y Turbi en relieve. Textos de la landing turbi.turbobrand.co.
 *
 * Una sola página para los dos idiomas: la usan (es)/turbi/page.tsx y (en)/en/turbi/page.tsx.
 * El español es el texto original; el inglés va al lado en cada t(es, en) y en data.ts.
 */

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function TurbiPage({ lang }: { lang: Lang }) {
    const t = tr(lang);
    const c = turbiContent(lang);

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
                            <p className="eyebrow rise" style={d(0)}>{t('EL FUTURO DE TUS VENTAS YA ESTÁ AQUÍ', 'THE FUTURE OF YOUR SALES IS HERE')}</p>
                            <h1 className="title title--xl">
                                <span className="ln"><span>{t('No es un chatbot.', 'It’s not a chatbot.')}</span></span>
                                <span className="ln"><span>{t('Es un agente IA', 'It’s an AI agent')}</span></span>
                                <span className="ln"><span>{t(<>para <em>cerrar ventas.</em></>, <>built to <em>close sales.</em></>)}</span></span>
                            </h1>
                            <p className="lede rise" style={d(4)}>
                                {t(
                                    <>
                                        Conoce a <strong>Turbi</strong>. Tu agente comercial 24/7 con enfoque INC y un CRM completo.
                                        Menos conversaciones perdidas. Más oportunidades para tu negocio.
                                    </>,
                                    <>
                                        Meet <strong>Turbi</strong>. Your 24/7 sales agent with the INC method and a full CRM.
                                        Fewer lost conversations. More opportunities for your business.
                                    </>,
                                )}
                            </p>
                            <div className="actions rise" style={d(5)}>
                                <a className="btn btn--solid" href={TURBI_DEMO} {...ext}>{t('Ver demo interactiva', 'Try the interactive demo')} <Arrow /></a>
                                <a className="btn btn--ghost" href={c.waDemo} {...ext}>{t('Quiero mi agente a la medida', 'I want a custom agent')}</a>
                            </div>
                            <ul className="tb-chips rise" style={d(6)}>
                                <li>{t('Tecnología propia', 'Proprietary technology')}</li>
                                <li>{t('Hecho para tu negocio', 'Built for your business')}</li>
                                <li style={{ whiteSpace: 'nowrap' }}>Español · English · Português</li>
                            </ul>
                        </div>

                        <div className="tb-stage">
                            <TurbiRelief
                                src="/turbi/turbi-original.webp"
                                depth="/turbi/turbi-original-depth.webp?v=2"
                                alt={t(
                                    'Turbi principal de Turbo Brand con hoodie magenta, ojos verdes, audífonos y tablet holográfica',
                                    'Turbo Brand’s main Turbi in a magenta hoodie, with green eyes, a headset and a holographic tablet',
                                )}
                                width={1000}
                                height={1333}
                                priority
                            />
                            <p className="tb-float tb-float--a"><b>{t('Chatcenter + IA', 'Chatcenter + AI')}</b>{t('Un equipo. Un solo lugar.', 'One team. One place.')}</p>
                            <p className="tb-float tb-float--b"><b>{t('De conversación a oportunidad', 'From conversation to opportunity')}</b>{t('Turbi conecta el siguiente paso', 'Turbi connects the next step')}</p>
                            <p className="tb-float tb-float--c"><b>{t('Hola, soy Turbi.', 'Hi, I’m Turbi.')}</b>{t('TU NUEVO ALIADO COMERCIAL', 'YOUR NEW SALES ALLY')}</p>
                        </div>
                    </div>
                </section>

                <div className="tb-body">

                    {/* ---------- Franja ---------- */}
                    <div className="tb-strip">
                        <ul className="wrap" aria-label={t('Lo que incluye Turbi', 'What Turbi includes')}>
                            {c.franja.map((f) => <li key={f}>{f}</li>)}
                        </ul>
                    </div>

                    {/* ---------- Soluciones ---------- */}
                    <section className="tb-sec" id="soluciones" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('UN ECOSISTEMA. DOS SUPERPODERES.', 'ONE ECOSYSTEM. TWO SUPERPOWERS.')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('Conversa mejor.', 'Talk better.')}</span></span>
                                <span className="ln"><span><em>{t('Gestiona todo.', 'Manage it all.')}</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                {t(
                                    <>
                                        No necesitas más herramientas desconectadas.
                                        Necesitas que tu atención y tu operación comercial trabajen como un solo equipo.
                                    </>,
                                    <>
                                        You do not need more disconnected tools.
                                        You need your customer service and your sales operation to work as one team.
                                    </>,
                                )}
                            </p>
                            <div className="tb-duo rise" style={d(4)}>
                                <a className="tb-card" href="#turbi">
                                    <span className="tag">{t('01 / CONVERSACIONES', '01 / CONVERSATIONS')}</span>
                                    <div className="tb-mini tb-mini--chat">
                                        <p className="tb-mini__status">{t('TURBI ESTÁ EN LÍNEA', 'TURBI IS ONLINE')}</p>
                                        <p className="tb-bub">{t('Hola, ¿me pueden ayudar con una cotización?', 'Hi, can you help me with a quote?')}</p>
                                        <p className="tb-bub tb-bub--turbi">{t('¡Claro! Cuéntame qué necesitas.', 'Of course! Tell me what you need.')}</p>
                                        <p className="tb-bub tb-bub--turbi">{t('Encontremos la mejor opción para ti.', 'Let’s find the best option for you.')}</p>
                                        <p className="tb-mini__pill">{t('Prospecto calificado', 'Qualified prospect')} <b>MQL</b></p>
                                    </div>
                                    <h3>{t('Chatcenter + Agente IA', 'Chatcenter + AI Agent')}</h3>
                                    <p>{t(
                                        'Atiende, califica y acompaña a tus prospectos. Turbi conversa; tu equipo mantiene el control.',
                                        'Engage, qualify and guide your prospects. Turbi does the talking; your team stays in control.',
                                    )}</p>
                                    <span className="tb-card__go">{t('Quiero vender con Turbi', 'I want to sell with Turbi')} <Arrow className="" /></span>
                                </a>
                                <a className="tb-card" href="#crm">
                                    <span className="tag">{t('02 / OPERACIÓN COMERCIAL', '02 / SALES OPERATION')}</span>
                                    <div className="tb-mini tb-mini--pipe">
                                        <div><span>{t('NUEVOS LEADS', 'NEW LEADS')}</span><i>AC</i><i>JM</i></div>
                                        <div><span>{t('EN NEGOCIACIÓN', 'IN TALKS')}</span><i>LM</i><i>DV</i></div>
                                        <div><span>{t('GANADOS', 'WON')}</span><i className="is-won">✓</i></div>
                                        <p className="tb-mini__pill">{t('Tu proceso, conectado', 'Your process, connected')}</p>
                                    </div>
                                    <h3>{t('CRM completo', 'Full CRM')}</h3>
                                    <p>{t(
                                        'Del primer contacto al cierre. Leads, pipeline, agenda, catálogo y marketing en una sola plataforma.',
                                        'From first contact to close. Leads, pipeline, calendar, catalog and marketing on a single platform.',
                                    )}</p>
                                    <span className="tb-card__go">{t('Quiero organizar mi negocio', 'I want to organize my business')} <Arrow className="" /></span>
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* ---------- Chatcenter + IA ---------- */}
                    <section className="tb-sec" id="turbi" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('01 — CHATCENTER + INTELIGENCIA ARTIFICIAL', '01 — CHATCENTER + ARTIFICIAL INTELLIGENCE')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('Que tu próxima venta', 'Don’t let your next sale')}</span></span>
                                <span className="ln"><span>{t(<>no se quede <em>en «visto».</em></>, <>be left <em>on “read.”</em></>)}</span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                {t(
                                    <>
                                        Un centro de conversaciones. Un agente que entiende el contexto.
                                        Un equipo humano que toma el control cuando importa.
                                    </>,
                                    <>
                                        One conversation hub. An agent that understands context.
                                        A human team that takes over when it matters.
                                    </>,
                                )}
                            </p>
                            <div className="tb-split">
                                <ol className="tb-points rise" style={d(4)}>
                                    {c.puntos.map((p) => (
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
                                            <p><b>Turbi</b>{t('Agente comercial · Ejemplo de conversación', 'Sales agent · Sample conversation')}</p>
                                        </div>
                                        <p className="tb-label">{t('ASÍ PODRÍA VERSE TU PRÓXIMA OPORTUNIDAD', 'WHAT YOUR NEXT OPPORTUNITY COULD LOOK LIKE')}</p>
                                        {c.chat.map((m, i) => (
                                            <p key={i} className={`tb-bub${m.from === 'turbi' ? ' tb-bub--turbi' : ''}`}>{m.text}</p>
                                        ))}
                                        <p className="tb-chat__found">
                                            <span>{t('Turbi detecta una necesidad', 'Turbi detects a need')}</span>
                                            {t('Atención en equipo + seguimiento de leads', 'Team inbox + lead follow-up')} <b>SQL</b>
                                        </p>
                                        <a className="btn btn--solid btn--sm" href={TURBI_DEMO} {...ext}>{t('Ahora prueba tu propia conversación', 'Now try your own conversation')} <Arrow /></a>
                                    </div>
                                </div>
                            </div>
                            <dl className="tb-facts rise" style={d(5)}>
                                <div><dt>{t('atención configurada para tu negocio', 'support configured for your business')}</dt><dd>24/7</dd></div>
                                <div><dt>{t('Respuesta objetivo', 'Target response')}</dt><dd>&lt;15 s*</dd></div>
                                <div><dt>{t('Buenas prácticas de WhatsApp', 'WhatsApp best practices')}</dt><dd>{t('API oficial', 'Official API')}</dd></div>
                            </dl>
                            <p className="tb-fine rise" style={d(6)}>
                                {t(
                                    '*Objetivo de respuesta sujeto a integración, disponibilidad y carga. La configuración de contactos reduce riesgos; no garantiza ausencia de bloqueos.',
                                    '*Response target subject to integration, availability and load. Contact configuration reduces risk; it does not guarantee your number will never be banned.',
                                )}
                            </p>
                        </div>
                    </section>

                    {/* ---------- CRM ---------- */}
                    <section className="tb-sec" id="crm" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('02 — TU OPERACIÓN, SIN PUNTOS CIEGOS', '02 — YOUR OPERATION, NO BLIND SPOTS')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('No más leads sueltos.', 'No more scattered leads.')}</span></span>
                                <span className="ln"><span>{t(<>Un CRM <em>de verdad.</em></>, <>A <em>real CRM.</em></>)}</span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                {t(
                                    'Todo lo que tu equipo necesita para gestionar relaciones, avanzar oportunidades y tomar decisiones.',
                                    'Everything your team needs to manage relationships, move opportunities forward and make decisions.',
                                )}
                            </p>
                            <div className="actions rise" style={d(4)}>
                                <a className="btn btn--ghost" href={`${TURBI_DEMO}#crm`} {...ext}>{t('Explora la plataforma', 'Explore the platform')} <Arrow /></a>
                            </div>

                            <div className="tb-screen rise">
                                <figure>
                                    <div className="tb-screen__frame">
                                        <div className="tb-screen__bar"><i /><i /><i /><span>{t('turbi / tu espacio comercial', 'turbi / your sales workspace')}</span></div>
                                        <Image
                                            src="/turbi/chatcenter.webp"
                                            alt={t(
                                                'Interfaz de referencia anonimizada del Chatcenter de Turbo Brand',
                                                'Anonymized reference interface of the Turbo Brand Chatcenter',
                                            )}
                                            width={1600}
                                            height={686}
                                            sizes="(max-width: 900px) 100vw, 1200px"
                                        />
                                    </div>
                                    <figcaption className="tb-fine">
                                        {t(
                                            'Captura aportada por Turbo Brand, anonimizada para esta presentación pública.',
                                            'Screenshot provided by Turbo Brand, anonymized for this public presentation.',
                                        )}
                                    </figcaption>
                                </figure>
                            </div>

                            <p className="tb-label rise" style={d(5)}>{t('EXPLORA LOS MÓDULOS', 'EXPLORE THE MODULES')}</p>
                            <ul className="tb-mods rise" style={d(5)}>
                                {c.modulos.map(([name, sub]) => <li key={name}><b>{name}</b>{sub}</li>)}
                            </ul>
                            <ul className="tb-quad rise" style={d(6)}>
                                {c.crmPuntos.map((p) => (
                                    <li key={p.title}>
                                        <h3>{p.title}</h3>
                                        <p>{p.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* ---------- Idiomas ----------
                        Antes aquí iban las voces regionales (paisa, costeño, bogotano). Se quitaron del
                        sitio para que se vea internacional; se tratan en la reunión con cada cliente. */}
                    <section className="tb-sec" id="idiomas" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('IDIOMAS / VOZ DE TURBI', 'LANGUAGES / TURBI’S VOICE')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('Un agente.', 'One agent.')}</span></span>
                                <span className="ln"><span>{t(<>Tres <em>idiomas.</em></>, <>Three <em>languages.</em></>)}</span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                {t(
                                    'El mismo conocimiento comercial, en el idioma en que escribe tu cliente: español, inglés o portugués.',
                                    'The same sales knowledge, in the language your customer writes in: English, Spanish or Portuguese.',
                                )}
                            </p>
                            <div className="rise" style={d(4)}>
                                <TurbiLanguages />
                            </div>
                        </div>
                    </section>

                    {/* ---------- INC ---------- */}
                    <section className="tb-sec" id="inc" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('EL DIFERENCIAL TURBI / INC', 'THE TURBI DIFFERENCE / INC')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('No fue pensado para chatear.', 'It was not built to chat.')}</span></span>
                                <span className="ln"><span>{t(<>Fue pensado <em>para avanzar.</em></>, <>It was built <em>to move forward.</em></>)}</span></span>
                            </h2>
                            <div className="tb-inc rise" style={d(3)}>
                                <div className="tb-inc__mark">
                                    <b>INC</b>
                                    <span>by TURBO BRAND</span>
                                </div>
                                <div>
                                    <h3>{t('INGENIERÍA NEUROLINGÜÍSTICA CONVERSACIONAL', 'CONVERSATIONAL NEUROLINGUISTIC ENGINEERING')}</h3>
                                    <p>
                                        {t(
                                            <>
                                                Así llamamos a nuestro enfoque de configuración comercial: conocimiento de tu negocio,
                                                patrones de lenguaje y una ruta de conversación orientada al siguiente paso.
                                            </>,
                                            <>
                                                INC, from its initials in Spanish, is the name of our approach to sales configuration: knowledge of your business,
                                                language patterns and a conversation path oriented toward the next step.
                                            </>,
                                        )}
                                    </p>
                                    <blockquote>
                                        {t(
                                            <>
                                                “No instalamos un bot de respuestas vacías. Diseñamos conversaciones que escuchan,
                                                entienden las objeciones y presentan una solución relevante.{' '}
                                                <strong>No es responder por responder. Es acompañar una decisión de compra.</strong>”
                                            </>,
                                            <>
                                                “We do not install a bot that gives empty answers. We design conversations that listen,
                                                understand objections and present a relevant solution.{' '}
                                                <strong>It is not answering for the sake of answering. It is supporting a buying decision.</strong>”
                                            </>,
                                        )}
                                    </blockquote>
                                </div>
                            </div>
                            <ol className="tb-three rise" style={d(4)}>
                                {c.incPuntos.map((p) => (
                                    <li key={p.n}>
                                        <span className="tag">{p.n}</span>
                                        <h3>{p.title}</h3>
                                        <p>{p.text}</p>
                                    </li>
                                ))}
                            </ol>
                            <p className="fact rise" style={d(5)}>
                                <b>{t('INSPIRACIÓN PARA EL DISEÑO COMERCIAL · SPIN · Sandler · PNL comercial', 'INSPIRATION FOR THE SALES DESIGN · SPIN · Sandler · Neuro-linguistic programming')}</b>
                                {t(
                                    'Preguntas de diagnóstico, acuerdos claros y lenguaje de valor. La urgencia solo se comunica cuando es real y verificable.',
                                    'Diagnostic questions, clear agreements and the language of value. Urgency is only communicated when it is real and verifiable.',
                                )}
                            </p>
                        </div>
                    </section>

                    <section className="tb-sec tb-sec--tight" data-reveal aria-labelledby="laboratorio">
                        <div className="wrap">
                            <div className="tb-panel">
                                <p className="eyebrow rise" style={d(0)}>{t('LABORATORIO DE CONVERSACIONES · EJEMPLO', 'CONVERSATION LAB · EXAMPLE')}</p>
                                <h2 className="title title--long" id="laboratorio">
                                    <span className="ln"><span>{t('Una objeción.', 'One objection.')}</span></span>
                                    <span className="ln"><span>{t(<>Una mejor <em>conversación.</em></>, <>A better <em>conversation.</em></>)}</span></span>
                                </h2>
                                <div className="rise" style={d(3)}>
                                    <TurbiObjections />
                                </div>
                                <div className="actions rise" style={d(4)}>
                                    <a className="btn btn--ghost" href={`${TURBI_DEMO}#inc`} {...ext}>{t('Pon a prueba una objeción en el chat IA', 'Test an objection in the AI chat')} <Arrow /></a>
                                </div>
                            </div>

                            <p className="tb-label rise" style={d(5)}>{t('UN ENFOQUE. TRES CAPAS DE DISEÑO.', 'ONE APPROACH. THREE LAYERS OF DESIGN.')}</p>
                            <ul className="tb-three rise" style={d(5)}>
                                {c.capas.map((k) => (
                                    <li key={k.title[0]}>
                                        <h3 className="tb-caps">{k.title[0]}<br />{k.title[1]}</h3>
                                        <p>{k.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="tb-fine rise" style={d(6)}>
                                {t(
                                    <>
                                        INC y las capas descritas son denominaciones comerciales de este enfoque, no disciplinas científicas ni garantías de conversión.
                                        Los ejemplos son ilustrativos; el comportamiento real depende del conocimiento, las reglas y las integraciones configuradas.
                                    </>,
                                    <>
                                        INC and the layers described are commercial names for this approach, not scientific disciplines or guarantees of conversion.
                                        The examples are illustrative; actual behavior depends on the knowledge, rules and integrations configured.
                                    </>,
                                )}
                            </p>
                        </div>
                    </section>

                    {/* ---------- Metodología ---------- */}
                    <section className="tb-sec" id="metodologia" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('EL PODER NO ESTÁ SOLO EN RESPONDER', 'THE POWER IS NOT ONLY IN ANSWERING')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('Una conversación', 'A conversation')}</span></span>
                                <span className="ln"><span>{t(<>con <em>intención.</em></>, <>with <em>intent.</em></>)}</span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>
                                {t(
                                    <>
                                        PNL comercial y metodologías de venta como inspiración para escuchar,
                                        entender objeciones y proponer el siguiente paso. No para presionar.
                                    </>,
                                    <>
                                        Neuro-linguistic programming (NLP) and selling methodologies as inspiration to listen,
                                        understand objections and propose the next step. Not to pressure.
                                    </>,
                                )}
                            </p>
                            <ul className="tb-refs rise" style={d(4)}>
                                {c.referentes.map((r) => (
                                    <li key={r.name}>
                                        <span className="tag">{r.tag}</span>
                                        <h3>{r.name}</h3>
                                        <p>{r.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="tb-fine rise" style={d(5)}>
                                {t(
                                    <>
                                        Referentes citados como inspiración comercial, sin afiliación ni aval.
                                        Las metodologías no implican garantía de ventas ni eficacia científica de la PNL.
                                    </>,
                                    <>
                                        Figures cited as sales inspiration, with no affiliation or endorsement.
                                        The methodologies do not imply a guarantee of sales or the scientific effectiveness of NLP.
                                    </>,
                                )}
                            </p>
                        </div>
                    </section>

                    {/* ---------- A la medida ---------- */}
                    <section className="tb-sec" data-reveal aria-labelledby="a-medida">
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('TECNOLOGÍA PROPIA. POSIBILIDADES REALES.', 'PROPRIETARY TECHNOLOGY. REAL POSSIBILITIES.')}</p>
                            <h2 className="title" id="a-medida">
                                <span className="ln"><span>{t('No te adaptes al software.', 'Don’t adapt to the software.')}</span></span>
                                <span className="ln"><span>{t(<>Hagamos que <em>se adapte a ti.</em></>, <>Let’s make it <em>adapt to you.</em></>)}</span></span>
                            </h2>
                            <div className="actions rise" style={d(3)}>
                                <a
                                    className="btn btn--solid"
                                    href={turbiWa(t(
                                        'Hola, Turbo Brand. Quiero hablar de mi proyecto con Turbi + CRM.',
                                        'Hello, Turbo Brand. I would like to talk about my project with Turbi + CRM.',
                                    ))}
                                    {...ext}
                                >
                                    {t('Hablemos de tu proyecto', 'Let’s talk about your project')} <Arrow />
                                </a>
                            </div>
                            <ul className="tb-three rise" style={d(4)}>
                                {c.aMedida.map((a) => (
                                    <li key={a.title}>
                                        <h3>{a.title}</h3>
                                        <p>{a.text}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="tb-fine rise" style={d(5)}>
                                {t(
                                    'Derechos de uso, propiedad de desarrollos y servicios incluidos se establecen por contrato.',
                                    'Usage rights, ownership of developments and included services are set out by contract.',
                                )}
                            </p>
                        </div>
                    </section>

                    {/* ---------- Propuesta ---------- */}
                    <section className="tb-sec" id="demo" data-reveal>
                        <div className="wrap">
                            <p className="eyebrow rise" style={d(0)}>{t('LA SOLUCIÓN CORRECTA NO ES UNA TALLA ÚNICA', 'THE RIGHT SOLUTION IS NOT ONE SIZE FITS ALL')}</p>
                            <h2 className="title">
                                <span className="ln"><span>{t('Tu negocio marca el ritmo.', 'Your business sets the pace.')}</span></span>
                                <span className="ln"><span><em>{t('Nosotros ponemos el turbo.', 'We bring the turbo.')}</em></span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>{t(
                                'Elige por dónde empezar. Diseñamos el alcance y la propuesta contigo.',
                                'Choose where to start. We design the scope and the proposal with you.',
                            )}</p>
                            <div className="rise" style={d(4)}>
                                <TurbiProposal />
                            </div>
                            <ol className="tb-impl rise" style={d(5)}>
                                {c.pasosImpl.map((p, i) => <li key={p}><b>{String(i + 1).padStart(2, '0')}</b>{p}</li>)}
                            </ol>
                        </div>
                    </section>

                    {/* ---------- Preguntas ---------- */}
                    <section className="tb-sec" id="preguntas" data-reveal>
                        <div className="wrap tb-faq">
                            <div>
                                <p className="eyebrow rise" style={d(0)}>{t('SIN LETRA PEQUEÑA. SIN TECNICISMOS.', 'NO FINE PRINT. NO JARGON.')}</p>
                                <h2 className="title title--long">
                                    <span className="ln"><span>{t('Buenas preguntas.', 'Good questions.')}</span></span>
                                    <span className="ln"><span><em>{t('Respuestas claras.', 'Clear answers.')}</em></span></span>
                                </h2>
                                <p className="lede rise" style={d(3)}>
                                    {t(
                                        '¿Tienes una pregunta diferente? Hablemos directamente de tu negocio.',
                                        'Have a different question? Let’s talk directly about your business.',
                                    )}
                                </p>
                                <div className="actions rise" style={d(4)}>
                                    <a className="btn btn--ghost" href={c.waPregunta} {...ext}>{t('Escríbenos por WhatsApp', 'Message us on WhatsApp')} <Arrow /></a>
                                </div>
                            </div>
                            <div className="tb-faq__list rise" style={d(4)}>
                                {c.faq.map((f) => (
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
                            <p className="eyebrow rise" style={d(0)}>{t('MENOS FRICCIÓN. MÁS DIRECCIÓN.', 'LESS FRICTION. MORE DIRECTION.')}</p>
                            <h2 className="title title--xl" id="cierre-turbi">
                                <span className="ln"><span>{t('Lleva tu marca', 'Take your brand')}</span></span>
                                <span className="ln"><span>{t(<>al <em>siguiente nivel.</em></>, <>to the <em>next level.</em></>)}</span></span>
                            </h2>
                            <p className="lede rise" style={d(3)}>{t('Tu próximo aliado comercial tiene nombre.', 'Your next sales ally has a name.')} <strong>Turbi.</strong></p>
                            <div className="actions rise" style={d(4)}>
                                <a className="btn btn--solid" href={c.waDemo} {...ext}>{t('Agendar demo con Turbi', 'Book a demo with Turbi')} <Arrow /></a>
                                <a className="btn btn--ghost" href={c.waDemo} {...ext}>{t('Hablemos por WhatsApp', 'Let’s talk on WhatsApp')}</a>
                            </div>
                            <p className="tb-contact rise" style={d(5)}>
                                <a className="link" href={`mailto:${TURBI_EMAIL}`}>{TURBI_EMAIL}</a>
                                <a className="link" href={c.waDemo} {...ext}>{TURBI_PHONE}</a>
                            </p>
                        </div>
                    </section>

                </div>
            </main>

            <CineRuntime />
        </div>
    );
}
