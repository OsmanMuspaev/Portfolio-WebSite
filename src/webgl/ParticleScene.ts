import * as THREE from 'three';
import {makePositions} from './geometries';
import {fragmentShader, vertexShader} from './shaders';

import {defaultSettings, type SceneSettings} from './settings';
export type Telemetry = {fps: number; count: number; x: number; y: number};

export class ParticleScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(42, 1, .1, 60);
  private readonly group = new THREE.Group();
  private readonly geometry = new THREE.BufferGeometry();
  private readonly target = new THREE.Vector2(4, 4);
  private readonly uniforms = {
    uTime: {value: 0}, uProgress: {value: 0}, uDpr: {value: 1}, uMotion: {value: 1},
    uNoise: {value: defaultSettings.noise}, uSize: {value: defaultSettings.size},
    uForce: {value: defaultSettings.force}, uHeat: {value: false},
    uMouse: {value: new THREE.Vector2(4, 4)},
  };
  private readonly material = new THREE.ShaderMaterial({
    uniforms: this.uniforms, vertexShader, fragmentShader,
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  });
  private settings = defaultSettings;
  private count = 0;
  private time = 0;
  private angle = 0;
  private lastFrame = 0;
  private frames = 0;
  private sampleStart = 0;
  private progress = 0;
  private suspended = false;
  private visible = true;
  private readonly resizeObserver: ResizeObserver;
  private readonly visibilityObserver: IntersectionObserver;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly reduced: MediaQueryList,
    private readonly onTelemetry: (data: Telemetry) => void,
    private readonly onContext: (available: boolean) => void,
  ) {
    this.renderer = new THREE.WebGLRenderer({canvas, alpha: true, powerPreference: 'high-performance'});
    this.camera.position.z = 8;
    makePositions(48000).forEach((positions, stage) => {
      const attribute = new THREE.BufferAttribute(positions, 3);
      this.geometry.setAttribute('aPos' + stage, attribute);
      if (stage === 0) this.geometry.setAttribute('position', attribute);
    });
    const particles = new THREE.Points(this.geometry, this.material);
    particles.frustumCulled = false;
    this.group.add(particles);
    this.scene.add(this.group);
    this.resize();
    this.resizeObserver = new ResizeObserver(this.resize);
    this.resizeObserver.observe(canvas);
    this.visibilityObserver = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.sampleStart = this.frames = this.lastFrame = 0;
    });
    this.visibilityObserver.observe(canvas);
    window.addEventListener('resize', this.resize);
    canvas.addEventListener('pointermove', this.pointer);
    canvas.addEventListener('pointerleave', this.clearPointer);
    canvas.addEventListener('webglcontextlost', this.contextLost);
    canvas.addEventListener('webglcontextrestored', this.contextRestored);
    this.renderer.setAnimationLoop(this.draw);
  }

  setProgress(progress: number) { this.progress = progress; }
  setSettings(settings: SceneSettings) { this.settings = settings; }

  private resize = () => {
    const {width, height} = this.canvas.getBoundingClientRect();
    if (!width || !height) return;
    const compact = window.innerWidth <= 760;
    this.count = compact ? 20000 : 48000;
    this.geometry.setDrawRange(0, this.count);
    this.uniforms.uDpr.value = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.uniforms.uDpr.value);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.position.z = 6.15 * Math.max(1, 1.30 / this.camera.aspect);
    this.camera.updateProjectionMatrix();
  };

  private pointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const {left, top, width, height} = this.canvas.getBoundingClientRect();
    this.target.set((event.clientX - left) / width * 2 - 1, 1 - (event.clientY - top) / height * 2);
  };

  private clearPointer = () => this.target.set(4, 4);

  private contextLost = (event: Event) => {
    event.preventDefault();
    this.suspended = true;
    this.onContext(false);
  };

  private contextRestored = () => {
    this.suspended = false;
    this.onContext(true);
  };

  private draw = (timestamp: number) => {
    if (this.suspended || !this.visible) return;
    const dt = Math.min(.05, (timestamp - (this.lastFrame || timestamp)) / 1000);
    this.lastFrame = timestamp;
    const damping = 1 - Math.exp(-dt * 12);
    const motion = !this.reduced.matches;
    if (motion) this.time += dt;
    if (motion && this.settings.rotate) this.angle += dt * .23;

    const u = this.uniforms;
    u.uProgress.value = motion ? THREE.MathUtils.lerp(u.uProgress.value, this.progress, damping) : Math.round(this.progress);
    u.uTime.value = this.time;
    u.uMouse.value.lerp(this.target, damping);
    u.uMotion.value = Number(motion);
    u.uSize.value = this.settings.size;
    u.uNoise.value = motion ? this.settings.noise : 0;
    u.uForce.value = motion ? this.settings.force : 0;
    u.uHeat.value = this.settings.heat;

    const rotation = motion ? this.angle : 0;
    const tilt = Math.max(0, 1 - u.uProgress.value, u.uProgress.value - 3);
    this.group.rotation.set(-.09 * tilt, Math.sin(rotation) * .13 * tilt, 0);
    this.group.position.y = Math.max(0, u.uProgress.value - 3) * .4;
    this.renderer.render(this.scene, this.camera);

    if (!this.sampleStart) this.sampleStart = timestamp;
    this.frames++;
    const elapsed = timestamp - this.sampleStart;
    if (elapsed >= 350) {
      const {x, y} = u.uMouse.value;
      this.onTelemetry({fps: Math.round(this.frames * 1000 / elapsed), count: this.count, x, y});
      this.sampleStart = timestamp;
      this.frames = 0;
    }
  };

  dispose() {
    this.renderer.setAnimationLoop(null);
    window.removeEventListener('resize', this.resize);
    this.resizeObserver.disconnect();
    this.visibilityObserver.disconnect();
    this.canvas.removeEventListener('pointermove', this.pointer);
    this.canvas.removeEventListener('pointerleave', this.clearPointer);
    this.canvas.removeEventListener('webglcontextlost', this.contextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.contextRestored);
    this.geometry.dispose();
    this.material.dispose();
    this.renderer.dispose();
  }
}
