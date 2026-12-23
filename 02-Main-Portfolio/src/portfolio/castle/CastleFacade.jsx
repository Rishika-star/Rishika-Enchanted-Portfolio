
import CastleRoof from "./CastleRoof";
import StoneMasonry from "./StoneMasonry";
function CastleFacade() {
  return (
    <group>

      {/* Central main building */}
      <mesh
        position={[0, 5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[14, 10, 5]} />

        <meshStandardMaterial
          color="#625347"
          roughness={0.95}
        />
      </mesh>

      {/* Raised stone masonry on central façade */}
<StoneMasonry
  width={13.8}
  height={9.8}
  position={[0, 5, 2.58]}
  blockWidth={1.35}
  blockHeight={0.55}
  depth={0.12}
/>

      {/* Left connecting wing */}
      <mesh
        position={[-7, 4, -1]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[5, 8, 5]} />

        <meshStandardMaterial
          color="#5c4d42"
          roughness={0.95}
        />
      </mesh>

      {/* Right connecting wing */}
      <mesh
        position={[7, 4, -1]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[5, 8, 5]} />

        <meshStandardMaterial
          color="#5c4d42"
          roughness={0.95}
        />
      </mesh>

      {/* Central pitched roof */}
     <CastleRoof
  width={14}
  depth={5.5}
  height={2.2}
  position={[0, 10, 0]}
/>

      {/* Left wing roof */}
      <CastleRoof
        width={5}
        depth={5.5}
        height={2}
        position={[-7, 8, -1]}
      />

      {/* Right wing roof */}
      <CastleRoof
        width={5}
        depth={5.5}
        height={2}
        position={[7, 8, -1]}
      />

    </group>
  );
}

export default CastleFacade;
