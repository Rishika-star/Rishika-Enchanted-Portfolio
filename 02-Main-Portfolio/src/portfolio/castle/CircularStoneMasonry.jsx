
import { useMemo } from "react";

const circularStoneColors = [
  "#66564a",
  "#716052",
  "#786858",
  "#5e5045",
  "#6b5a4d",
  "#806e5d",
  "#756454",
  "#625348",
];

function CircularStoneMasonry({
  radius = 2.2,
  height = 10.7,
  position = [0, 0, 0],
  blockWidth = 0.55,
  blockHeight = 0.48,
  depth = 0.20,
}) {
  const blocks = useMemo(() => {
    const result = [];

    const circumference = 2 * Math.PI * radius;
    const columns = Math.ceil(circumference / blockWidth);
    const rows = Math.ceil(height / blockHeight);

    const actualBlockWidth = circumference / columns;

    for (let row = 0; row < rows; row++) {
      const rowOffset =
        row % 2 === 0 ? 0 : Math.PI / columns;

      for (let col = 0; col < columns; col++) {
        const angle =
          (col / columns) * Math.PI * 2 + rowOffset;

        const blockRadius = radius + depth / 2 - 0.015;

        const x = Math.sin(angle) * blockRadius;
        const z = Math.cos(angle) * blockRadius;

        const y =
          0.65 + row * blockHeight + blockHeight / 2;

        const shade =
          Math.abs(row * 7 + col * 3) %
          circularStoneColors.length;

        result.push({
          key: `${row}-${col}`,
          position: [x, y, z],
          angle,
          shade,
        });
      }
    }

    return result;
  }, [radius, height, blockWidth, blockHeight, depth]);

  return (
    <group position={position}>
      {blocks.map((block) => (
        <mesh
          key={block.key}
          position={block.position}
          rotation={[0, block.angle, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[
              2 * radius * Math.sin(
                Math.PI /
                Math.ceil((2 * Math.PI * radius) / blockWidth)
              ) - 0.035,
              blockHeight - 0.035,
              depth,
            ]}
          />

          <meshStandardMaterial
            color={circularStoneColors[block.shade]}
            roughness={0.92}
          />
        </mesh>
      ))}
    </group>
  );
}

export default CircularStoneMasonry;
