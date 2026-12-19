// The disk is foreshortened in its own plane. The secondary image wraps around the shadow.
(() => {
  const canvas = document.querySelector('#flow');
  const poster = document.querySelector('#orbit');
  const pause = document.querySelector('#pause');
  const sky = canvas.parentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const lab = document.body.classList.contains('lab');
  let stopped = motion.matches, speed = 1, power = 1;
  let redraw = () => {};
  if (!lab) {
    function setPaused(value) {
      stopped = value;
      pause.setAttribute('aria-pressed', String(stopped));
      document.body.classList.toggle('paused', stopped);
      redraw();
    }
    setPaused(stopped);
    pause.addEventListener('click', () => setPaused(!stopped));
    motion.addEventListener('change', () => setPaused(motion.matches));
  }

  function showPoster() {
    canvas.hidden = true;
    canvas.classList.remove('rendered');
    document.body.classList.add('poster-only');
    canvas.dispatchEvent(new Event('poster'));
  }
  // Local file origins cannot upload images as WebGL textures in some browsers.
  if (location.protocol === 'file:') return showPoster();
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });
  if (!gl) return showPoster();
  try {
    start();
  } catch (error) {
    console.warn('Using the still background.', error);
    showPoster();
  }
  function start() {
    const program = gl.createProgram();
    function shader(type, source) {
      const handle = gl.createShader(type);
      gl.shaderSource(handle, source);
      gl.compileShader(handle);
      if (!gl.getShaderParameter(handle, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(handle));
      gl.attachShader(program, handle);
      gl.deleteShader(handle);
    }
    shader(gl.VERTEX_SHADER, `
      attribute vec2 point;
      varying vec2 uv;
      void main() {
        uv = vec2(point.x, -point.y) * .5 + .5;
        gl_Position = vec4(point, 0., 1.);
      }`);
    shader(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform sampler2D sky;
      uniform float t, power;
      varying vec2 uv;

      // Narrow streams orbit at different rates. Integer angular frequencies close each orbit.
      float plasma(float r, float theta, float speed) {
        // Keep shear bounded on long visits, even when the tab stays open for hours.
        float a = theta - t * speed + .55*sin(1.7*r + .48*t);
        float ripple = sin(a*3. + r*22.) + .42*sin(7.*a - r*40.);
        float stripe = sin(r*99. + ripple*2.) * .5 + .5;
        float cloud = sin(2.*a + r*9.) + .5*sin(6.*a - r*18.) + .25*sin(15.*a + r*12.);
        return (.25 + stripe*stripe) * smoothstep(-.7,1.3,cloud);
      }
      void main() {
        vec2 p = (uv - vec2(.729,.501)) * vec2(9.26,3.704);
        vec2 q = mat2(.932,.362,-.362,.932) * p;
        float r = length(q);
        float a = atan(q.y,q.x);
        float edge = exp(-abs(r-1.026)*4.);
        float ring = plasma(r, a, .65) * edge * smoothstep(.96,1.04,r);
        vec2 plane = vec2(q.x,(q.y-.018)*9.);
        float d = length(plane);
        float disk = smoothstep(.23,.94,r) * plasma(d, atan(plane.y,plane.x), 1.05) * smoothstep(.7,1.25,d)
          * exp(-abs(plane.y)*.87) * exp(-abs(d-1.3)*.65);
        vec3 base = texture2D(sky, uv).rgb;
        float glow = (edge*.11 + ring*.42 + disk*.68) * power;
        float scatter = .045 / (.24 + abs(q.y)*2. + abs(q.x)*.18);
        vec3 ice = vec3(.32,.61,1.);
        vec3 col = base * vec3(.86,1.02,1.24);
        col += ice * (glow + scatter * smoothstep(.64,1.1,r)) + ice * base.b * .19;
        col += vec3(.12,.22,.46)*smoothstep(.2,.8,base.b);
        col *= 1. - base.b * (.32*edge + .38*exp(-abs(plane.y))) * (.5+.5*sin(a*4.-t*2.+r*15.));
        gl_FragColor = vec4(col,1.);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'point');
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(position);
    const time = gl.getUniformLocation(program, 't');
    const intensity = gl.getUniformLocation(program, 'power');
    let phase = 0, frame = 0, last = 0, visible = false, ready = false;
    redraw = wake;
    function paint(now) {
      frame = 0;
      if (!ready || !visible || document.hidden) return;
      if (!stopped) {
        frame = requestAnimationFrame(paint);
        if (now - last < 1000 / 32) return;
        phase = (phase + Math.min(64, now - last) * .001 * speed) % (200 * Math.PI);
      }
      last = now;
      gl.uniform1f(time, phase);
      gl.uniform1f(intensity, power);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!canvas.classList.contains('rendered')) canvas.classList.add('rendered');
    }
    function wake() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    }
    function resize() {
      const width = Math.min(2200, Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio, 1.5)));
      if (!width) return;
      canvas.width = width;
      canvas.height = Math.round(width / 2.5);
      gl.viewport(0, 0, canvas.width, canvas.height);
      wake();
    }
    function init() {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, poster);
      ready = true;
      resize();
    }
    if (poster.complete && poster.naturalWidth) init();
    else poster.addEventListener('load', init, {once:true});
    poster.addEventListener('error', showPoster, {once:true});
    new ResizeObserver(resize).observe(canvas);
    // At the projects anchor, the last strip of the hero is covered by the fixed header.
    const viewport = lab ? {} : {rootMargin: '-96px 0px 0px'};
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    }, viewport).observe(canvas);
    document.addEventListener('visibilitychange', wake);
    canvas.addEventListener('webglcontextlost', () => {
      ready = false;
      showPoster();
    });

    if (lab) {
      sky.addEventListener('orbit', ({detail}) => {
        ({speed, power, stopped} = detail);
        if (detail.reset) phase = 0;
        wake();
      });
    }
  }
})();
