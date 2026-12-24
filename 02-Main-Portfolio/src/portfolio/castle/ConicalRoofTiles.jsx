
import { useMemo } from "react";
import {
  Matrix4,
  Quaternion,
  Vector3,
} from "three";

const slateColors = [
  "#343b49",
  "#363e4c",
  "#394151",
  "#323947",
  "#353d4a",
  "#3a414e",
];

function ConicalRoofTiles({
  radius = 2.4,
  height = 5.6,
  position = [0, 0, 0],
  rows = 24,
}) {
  const tiles = useMemo(() => {
    const result = [];

    const slopeLength = Math.sqrt(
      radius ** 2 + height ** 2
    );

    const cosAngle = radius / slopeLength;
    const sinAngle = height / slopeLength;

    const rowLength = slopeLength / rows;

    for (let row = 0; row < rows; row++) {
      const distance = (row + 0.5) * rowLength;

      const currentRadius = distance * cosAngle;
      const currentY = height - distance * sinAngle;

      const circumference = 2 * Math.PI * currentRadius;

      // Avoid overcrowding near the roof tip
      if (circumference < 0.45) continue;

      const tileCount = Math.max(
        4,
        Math.round(circumference / 0.38)
      );

      const tileWidth = circumference / tileCount;

      for (let col = 0; col < tileCount; col++) {
        const angle =
          (col / tileCount) * Math.PI * 2 +
          (row % 2) * Math.PI / tileCount;

        // Local horizontal direction
        const tangent = new Vector3(
          -Math.sin(angle),
          0,
          Math.cos(angle)
        );

        // Direction along the sloping roof
        const slopeDirection = new Vector3(
          cosAngle * Math.cos(angle),
          -sinAngle,
          cosAngle * Math.sin(angle)
        );

        // Surface normal
        const normal = new Vector3(
          sinAngle * Math.cos(angle),
          cosAngle,
          sinAngle * Math.sin(angle)
        );

        const matrix = new Matrix4().makeBasis(
          tangent,
          slopeDirection,
          normal
        );

        const quaternion = new Quaternion()
          .setFromRotationMatrix(matrix);

        // Place tile slightly outside cone surface
        const tileCenter = new Vector3(
          currentRadius * Math.cos(angle),
          currentY,
          currentRadius * Math.sin(angle)
        );

        tileCenter.addScaledVector(normal, 0.045);

        result.push({
          key: `${row}-${col}`,

          position: tileCenter.toArray(),

          quaternion: quaternion.toArray(),

          width: tileWidth * 1.04,

          length: rowLength * 1.12,

          color: slateColors[
            (row * 3 + col * 5) % slateColors.length
          ],
        });
      }
    }

    return result;
  }, [radius, height, rows]);

  return (
    <group position={position}>
      {tiles.map((tile) => (
        <mesh
          key={tile.key}
          position={tile.position}
          quaternion={tile.quaternion}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[
              tile.width,
              tile.length,
              0.045,
            ]}
          />

          <meshStandardMaterial
            color={tile.color}
            roughness={0.9}
            metalness={0.04}
          />
        </mesh>
      ))}

      {/* Roof tip finishing */}
      <mesh
        position={[0, height + 0.02, 0]}
        castShadow
      >
        <coneGeometry args={[0.12, 0.24, 16]} />

        <meshStandardMaterial
          color="#414957"
          roughness={0.85}
        />
      </mesh>
    </group>
  );
}

export default ConicalRoofTiles;
