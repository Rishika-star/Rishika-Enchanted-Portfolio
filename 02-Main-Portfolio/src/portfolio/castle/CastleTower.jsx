
import ConicalRoofTiles from "./ConicalRoofTiles";

function CastleTower({
  position = [0, 0, 0],
  height = 10,
  radius = 2,
}) {
  const roofRadius = radius * 1.2;
  const roofHeight = 5.6;

  const bandMaterial = "#89745f";
  const highlightMaterial = "#a18a70";
  const shadowMaterial = "#594a3d";

  return (
    <group position={position}>

      {/* MAIN CYLINDRICAL TOWER BODY */}
      <mesh
        position={[0, height / 2, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          args={[radius, radius * 1.08, height, 64]}
        />
        <meshStandardMaterial
          color="#655448"
          roughness={0.92}
        />
      </mesh>

      {/* LOWER FOUNDATION BAND */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <cylinderGeometry
          args={[radius * 1.13, radius * 1.13, 0.32, 64]}
        />
        <meshStandardMaterial
          color={bandMaterial}
          roughness={0.88}
        />
      </mesh>

      {/* LOWER BAND HIGHLIGHT */}
      <mesh position={[0, 0.76, 0]} castShadow>
        <cylinderGeometry
          args={[radius * 1.15, radius * 1.13, 0.12, 64]}
        />
        <meshStandardMaterial
          color={highlightMaterial}
          roughness={0.85}
        />
      </mesh>

      {/* LOWER BAND SHADOW LINE */}
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry
          args={[radius * 1.14, radius * 1.14, 0.10, 64]}
        />
        <meshStandardMaterial
          color={shadowMaterial}
          roughness={0.9}
        />
      </mesh>

      {/* UPPER TOWER BAND */}
      <mesh
        position={[0, height - 0.35, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          args={[radius * 1.19, radius * 1.19, 0.38, 64]}
        />
        <meshStandardMaterial
          color={bandMaterial}
          roughness={0.88}
        />
      </mesh>

      {/* UPPER CORNICE HIGHLIGHT */}
      <mesh position={[0, height - 0.12, 0]} castShadow>
        <cylinderGeometry
          args={[radius * 1.22, radius * 1.19, 0.12, 64]}
        />
        <meshStandardMaterial
          color={highlightMaterial}
          roughness={0.85}
        />
      </mesh>

      {/* SECONDARY UPPER BAND */}
      <mesh position={[0, height - 0.78, 0]} castShadow>
        <cylinderGeometry
          args={[radius * 1.13, radius * 1.13, 0.22, 64]}
        />
        <meshStandardMaterial
          color={shadowMaterial}
          roughness={0.9}
        />
      </mesh>

      {/* CONICAL ROOF FOUNDATION */}
      <mesh
        position={[0, height + roofHeight / 2, 0]}
        castShadow
        receiveShadow
      >
        <coneGeometry args={[roofRadius, roofHeight, 64]} />
        <meshStandardMaterial
          color="#303746"
          roughness={0.88}
        />
      </mesh>

      {/* INDIVIDUAL SLATE ROOF TILES */}
      <ConicalRoofTiles
        radius={roofRadius}
        height={roofHeight}
        position={[0, height, 0]}
        rows={24}
      />

      {/* DECORATIVE ROOF FINIAL */}
      <mesh
        position={[0, height + roofHeight + 0.1, 0]}
        castShadow
      >
        <coneGeometry args={[0.18, 0.7, 16]} />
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
