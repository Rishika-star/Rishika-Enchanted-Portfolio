
import CastleTower from "./CastleTower";
import CastleFacade from "./CastleFacade";
import CircularStoneMasonry from "./CircularStoneMasonry";
import TowerWindow from "./TowerWindow";
import StoneMasonry from "./StoneMasonry";
import RoyalBanner from "./RoyalBanner";
import CastleStairs from "./CastleStairs";

function CastleStructure() {
  return (
    <group>

      {/* CENTRAL CASTLE */}
      <CastleFacade />

      {/* GRAND ENTRANCE STAIRCASE */}
<CastleStairs />

      {/* LEFT AND RIGHT CYLINDRICAL TOWERS */}
      {[-1, 1].map((side) => {
        const x = side * 8.1;
        const z = 0.65;

        return (
          <group key={side}>

            {/* Complete cylindrical tower */}
            <CastleTower
              position={[x, 0, z]}
              height={12}
              radius={2.2}
            />

            {/* Curved stone block detailing */}
            <CircularStoneMasonry
              position={[x, 0, z]}
              radius={2.2}
              height={11.7}
            />

            {/* Front Gothic tower window */}
            <TowerWindow
              position={[x, 6.0, 3.05]}
              width={0.82}
              height={1.85}
            />

            {/* Royal purple banner */}
          <RoyalBanner
  position={[x, 0.75, 3.2]}
  width={1.35}
  height={4.6}
/>

          </group>
        );
      })}

      {/* REAR CENTRAL KEEP */}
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

      {/* REAR KEEP WALL */}
      <StoneMasonry
        width={9}
        height={13.9}
        position={[0, 7, -7.57]}
      />

      <StoneMasonry
        width={5}
        height={13.9}
        position={[-4.57, 7, -5]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      <StoneMasonry
        width={5}
        height={13.9}
        position={[4.57, 7, -5]}
        rotation={[0, Math.PI / 2, 0]}
      />

    </group>
  );
}

export default CastleStructure;
