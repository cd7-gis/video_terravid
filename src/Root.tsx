import { Composition } from "remotion";
import { TerraVida } from "./TerraVida";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TerraVida"
        component={TerraVida}
        durationInFrames={3742}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          logoWidth: 480,
          logoHeight: 480,
        }}
      />
    </>
  );
};
