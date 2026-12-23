
import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Spherical, Vector3 } from "three";

import CastleStructure from "./CastleStructure";

function TrackpadRotation() {
  const { camera, gl } = useThree();

  useEffect(() => {
    const element = gl.domElement;
    const target = new Vector3(0, 9, 0);

    function handleWheel(event) {
      // Trackpad horizontal/vertical gestures
      // are used for rotation.
      if (event.ctrlKey) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      const offset = camera.position.clone().sub(target);
      const spherical = new Spherical().setFromVector3(offset);

      spherical.theta -= event.deltaX * 0.004;
      spherical.phi -= event.deltaY * 0.004;

      spherical.phi = Math.max(
        0.45,
        Math.min(Math.PI / 2 - 0.05, spherical.phi)
      );

      spherical.radius = Math.max(
        24,
        Math.min(65, spherical.radius)
      );

      offset.setFromSpherical(spherical);

      camera.position.copy(target).add(offset);
      camera.lookAt(target);
    }

    element.addEventListener("wheel", handleWheel, {
      passive: false,
      capture: true,
    });

    return () => {
      element.removeEventListener("wheel", handleWheel, true);
    };
  }, [camera, gl]);

  return null;
}

function CastleScene() {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 13, 38],
        fov: 42,
        near: 0.1,
        far: 150,
      }}
    >
      <color attach="background" args={["#10111c"]} />

      <ambientLight intensity={0.65} />

      <directionalLight
        position={[10, 20, 15]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <pointLight
        position={[0, 8, 12]}
        color="#ffbd76"
        intensity={35}
        distance={45}
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.2, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#191820"
          roughness={1}
        />
      </mesh>

      <CastleStructure />

      <OrbitControls
        makeDefault
        enableRotate
        enableZoom
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={1}
        zoomSpeed={1}
        minDistance={24}
        maxDistance={65}
        minPolarAngle={0.45}
        maxPolarAngle={1.5}
        target={[0, 9, 0]}
        mouseButtons={{
          LEFT: 0,
          MIDDLE: 1,
          RIGHT: 2,
        }}
        touches={{
          ONE: 0,
          TWO: 2,
        }}
      />

      <TrackpadRotation />
    </Canvas>
  );
}

export default CastleScene;
