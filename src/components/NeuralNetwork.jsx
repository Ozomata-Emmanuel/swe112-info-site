import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralNetwork({ nodeCount = 80 }) {
  const groupRef = useRef();
  const meshRef = useRef();

  const velocityRef = useRef([]);
  const cursorRef = useRef(new THREE.Vector3());
  const lastCursorMoveRef = useRef(0);

  const { camera, gl } = useThree();

  // ---------- Cursor Tracking (raycast to plane) ----------
  const getCursorWorld = (event) => {
    const rect = gl.domElement.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

    const vec = new THREE.Vector3(x, y, 0.5);
    vec.unproject(camera);

    const dir = vec.sub(camera.position).normalize();
    const distance = -camera.position.z / dir.z;

    return camera.position.clone().add(dir.multiplyScalar(distance));
  };

  // ---------- Network Generation ----------
  const { positions, edges } = useMemo(() => {
    const positions = Array.from({ length: nodeCount }, () => {
      const r = 2 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      return new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
    });

    const edges = [];

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const d = positions[i].distanceTo(positions[j]);
        if (d < 2.4) {
          edges.push({
            a: i,
            b: j,
            strength: 1 - d / 2.4,
          });
        }
      }
    }

    return { positions, edges };
  }, [nodeCount]);

  // ---------- Init velocities ----------
  useMemo(() => {
    velocityRef.current = Array.from({ length: nodeCount }, () =>
      new THREE.Vector3(
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.01
      )
    );
  }, [nodeCount]);

  // ---------- Mouse Interaction ----------
  const handlePointerMove = (e) => {
    cursorRef.current.copy(getCursorWorld(e));
    lastCursorMoveRef.current = performance.now();
  };

  // ---------- Frame Simulation ----------
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    const idleMode =
      performance.now() - lastCursorMoveRef.current > 1200;

    const cursorInfluence = new THREE.Vector3();

    if (!idleMode) {
      cursorInfluence.copy(cursorRef.current);
    } else {
      // autonomous drift target (smooth orbital field)
      cursorInfluence.set(
        Math.sin(t * 0.3) * 2,
        Math.cos(t * 0.4) * 2,
        Math.sin(t * 0.2) * 2
      );
    }

    // global rotation (subtle, professional motion layer)
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }

    const mesh = meshRef.current;
    if (!mesh) return;

    const temp = new THREE.Vector3();
    const force = new THREE.Vector3();

    // ---------- Node physics ----------
    positions.forEach((p, i) => {
      const v = velocityRef.current[i];

      // direction to cursor
      force.subVectors(cursorInfluence, p);

      const dist = force.length();
      force.normalize();

      // nonlinear falloff (feels more “field-like”)
      const strength = idleMode
        ? 0.002
        : Math.min(0.01 / (dist * dist + 0.2), 0.02);

      force.multiplyScalar(strength);

      // velocity integration (inertia system)
      v.add(force);
      v.multiplyScalar(0.92); // damping

      // apply
      p.add(v);

      // write instance matrix
      temp.copy(p);
      mesh.setMatrixAt(i, new THREE.Matrix4().setPosition(temp));
    });

    mesh.instanceMatrix.needsUpdate = true;
  });

  // ---------- Render ----------
  return (
    <group ref={groupRef} onPointerMove={handlePointerMove}>
      {/* NODES */}


      {/* EDGES */}
      {edges.map((e, i) => {
        const a = positions[e.a];
        const b = positions[e.b];

        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={
                  new Float32Array([
                    a.x, a.y, a.z,
                    b.x, b.y, b.z,
                  ])
                }
                itemSize={3}
              />
            </bufferGeometry>

            <lineBasicMaterial
              color={new THREE.Color().setRGB(
  e.strength * 0.2,
  e.strength * 0.2,
  e.strength * 0.2
)}
              transparent
              opacity={0.12 + e.strength * 0.2}
              blending={THREE.AdditiveBlending}
            />
          </line>
        );
      })}
    </group>
  );
}

export default NeuralNetwork;