
import { Shape, Path, ExtrudeGeometry } from "three";

function createPointedArch(width, height) {
  const shape = new Shape();
  const half = width / 2;
  const spring = height * 0.68;

  shape.moveTo(-half, 0);
  shape.lineTo(-half, spring);

  shape.quadraticCurveTo(
    -half * 0.9,
    height * 0.9,
    0,
    height
  );

  shape.quadraticCurveTo(
    half * 0.9,
    height * 0.9,
    half,
    spring
  );

  shape.lineTo(half, 0);
  shape.closePath();

  return shape;
}

function createArchRing(
  outerWidth,
  outerHeight,
  innerWidth,
  innerHeight
) {
  const shape = createPointedArch(outerWidth, outerHeight);
  const inner = createPointedArch(innerWidth, innerHeight);

  const hole = new Path();
  hole.curves = inner.curves;
  hole.currentPoint.copy(inner.currentPoint);
  shape.holes.push(hole);

  return shape;
}

function ArchLayer({
  width,
  height,
  innerWidth,
  innerHeight,
  color,
  depth,
  positionZ,
}) {
  const geometry = new ExtrudeGeometry(
    createArchRing(width, height, innerWidth, innerHeight),
    {
      depth,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
      curveSegments: 24,
    }
  );

  return (
    <mesh
      geometry={geometry}
      position={[0, 0, positionZ]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={0.88}
      />
    </mesh>
  );
}

function CastleEntrance({
  position = [0, 0, 0],
  width = 2.8,
  height = 4.2,
}) {
  return (
    <group position={position}>

      {/* Dark recessed entrance */}
      <mesh position={[0, 0, 0]}>
        <shapeGeometry
          args={[createPointedArch(width + 0.08, height + 0.08)]}
        />
        <meshStandardMaterial
          color="#171218"
          side={2}
        />
      </mesh>

      {/* Wooden double door */}
      <mesh position={[0, 0, 0.12]}>
        <shapeGeometry
          args={[createPointedArch(width, height)]}
        />
        <meshStandardMaterial
          color="#38231a"
          roughness={0.82}
          side={2}
        />
      </mesh>

      {/* Vertical wooden panels */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-0.42, 0.42].map((offset) => (
            <mesh
              key={offset}
              position={[
                side * width * 0.25 + offset * 0.65,
                height * 0.48,
                0.2,
              ]}
            >
              <boxGeometry
                args={[0.075, height * 0.7, 0.045]}
              />
              <meshStandardMaterial color="#75452c" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Central door divider */}
      <mesh position={[0, height * 0.48, 0.21]}>
        <boxGeometry
          args={[0.055, height * 0.94, 0.05]}
        />
        <meshStandardMaterial color="#211711" />
      </mesh>

      {/* Horizontal decorative door panels */}
      {[0.65, 1.25].map((y) => (
        <group key={y}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * width * 0.25, y, 0.22]}
            >
              <boxGeometry
                args={[width * 0.38, 0.09, 0.05]}
              />
              <meshStandardMaterial color="#69412a" />
            </mesh>
          ))}
        </group>
      ))}

      {/* OUTER curved Gothic stone arch */}
      <ArchLayer
        width={width + 0.9}
        height={height + 0.72}
        innerWidth={width + 0.58}
        innerHeight={height + 0.46}
        color="#806b54"
        depth={0.16}
        positionZ={0.24}
      />

      {/* MIDDLE raised stone arch */}
      <ArchLayer
        width={width + 0.58}
        height={height + 0.46}
        innerWidth={width + 0.30}
        innerHeight={height + 0.22}
        color="#b09a79"
        depth={0.19}
        positionZ={0.34}
      />

      {/* INNER decorative stone arch */}
      <ArchLayer
        width={width + 0.30}
        height={height + 0.22}
        innerWidth={width + 0.08}
        innerHeight={height + 0.08}
        color="#8e785e"
        depth={0.22}
        positionZ={0.45}
      />

      {/* Keystone at the Gothic arch peak */}
      <mesh
        position={[0, height + 0.69, 0.68]}
        castShadow
      >
        <boxGeometry args={[0.28, 0.38, 0.22]} />
        <meshStandardMaterial
          color="#c0a47c"
          roughness={0.85}
        />
      </mesh>

      {/* Small golden crest */}
      <mesh
        position={[0, height + 0.95, 0.70]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <boxGeometry args={[0.17, 0.17, 0.08]} />
        <meshStandardMaterial
          color="#c18a42"
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Golden door handles */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.18, height * 0.48, 0.29]}
        >
          <sphereGeometry args={[0.085, 20, 20]} />
          <meshStandardMaterial
            color="#d5a64e"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}

    </group>
  );
}

export default CastleEntrance;
