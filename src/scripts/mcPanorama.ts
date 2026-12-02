/**
 * Lightweight WebGL 360° Minecraft Cubemap Panorama renderer.
 * Loads 6 square faces (panorama_0..5.webp) and rotates smoothly like Minecraft Java Edition.
 */

const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform samplerCube uCube;
  uniform float uYaw;
  uniform float uPitch;
  uniform float uAspect;
  uniform float uTanHalfFov;
  varying vec2 vUv;

  void main() {
    // Camera ray in view space (looking down +Z)
    vec3 dir = normalize(vec3(
      vUv.x * uAspect * uTanHalfFov,
      vUv.y * uTanHalfFov,
      1.0
    ));

    // Apply pitch (around X) then yaw (around Y)
    float cp = cos(uPitch);
    float sp = sin(uPitch);
    vec3 pitched = vec3(
      dir.x,
      dir.y * cp - dir.z * sp,
      dir.y * sp + dir.z * cp
    );

    float cy = cos(uYaw);
    float sy = sin(uYaw);
    vec3 worldDir = vec3(
      pitched.x * cy + pitched.z * sy,
      pitched.y,
      -pitched.x * sy + pitched.z * cy
    );

    gl_FragColor = textureCube(uCube, worldDir);
  }
`;

interface FaceMapping {
  target: number;
  src: string;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

export function initMcPanorama(canvas: HTMLCanvasElement, basePath = '/images/panorama'): () => void {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return () => {};

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) return () => {};

  const program = gl.createProgram();
  if (!program) return () => {};
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return () => {};
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uCube = gl.getUniformLocation(program, 'uCube');
  const uYaw = gl.getUniformLocation(program, 'uYaw');
  const uPitch = gl.getUniformLocation(program, 'uPitch');
  const uAspect = gl.getUniformLocation(program, 'uAspect');
  const uTanHalfFov = gl.getUniformLocation(program, 'uTanHalfFov');

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_CUBE_MAP, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const faces: FaceMapping[] = [
    { target: gl.TEXTURE_CUBE_MAP_POSITIVE_Z, src: `${basePath}/panorama_0.webp` },
    { target: gl.TEXTURE_CUBE_MAP_POSITIVE_X, src: `${basePath}/panorama_1.webp` },
    { target: gl.TEXTURE_CUBE_MAP_NEGATIVE_Z, src: `${basePath}/panorama_2.webp` },
    { target: gl.TEXTURE_CUBE_MAP_NEGATIVE_X, src: `${basePath}/panorama_3.webp` },
    { target: gl.TEXTURE_CUBE_MAP_POSITIVE_Y, src: `${basePath}/panorama_4.webp` },
    { target: gl.TEXTURE_CUBE_MAP_NEGATIVE_Y, src: `${basePath}/panorama_5.webp` },
  ];

  let destroyed = false;
  let rafId = 0;
  let ready = false;

  const TAN_HALF_FOV = Math.tan((82 * Math.PI) / 360);

  function resize(): void {
    if (destroyed) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  function renderFrame(timeMs: number): void {
    if (destroyed || !ready) return;
    resize();

    const t = timeMs * 0.001;
    // Minecraft-style slow continuous yaw rotation + gentle vertical pitch bob
    const yaw = t * 0.035;
    const pitch = 0.05 + Math.sin(t * 0.1) * 0.02;

    gl.uniform1i(uCube, 0);
    gl.uniform1f(uYaw, yaw);
    gl.uniform1f(uPitch, pitch);
    gl.uniform1f(uAspect, canvas.width / Math.max(1, canvas.height));
    gl.uniform1f(uTanHalfFov, TAN_HALF_FOV);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    rafId = window.requestAnimationFrame(renderFrame);
  }

  const onResize = () => resize();
  window.addEventListener('resize', onResize);

  Promise.all(faces.map((f) => loadImage(f.src).then((img) => ({ target: f.target, img }))))
    .then((loaded) => {
      if (destroyed) return;
      gl.bindTexture(gl.TEXTURE_CUBE_MAP, texture);
      loaded.forEach(({ target, img }) => {
        gl.texImage2D(target, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      });
      ready = true;
      canvas.classList.add('is-ready');
      renderFrame(performance.now());
    })
    .catch(() => {
      // Fallback CSS background remains visible if any face fails to load
    });

  return () => {
    destroyed = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}
