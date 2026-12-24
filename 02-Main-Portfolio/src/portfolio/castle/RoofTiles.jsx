
function RoofTiles({
  width = 7,
  depth = 5.5,
  height = 2.4,
  position = [0, 0, 0],
}) {
  const tiles = [];

  const rows = 6;
  const columns = 9;

  const slopeLength = Math.sqrt(
    (width / 2) ** 2 + height ** 2
  );

  const angle = Math.atan((2 * height) / width);

  const tileWidth = width / columns;
  const tileDepth = depth / rows;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const x =
        -width / 2 +
        tileWidth / 2 +
        col * tileWidth;

      const z =
        -depth / 2 +
        tileDepth / 2 +
        row * tileDepth;

      const offset = row % 2 === 0 ? 0 : tileWidth / 2;

      const colors = [
        "#343947",
        "#3d4352",
        "#303644",
        "#454958",
      ];

      const colorIndex =
        (row * 3 + col * 7) % colors.length;

      // Left roof slope
      tiles.push(
        <mesh
          key={`left-${row}-${col}`}
          position={[
            -width / 4 + (x + offset) * 0.5,
            height / 2 + Math.abs(x) * (2 * height / width) * 0.5 + 0.04,
            z + position[2] * 0,
          ]}
          rotation={[0, 0, angle]}
        >
          <boxGeometry
            args={[
              tileWidth * 1.15,
              0.12,
              tileDepth * 1.12,
            ]}
          />
          <meshStandardMaterial
            color={colors[colorIndex]}
            roughness={0.9}
          />
        </mesh>
      );
    }
  }

  return <group position={position}>{tiles}</group>;
}

export default RoofTiles;
