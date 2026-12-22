import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type FinalIdentityProps = {
  readonly logoWidth?: number;
  readonly logoHeight?: number;
};

type TerraVidaScene5Props = {
  readonly logoWidth?: number;
  readonly logoHeight?: number;
};

const LandReason = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#102319" }}>
      <Video
        name="Final agricultural land"
        src={staticFile("cosecha.mp4")}
        muted
        objectFit="cover"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectPosition: "50% 48%",
          scale: interpolate(frame, [0, 4 * fps], [1.02, 1.12], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.25, 1),
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(7,24,19,0.78) 0%, rgba(7,24,19,0.16) 68%, rgba(7,24,19,0.42) 100%), linear-gradient(180deg, transparent 48%, rgba(7,24,19,0.62) 100%)",
        }}
      />
      <Interactive.Div
        name="Scene 5 — land is the reason"
        style={{
          position: "absolute",
          left: 112,
          top: 112,
          color: "#77C8B2",
          fontFamily: "Inter, sans-serif",
          fontSize: 18,
          fontWeight: 750,
          letterSpacing: "0.16em",
        }}
      >
        THE LAND IS THE REASON
      </Interactive.Div>
      <Interactive.Div
        name="Scene 5 — human purpose"
        style={{
          position: "absolute",
          left: 112,
          bottom: 150,
          width: 980,
          color: "#F3F6F2",
          fontFamily: "Inter, sans-serif",
          fontSize: 70,
          fontWeight: 650,
          lineHeight: 1.05,
          letterSpacing: "-0.04em",
          opacity: interpolate(frame, [18, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Technology exists for real land
        <br />
        and real people.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const CompleteValue = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #F3F6F2 0%, #E8EFEA 100%)",
      }}
    >
      <Interactive.Div
        name="Scene 5 — complete TerraVida value"
        style={{
          position: "absolute",
          left: 112,
          top: 82,
          color: "#1E8E78",
          fontFamily: "Inter, sans-serif",
          fontSize: 18,
          fontWeight: 750,
          letterSpacing: "0.16em",
        }}
      >
        THE COMPLETE VALUE
      </Interactive.Div>
      <Interactive.Div
        name="Scene 5 — value title"
        style={{
          position: "absolute",
          left: 108,
          top: 128,
          color: "#0F2438",
          fontFamily: "Inter, sans-serif",
          fontSize: 66,
          fontWeight: 650,
          letterSpacing: "-0.04em",
        }}
      >
        From observation to understanding.
      </Interactive.Div>
      {[
        "SATELLITE OBSERVATIONS",
        "GEOSPATIAL ANALYSIS",
        "AI-ASSISTED EXPLANATIONS",
        "INFORMED FIELD OBSERVATION",
      ].map((label, index) => {
        const appear = spring({
          frame: frame - 22 - index * 18,
          fps,
          config: { damping: 200 },
        });
        return (
          <Interactive.Div
            key={label}
            name={`Scene 5 — ${label}`}
            style={{
              position: "absolute",
              left: 108 + index * 410,
              top: 390,
              width: 360,
              height: 250,
              borderRadius: 18,
              border: "1px solid rgba(15,36,56,0.10)",
              backgroundColor:
                index === 3 ? "#163B2C" : "rgba(255,255,255,0.90)",
              boxShadow: "0 24px 70px rgba(15,36,56,0.10)",
              opacity: interpolate(appear, [0, 1], [0, 1]),
              translate: interpolate(appear, [0, 1], ["0px 18px", "0px 0px"]),
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 34,
                top: 34,
                width: 54,
                height: 54,
                borderRadius: "50%",
                border: `2px solid ${index === 3 ? "#77C8B2" : "#1E8E78"}`,
                color: index === 3 ? "#77C8B2" : "#1E8E78",
                fontFamily: "Inter, sans-serif",
                fontSize: 20,
                fontWeight: 750,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                position: "absolute",
                left: 34,
                right: 34,
                bottom: 44,
                color: index === 3 ? "#F3F6F2" : "#0F2438",
                fontFamily: "Inter, sans-serif",
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1.16,
              }}
            >
              {label}
            </div>
          </Interactive.Div>
        );
      })}
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: 474 + index * 410,
            top: 514,
            width: 44,
            height: 2,
            backgroundColor: "#1E8E78",
            opacity: interpolate(frame, [50 + index * 18, 68 + index * 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

const HumanDecision = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#102319" }}>
      <Img
        name="Farmer examining coffee crops"
        src={staticFile("coffee-farmer-ciat.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 42%",
          scale: interpolate(frame, [0, 4 * fps], [1.02, 1.10], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.25, 1),
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(7,24,19,0.68) 0%, rgba(7,24,19,0.10) 62%, rgba(7,24,19,0.42) 100%), linear-gradient(180deg, transparent 45%, rgba(7,24,19,0.72) 100%)",
        }}
      />
      <Interactive.Div
        name="Scene 5 — human decision"
        style={{
          position: "absolute",
          left: 112,
          bottom: 152,
          width: 1200,
          color: "#F3F6F2",
          fontFamily: "Inter, sans-serif",
          fontSize: 74,
          fontWeight: 650,
          lineHeight: 1.04,
          letterSpacing: "-0.043em",
          opacity: interpolate(frame, [18, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Better evidence
        <br />
        <span style={{ color: "#77C8B2" }}>supports human decisions.</span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const FinalIdentity = ({
  logoWidth = 480,
  logoHeight = 480,
}: FinalIdentityProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 38%, rgba(30,142,120,0.10), transparent 28%), #F3F6F2",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "50%",
          height: 1,
          backgroundColor: "#1E8E78",
          opacity: interpolate(reveal, [0, 1], [0, 0.24]),
          scale: interpolate(reveal, [0, 1], [0, 1]),
        }}
      />
      <Img
        name="Final TerraVida brand logo"
        src={staticFile("chat-attachments/logo_terravida.webp")}
        style={{
          position: "absolute",
          left: "50%",
          top: 235,
          width: logoWidth,
          height: logoHeight,
          objectFit: "contain",
          translate: "-50% 0px",

          opacity: interpolate(frame, [10, 34], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          }),

          scale: interpolate(reveal, [0, 1], [0.92, 1]),
          borderRadius: 2
        }}
      />
      <Interactive.Div
        name="Scene 5 — TerraVida brand name"
        style={{
          position: "absolute",
          left: 180,
          right: 180,
          top: 720,
          color: "#163B2C",
          fontFamily: "Inter, sans-serif",
          fontSize: 48,
          fontWeight: 720,
          letterSpacing: "-0.03em",
          textAlign: "center",
          opacity: interpolate(frame, [34, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        TerraVida
      </Interactive.Div>
      <Interactive.Div
        name="Scene 5 — final tagline"
        style={{
          position: "absolute",
          left: 180,
          right: 180,
          bottom: 178,
          color: "#163B2C",
          fontFamily: "Inter, sans-serif",
          fontSize: 44,
          fontWeight: 620,
          lineHeight: 1.18,
          textAlign: "center",
          opacity: interpolate(frame, [48, 78], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Observe your crop with information from the land.
      </Interactive.Div>
      <Interactive.Div
        name="Scene 5 — creator signature"
        style={{
          position: "absolute",
          left: 180,
          right: 180,
          bottom: 92,
          color: "rgba(22,59,44,0.78)",
          fontFamily: "Inter, sans-serif",
          fontSize: 24,
          fontWeight: 500,
          letterSpacing: "0.04em",
          textAlign: "center",
          opacity: interpolate(frame, [48, 78], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Created by Cristian D. Cañas
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const TerraVidaScene5 = ({
  logoWidth = 480,
  logoHeight = 480,
}: TerraVidaScene5Props) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F2438" }}>
      <Audio
        name="Scene 5 master narrator"
        src={staticFile("vo-escena5.mp3")}
        volume={1}
      />
      <Sequence durationInFrames={4 * fps} layout="none">
        <LandReason />
      </Sequence>
      <Sequence from={4 * fps} durationInFrames={5 * fps} layout="none">
        <CompleteValue />
      </Sequence>
      <Sequence from={9 * fps} durationInFrames={5 * fps} layout="none">
        <HumanDecision />
      </Sequence>
      <Sequence from={14 * fps} durationInFrames={4 * fps} layout="none">
        <FinalIdentity logoWidth={logoWidth} logoHeight={logoHeight} />
      </Sequence>
    </AbsoluteFill>
  );
};
