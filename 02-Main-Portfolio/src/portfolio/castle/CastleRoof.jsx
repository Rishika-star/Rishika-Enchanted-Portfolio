
import { Shape } from "three";

function CastleRoof({
  width = 8,
  depth = 6,
  height = 2.5,
  position = [0, 0, 0],
  color = "#343744",
  showGable = true,
}) {
  const slopeLength = Math.sqrt(
    (width / 2) ** 2 + height ** 2
  );

  const angle = Math.atan((2 * height) / width);

  const gableShape = new Shape();

  gableShape.moveTo(-width / 2, 0);
  gableShape.lineTo(0, height);
  gableShape.lineTo(width / 2, 0);
  gableShape.closePath();

  return (
    <group position={position}>

      {/* Left roof slope */}
      <mesh
        position={[-width / 4, height / 2, 0]}
        rotation={[0, 0, angle]}
        castShadow
      >
        <boxGeometry
          args={[slopeLength, 0.3, depth]}
        />
        <meshStandardMaterial
          color={color}
          roughness={0.9}
        />
      </mesh>

      {/* Right roof slope */}
      <mesh
        position={[width / 4, height / 2, 0]}
        rotation={[0, 0, -angle]}
        castShadow
      >
        <boxGeometry
          args={[slopeLength, 0.3, depth]}
        />
        <meshStandardMaterial
          color={color}
          roughness={0.9}
        />
      </mesh>

      {/* Front triangular gable */}
      {showGable && (
        <mesh
          position={[0, 0, depth / 2 + 0.16]}
        >
          <shapeGeometry args={[gableShape]} />

          <meshStandardMaterial
            color="#51473f"
            roughness={0.95}
            side={2}
          />
        </mesh>
      )}

    </group>
  );
}

export default CastleRoof;
