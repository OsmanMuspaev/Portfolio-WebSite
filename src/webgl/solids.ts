import {
  CylinderGeometry, Group, Mesh, PerspectiveCamera, Scene, ShaderMaterial,
  SphereGeometry, TorusKnotGeometry, Vector3, WebGLRenderer,
} from 'three';

// Analytic studio lights reflected and refracted by the surface in camera space.
const vertexShader = `
  varying vec3 n, v;
  void main() {
    vec4 p = modelViewMatrix * vec4(position,1.);
    n = normalMatrix * normal;
    v = -p.xyz;
    gl_Position = projectionMatrix * p;
  }
`;
const fragmentShader = `
  uniform float dispersion;
  uniform bool sakura;
  varying vec3 n,v;
  vec3 studio(vec3 d) {
    float panel = abs(dot(d,normalize(vec3(.4,.8,-.25))));
    float key = smoothstep(.91,.935,panel);
    float strip = 1. - smoothstep(.012,.065,abs(panel-.68));
    float horizon = smoothstep(.40,.98, .5-.5*d.y);
    float edge = 1. - smoothstep(.02,.17,abs(d.x+.55));
    return vec3(.016,.038,.115)
      + vec3(.32,.55,.98)*horizon
      + vec3(.78,.93,1.)*(strip*.62+key)
      + vec3(.3,.15,.65)*edge
      + vec3(.2,.7,1.)*pow(max(0.,d.x),8.);
  }
  void main() {
    vec3 N = normalize(n);
    vec3 V = normalize(v);
    float f = pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec3 R = reflect(-V,N);
    vec3 inner = reflect(-V,normalize(N+.34*V));
    vec3 offset = (R - inner) * dispersion * .24;
    vec3 transmitted = vec3(
      studio(refract(-V,N,.69)+offset).r,
      studio(refract(-V,N,.69)).g,
      studio(refract(-V,N,.69)-offset).b);
    vec3 color = studio(R)*(.49+.48*f) + transmitted*.48 + studio(inner)*.33;
    color += vec3(.74,.87,1.)*f;
    if (sakura) {
      color = vec3(.09,.035,.095) + vec3(color.b, color.g*.78 + color.r*.17, color.b*.52 + color.g*.5);
    }
    gl_FragColor = vec4(color,1.);
  }
`;

function hypercube(glass: ShaderMaterial) {
  const shape = new Group();
  const vertices = Array.from({length:16}, () => new Vector3());
  const edges: {a:number; b:number; rod:Mesh}[] = [];
  const cylinder = new CylinderGeometry(.047,.047,1,24);
  const ball = new SphereGeometry(.074,20,16);
  const joints = vertices.map((_, a) => {
    // Each bit represents the sign of one coordinate. An edge changes just one bit.
    for (let bit = 1; bit < 16; bit <<= 1) {
      if (a & bit) continue;
      const rod = new Mesh(cylinder, glass);
      edges.push({a, b:a|bit, rod});
      shape.add(rod);
    }
    const joint = new Mesh(ball, glass);
    shape.add(joint);
    return joint;
  });
  const up = new Vector3(0,1,0), direction = new Vector3();
  function rotate(angle:number) {
    const c = Math.cos(angle), s = Math.sin(angle);
    vertices.forEach((point,i) => {
      const x = i & 1 ? 1 : -1, w = i & 8 ? 1 : -1;
      const perspective = 2.45 / (3.4 - (x*s+w*c));
      point.set(x*c-w*s, i & 2 ? 1 : -1, i & 4 ? 1 : -1).multiplyScalar(perspective);
      joints[i].position.copy(point);
    });
    for (const {a,b,rod} of edges) {
      direction.subVectors(vertices[b],vertices[a]);
      rod.scale.y = direction.length();
      rod.position.lerpVectors(vertices[a],vertices[b],.5);
      rod.quaternion.setFromUnitVectors(up, direction.normalize());
    }
  }
  return {shape,rotate};
}

export function buildSolids(canvas:HTMLCanvasElement) {
  const renderer = new WebGLRenderer({canvas, alpha:true, antialias:true});
  const scene = new Scene();
  const camera = new PerspectiveCamera(38,1,.1,30);
  const glass = new ShaderMaterial({vertexShader,fragmentShader,uniforms:{dispersion:{value:.65},sakura:{value:false}}});
  const knot = new Mesh(new TorusKnotGeometry(1,.315,360,56,2,3),glass);
  const cube = hypercube(glass);
  scene.add(knot,cube.shape);
  function resize() {
    const {clientWidth:w,clientHeight:h} = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));
    renderer.setSize(w,h,false);
    camera.aspect = w/h;
    camera.position.z = 6.7 / Math.min(1,w/h);
    camera.setViewOffset(w,h,0,h*.035,w,h);
    camera.updateProjectionMatrix();
  }
  function draw(isCube:boolean, t:number, x:number, y:number, amount:number) {
    knot.visible = !isCube;
    cube.shape.visible = isCube;
    glass.uniforms.sakura.value = document.documentElement.dataset.theme === 'light';
    glass.uniforms.dispersion.value = isCube ? .7 : amount * 2.5;
    if (isCube) {
      cube.rotate(t*.48 + amount*Math.PI*2);
      cube.shape.rotation.set(.36+x,.56+y,.18);
    } else {
      knot.rotation.set(.47+x+.26*Math.sin(t*.6),.2+y+.44*Math.sin(t*.32),t*.24-.36);
    }
    renderer.render(scene,camera);
  }
  return {resize,draw};
}
