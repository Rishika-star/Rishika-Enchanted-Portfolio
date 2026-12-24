
import { Shape } from "three";

function createArch(width, height) {
  const shape = new Shape();

  const radius = width / 2;
  const straightHeight = height - radius;

  shape.moveTo(-radius, 0);
  shape.lineTo(-radius, straightHeight);

  shape.quadraticCurveTo(
    -radius * 0.9,
    height * 0.9,
    0,
    height
  );

  shape.quadraticCurveTo(
    radius * 0.9,
    height * 0.9,
    radius,
    straightHeight
  );

  shape.lineTo(radius, 0);
  shape.closePath();

  return shape;
}

function LeadBar({ start, end, z, thickness = 0.035 }) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];

  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx);

  return (
    <mesh
      position={[
        (start[0] + end[0]) / 2,
        (start[1] + end[1]) / 2,
        z,
      ]}
      rotation={[0, 0, angle]}
    >
      <boxGeometry args={[length, thickness, 0.045]} />
      <meshStandardMaterial
        color="#493020"
        roughness={0.75}
      />
    </mesh>
  );
}

function DiamondDetail({
  size = 0.28,
  z = 0,
  y = 0,
  color = "#5a321d",
}) {
  return (
    <group position={[0, y, z]}>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[size, size, 0.055]} />
        <meshStandardMaterial
          color={color}
          roughness={0.6}
        />
      </mesh>

      <mesh
        position={[0, 0, 0.035]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <boxGeometry
          args={[size * 0.55, size * 0.55, 0.04]}
        />
        <meshStandardMaterial
          color="#ffd078"
          emissive="#ff9b38"
          emissiveIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

function GothicWindow({
  position = [0, 0, 0],
  width = 0.8,
  height = 2,
  depth = 0.12,
  ornate = false,
  diamond = false,
}) {
  const archShape = createArch(width, height);

  const outerArch = createArch(
    width + (ornate ? 0.48 : 0.38),
    height + (ornate ? 0.42 : 0.34)
  );

  const innerArch = createArch(
    width + 0.18,
    height + 0.17
  );

  const centerY = height / 2;
  const glassZ = depth;
  const leadZ = depth + 0.09;

  return (
    <group position={position}>

      {/* OUTER CARVED STONE ARCH */}
      <mesh
        position={[0, -0.17, -0.08]}
        castShadow
      >
        <shapeGeometry args={[outerArch]} />
        <meshStandardMaterial
          color={ornate ? "#786653" : "#95816b"}
          roughness={0.9}
          side={2}
        />
      </mesh>

      {/* INNER RAISED STONE ARCH */}
      <mesh
        position={[0, -0.08, -0.025]}
        castShadow
      >
        <shapeGeometry args={[innerArch]} />
        <meshStandardMaterial
          color="#b09a7b"
          roughness={0.85}
          side={2}
        />
      </mesh>

      {/* DARK WINDOW RECESS */}
      <mesh position={[0, 0, 0]}>
        <shapeGeometry args={[archShape]} />
        <meshStandardMaterial
          color="#171923"
          side={2}
        />
      </mesh>

      {/* GOLDEN STAINED GLASS */}
      <mesh position={[0, 0, glassZ]}>
        <shapeGeometry args={[archShape]} />
        <meshStandardMaterial
          color="#ffd078"
          emissive="#ff9b38"
          emissiveIntensity={ornate ? 1.7 : 1.2}
          roughness={0.35}
          side={2}
        />
      </mesh>

      {/* VERTICAL STONE BORDERS */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[
            side * (width / 2 + 0.09),
            centerY,
            depth / 2,
          ]}
          castShadow
        >
          <boxGeometry args={[0.18, height + 0.15, 0.2]} />
          <meshStandardMaterial color="#95816b" />
        </mesh>
      ))}

      {/* BOTTOM STONE SILL */}
      <mesh
        position={[0, -0.08, depth / 2]}
        castShadow
      >
        <boxGeometry args={[width + 0.35, 0.18, 0.22]} />
        <meshStandardMaterial color="#95816b" />
      </mesh>

      {/* CENTRAL VERTICAL MULLION */}
      <mesh position={[0, centerY, leadZ]}>
        <boxGeometry args={[0.055, height * 0.82, 0.045]} />
        <meshStandardMaterial color="#493020" />
      </mesh>

      {/* SIMPLE GOLDEN DIAMOND */}
      {diamond && !ornate && (
        <DiamondDetail
          size={Math.min(width * 0.32, 0.3)}
          y={height * 0.76}
          z={leadZ + 0.035}
        />
      )}

      {/* ORNATE STAINED GLASS DETAILS */}
      {ornate && (
        <group>

          {/* HORIZONTAL DIVISIONS */}
          {[0.32, 0.58].map((level) => (
            <LeadBar
              key={level}
              start={[
                -width * 0.43,
                height * level,
              ]}
              end={[
                width * 0.43,
                height * level,
              ]}
              z={leadZ}
              thickness={0.04}
            />
          ))}

          {/* LEFT DIAGONAL LATTICE */}
          <LeadBar
            start={[
              -width * 0.42,
              height * 0.32,
            ]}
            end={[
              0,
              height * 0.58,
            ]}
            z={leadZ}
          />

          <LeadBar
            start={[
              -width * 0.42,
              height * 0.58,
            ]}
            end={[
              0,
              height * 0.32,
            ]}
            z={leadZ}
          />

          {/* RIGHT DIAGONAL LATTICE */}
          <LeadBar
            start={[
              0,
              height * 0.32,
            ]}
            end={[
              width * 0.42,
              height * 0.58,
            ]}
            z={leadZ}
          />

          <LeadBar
            start={[
              0,
              height * 0.58,
            ]}
            end={[
              width * 0.42,
              height * 0.32,
            ]}
            z={leadZ}
          />

          {/* DECORATIVE UPPER DIAMOND */}
          <DiamondDetail
            size={0.28}
            y={height * 0.78}
            z={leadZ + 0.035}
          />

          {/* UPPER TRACERY */}
          <LeadBar
            start={[
              -width * 0.25,
              height * 0.63,
            ]}
            end={[
              0,
              height * 0.72,
            ]}
            z={leadZ}
          />

          <LeadBar
            start={[
              0,
              height * 0.72,
            ]}
            end={[
              width * 0.25,
              height * 0.63,
            ]}
            z={leadZ}
          />

        </group>
      )}

    </group>
  );
}

export default GothicWindow;
