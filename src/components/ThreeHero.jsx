import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ThreeHero({ currentLang }) {
  const canvasRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || prefersReducedMotion) {
      setIsLoaded(true);
      return;
    }

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Camera
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 2, 8);

    // === LIGHTING ===
    // Ambient
    const ambientLight = new THREE.AmbientLight(0x22c55e, 0.3);
    scene.add(ambientLight);

    // Key light - warm sunset
    const keyLight = new THREE.DirectionalLight(0xffb700, 2.5);
    keyLight.position.set(5, 10, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 50;
    keyLight.shadow.camera.left = -15;
    keyLight.shadow.camera.right = 15;
    keyLight.shadow.camera.top = 15;
    keyLight.shadow.camera.bottom = -15;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    // Fill light - cool mint
    const fillLight = new THREE.DirectionalLight(0x22c55e, 0.8);
    fillLight.position.set(-8, 5, 3);
    scene.add(fillLight);

    // Rim light
    const rimLight = new THREE.DirectionalLight(0xfff3c7, 0.6);
    rimLight.position.set(0, -3, -8);
    scene.add(rimLight);

    // Point lights for sparkle
    const pointLight1 = new THREE.PointLight(0xf59e0b, 1.5, 20);
    pointLight1.position.set(-6, 4, 4);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x22c55e, 1, 15);
    pointLight2.position.set(6, 3, -3);
    scene.add(pointLight2);

    // === GROUND PLANE ===
    const groundGeometry = new THREE.PlaneGeometry(100, 100, 100, 100);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x052e16,
      metalness: 0.1,
      roughness: 0.9,
      displacementScale: 0.5,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1;
    ground.receiveShadow = true;
    scene.add(ground);

    // === PROCEDURAL GRASS/FIELD ===
    const grassCount = 2000;
    const grassGeometry = new THREE.BufferGeometry();
    const grassPositions = new Float32Array(grassCount * 3);
    const grassScales = new Float32Array(grassCount);
    const grassPhases = new Float32Array(grassCount);

    for (let i = 0; i < grassCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 30;
      grassPositions[i * 3] = Math.cos(angle) * radius;
      grassPositions[i * 3 + 1] = -1;
      grassPositions[i * 3 + 2] = Math.sin(angle) * radius;
      grassScales[i] = 0.3 + Math.random() * 0.7;
      grassPhases[i] = Math.random() * Math.PI * 2;
    }

    grassGeometry.setAttribute('position', new THREE.BufferAttribute(grassPositions, 3));
    grassGeometry.setAttribute('scale', new THREE.BufferAttribute(grassScales, 1));
    grassGeometry.setAttribute('phase', new THREE.BufferAttribute(grassPhases, 1));

    const grassMaterial = new THREE.PointsMaterial({
      color: 0x166534,
      size: 0.15,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });

    const grass = new THREE.Points(grassGeometry, grassMaterial);
    scene.add(grass);

    // === FLOATING PARTICLES (DUST/POLLEN) ===
    const particleCount = 1500;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    const particleSpeeds = new Float32Array(particleCount);
    const particlePhases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 60;
      particlePositions[i * 3 + 1] = Math.random() * 20;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      particleSizes[i] = Math.random() * 0.08 + 0.02;
      particleSpeeds[i] = Math.random() * 0.003 + 0.001;
      particlePhases[i] = Math.random() * Math.PI * 2;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));
    particlesGeometry.setAttribute('speed', new THREE.BufferAttribute(particleSpeeds, 1));
    particlesGeometry.setAttribute('phase', new THREE.BufferAttribute(particlePhases, 1));

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xfff3c7,
      size: 0.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // === SILHOUETTE TREES (LOW POLY) ===
    const trees = new THREE.Group();

    function createTree(x, z, scale = 1) {
      const treeGroup = new THREE.Group();

      // Trunk
      const trunkGeo = new THREE.ConeGeometry(0.15 * scale, 1 * scale, 6);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.5 * scale;
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      treeGroup.add(trunk);

      // Foliage layers
      for (let i = 0; i < 3; i++) {
        const foliageGeo = new THREE.ConeGeometry((0.6 - i * 0.15) * scale, 1.2 * scale, 8);
        const foliageMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(0.33, 0.6, 0.15 + i * 0.05),
          roughness: 0.8,
        });
        const foliage = new THREE.Mesh(foliageGeo, foliageMat);
        foliage.position.y = 1.2 + i * 0.7 * scale;
        foliage.castShadow = true;
        foliage.receiveShadow = true;
        treeGroup.add(foliage);
      }

      treeGroup.position.set(x, -1, z);
      return treeGroup;
    }

    // Add trees in a natural distribution
    for (let i = 0; i < 30; i++) {
      const angle = (i / 30) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const radius = 12 + Math.random() * 18;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const scale = 0.7 + Math.random() * 0.8;
      trees.add(createTree(x, z, scale));
    }

    scene.add(trees);

    // === CHICKEN SILHOUETTES (SUBTLE) ===
    const chickens = new THREE.Group();

    function createChicken(x, z, scale = 1) {
      const chickenGroup = new THREE.Group();

      // Body
      const bodyGeo = new THREE.SphereGeometry(0.3 * scale, 8, 6);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        roughness: 0.7,
        metalness: 0.1
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 0.5 * scale;
      body.scale.set(1.3, 1, 1);
      body.castShadow = true;
      chickenGroup.add(body);

      // Head
      const headGeo = new THREE.SphereGeometry(0.15 * scale, 8, 6);
      const headMat = new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        roughness: 0.7
      });
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.set(0.35 * scale, 0.75 * scale, 0);
      head.castShadow = true;
      chickenGroup.add(head);

      // Comb
      const combGeo = new THREE.ConeGeometry(0.04 * scale, 0.12 * scale, 4);
      const combMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 });
      const comb = new THREE.Mesh(combGeo, combMat);
      comb.position.set(0.35 * scale, 0.88 * scale, 0);
      comb.rotation.x = Math.PI / 2;
      chickenGroup.add(comb);

      chickenGroup.position.set(x, -0.5, z);
      chickenGroup.rotation.y = Math.random() * Math.PI * 2;
      return chickenGroup;
    }

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.5;
      const radius = 4 + Math.random() * 4;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      chickens.add(createChicken(x, z, 0.6 + Math.random() * 0.4));
    }

    scene.add(chickens);

    // === ANIMATION LOOP ===
    let time = 0;
    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.008;

      // Camera gentle float
      camera.position.x = Math.sin(time * 0.3) * 0.5;
      camera.position.y = 2 + Math.sin(time * 0.2) * 0.3;
      camera.position.z = 8 + Math.cos(time * 0.25) * 0.5;
      camera.lookAt(0, 0.5, 0);

      // Animate grass sway
      if (grass.geometry.attributes.position) {
        const positions = grass.geometry.attributes.position.array;
        const scales = grass.geometry.attributes.scale.array;
        const phases = grass.geometry.attributes.phase.array;

        for (let i = 0; i < grassCount; i++) {
          const sway = Math.sin(time * 2 + phases[i]) * 0.02 * scales[i];
          positions[i * 3] += sway * 0.01;
        }
        grass.geometry.attributes.position.needsUpdate = true;
      }

      // Animate particles
      if (particles.geometry.attributes.position) {
        const pPositions = particles.geometry.attributes.position.array;
        const pSpeeds = particles.geometry.attributes.speed.array;
        const pPhases = particles.geometry.attributes.phase.array;

        for (let i = 0; i < particleCount; i++) {
          pPositions[i * 3 + 1] += pSpeeds[i];
          pPositions[i * 3] += Math.sin(time + pPhases[i]) * 0.001;
          pPositions[i * 3 + 2] += Math.cos(time + pPhases[i]) * 0.001;

          if (pPositions[i * 3 + 1] > 20) {
            pPositions[i * 3 + 1] = 0;
            pPositions[i * 3] = (Math.random() - 0.5) * 60;
            pPositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
          }
        }
        particles.geometry.attributes.position.needsUpdate = true;
      }

      // Subtle chicken animation
      chickens.children.forEach((chicken, i) => {
        chicken.position.y = -0.5 + Math.sin(time * 3 + i) * 0.02;
        chicken.rotation.y += 0.001;
      });

      // Subtle light animation
      keyLight.intensity = 2.5 + Math.sin(time * 0.5) * 0.3;
      pointLight1.intensity = 1.5 + Math.sin(time * 0.7) * 0.5;
      pointLight2.intensity = 1 + Math.cos(time * 0.6) * 0.3;

      renderer.render(scene, camera);
    };

    animate();
    setIsLoaded(true);

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);

      // Dispose geometries and materials
      groundGeometry.dispose();
      groundMaterial.dispose();
      grassGeometry.dispose();
      grassMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      trees.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      chickens.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  if (!isLoaded && prefersReducedMotion) {
    return null; // Will show fallback
  }

  return (
    <div className="relative w-full h-full min-h-[700px]">
      <canvas
        ref={canvasRef}
        className="threejs-canvas"
        style={{ display: prefersReducedMotion ? 'none' : 'block' }}
        aria-hidden="true"
      />
      {/* Fallback gradient for reduced motion or load */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-amber-950"
        style={{ display: prefersReducedMotion ? 'block' : 'none', zIndex: -1 }}
      />
    </div>
  );
}