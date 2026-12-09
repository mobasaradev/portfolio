"use client";

import { useEffect, useRef } from "react";

/**
 * A slowly rotating sphere made of square "pixels" — a 3D echo of the
 * Jersey pixel display font. Black pixels with a few lime accents,
 * gentle wave displacement, tilts toward the pointer.
 */
export default function PixelSphere() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.z = 4.4;

      // Fibonacci sphere
      const count = 2200;
      const positions = new Float32Array(count * 3);
      const rands = new Float32Array(count);
      const accents = new Float32Array(count);
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = golden * i;
        positions[i * 3] = Math.cos(theta) * r;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = Math.sin(theta) * r;
        rands[i] = Math.random();
        accents[i] = Math.random() < 0.06 ? 1 : 0;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));
      geometry.setAttribute("aAccent", new THREE.BufferAttribute(accents, 1));

      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: 7 * renderer.getPixelRatio() },
          uInk: { value: new THREE.Color("#000000") },
          uLime: { value: new THREE.Color("#9FFA62") },
        },
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform float uSize;
          attribute float aRand;
          attribute float aAccent;
          varying float vDepth;
          varying float vAccent;
          void main() {
            vec3 p = position;
            float wave = sin(uTime * 1.2 + p.y * 5.0 + aRand * 6.2831) * 0.035
                       + sin(uTime * 0.7 + p.x * 3.0) * 0.025;
            p += normalize(position) * wave;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vDepth = smoothstep(-5.6, -3.2, mv.z);
            vAccent = aAccent;
            gl_PointSize = uSize * (0.45 + vDepth * 0.75) * (1.0 + aAccent * 0.6);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uInk;
          uniform vec3 uLime;
          varying float vDepth;
          varying float vAccent;
          void main() {
            vec3 col = mix(uInk, uLime, vAccent);
            float alpha = mix(0.12, 1.0, vDepth);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });

      const points = new THREE.Points(geometry, material);
      const group = new THREE.Group();
      group.add(points);
      group.rotation.z = -0.32;
      scene.add(group);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      const target = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
        target.y = (e.clientY / window.innerHeight - 0.5) * 0.6;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(mount);

      let last = performance.now();
      let raf = 0;
      const tick = (now = performance.now()) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!visible) return;
        material.uniforms.uTime.value += dt;
        points.rotation.y += dt * 0.12;
        group.rotation.x += (target.y - group.rotation.x) * 0.04;
        group.rotation.y += (target.x - group.rotation.y) * 0.04;
        renderer.render(scene, camera);
      };

      if (reduceMotion) {
        renderer.render(scene, camera);
      } else {
        tick();
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} className="pixel-sphere" aria-hidden="true" />;
}
