
function StoneMasonry({
  width = 14,
  height = 10,
  position = [0, 0, 0],
  blockWidth = 1.65,
  blockHeight = 0.7,
  depth = 0.18,
}) {
  const blocks = [];

  const rows = Math.ceil(height / blockHeight);

  const stoneColors = [
    "#66574b",
    "#716052",
    "#5e5045",
    "#796858",
    "#69594c",
  ];

  for (let row = 0; row < rows; row++) {
    const offset = row % 2 === 0 ? 0 : blockWidth / 2;

    const columns = Math.ceil(width / blockWidth) + 1;

    for (let col = -1; col < columns; col++) {
      const x =
        -width / 2 +
        col * blockWidth +
        blockWidth / 2 +
        offset;

      if (
        x + blockWidth / 2 > width / 2 ||
        x - blockWidth / 2 < -width / 2
      ) {
        continue;
      }

      const y =
        -height / 2 +
        row * blockHeight +
        blockHeight / 2;

      const shade =
        (row * 7 + col * 3 + 20) %
        stoneColors.length;

      blocks.push({
        x,
        y,
        shade,
        key: `${row}-${col}`,
      });
    }
  }

  return (
    <group position={position}>
      {blocks.map((block) => (
        <mesh
          key={block.key}
          position={[block.x, block.y, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[
              blockWidth - 0.055,
              blockHeight - 0.055,
              depth,
            ]}
          />

          <meshStandardMaterial
            color={stoneColors[block.shade]}
            roughness={0.96}
          />
        </mesh>
      ))}
    </group>
  );
}

export default StoneMasonry;
