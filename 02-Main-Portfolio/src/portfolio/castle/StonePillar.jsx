
function StonePillar({
  position = [0, 0, 0],
  height = 8,
  width = 0.75,
  depth = 0.7,
}) {
  return (
    <group position={position}>

      {/* Projecting bottom foundation */}
      <mesh
        position={[0, 0.22, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry
          args={[width * 1.9, 0.44, depth * 1.9]}
        />
        <meshStandardMaterial
          color="#786653"
          roughness={0.9}
        />
      </mesh>

      {/* Base moulding */}
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry
          args={[width * 1.55, 0.24, depth * 1.55]}
        />
        <meshStandardMaterial color="#988067" />
      </mesh>

      {/* Main projecting shaft */}
      <mesh
        position={[0, height / 2 + 0.65, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry
          args={[width, height, depth]}
        />
        <meshStandardMaterial
          color="#927c64"
          roughness={0.88}
        />
      </mesh>

      {/* Vertical front face highlight */}
      <mesh
        position={[0, height / 2 + 0.65, depth / 2 + 0.015]}
      >
        <boxGeometry
          args={[width * 0.12, height * 0.88, 0.025]}
        />
        <meshStandardMaterial color="#aa9274" />
      </mesh>

      {/* Upper moulding */}
      <mesh
        position={[0, height + 0.72, 0]}
        castShadow
      >
        <boxGeometry
          args={[width * 1.5, 0.3, depth * 1.5]}
        />
        <meshStandardMaterial color="#a18a6c" />
      </mesh>

      {/* Decorative capital */}
      <mesh
        position={[0, height + 1.05, 0]}
        castShadow
      >
        <boxGeometry
          args={[width * 1.85, 0.48, depth * 1.85]}
        />
        <meshStandardMaterial color="#927a60" />
      </mesh>

      {/* Capital top slab */}
      <mesh
        position={[0, height + 1.34, 0]}
        castShadow
      >
        <boxGeometry
          args={[width * 2.05, 0.18, depth * 2.05]}
        />
        <meshStandardMaterial color="#ad9677" />
      </mesh>

    </group>
  );
}

export default StonePillar;
