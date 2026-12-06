
'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';
import { Vector2, Color } from 'three';

const fragmentShader = `
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_color1;
  uniform vec3 u_color2;

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    float time = u_time * 0.1;
    vec2 pos = st * vec2(2.0, 1.0) + vec2(-0.5, 0.0);

    float noise = 0.0;
    noise += sin(pos.x * 2.0 + time * 0.5) * 0.2;
    noise += sin(pos.y * 3.0 + time * 0.3) * 0.3;
    noise = pow(noise, 2.0) * 0.5;

    vec3 color = mix(u_color1, u_color2, smoothstep(0.2, 0.8, noise));
    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane() {
  const ref = useRef();
  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_resolution: { value: new Vector2(1, 1) },
      u_color1: { value: new Color('#0a0a23') },
      u_color2: { value: new Color('#1a1a3d') },
    }),
    []
  );

  useEffect(() => {
    const update = () => {
      uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [uniforms]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.uniforms.u_time.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

export default function Atmosphere() {
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <div className="ambient-field" aria-hidden="true">
      <Canvas frameloop="always" dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'high-performance' }}>
        <ShaderPlane />
      </Canvas>
    </div>
  );
}