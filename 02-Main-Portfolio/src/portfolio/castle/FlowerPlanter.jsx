
const flowerPositions = [
  [-0.34, 0.05, 0.05],
  [-0.25, 0.24, 0.12],
  [-0.10, 0.12, 0.18],
  [0.08, 0.27, 0.10],
  [0.25, 0.13, 0.08],
  [0.39, 0.20, 0.02],
  [-0.30, 0.32, -0.10],
  [-0.12, 0.40, -0.08],
  [0.12, 0.38, -0.10],
  [0.30, 0.36, -0.06],
  [0.00, 0.50, 0.00],
  [-0.20, 0.18, -0.22],
  [0.20, 0.22, -0.20],
  [-0.40, 0.15, -0.12],
  [0.40, 0.12, -0.15],
  [0.05, 0.30, 0.20],
];

function FlowerHead({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {Array.from({ length: 7 }).map((_, i) => {
        const angle = (i / 7) * Math.PI * 2;
        const radius = i % 2 === 0 ? 0.07 : 0.11;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              (i % 3) * 0.018,
              Math.sin(angle) * radius,
            ]}
            scale={[0.8 + (i % 3) * 0.12, 0.55, 0.85]}
          >
            <sphereGeometry args={[0.075, 8, 7]} />
            <meshStandardMaterial
              color={["#59316f", "#704080", "#80518f"][i % 3]}
              roughness={1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function GreenLeaves() {
  const leaves = [
    [-0.38, 0.85, 0.05, -0.8],
    [-0.27, 0.92, 0.12, 0.6],
    [-0.12, 0.88, 0.16, -0.5],
    [0.08, 0.95, 0.12, 0.7],
    [0.28, 0.87, 0.08, -0.6],
    [0.39, 0.94, -0.02, 0.8],
    [-0.32, 1.00, -0.12, 0.5],
    [-0.10, 1.02, -0.10, -0.7],
    [0.16, 0.98, -0.12, 0.6],
    [0.34, 0.96, -0.08, -0.5],
    [-0.20, 0.91, -0.20, 0.8],
    [0.22, 0.90, -0.18, -0.6],
  ];

  return (
    <group>
      {leaves.map(([x, y, z, angle], i) => (
        <mesh
          key={i}
          position={[x, y, z]}
          rotation={[0, 0, angle]}
          scale={[0.055, 0.15, 0.025]}
        >
          <sphereGeometry args={[1, 10, 10]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#405b32" : "#617943"}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function FlowerPlanter({ position = [0, 0, 0] }) {
  const potColor = "#a18a72";
  const rimColor = "#c0a27d";

  return (
    <group position={position}>

      {/* Rectangular pedestal base */}
      <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.24, 0.68]} />
        <meshStandardMaterial color={potColor} roughness={0.88} />
      </mesh>

      {/* Lower decorative plinth */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[1.04, 0.09, 0.78]} />
        <meshStandardMaterial color={rimColor} roughness={0.85} />
      </mesh>

      {/* Main rectangular pot body */}
      <mesh position={[0, 0.57, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.02, 0.52, 0.76]} />
        <meshStandardMaterial color={potColor} roughness={0.9} />
      </mesh>

      {/* Front decorative inset */}
      <mesh position={[0, 0.57, 0.385]}>
        <boxGeometry args={[0.72, 0.27, 0.025]} />
        <meshStandardMaterial color="#927b65" roughness={0.9} />
      </mesh>

      {/* Thick upper rim */}
      <mesh position={[0, 0.86, 0]} castShadow>
        <boxGeometry args={[1.16, 0.12, 0.90]} />
        <meshStandardMaterial color={rimColor} roughness={0.82} />
      </mesh>

      {/* Dark soil */}
      <mesh position={[0, 0.925, 0]}>
        <boxGeometry args={[0.94, 0.025, 0.70]} />
        <meshStandardMaterial color="#30251d" />
      </mesh>

      {/* Green leaves beneath flowers */}
      <GreenLeaves />

      {/* Bushy dark violet flowers */}
      {flowerPositions.map((p, i) => (
        <FlowerHead
          key={i}
          position={[p[0], 1.02 + p[1], p[2]]}
          scale={i % 3 === 0 ? 0.9 : 1}
        />
      ))}

    </group>
  );
}

export default FlowerPlanter;
