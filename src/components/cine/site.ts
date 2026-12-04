/** Datos de contacto compartidos por la versión cine (los mismos del sitio actual). */
export const WA_NUMBER = '573007543238';
export const wa = (text: string, number: string = WA_NUMBER) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
export const WA_GENERAL = wa('¡Hola! Me gustaría conocer más sobre los servicios de Turbo Brand para impulsar mi negocio');

/** Retardo de entrada escalonado: <p className="rise" style={d(3)}> */
export const d = (n: number) => ({ '--d': n }) as React.CSSProperties;
