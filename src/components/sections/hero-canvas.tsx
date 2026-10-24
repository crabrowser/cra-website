"use client";

import { useEffect, useRef } from "react";

/*
 * Animated hero background: a full-screen WebGL quad running a domain-warped
 * noise shader, so the brand colour moves like sunlight through leaves. Drawn
 * at reduced resolution, paused while off screen, and frozen on one frame
 * when the OS asks for reduced motion. The CSS fallback behind it stays
 * visible until the first frame renders.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_base;
uniform vec3 u_deep;
uniform vec3 u_light;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = rot * p * 2.03 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv * vec2(u_res.x / u_res.y, 1.0) * 1.15;
  float t = u_time * 0.045;

  // Two rounds of domain warping give the slow, liquid leaf-shadow motion.
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t * 0.8));
  vec2 r = vec2(fbm(p + 2.2 * q + vec2(1.7, 9.2) + t * 0.5),
                fbm(p + 2.2 * q + vec2(8.3, 2.8) - t * 0.35));
  float f = fbm(p + 2.6 * r);

  float shade = smoothstep(0.4, 0.6, f);
  vec3 col = mix(u_deep, u_base, shade);
  float glow = smoothstep(0.55, 0.85, f + 0.22 * r.x);
  col = mix(col, u_light, glow * 0.8);

  // Gentle vignette so the top edge reads darker, like the reference photo.
  col *= 0.92 + 0.08 * smoothstep(0.0, 0.6, uv.y) * (1.0 - 0.5 * smoothstep(0.75, 1.0, uv.y));

  // Fine grain.
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.02;
  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

type HeroCanvasProps = {
  base?: string;
  deep?: string;
  light?: string;
  className?: string;
};

export function HeroCanvas({
  base = "#2f55f0",
  deep = "#1227a6",
  light = "#8ea8ff",
  className,
}: HeroCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vert = compile(gl.VERTEX_SHADER, VERT);
    const frag = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vert || !frag || !program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    gl.uniform3fv(gl.getUniformLocation(program, "u_base"), hexToRgb(base));
    gl.uniform3fv(gl.getUniformLocation(program, "u_deep"), hexToRgb(deep));
    gl.uniform3fv(gl.getUniformLocation(program, "u_light"), hexToRgb(light));

    // Render at a fraction of the CSS size: the image is soft by nature.
    const SCALE = 0.45;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr * SCALE));
      const h = Math.max(1, Math.round(rect.height * dpr * SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const draw = () => {
      resize();
      gl.uniform1f(uTime, (performance.now() - start) / 1000 + 40);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      canvas.style.opacity = "1";
    };

    const loop = () => {
      frame = 0;
      if (!visible) return;
      draw();
      if (!reduceMotion.matches) frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && frame === 0) frame = requestAnimationFrame(loop);
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    const onMotionChange = () => {
      if (frame === 0) frame = requestAnimationFrame(loop);
    };
    reduceMotion.addEventListener("change", onMotionChange);
    window.addEventListener("resize", onMotionChange);
    frame = requestAnimationFrame(loop);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onMotionChange);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      gl.deleteBuffer(buffer);
    };
  }, [base, deep, light]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={className}
      style={{ opacity: 0, transition: "opacity 1s ease-out" }}
    />
  );
}
