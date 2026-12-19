export const vertexShader = /* glsl */ `
attribute vec3 aPos0, aPos1, aPos2, aPos3, aPos4;
uniform float uTime, uProgress, uNoise, uSize, uForce, uDpr, uMotion;
uniform vec2 uMouse;
varying float vEnergy, vFade, vTint;

vec3 hashGradient(vec3 cell) {
  vec3 dots = vec3(dot(cell, vec3(127.1, 311.7, 74.7)),
                   dot(cell, vec3(269.5, 183.3, 246.1)),
                   dot(cell, vec3(113.5, 271.9, 124.6)));
  return fract(sin(dots) * 43758.5453) * 2.0 - 1.0;
}

float simplex(vec3 p) {
  // Skew onto a tetrahedral lattice and rank the local coordinates.
  vec3 cell = floor(p + dot(p, vec3(1.0/3.0)));
  vec3 a = p - cell + dot(cell, vec3(1.0/6.0));
  vec3 order = step(a.yzx, a.xyz);
  vec3 first = min(order, 1.0 - order.zxy);
  vec3 second = max(order, 1.0 - order.zxy);
  vec3 b = a - first + 1.0/6.0;
  vec3 c = a - second + 1.0/3.0;
  vec3 d = a - .5;
  vec4 weight = max(.6 - vec4(dot(a,a), dot(b,b), dot(c,c), dot(d,d)), 0.0);
  weight *= weight;
  return 35.0 * dot(weight * weight, vec4(
    dot(a, hashGradient(cell)), dot(b, hashGradient(cell + first)),
    dot(c, hashGradient(cell + second)), dot(d, hashGradient(cell + 1.0))
  ));
}

void main() {
  float phase = min(uProgress, 4.0);
  float stage = min(floor(phase), 3.0);
  float t = phase - stage;
  float ease = smoothstep(0.0, 1.0, t);
  float storm = sin(t * 3.14159265) * uNoise;
  vec3 a = stage < .5 ? aPos0 : stage < 1.5 ? aPos1 : stage < 2.5 ? aPos2 : aPos3;
  vec3 b = stage < .5 ? aPos1 : stage < 1.5 ? aPos2 : stage < 2.5 ? aPos3 : aPos4;
  vec3 p = mix(a, b, ease);


  float horizon = smoothstep(3.4, 4.0, phase);
  p.y += horizon * (.24 * sin(p.x * 1.2 + uTime) + .19 * sin(p.z * 1.15 - uTime));

  // Three simplex samples steer the transition through a rotating displacement.
  vec3 drift = vec3(0.);
  if (storm > .003) {
    vec3 space = p * .85 + uTime * .22;
    vec3 field = vec3(simplex(space), simplex(space + 13.7), simplex(space + 29.3));
    drift = (field + cross(field, normalize(p + vec3(.001)))) * storm;
    p += drift;
  }

  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * view;
  vec2 delta = clip.xy / clip.w - uMouse;
  float proximity = exp(-dot(delta, delta) * 16.0);
  view.xy += (delta + vec2(-delta.y, delta.x) * .55) * proximity * uForce;
  gl_Position = projectionMatrix * view;

  float pulse = pow(.5 + .5 * sin(p.y * 4.2 + uTime * 3.0), 8.0);
  float tree = max(0.0, 1.0 - abs(phase - 1.0));
  vEnergy = clamp(length(drift) + proximity * uForce * .7 + .15 * abs(sin(p.z + uTime)) * uMotion, 0.0, 1.0);
  vTint = clamp(.22 + .35 * sin(p.y * .78 + p.x * .4) + pulse * tree * .85 + vEnergy, 0.0, 1.0);
  vFade = mix(1.0, smoothstep(-10.0, 0.0, p.z), horizon);
  float grain = .68 + .61 * fract(float(gl_VertexID) * .618034);
  gl_PointSize = clamp(uSize * grain * uDpr * (7.0 / max(2.0, -view.z)), 1.0, 12.0);
}
`;

export const fragmentShader = /* glsl */ `
uniform bool uHeat;
varying float vEnergy, vFade, vTint;

void main() {
  float radius = length(gl_PointCoord - .5) * 2.0;
  if (radius > 1.0) discard;
  float soft = exp(-radius * radius * 3.6) * (1.0 - smoothstep(.65, 1.0, radius));
  vec3 color = mix(vec3(.91,.94,1.), vec3(1.0,.31,0.0), vTint);
  if (uHeat) {
    color = mix(vec3(.12,.34,1.), vec3(1.,.21,.04), smoothstep(0.,.58,vEnergy));
    color = mix(color, vec3(1.,.91,.38), smoothstep(.55,1.,vEnergy));
  }
  gl_FragColor = vec4(color, soft * vFade * (.43 + vTint * .29));
}
`;
