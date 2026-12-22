import { useLoader } from "@react-three/fiber";
import {
  AdditiveBlending,
  BackSide,
  NoColorSpace,
  SRGBColorSpace,
  TextureLoader,
} from "three";
import { staticFile } from "remotion";
import { useMemo } from "react";

type EarthGlobeProps = {
  readonly frame: number;
};

export const EarthGlobe = ({ frame }: EarthGlobeProps) => {
  const dayMap = useLoader(
    TextureLoader,
    staticFile("earth-daymap-8k.jpg"),
  );
  const cloudMap = useLoader(
    TextureLoader,
    staticFile("earth-clouds-8k.jpg"),
  );

  useMemo(() => {
    dayMap.colorSpace = SRGBColorSpace;
    cloudMap.colorSpace = NoColorSpace;
    dayMap.anisotropy = 8;
    cloudMap.anisotropy = 8;
  }, [cloudMap, dayMap]);

  const rotation = -0.78 + frame * 0.004;

  return (
    <>
      <ambientLight intensity={0.44} />
      <directionalLight position={[-4, 2.5, 5]} intensity={2.2} />
      <mesh rotation={[0, rotation, 0]}>
        <sphereGeometry args={[1.2, 128, 80]} />
        <meshStandardMaterial map={dayMap} roughness={0.95} />
      </mesh>
      <mesh rotation={[0, rotation + frame * 0.0007, 0]}>
        <sphereGeometry args={[1.215, 128, 80]} />
        <meshStandardMaterial
          alphaMap={cloudMap}
          blending={AdditiveBlending}
          color="#FFFFFF"
          depthWrite={false}
          opacity={0.32}
          roughness={1}
          transparent
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.235, 128, 80]} />
        <meshBasicMaterial
          color="#6ECFC6"
          depthWrite={false}
          side={BackSide}
          transparent
          opacity={0.16}
        />
      </mesh>
    </>
  );
};
