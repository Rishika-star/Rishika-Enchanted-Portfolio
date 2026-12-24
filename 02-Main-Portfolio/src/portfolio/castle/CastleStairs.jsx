
function CastleStairs() {
  const steps = [
    { width: 5.4, height: 0.22, z: 4.95 },
    { width: 5.2, height: 0.44, z: 4.48 },
    { width: 5.0, height: 0.66, z: 4.01 },
    { width: 4.8, height: 0.88, z: 3.54 },
  ];

  return (
    <group>
      {steps.map((step, index) => (
        <group key={index}>

          {/* Stone step body */}
          <mesh
            position={[0, step.height / 2, step.z]}
            castShadow
            receiveShadow
          >
            <boxGeometry
              args={[step.width, step.height, 0.48]}
            />
            <meshStandardMaterial
              color="#89745f"
              roughness={0.88}
            />
          </mesh>

          {/* Golden stone top edge */}
          <mesh
            position={[
              0,
              step.height + 0.025,
              step.z + 0.02,
            ]}
            castShadow
          >
            <boxGeometry
              args={[step.width + 0.06, 0.05, 0.52]}
            />
            <meshStandardMaterial
              color="#b39a78"
              roughness={0.82}
            />
          </mesh>

        </group>
      ))}
    </group>
  );
}

export default CastleStairs;
