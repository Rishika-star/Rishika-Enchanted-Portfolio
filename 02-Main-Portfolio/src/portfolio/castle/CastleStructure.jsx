
import CastleTower from "./CastleTower";
import CastleFacade from "./CastleFacade";
import CircularStoneMasonry from "./CircularStoneMasonry";
import TowerWindow from "./TowerWindow";
import StoneMasonry from "./StoneMasonry";
import RoyalBanner from "./RoyalBanner";
import CastleStairs from "./CastleStairs";
import FlowerPlanter from "./FlowerPlanter";



function RearSlateRoof() {
  const width = 9.8;
  const depth = 5.8;
  const roofHeight = 1.15;

  const halfDepth = depth / 2;
  const slopeLength = Math.sqrt(
    halfDepth ** 2 + roofHeight ** 2
  );
  const angle = Math.atan2(roofHeight, halfDepth);

  function SlateTiles({ side }) {
    const tileWidth = 0.62;
    const tileLength = 0.48;

    const columns = Math.ceil(width / tileWidth);
    const rows = Math.ceil(slopeLength / tileLength);

    const colors = [
      "#303b50",
      "#354258",
      "#39465d",
      "#323e53",
      "#3b485e",
    ];

    return (
      <group
        position={[0, roofHeight / 2, side * depth / 4]}
        rotation={[side * angle, 0, 0]}
      >
        {Array.from({ length: rows }).map((_, row) =>
          Array.from({ length: columns }).map((_, col) => {
            const stagger =
              row % 2 === 0 ? 0 : tileWidth / 2;

            const x =
              -width / 2 +
              tileWidth / 2 +
              col * tileWidth +
              stagger;

            const z =
              -slopeLength / 2 +
              tileLength / 2 +
              row * tileLength;

            if (
              x - tileWidth / 2 < -width / 2 ||
              x + tileWidth / 2 > width / 2 ||
              z > slopeLength / 2
            ) {
              return null;
            }

            return (
              <mesh
                key={`${row}-${col}`}
                position={[x, 0.15, z]}
                castShadow
                receiveShadow
              >
                <boxGeometry
                  args={[
                    tileWidth - 0.025,
                    0.055,
                    tileLength - 0.025,
                  ]}
                />
                <meshStandardMaterial
                  color={colors[(row * 3 + col * 2) % colors.length]}
                  roughness={0.92}
                />
              </mesh>
            );
          })
        )}
      </group>
    );
  }

  return (
    <group position={[0, 14, -5.5]}>
      {/* FRONT ROOF SLOPE */}
      <mesh
        position={[0, roofHeight / 2, depth / 4]}
        rotation={[angle, 0, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, 0.24, slopeLength]} />
        <meshStandardMaterial color="#303b50" roughness={0.9} />
      </mesh>

      {/* BACK ROOF SLOPE */}
      <mesh
        position={[0, roofHeight / 2, -depth / 4]}
        rotation={[-angle, 0, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, 0.24, slopeLength]} />
        <meshStandardMaterial color="#303b50" roughness={0.9} />
      </mesh>

      {/* INDIVIDUAL SLATE TILES */}
      <SlateTiles side={1} />
      <SlateTiles side={-1} />

      {/* RAISED STONE TRIM ON SLOPING EDGES */}
      {[1, -1].map((side) =>
        [-1, 1].map((edge) => (
          <mesh
            key={`${side}-${edge}`}
            position={[
              edge * (width / 2),
              roofHeight / 2,
              side * depth / 4,
            ]}
            rotation={[side * angle, 0, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.2, 0.2, slopeLength + 0.08]} />
            <meshStandardMaterial color="#596071" roughness={0.85} />
          </mesh>
        ))
      )}

      {/* CENTRAL HORIZONTAL RIDGE */}
      <mesh
        position={[0, roofHeight + 0.08, 0]}
        castShadow
      >
        <boxGeometry args={[width + 0.15, 0.22, 0.28]} />
        <meshStandardMaterial color="#465064" roughness={0.82} />
      </mesh>

      {/* DECORATIVE RIDGE CAPS */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            -width / 2 + i * (width / 8),
            roofHeight + 0.22,
            0,
          ]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.075, 0.075, 0.14, 8]} />
          <meshStandardMaterial color="#596071" roughness={0.8} />
        </mesh>
      ))}

      {/* FRONT ROOF EDGE */}
      <mesh position={[0, 0, depth / 2]} castShadow>
        <boxGeometry args={[width, 0.18, 0.16]} />
        <meshStandardMaterial color="#596071" roughness={0.85} />
      </mesh>

      {/* DECORATIVE FRONT ROOF CORNICE */}
      <mesh
        position={[0, -0.12, depth / 2 + 0.06]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width + 0.3, 0.22, 0.24]} />
        <meshStandardMaterial color="#89745e" roughness={0.88} />
      </mesh>

      {/* FRONT CORNER ACCENTS */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[
            side * (width / 2 + 0.08),
            -0.12,
            depth / 2 + 0.08,
          ]}
          castShadow
        >
          <boxGeometry args={[0.16, 0.28, 0.28]} />
          <meshStandardMaterial color="#a18a70" roughness={0.85} />
        </mesh>
      ))}

      {/* BACK ROOF EDGE */}
      <mesh position={[0, 0, -depth / 2]} castShadow>
        <boxGeometry args={[width, 0.18, 0.16]} />
        <meshStandardMaterial color="#596071" roughness={0.85} />
      </mesh>
    </group>
  );
}
