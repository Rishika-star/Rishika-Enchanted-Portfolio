
const stoneColors = [
  "#66564a",
  "#716052",
  "#786858",
  "#5e5045",
  "#6b5a4d",
  "#806e5d",
];

function StoneMasonry({
  width = 10,
  height = 8,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  blockWidth = 1.4,
  blockHeight = 0.65,
  depth = 0.14,
}) {
  const blocks = [];
  const rows = Math.ceil(height / blockHeight);

  for (let row = 0; row < rows; row++) {
    const offset = row % 2 === 0 ? 0 : blockWidth / 2;
    const columns = Math.ceil(width / blockWidth) + 2;

    for (let col = -1; col < columns; col++) {
      const x =
        -width / 2 +
        col * blockWidth +
        blockWidth / 2 +
        offset;

      if (
        x - blockWidth / 2 < -width / 2 ||
        x + blockWidth / 2 > width / 2
      ) continue;

      const y =
        -height / 2 +
        row * blockHeight +
        blockHeight / 2;

      const shade =
        Math.abs(row * 7 + col * 3) % stoneColors.length;

      blocks.push({ x, y, shade, key: `${row}-${col}` });
    }
  }

  return (
    <group position={position} rotation={rotation}>
      {blocks.map((block) => (
        <mesh
          key={block.key}
          position={[block.x, block.y, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[blockWidth - 0.045, blockHeight - 0.045, depth]}
          />
          <meshStandardMaterial
            color={stoneColors[block.shade]}
            roughness={0.95}
          />
        </mesh>
      ))}
    </group>
  );
}

export default StoneMasonry;
