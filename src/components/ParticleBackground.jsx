import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const MovingWaves = ({ theme }) => {
  const meshRef = useRef();
  const { mouse } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uColorDeep: { value: new THREE.Color("#050812") },
    uColorShallow: { value: new THREE.Color("#0c1a35") },
    uColorHighlight: { value: new THREE.Color("#22d3ee") }, // Bright Cyan
  }), []);

  React.useEffect(() => {
    if (theme === 'light') {
      uniforms.uColorDeep.value.set("#ffffff");
      uniforms.uColorShallow.value.set("#dbeafe");
      uniforms.uColorHighlight.value.set("#3b82f6");
    } else {
      uniforms.uColorDeep.value.set("#050812");
      uniforms.uColorShallow.value.set("#0c1a35");
      uniforms.uColorHighlight.value.set("#22d3ee");
    }
  }, [theme, uniforms]);

  const vertexShader = `
    varying vec2 vUv;
    varying float vElevation;
    uniform float uTime;
    uniform vec2 uMouse;

    void main() {
      vUv = uv;
      vec4 modelPosition = modelMatrix * vec4(position, 1.0);

      // Highly noticeable waves
      float elevation = sin(modelPosition.x * 0.8 + uTime * 1.2) * 0.4;
      elevation += sin(modelPosition.z * 0.6 + uTime * 1.0) * 0.3;
      elevation += sin(modelPosition.x * 2.0 + modelPosition.z * 2.0 + uTime * 1.5) * 0.15;

      // Strong mouse distortion
      float mouseDistance = distance(uMouse, modelPosition.xz * 0.08);
      float mouseInfluence = smoothstep(1.5, 0.0, mouseDistance);
      elevation += mouseInfluence * 0.5 * sin(uTime * 2.0);

      modelPosition.y += elevation;
      vElevation = elevation;

      gl_Position = projectionMatrix * viewMatrix * modelPosition;
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    varying float vElevation;
    uniform vec3 uColorDeep;
    uniform vec3 uColorShallow;
    uniform vec3 uColorHighlight;

    void main() {
      // Contrast-rich coloring
      float mixStrength = (vElevation + 0.6) * 1.2;
      vec3 color = mix(uColorDeep, uColorShallow, mixStrength);
      
      // Vivid highlights on peaks
      float highlight = smoothstep(0.1, 0.4, vElevation);
      color = mix(color, uColorHighlight, highlight * 0.5);

      // Cinematic Glow
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
      // Smooth mouse follow
      meshRef.current.material.uniforms.uMouse.value.lerp(new THREE.Vector2(mouse.x * 10, mouse.y * 10), 0.05);
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -1, 0]}>
      <planeGeometry args={[25, 25, 128, 128]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

const ParticleBackground = React.memo(({ theme }) => {
  const isLight = theme === 'light';
  const bgColor = isLight ? "#e6f0fa" : "#02040a";
  const ambientIntensity = isLight ? 1.2 : 0.8;
  const pointLightColor = isLight ? "#3b82f6" : "#22d3ee";
  
  // Orbs colors
  const orb1Color = isLight ? "#3b82f6" : "#6366f1";
  const orb2Color = isLight ? "#0891b2" : "#06b6d4";

  const vignetteBg = isLight
    ? 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(230, 240, 250, 0.4) 100%)'
    : 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(2, 4, 10, 0.4) 100%)';
    
  const gradientStyle = isLight
    ? 'linear-gradient(to bottom, rgba(230, 240, 250, 0.3) 0%, transparent 50%, rgba(230, 240, 250, 0.6) 100%)'
    : 'linear-gradient(to bottom, rgba(2, 4, 10, 0.3) 0%, transparent 50%, rgba(2, 4, 10, 0.6) 100%)';

  return (
    <div 
      className="fixed inset-0 overflow-hidden pointer-events-none transition-colors duration-500" 
      style={{ zIndex: -1, backgroundColor: bgColor }}
    >
      {/* REAL 3D Background Layer */}
      <Canvas 
        camera={{ position: [0, 4, 10], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={[bgColor]} />
          <fog attach="fog" args={[bgColor, 5, 20]} />
          
          <ambientLight intensity={ambientIntensity} />
          <pointLight position={[10, 10, 10]} intensity={isLight ? 2 : 1.5} color={pointLightColor} />
          
          <Stars radius={100} depth={50} count={isLight ? 1000 : 3000} factor={4} saturation={0} fade speed={isLight ? 0.3 : 1} />
          
          <MovingWaves theme={theme} />
          
          {/* Floating Volumetric Orbs */}
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere args={[1.5, 64, 64]} position={[5, 2, -5]}>
              <MeshDistortMaterial
                color={orb1Color}
                speed={3}
                distort={0.4}
                radius={1}
                emissive={orb1Color}
                emissiveIntensity={isLight ? 0.2 : 0.5}
              />
            </Sphere>
          </Float>

          <Float speed={3} rotationIntensity={2} floatIntensity={2}>
            <Sphere args={[1.2, 64, 64]} position={[-6, 3, -8]}>
              <MeshDistortMaterial
                color={orb2Color}
                speed={4}
                distort={0.6}
                radius={1}
                emissive={orb2Color}
                emissiveIntensity={isLight ? 0.2 : 0.5}
              />
            </Sphere>
          </Float>
        </Suspense>
      </Canvas>

      {/* Layer 2: Readability & Vignette Overlay */}
      <div className="absolute inset-0 transition-all duration-500" style={{ background: vignetteBg }}></div>
      <div className="absolute inset-0 transition-all duration-500" style={{ background: gradientStyle }}></div>
      
      {/* Cinematic Scanline Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay"></div>
    </div>
  );
});

ParticleBackground.displayName = 'ParticleBackground';

export default ParticleBackground;
