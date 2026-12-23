
import CastleTower from "./CastleTower";
import CastleFacade from "./CastleFacade";
import CastleRoof from "./CastleRoof";

function CastleStructure() {
  return (
    <group>

      {/* Main facade and connecting wings */}
      <CastleFacade />

      {/* Left grand tower */}
      <CastleTower
        position={[-10, 0, 0]}
        height={10}
        radius={2}
      />

      {/* Right grand tower */}
      <CastleTower
        position={[10, 0, 0]}
        height={10}
        radius={2}
      />

      {/* Rear central keep */}
      <mesh
        position={[0, 7, -5]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[9, 14, 5]} />

        <meshStandardMaterial
          color="#574a40"
          roughness={0.95}
        />
      </mesh>

      {/* Rear keep roof */}
   <CastleRoof
  width={9}
  depth={5.5}
  height={4}
  position={[0, 14, -5]}
  color="#303441"
  showGable={true}
/>

    </group>
  );
}

export default CastleStructure;
