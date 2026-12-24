
import { useMemo } from "react";
import { Shape } from "three";

function createPointedArch(width, height) {
  const shape = new Shape();

  const half = width / 2;
  const spring = height * 0.68;

  shape.moveTo(-half, 0);
  shape.lineTo(-half, spring);

  shape.quadraticCurveTo(
    -half * 0.9,
    height * 0.88,
    0,
    height
  );

  shape.quadraticCurveTo(
    half * 0.9,
    height * 0.88,
    half,
    spring
  );

  shape.lineTo(half, 0);
  shape.closePath();

  return shape;
}

function LeadBar({ start, end, z = 0.1, thickness = 0.025 }) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];

  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx);

  return (
    <mesh
      position={[
        (start[0] + end[0]) / 2,
        (start[1] + end[1]) / 2,
        z,
      ]}
      rotation={[0, 0, angle]}
    >
      <boxGeometry args={[length, thickness, 0.025]} />
      <meshStandardMaterial color="#493426" />
    </mesh>
  );
}

function TowerWindow({
  position = [0, 0, 0],
  width = 0.72,
  height = 1.65,
}) {
  const frameShape = useMemo(
    () => createPointedArch(width + 0.24, height + 0.24),
    [width, height]
  );

  const glassShape = useMemo(
    () => createPointedArch(width, height),
    [width, height]
  );

  const lattice = useMemo(() => {
    const bars = [];
    const half = width * 0.34;

    // Two elegant diamond sections
    const diamondHeight = height * 0.25;
    const centerY = height * 0.39;

    for (let i = 0; i < 2; i++) {
      const y = centerY + i * diamondHeight;

      bars.push(
        {
          start: [-half, y],
          end: [0, y + diamondHeight * 0.5],
        },
        {
          start: [0, y + diamondHeight * 0.5],
          end: [half, y],
        },
        {
          start: [-half, y],
          end: [0, y - diamondHeight * 0.5],
        },
        {
          start: [0, y - diamondHeight * 0.5],
          end: [half, y],
        }
      );
    }

    return bars;
  }, [width, height]);

  return (
    <group position={position}>

      {/* Outer raised stone frame */}
      <mesh position={[0, 0, 0]} castShadow>
        <shapeGeometry args={[frameShape]} />
        <meshStandardMaterial
          color="#a18a6d"
          roughness={0.9}
          side={2}
        />
      </mesh>

      {/* Recessed dark window */}
      <mesh position={[0, 0.12, 0.025]}>
        <shapeGeometry args={[glassShape]} />
        <meshStandardMaterial
          color="#211d20"
          side={2}
        />
      </mesh>

      {/* Warm glowing glass */}
      <mesh position={[0, 0.12, 0.055]}>
        <shapeGeometry args={[glassShape]} />
        <meshStandardMaterial
          color="#f4b94f"
          emissive="#ff9d32"
          emissiveIntensity={1.5}
          roughness={0.35}
          side={2}
        />
      </mesh>

      {/* Diamond stained glass detailing */}
      {lattice.map((bar, index) => (
        <LeadBar
          key={index}
          start={bar.start}
          end={bar.end}
          z={0.105}
        />
      ))}

      {/* Central vertical divider */}
      <mesh position={[0, height * 0.48, 0.11]}>
        <boxGeometry
          args={[0.045, height * 0.85, 0.035]}
        />
        <meshStandardMaterial color="#493426" />
      </mesh>

      {/* Horizontal lower divider */}
      <mesh position={[0, height * 0.30, 0.11]}>
        <boxGeometry
          args={[width * 0.82, 0.04, 0.035]}
        />
        <meshStandardMaterial color="#493426" />
      </mesh>

      {/* Projecting stone sill */}
      <mesh position={[0, -0.1, 0.04]} castShadow>
        <boxGeometry
          args={[width + 0.42, 0.16, 0.28]}
        />
        <meshStandardMaterial
          color="#95816b"
          roughness={0.9}
        />
      </mesh>

    </group>
  );
}

export default TowerWindow;
