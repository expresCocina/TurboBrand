/* Sombreadores del personaje en relieve. Los usan TurbiRelief y el recorrido de la portada. */

/* Cada punto de la malla se empuja hacia adelante según el mapa de profundidad. */
export const RELIEF_VERT = `
uniform sampler2D uDepth;
uniform float uAmp;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.z += (texture2D(uDepth, uv).r - 0.55) * uAmp;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

/* Un reflejo blanco muy leve que se desplaza con el giro, como en un objeto real:
   la pendiente del mapa de profundidad hace de normal. */
export const RELIEF_FRAG = `
uniform sampler2D uMap;
uniform sampler2D uDepth;
uniform vec2 uLight;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(uMap, vUv);
  if (c.a < 0.05) discard;
  float e = 0.004;
  float dx = texture2D(uDepth, vUv + vec2(e, 0.0)).r - texture2D(uDepth, vUv - vec2(e, 0.0)).r;
  float dy = texture2D(uDepth, vUv + vec2(0.0, e)).r - texture2D(uDepth, vUv - vec2(0.0, e)).r;
  vec3 n = normalize(vec3(-dx * 7.0, -dy * 7.0, 1.0));
  float spec = pow(max(dot(n, normalize(vec3(uLight, 0.85))), 0.0), 22.0);
  gl_FragColor = vec4(c.rgb + vec3(spec * 0.07), c.a);
}`;
