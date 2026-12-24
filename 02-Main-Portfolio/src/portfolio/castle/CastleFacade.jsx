
import CastleRoof from "./CastleRoof";
import StoneMasonry from "./StoneMasonry";
import StonePillar from "./StonePillar";
import CastleBattlements from "./CastleBattlements";
import GothicWindow from "./GothicWindow";
import CastleEntrance from "./CastleEntrance";

function CastleFacade() {
  return (
    <group>

      {/* LEFT WING */}
      <mesh
        position={[-8, 4, -0.5]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[4, 8, 5]} />
        <meshStandardMaterial
          color="#5c4d42"
          roughness={0.95}
        />
      </mesh>

      <StoneMasonry
        width={4}
        height={7.9}
        position={[-8, 4, 2.15]}
      />

      <StoneMasonry
        width={4}
        height={7.9}
        position={[-8, 4, -3.07]}
        rotation={[0, Math.PI, 0]}
      />

      <StoneMasonry
        width={5}
        height={7.9}
        position={[-10.07, 4, -0.5]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* RIGHT WING */}
      <mesh
        position={[8, 4, -0.5]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[4, 8, 5]} />
        <meshStandardMaterial
          color="#5c4d42"
          roughness={0.95}
        />
      </mesh>

      <StoneMasonry
        width={4}
        height={7.9}
        position={[8, 4, 2.15]}
      />

      <StoneMasonry
        width={4}
        height={7.9}
        position={[8, 4, -3.07]}
        rotation={[0, Math.PI, 0]}
      />

      <StoneMasonry
        width={5}
        height={7.9}
        position={[10.07, 4, -0.5]}
        rotation={[0, Math.PI / 2, 0]}
      />

      {/* CENTRAL BUILDING - LEFT WALL */}
      <mesh
        position={[-4.3, 5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[5.4, 10, 5]} />
        <meshStandardMaterial
          color="#625347"
          roughness={0.95}
        />
      </mesh>

      {/* CENTRAL BUILDING - RIGHT WALL */}
      <mesh
        position={[4.3, 5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[5.4, 10, 5]} />
        <meshStandardMaterial
          color="#625347"
          roughness={0.95}
        />
      </mesh>

      {/* WALL ABOVE ENTRANCE */}
      <mesh
        position={[0, 7.2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3.2, 5.6, 5]} />
        <meshStandardMaterial
          color="#625347"
          roughness={0.95}
        />
      </mesh>

      {/* CENTRAL FRONT MASONRY - LEFT */}
      <StoneMasonry
        width={5.4}
        height={9.9}
        position={[-4.3, 5, 2.57]}
      />

      {/* CENTRAL FRONT MASONRY - RIGHT */}
      <StoneMasonry
        width={5.4}
        height={9.9}
        position={[4.3, 5, 2.57]}
      />

      {/* CENTRAL FRONT MASONRY - ABOVE ENTRANCE */}
      <StoneMasonry
        width={3.2}
        height={5.5}
        position={[0, 7.25, 2.57]}
      />

      {/* CENTRAL REAR MASONRY */}
      <StoneMasonry
        width={13.9}
        height={9.9}
        position={[0, 5, -2.57]}
        rotation={[0, Math.PI, 0]}
      />

      {/* CENTRAL SIDE MASONRY */}
      <StoneMasonry
        width={5}
        height={9.9}
        position={[-7.07, 5, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      <StoneMasonry
        width={5}
        height={9.9}
        position={[7.07, 5, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />

      {/* FOUR SYMMETRICAL FACADE PILLARS */}

      <StonePillar
        position={[-5.55, 0, 3.25]}
        height={8}
        width={0.75}
        depth={0.7}
      />

      <StonePillar
        position={[-2.75, 0, 3.25]}
        height={8}
        width={0.75}
        depth={0.7}
      />

      <StonePillar
        position={[2.75, 0, 3.25]}
        height={8}
        width={0.75}
        depth={0.7}
      />

      <StonePillar
        position={[5.55, 0, 3.25]}
        height={8}
        width={0.75}
        depth={0.7}
      />

      {/* GRAND CASTLE ENTRANCE */}
      <CastleEntrance
        position={[0, 0, 2.85]}
        width={2.8}
        height={4.2}
      />

      {/* GRAND WINDOW ABOVE MAIN ENTRANCE */}
      <GothicWindow
        position={[0, 7.15, 3.05]}
        width={1.5}
        height={2.5}
        ornate={true}
      />

      {/* UPPER LEFT WINDOW */}
      <GothicWindow
        position={[-4.15, 5.8, 2.68]}
        width={1.05}
        height={1.9}
        ornate={false}
      />

      {/* UPPER RIGHT WINDOW */}
      <GothicWindow
        position={[4.15, 5.8, 2.68]}
        width={1.05}
        height={1.9}
        ornate={false}
      />

      {/* LOWER LEFT WINDOW */}
      <GothicWindow
        position={[-4.15, 2.0, 2.68]}
        width={1.05}
        height={1.9}
        ornate={false}
      />

      {/* LOWER RIGHT WINDOW */}
      <GothicWindow
        position={[4.15, 2.0, 2.68]}
        width={1.05}
        height={1.9}
        ornate={false}
      />

      {/* SIMPLE UPPER GABLE WINDOW */}
      <GothicWindow
        position={[0, 10.85, 3.12]}
        width={0.85}
        height={1.95}
        ornate={false}
        diamond={true}
      />

      {/* LEFT GABLE BORDER */}
      <mesh
        position={[-1.75, 12.25, 3.08]}
        rotation={[0, 0, 0.91]}
        castShadow
      >
        <boxGeometry args={[5.7, 0.24, 0.28]} />
        <meshStandardMaterial
          color="#a18a6d"
          roughness={0.85}
        />
      </mesh>

      {/* RIGHT GABLE BORDER */}
      <mesh
        position={[1.75, 12.25, 3.08]}
        rotation={[0, 0, -0.91]}
        castShadow
      >
        <boxGeometry args={[5.7, 0.24, 0.28]} />
        <meshStandardMaterial
          color="#a18a6d"
          roughness={0.85}
        />
      </mesh>

      {/* GABLE PEAK FINIAL */}
      <mesh
        position={[0, 14.85, 3.1]}
        castShadow
      >
        <boxGeometry args={[0.22, 0.5, 0.24]} />
        <meshStandardMaterial color="#b49a76" />
      </mesh>

      <mesh
        position={[0, 15.17, 3.1]}
        castShadow
      >
        <coneGeometry args={[0.16, 0.3, 8]} />
        <meshStandardMaterial color="#b49a76" />
      </mesh>


      {/* REAR CENTRAL BATTLEMENTS */}
      <CastleBattlements
        width={13.5}
        depth={0.75}
        position={[0, 9.8, -3.15]}
      />

      {/* LEFT REAR BATTLEMENTS */}
      <CastleBattlements
        width={3.5}
        depth={0.7}
        position={[-8, 7.8, -3.35]}
      />

      {/* RIGHT REAR BATTLEMENTS */}
      <CastleBattlements
        width={3.5}
        depth={0.7}
        position={[8, 7.8, -3.35]}
      />

      {/* CENTRAL GOTHIC ROOF */}
      <CastleRoof
        width={7}
        depth={5.5}
        height={4.5}
        position={[0, 10, 0]}
        color="#303746"
        wallColor="#625347"
      />

    </group>
  );
}

export default CastleFacade;
