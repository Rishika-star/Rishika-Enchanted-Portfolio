
function CastleBattlements({
  width = 14,
  position = [0, 0, 0],
  depth = 0.7,
}) {
  const count = Math.floor(width / 1.35);

  return (
    <group position={position}>

      {/* Main parapet wall */}
      <mesh
        position={[0, 0.25, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, 0.5, depth]} />
        <meshStandardMaterial
          color="#66574a"
          roughness={0.95}
        />
      </mesh>

      {/* Alternating raised merlons */}
      {Array.from({ length: count }, (_, i) => {
        const x = -width / 2 + 0.7 + i * 1.35;

        return (
          <group key={i} position={[x, 0.85, 0]}>

            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.85, 1.2, depth]} />
              <meshStandardMaterial
                color="#766454"
                roughness={0.95}
              />
            </mesh>

            {/* Decorative top cap */}
            <mesh position={[0, 0.65, 0]} castShadow>
              <boxGeometry args={[0.95, 0.1, depth + 0.12]} />
              <meshStandardMaterial color="#907b63" />
            </mesh>

          </group>
        );
      })}

    </group>
  );
}

export default CastleBattlements;
