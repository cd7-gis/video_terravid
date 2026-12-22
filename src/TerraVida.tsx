import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { TerraVidaScene2 } from "./TerraVidaScene2";
import { TerraVidaScene3Architecture } from "./TerraVidaScene3Architecture";
import { TerraVidaScene4 } from "./TerraVidaScene4";
import { TerraVidaScene5 } from "./TerraVidaScene5";
import { TerraVidaOpening } from "./TerraVidaOpening";

type TerraVidaProps = {
  readonly logoWidth?: number;
  readonly logoHeight?: number;
};

export const TerraVida = ({
  logoWidth = 300,
  logoHeight = 300,
}: TerraVidaProps) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={450} layout="none">
        <TerraVidaOpening />
      </Sequence>
      <Sequence from={450} durationInFrames={802} layout="none">
        <TerraVidaScene2 />
      </Sequence>
      <Sequence from={1252} durationInFrames={42 * fps} layout="none">
        <TerraVidaScene3Architecture narrationSrc="vo-escena3.mp3" />
      </Sequence>
      <Sequence from={2512} durationInFrames={23 * fps} layout="none">
        <TerraVidaScene4 />
      </Sequence>
      <Sequence from={3202} durationInFrames={18 * fps} layout="none">
        <TerraVidaScene5 logoWidth={logoWidth} logoHeight={logoHeight} />
      </Sequence>
    </AbsoluteFill>
  );
};
