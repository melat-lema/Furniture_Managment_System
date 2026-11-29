import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

interface HeroSceneProps {
  /** called after the first picture is drawn (so the page can fade the scene in) */
  onReady?: () => void;
  /** called when the browser cannot show 3D */
  onFail?: () => void;
}

const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

/** A soft, dark-brown blob. Placed under the chair it makes the chair look like it rests on the floor. */
function contactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (context) {
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(70,48,30,0.55)');
    gradient.addColorStop(0.55, 'rgba(70,48,30,0.2)');
    gradient.addColorStop(1, 'rgba(70,48,30,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/** A lounge chair in oat-coloured fabric with walnut legs and small brass feet. Faces +z. */
function buildChair(): THREE.Group {
  const chair = new THREE.Group();

  const fabric = new THREE.MeshPhysicalMaterial({ color: 0xd3c7b4, roughness: 0.95, sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffffff) });
  const fabricSoft = new THREE.MeshPhysicalMaterial({ color: 0xded3c1, roughness: 0.95, sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffffff) });
  const cushion = new THREE.MeshPhysicalMaterial({ color: 0x9a7753, roughness: 0.9, sheen: 0.5, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xe8d2b0) });
  const walnut = new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.55, metalness: 0 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb8892d, roughness: 0.35, metalness: 0.9 });

  const box = (width: number, height: number, depth: number, radius: number, material: THREE.Material): THREE.Mesh => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 5, radius), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // seat base and seat cushion
  const base = box(1.04, 0.22, 0.92, 0.08, fabric);
  base.position.set(0, 0.54, 0);
  const seat = box(0.9, 0.18, 0.82, 0.09, fabricSoft);
  seat.position.set(0, 0.72, 0.05);

  // back, slightly reclined
  const back = box(1.02, 0.8, 0.2, 0.1, fabric);
  back.position.set(0, 1.02, -0.4);
  back.rotation.x = -0.16;
  const backCushion = box(0.82, 0.5, 0.14, 0.09, fabricSoft);
  backCushion.position.set(0, 1.04, -0.27);
  backCushion.rotation.x = -0.16;

  // arms
  for (const side of [-1, 1]) {
    const arm = box(0.16, 0.34, 0.86, 0.07, fabric);
    arm.position.set(side * 0.55, 0.8, 0);
    chair.add(arm);
  }

  // a slim wooden frame under the seat joins the legs
  for (const side of [-1, 1]) {
    const rail = box(0.045, 0.05, 0.78, 0.015, walnut);
    rail.position.set(side * 0.47, 0.42, 0);
    chair.add(rail);
  }

  // four tapered walnut legs, splayed a little, each with a brass foot
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.02, 0.42, 24), walnut);
      leg.position.set(sx * 0.47, 0.21, sz * 0.36);
      leg.rotation.z = sx * 0.07;
      leg.rotation.x = -sz * 0.07;
      leg.castShadow = true;
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.018, 20), brass);
      foot.position.set(sx * 0.47 + sx * 0.0145, 0.009, sz * 0.36 - sz * 0.0145);
      chair.add(leg, foot);
    }
  }

  // one cushion for a bit of colour
  const pillow = box(0.34, 0.34, 0.1, 0.06, cushion);
  pillow.position.set(-0.26, 0.98, 0.1);
  pillow.rotation.set(0.1, 0.4, 0.16);

  chair.add(base, seat, back, backCushion, pillow);
  return chair;
}

export default function HeroScene({ onReady, onFail }: HeroSceneProps) {
  const mount = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReady, onFail });
  useEffect(() => {
    callbacks.current = { onReady, onFail };
  });

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smallScreen = window.matchMedia('(max-width: 767px)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !smallScreen, alpha: true, powerPreference: 'high-performance' });
    } catch {
      callbacks.current.onFail?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, smallScreen ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    host.appendChild(canvas);

    // ------------------------------------------------------------ scene: soft studio light, no decoration
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 80);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.85;

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xfff3e2, 2.0);
    key.position.set(2.5, 5, 3.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 3;
    key.shadow.camera.bottom = -3;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 16;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.02;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe8eefc, 0.6);
    fill.position.set(-4, 2, 2);
    scene.add(fill);

    const stage = new THREE.Group();
    stage.add(buildChair());
    scene.add(stage);

    // the floor is invisible; it only catches a soft shadow
    const floor = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.ShadowMaterial({ opacity: 0.18 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    stage.add(floor);

    const blobTexture = contactShadowTexture();
    const blob = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.9),
      new THREE.MeshBasicMaterial({ map: blobTexture, transparent: true, depthWrite: false, opacity: 0.7 }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.002;
    stage.add(blob);

    // ------------------------------------------------------------ layout: the camera stays well back, so the chair is calm, not huge
    let anchorX = 0;
    let anchorY = 0;
    let baseScale = 1;
    const layout = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const wide = camera.aspect > 1.15;
      camera.fov = wide ? 26 : 30;
      camera.position.set(0, wide ? 1.7 : 1.9, wide ? 10 : 12);
      camera.lookAt(0, 0.7, 0);
      anchorX = wide ? 1.9 : 0;
      anchorY = wide ? -0.35 : -1.55;
      baseScale = wide ? 1.0 : 0.95;
      camera.updateProjectionMatrix();
    };
    layout();
    const resizer = new ResizeObserver(layout);
    resizer.observe(host);

    // ------------------------------------------------------------ interaction: only a gentle lean toward the cursor
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let visible = true;
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watcher.observe(host);

    // ------------------------------------------------------------ animation
    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    let intro = reduceMotion ? 1 : 0;
    let announced = false;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const scroll = window.scrollY / Math.max(1, host.clientHeight);
      // nothing to draw when the hero is hidden, the tab is closed, or the page content has covered it
      if (!visible || document.hidden || scroll >= 1.02) return;
      elapsed += dt;

      intro = Math.min(1, intro + dt / 1.8);
      const e = easeOutCubic(intro);
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;

      stage.position.set(anchorX, anchorY, 0);
      stage.scale.setScalar(baseScale * (0.92 + 0.08 * e));
      // a slow, small sway (not a full spin), so the chair feels placed, not performing
      const sway = reduceMotion ? 0 : Math.sin(elapsed * 0.35) * 0.16;
      stage.rotation.y = 0.5 + sway + pointer.x * 0.1 + scroll * 0.45 - (1 - e) * 0.5;
      stage.rotation.x = pointer.y * 0.015;

      renderer.render(scene, camera);
      if (!announced) {
        announced = true;
        callbacks.current.onReady?.();
      }
    };
    frame = requestAnimationFrame(draw);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      callbacks.current.onFail?.();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          for (const material of materials) material.dispose();
        }
      });
      blobTexture.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={mount} className="h-full w-full" aria-hidden="true" />;
}
