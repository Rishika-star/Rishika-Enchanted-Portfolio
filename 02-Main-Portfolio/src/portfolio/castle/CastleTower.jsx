
function CastleTower({
  position = [0, 0, 0],
  height = 10,
  radius = 2,
}) {
  return (
    <group position={position}>

      {/* Main cylindrical tower body */}
      <mesh
        position={[0, height / 2, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          args={[
            radius,
            radius * 1.08,
            height,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#655448"
          roughness={0.95}
        />
      </mesh>

      {/* Lower decorative stone band */}
      <mesh
        position={[0, 1, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[
            radius * 1.12,
            radius * 1.12,
            0.35,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#81705e"
          roughness={0.9}
        />
      </mesh>

      {/* Upper decorative stone band */}
      <mesh
        position={[0, height - 0.5, 0]}
        castShadow
      >
        <cylinderGeometry
          args={[
            radius * 1.12,
            radius * 1.12,
            0.4,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#81705e"
          roughness={0.9}
        />
      </mesh>

      {/* Conical slate tower roof */}
      <mesh
        position={[0, height + 2.8, 0]}
        castShadow
      >
        <coneGeometry
          args={[radius * 1.2, 5.6, 32]}
        />

        <meshStandardMaterial
          color="#343744"
          roughness={0.85}
        />
      </mesh>

      {/* Decorative roof finial */}
      <mesh
        position={[0, height + 5.7, 0]}
        castShadow
      >
        <coneGeometry
          args={[0.18, 0.7, 12]}
        />

        <meshStandardMaterial
          color="#a47b4e"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

    </group>
  );
}

export default CastleTower;
