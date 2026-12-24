
import { useMemo } from "react";
import { Shape } from "three";

const stoneColors = [
  "#66564a",
  "#716052",
  "#786858",
  "#5e5045",
  "#6b5a4d",
  "#806e5d",
  "#756352",
];

function CastleRoof({
  width = 8,
  depth = 6,
  height = 3.5,
  position = [0, 0, 0],
  color = "#303746",
  wallColor = "#51473f",
  showGable = true,
}) {
  const halfWidth = width / 2;

  const slopeLength = Math.sqrt(
    halfWidth ** 2 + height ** 2
  );

  const angle = Math.atan2(height, halfWidth);

  // Triangular gable shape
  const gableShape = useMemo(() => {
    const shape = new Shape();

    shape.moveTo(-halfWidth, 0);
    shape.lineTo(0, height);
    shape.lineTo(halfWidth, 0);
    shape.closePath();

    return shape;
  }, [halfWidth, height]);

  // Individual stones fitted inside the triangular gable
  const gableStones = useMemo(() => {
    const stones = [];
    const blockHeight = 0.48;
    const blockWidth = 1.15;
    const rows = Math.ceil(height / blockHeight);

    for (let row = 0; row < rows; row++) {
      const y = (row + 0.5) * blockHeight;

      if (y >= height) continue;

      // Triangle becomes narrower towards its peak
      const availableHalfWidth =
        halfWidth * (1 - y / height);

      const availableWidth = availableHalfWidth * 2;
      const columns = Math.floor(
        availableWidth / blockWidth
      );

      for (let col = 0; col < columns; col++) {
        const actualWidth = availableWidth / columns;
        const offset = row % 2 === 0
          ? 0
          : actualWidth * 0.25;

        const x =
          -availableHalfWidth +
          actualWidth / 2 +
          col * actualWidth +
          offset;

        // Keep every stone inside the triangular boundary
        if (
          Math.abs(x) + actualWidth / 2 >
          availableHalfWidth + 0.001
        ) {
          continue;
        }

        stones.push({
          key: `${row}-${col}`,
          position: [
            x,
            y,
            depth / 2 + 0.205,
          ],
          width: actualWidth - 0.045,
          height: blockHeight - 0.045,
          color:
            stoneColors[
              (row * 3 + col * 5) % stoneColors.length
            ],
        });
      }
    }

    return stones;
  }, [halfWidth, height, depth]);

  return (
    <group position={position}>

      {/* LEFT ROOF SLOPE */}
      <mesh
        position={[-width / 4, height / 2, 0]}
        rotation={[0, 0, angle]}
        castShadow
        receiveShadow={false}
      >
        <boxGeometry args={[slopeLength, 0.32, depth]} />
        <meshStandardMaterial
          color={color}
          roughness={0.88}
        />
      </mesh>

      {/* RIGHT ROOF SLOPE */}
      <mesh
        position={[width / 4, height / 2, 0]}
        rotation={[0, 0, -angle]}
        castShadow={false}
        receiveShadow={false}
      >
        <boxGeometry args={[slopeLength, 0.32, depth]} />
        <meshStandardMaterial
          color={color}
          roughness={0.88}
        />
      </mesh>

      {/* FRONT STONE GABLE BASE */}
      {showGable && (
        <mesh
          position={[0, 0, depth / 2 + 0.18]}
          castShadow
          receiveShadow
        >
          <shapeGeometry args={[gableShape]} />
          <meshStandardMaterial
            color={wallColor}
            roughness={0.95}
            side={2}
          />
        </mesh>
      )}

      {/* INDIVIDUAL FRONT GABLE STONES */}
      {showGable &&
        gableStones.map((stone) => (
          <mesh
            key={stone.key}
            position={stone.position}
            castShadow
            receiveShadow
          >
            <boxGeometry
              args={[
                stone.width,
                stone.height,
                0.12,
              ]}
            />
            <meshStandardMaterial
              color={stone.color}
              roughness={0.95}
            />
          </mesh>
        ))}

      {/* BACK STONE GABLE */}
      {showGable && (
        <mesh
          position={[0, 0, -depth / 2 - 0.05]}
          rotation={[0, Math.PI, 0]}
          castShadow
        >
          <shapeGeometry args={[gableShape]} />
          <meshStandardMaterial
            color={wallColor}
            roughness={0.95}
            side={2}
          />
        </mesh>
      )}

      {/* FRONT LEFT ROOF EDGE */}
      <mesh
        position={[-width / 4, height / 2, depth / 2 + 0.08]}
        rotation={[0, 0, angle]}
        castShadow
      >
        <boxGeometry args={[slopeLength, 0.18, 0.18]} />
        <meshStandardMaterial
          color="#4b4b55"
          roughness={0.85}
        />
      </mesh>

      {/* FRONT RIGHT ROOF EDGE */}
      <mesh
        position={[width / 4, height / 2, depth / 2 + 0.08]}
        rotation={[0, 0, -angle]}
        castShadow
      >
        <boxGeometry args={[slopeLength, 0.18, 0.18]} />
        <meshStandardMaterial
          color="#4b4b55"
          roughness={0.85}
        />
      </mesh>

      {/* RIDGE CAP */}
      <mesh
        position={[0, height + 0.12, 0]}
        castShadow
      >
        <boxGeometry args={[0.38, 0.28, depth + 0.2]} />
        <meshStandardMaterial
          color="#55515a"
          roughness={0.82}
        />
      </mesh>

    </group>
  );
}

export default CastleRoof;
