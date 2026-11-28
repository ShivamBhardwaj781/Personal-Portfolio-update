// A floor of dots behind the home page's "Live in production" section (three.js via React Three Fiber, custom shader).
// - It swells slowly; the pointer sends ripples through it (a ray from the camera finds where the pointer meets the
//   floor), and each time the product in view changes, a crest runs out from the centre in that product's colour.
// - Original code for this site. Loaded on demand, only on large screens with WebGL and motion allowed; rendering
//   stops while it's off screen. Purely decorative: aria-hidden, no pointer events of its own.
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const COLS = 110;
const ROWS = 64;
const SPAN_X = 30;
const SPAN_Y = 18;

export interface FieldPointer {
  /** Normalised device coordinates over the canvas: -1…1, y up. */
  x: number;
  y: number;
  inside: boolean;
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPointerOn;
  uniform float uPulse;
  uniform float uPixelRatio;
  varying float vGlow;
  varying float vFade;
  void main() {
    vec3 p = position;
    float swell = sin(p.x * 0.45 + uTime * 0.5) * cos(p.y * 0.55 + uTime * 0.4) * 0.12;
    float dp = distance(p.xy, uPointer);
    float ripple = uPointerOn * exp(-dp * 0.9) * sin(dp * 5.0 - uTime * 4.5) * 0.28;
    float age = uTime - uPulse;
    float crest = step(0.0, age) * exp(-pow((length(p.xy) - age * 4.0) * 1.3, 2.0)) * exp(-age * 0.45);
    p.z += swell + ripple + crest * 0.6;
    vGlow = clamp(crest * 1.1 + uPointerOn * exp(-dp * 1.1) * 0.8, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFade = smoothstep(19.0, 8.0, -mv.z);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.4 + vGlow * 3.2) * uPixelRatio * (9.0 / -mv.z);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uTint;
  varying float vGlow;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d) * vFade * (0.42 + vGlow * 0.55);
    gl_FragColor = vec4(mix(uBase, uTint, vGlow), a);
  }
`;

const PLANE = new THREE.Plane();
const NORMAL = new THREE.Vector3();
const HIT = new THREE.Vector3();
const NDC = new THREE.Vector2();
const TARGET = new THREE.Color();
const QUAT = new THREE.Quaternion();
const ORIGIN = new THREE.Vector3();
const LOCAL = new THREE.Vector2();

function Field({ tint, pulseKey, pointer }: { tint: string; pulseKey: number; pointer: MutableRefObject<FieldPointer> }) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const pulsePending = useRef(true);
  const gl = useThree((s) => s.gl);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  const geometry = useMemo(() => {
    const pos = new Float32Array(COLS * ROWS * 3);
    let k = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        pos[k++] = (c / (COLS - 1) - 0.5) * SPAN_X;
        pos[k++] = (r / (ROWS - 1) - 0.5) * SPAN_Y;
        pos[k++] = 0;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  // Created once; later tints are eased in frame by frame.
  const [uniforms] = useState(() => ({
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uPointerOn: { value: 0 },
    uPulse: { value: -100 },
    uPixelRatio: { value: 1 },
    uBase: { value: new THREE.Color('#6b7180') },
    uTint: { value: new THREE.Color(tint) },
  }));

  // A new product: start a crest on the next frame.
  useEffect(() => {
    pulsePending.current = true;
  }, [pulseKey]);

  useFrame((state, dt) => {
    const m = material.current;
    const mesh = points.current;
    if (!m || !mesh) return;
    const u = m.uniforms;
    const t = state.clock.elapsedTime;
    u.uTime.value = t;
    u.uPixelRatio.value = gl.getPixelRatio();
    if (pulsePending.current) {
      pulsePending.current = false;
      u.uPulse.value = t;
    }
    (u.uTint.value as THREE.Color).lerp(TARGET.set(tint), 1 - Math.exp(-3 * dt));

    // Where does the pointer meet the floor? Work in the floor's own coordinates.
    const p = pointer.current;
    u.uPointerOn.value = THREE.MathUtils.damp(u.uPointerOn.value, p.inside ? 1 : 0, 4, dt);
    if (p.inside) {
      NORMAL.set(0, 0, 1).applyQuaternion(mesh.getWorldQuaternion(QUAT));
      PLANE.setFromNormalAndCoplanarPoint(NORMAL, mesh.getWorldPosition(ORIGIN));
      raycaster.setFromCamera(NDC.set(p.x, p.y), state.camera);
      if (raycaster.ray.intersectPlane(PLANE, HIT)) {
        mesh.worldToLocal(HIT);
        (u.uPointer.value as THREE.Vector2).lerp(LOCAL.set(HIT.x, HIT.y), 1 - Math.exp(-10 * dt));
      }
    }
  });

  return (
    <points ref={points} geometry={geometry} rotation={[-1.05, 0, 0]} position={[0, -1.6, -1]}>
      <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} />
    </points>
  );
}

export default function LatticeField({ tint, pulseKey, pointer }: { tint: string; pulseKey: number; pointer: MutableRefObject<FieldPointer> }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={host} className="absolute inset-0">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        aria-hidden
      >
        <Field tint={tint} pulseKey={pulseKey} pointer={pointer} />
      </Canvas>
    </div>
  );
}
