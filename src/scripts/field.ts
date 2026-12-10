// Brand Gravity field. A real time WebGL shader: molten gold that bends towards the cursor.
// Light by design: low internal resolution, pauses off screen and in background tabs,
// one still frame for reduced motion, and a CSS gradient if WebGL is missing.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m; uniform float pull;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 R = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * n(p); p = R * p * 2.02; a *= 0.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / r.y;
  vec2 mm = m * vec2(r.x / r.y, 1.0);
  vec2 d = mm - uv; float dist = length(d);
  uv += d * pull * 0.42 * exp(-dist * 2.4);
  float T = t * 0.045;
  vec2 q = vec2(fbm(uv * 1.5 + T), fbm(uv * 1.5 + vec2(5.2, 1.3) - T));
  vec2 s = vec2(fbm(uv * 1.5 + 3.0 * q + vec2(1.7, 9.2) + T * 1.3), fbm(uv * 1.5 + 3.0 * q + vec2(8.3, 2.8) - T));
  float f = fbm(uv * 1.5 + 3.4 * s);
  float band = pow(1.0 - abs(sin(f * 8.0 + T * 3.0)), 7.0);
  vec3 ink = vec3(0.027, 0.024, 0.02);
  vec3 deep = vec3(0.52, 0.32, 0.06);
  vec3 gold = vec3(1.0, 0.76, 0.36);
  vec3 col = mix(ink, deep, smoothstep(0.42, 1.0, f) * 0.9);
  col += gold * band * smoothstep(0.30, 0.82, f) * 1.3;
  col += vec3(1.0, 0.93, 0.78) * pow(band, 5.0) * smoothstep(0.52, 0.9, f) * 0.75;
  col += gold * 0.3 * exp(-dist * 4.0) * pull;
  vec2 v = gl_FragCoord.xy / r - 0.5; col *= 1.0 - dot(v, v) * 0.9;
  col += (h(gl_FragCoord.xy + t) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}`;

function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!gl) { canvas.classList.add('noGl'); return; }

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.classList.add('noGl'); return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(prog, 'r');
  const uT = gl.getUniformLocation(prog, 't');
  const uM = gl.getUniformLocation(prog, 'm');
  const uP = gl.getUniformLocation(prog, 'pull');

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.innerWidth < 900;
  const scale = small ? 0.5 : 0.6;

  const resize = () => {
    const w = Math.max(2, Math.round(canvas.clientWidth * scale));
    const hgt = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== hgt) { canvas.width = w; canvas.height = hgt; gl.viewport(0, 0, w, hgt); }
    gl.uniform2f(uR, w, hgt);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pointer: the field leans towards it. With no pointer, a slow drift does the leaning.
  const target = { x: 0.7, y: 0.55, pull: 0.55 };
  const cur = { x: 0.7, y: 0.55, pull: 0.55 };
  let pointer = false;
  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => {
    const b = canvas.getBoundingClientRect();
    target.x = (e.clientX - b.left) / b.width;
    target.y = 1 - (e.clientY - b.top) / b.height;
    target.pull = 1; pointer = true;
  }, { passive: true });
  host.addEventListener('pointerleave', () => { pointer = false; }, { passive: true });

  let t0 = performance.now();
  let raf = 0, visible = true, running = false;
  const frame = (now: number) => {
    const t = (now - t0) / 1000 + 12;
    if (!pointer) {
      target.x = 0.62 + Math.sin(t * 0.21) * 0.22;
      target.y = 0.52 + Math.cos(t * 0.17) * 0.2;
      target.pull = 0.6;
    }
    cur.x += (target.x - cur.x) * 0.06;
    cur.y += (target.y - cur.y) * 0.06;
    cur.pull += (target.pull - cur.pull) * 0.04;
    gl.uniform1f(uT, t);
    gl.uniform2f(uM, cur.x, cur.y);
    gl.uniform1f(uP, cur.pull);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (running) raf = requestAnimationFrame(frame);
  };
  const play = () => { if (running || calm) return; running = true; raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  if (calm) { frame(performance.now()); return; }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible && !document.hidden ? play() : stop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { document.hidden || !visible ? stop() : play(); });
  play();
}

document.querySelectorAll<HTMLCanvasElement>('canvas[data-field]').forEach(start);
