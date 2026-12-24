
import { Shape } from "three";

function createBannerShape(width, height, inset = 0) {
  const shape = new Shape();

  shape.moveTo(-width / 2 + inset, height - inset);
  shape.lineTo(width / 2 - inset, height - inset);
  shape.lineTo(width / 2 - inset, 0.55);
  shape.lineTo(0, inset);
  shape.lineTo(-width / 2 + inset, 0.55);
  shape.closePath();

  return shape;
}

function RoyalStar() {
  const points = 8;
  const outerRadius = 0.34;
  const innerRadius = 0.13;
  const shape = new Shape();

  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  shape.closePath();

  return (
    <group>
      {/* Central royal star */}
      <mesh>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial
          color="#f2c36b"
          metalness={0.75}
          roughness={0.3}
          side={2}
          emissive="#8d571c"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Small central jewel */}
      <mesh position={[0, 0, 0.035]}>
        <circleGeometry args={[0.075, 24]} />
        <meshStandardMaterial
          color="#fff0b5"
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>

      {/* Vertical decorative extensions */}
      <mesh position={[0, -0.48, -0.01]}>
        <boxGeometry args={[0.035, 0.32, 0.025]} />
        <meshStandardMaterial color="#d5a34f" metalness={0.7} />
      </mesh>
    </group>
  );
}

function RoyalBanner({
  position = [0, 0, 0],
  width = 1.15,
  height = 3.3,
}) {
  const outerShape = createBannerShape(width, height);
  const innerShape = createBannerShape(width, height, 0.075);

  return (
    <group position={position}>

      {/* Golden hanging rod */}
      <mesh
        position={[0, height + 0.08, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.045, 0.045, width + 0.32, 20]} />
        <meshStandardMaterial
          color="#d6a34f"
          metalness={0.8}
          roughness={0.28}
        />
      </mesh>

      {/* Decorative rod end finials */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (width / 2 + 0.16), height + 0.08, 0]}
        >
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            color="#edc16e"
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* Golden outer cloth silhouette */}
      <mesh position={[0, 0, 0.025]} castShadow>
        <shapeGeometry args={[outerShape]} />
        <meshStandardMaterial
          color="#c89a50"
          metalness={0.65}
          roughness={0.35}
          side={2}
        />
      </mesh>

      {/* Deep royal purple velvet */}
      <mesh position={[0, 0, 0.05]}>
        <shapeGeometry args={[innerShape]} />
        <meshStandardMaterial
          color="#25102f"
          roughness={0.95}
          side={2}
        />
      </mesh>

   

      {/* Single royal star emblem */}
      <group position={[0, height * 0.66, 0.09]}>
        <RoyalStar />
      </group>

      {/* Small golden pointed-bottom ornament */}
      <mesh position={[0, 0.12, 0.09]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial
          color="#f0c36b"
          metalness={0.8}
        />
      </mesh>

    </group>
  );
}

export default RoyalBanner;
