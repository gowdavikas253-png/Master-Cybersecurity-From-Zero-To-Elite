import { useEffect, useRef, useState } from 'react';

interface CyberShaderCanvasProps {
  className?: string;
}

export function CyberShaderCanvas({ className = '' }: CyberShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncSize = () => {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncSize);
      ro.observe(canvas);
    }
    syncSize();

    const gl =
      (canvas.getContext('webgl') as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) {
      setWebglUnavailable(true);
      return () => {
        if (ro) ro.disconnect();
      };
    }

    const vsSource = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fsSource = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
varying vec2 v_texCoord;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

  // Perspective cyber grid
  vec2 grid_uv = st;
  grid_uv.y = 1.0 / (grid_uv.y + 0.15);
  grid_uv.x = (st.x - 0.5) * grid_uv.y * 1.2;
  grid_uv.y += u_time * 0.4;

  vec2 g = fract(grid_uv * 12.0);
  float lines = step(0.92, g.x) + step(0.92, g.y);
  float fade = smoothstep(0.0, 0.7, st.y);

  // Flowing neon energy pulses
  float wave1 = sin(p.x * 3.0 + u_time * 1.5) * 0.25;
  float wave2 = cos(p.x * 5.0 - u_time * 1.1) * 0.15;
  float beam = 0.008 / abs(p.y - wave1 - wave2 + 0.1);

  // Digital matrix particles
  vec2 cell = floor(st * 40.0);
  float rnd = hash(cell + floor(u_time * 4.0) * 0.05);
  float particle = step(0.97, rnd) * (sin(u_time * 5.0 + rnd * 6.28) * 0.5 + 0.5);

  // Color palette: deep obsidian, cyber cyan (#00f3ff), neon emerald (#00ff9d), dark purple
  vec3 bg = vec3(0.024, 0.035, 0.06);
  vec3 cyan = vec3(0.0, 0.95, 1.0);
  vec3 emerald = vec3(0.0, 1.0, 0.62);
  vec3 purple = vec3(0.69, 0.15, 1.0);

  vec3 col = bg;
  col += cyan * lines * (1.0 - fade) * 0.25;
  col += mix(cyan, emerald, sin(u_time * 0.8) * 0.5 + 0.5) * beam * 1.2;
  col += emerald * particle * 0.4 * (1.0 - st.y * 0.5);
  col += purple * (0.04 / (length(p - vec2(0.8, 0.3)) + 0.3));

  // Subtle mouse-reactive glow
  vec2 mNorm = u_mouse / max(u_resolution, vec2(1.0));
  float mouseGlow = 0.012 / (length(st - mNorm) + 0.28);
  col += cyan * mouseGlow * 0.35;

  // Vignette
  float vig = 1.0 - length((st - 0.5) * 1.2);
  col *= clamp(vig, 0.2, 1.0);

  gl_FragColor = vec4(col, 1.0);
}`;

    const compileShader = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setWebglUnavailable(true);
      return () => {
        if (ro) ro.disconnect();
      };
    }

    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    const mouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const onMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;
    const render = (t: number) => {
      if (!ro) syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      if (ro) ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      {webglUnavailable ? (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, rgba(0,243,255,0.16), transparent 45%), radial-gradient(circle at 20% 70%, rgba(22,255,158,0.12), transparent 50%), linear-gradient(180deg, #060910 0%, #111319 100%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </div>
  );
}
