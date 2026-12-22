import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { EarthGlobe } from "./EarthGlobe";

const Caption = ({
  children,
  from,
  to,
}: {
  readonly children: string;
  readonly from: number;
  readonly to: number;
}) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name="Editorial caption"
      style={{
        position: "absolute",
        left: 112,
        bottom: 92,
        maxWidth: 1320,
        padding: "20px 28px",
        borderLeft: "3px solid #66E6E0",
        borderRadius: 3,
        backgroundColor: "rgba(11, 33, 25, 0.76)",
        color: "#F3F0E6",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: 56,
        fontWeight: 500,
        lineHeight: 1.12,
        letterSpacing: "0.01em",
        opacity: interpolate(
          frame,
          [from, from + 12, to - 14, to],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
        translate: interpolate(
          frame,
          [from, from + 12],
          ["0px 24px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

const SpaceObservation = () => {
  const frame = useCurrentFrame();
  const { height, width } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 46%, #14333C 0%, #091D28 55%, #030A11 100%)",
        opacity: interpolate(frame, [0, 10, 118, 150], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.42, 0, 0.58, 1),
        }),
      }}
    >
      <ThreeCanvas
        name="Textured Earth in 3D"
        width={width}
        height={height}
        camera={{
          fov: 36,
          position: [
            0,
            0,
            interpolate(frame, [0, 118, 150], [5.3, 2.65, 2.4], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          ],
        }}
        gl={{ alpha: true, antialias: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <EarthGlobe frame={frame} />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(3,10,17,0.48) 0%, rgba(3,10,17,0.08) 58%, rgba(3,10,17,0.04) 100%)",
          pointerEvents: "none",
        }}
      />
      <Caption from={60} to={150}>
        Observing coffee from space
      </Caption>
    </AbsoluteFill>
  );
};

const AndesCloudTransition = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B2119",
        opacity: interpolate(frame, [0, 18, 83, 105], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.42, 0, 0.58, 1),
        }),
      }}
    >
      <Video
        name="GOES-16 clouds over the Andes"
        src={staticFile("andes-wave-clouds-noaa.webm")}
        objectFit="cover"
        muted
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          scale: interpolate(frame, [0, 105], [1.01, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.linear,
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,21,29,0.06) 0%, rgba(7,21,29,0.48) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const CoffeeLandscape = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(frame, [0, 18, 102, 120], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.42, 0, 0.58, 1),
        }),
      }}
    >
      <Img
        name="Coffee farm landscape — Pitalito"
        src={staticFile("finca-pitalito-huila.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: interpolate(frame, [0, 120], [1.01, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.25, 1),
          }),
          translate: interpolate(frame, [0, 120], ["0px 0px", "-18px -8px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.25, 1),
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,21,15,0.08) 10%, rgba(7,21,15,0.12) 48%, rgba(7,21,15,0.7) 100%)",
          pointerEvents: "none",
        }}
      />
      <Caption from={30} to={120}>
        Terrain and clouds hide plot changes
      </Caption>
    </AbsoluteFill>
  );
};

const HarvestDetails = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#102319",
        opacity: interpolate(frame, [0, 15, 88, 105], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.42, 0, 0.58, 1),
        }),
      }}
    >
      <Sequence durationInFrames={55} layout="none">
        <Img
          name="Coffee harvesters at work"
          src={staticFile("coffee-triangle-012.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "58% 50%",
            scale: interpolate(frame, [0, 55], [1.02, 1.18], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          }}
        />
      </Sequence>
      <Sequence from={45} durationInFrames={60} layout="none">
        <Img
          name="Ripe and unripe coffee cherries"
          src={staticFile("coffee-triangle-049.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 44%",
            opacity: interpolate(frame, [45, 57, 105], [0, 1, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.42, 0, 0.58, 1),
            }),
            scale: interpolate(frame, [45, 105], [1.05, 1.2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          }}
        />
      </Sequence>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(7,21,15,0.28) 0%, transparent 58%), linear-gradient(180deg, transparent 55%, rgba(7,21,15,0.48) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const BrandClose = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(frame, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.42, 0, 0.58, 1),
        }),
      }}
    >
      <Img
        name="Coffee farm closing landscape"
        src={staticFile("finca-pitalito-huila.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 56%",
          scale: interpolate(frame, [0, 60], [1.04, 1.12], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.25, 1),
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(9,31,23,0.12) 0%, rgba(9,31,23,0.18) 35%, rgba(9,31,23,0.78) 100%)",
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <Img
        name="Original TerraVida logo"
        src={staticFile("chat-attachments/logo_terravida.webp")}
        style={{
          position: "absolute",
          left: "50%",
          top: "38%",
          width: 260,
          height: 260,
          objectFit: "contain",
          translate: "-50% -50%",

          opacity: interpolate(frame, [5, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          }),

          filter: "drop-shadow(0 0 24px rgba(210, 232, 198, 0.3))",
          scale: 3.071
        }}
      />
      <Interactive.Div
        name="TerraVida closing subtitle"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 132,
          padding: "0 120px",
          color: "#F3F0E6",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1.2,
          letterSpacing: "0.01em",
          textAlign: "center",
          opacity: interpolate(frame, [14, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Explainable satellite evidence for field decisions
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const TerraVidaOpening = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#07151D" }}>
      <Audio
        name="Scene 1 master narrator"
        src={staticFile("vo-escena1.mp3")}
        volume={1}
      />
      <Sequence durationInFrames={150} layout="none">
        <SpaceObservation />
      </Sequence>
      <Sequence from={120} durationInFrames={105} layout="none">
        <AndesCloudTransition />
      </Sequence>
      <Sequence from={210} durationInFrames={120} layout="none">
        <CoffeeLandscape />
      </Sequence>
      <Sequence from={315} durationInFrames={105} layout="none">
        <HarvestDetails />
      </Sequence>
      <Sequence from={390} durationInFrames={60} layout="none">
        <BrandClose />
      </Sequence>
    </AbsoluteFill>
  );
};
