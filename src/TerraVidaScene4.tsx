import { Audio, Video } from "@remotion/media";
import type { ReactNode } from "react";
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

type FadeLayerProps = {
  readonly children: ReactNode;
  readonly durationInFrames: number;
};

const fade = (frame: number, durationInFrames: number) =>
  interpolate(
    frame,
    [0, 12, durationInFrames - 18, durationInFrames],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.42, 0, 0.58, 1),
    },
  );

const FadeLayer = ({ children, durationInFrames }: FadeLayerProps) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: fade(frame, durationInFrames) }}>
      {children}
    </AbsoluteFill>
  );
};

const LandToParcel = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={4 * fps}>
      <AbsoluteFill style={{ backgroundColor: "#0F2438" }}>
        <Video
          name="Cinematic coffee plantation"
          src={staticFile("cafetal.mp4")}
          muted
          objectFit="cover"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectPosition: "50% 50%",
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
              "linear-gradient(90deg, rgba(7,24,19,0.78) 0%, rgba(7,24,19,0.18) 58%, rgba(7,24,19,0.05) 100%), linear-gradient(180deg, transparent 55%, rgba(7,24,19,0.58) 100%)",
          }}
        />
        <Interactive.Div
          name="Scene 4 — land title"
          style={{
            position: "absolute",
            left: 136,
            top: 170,
            width: 760,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 82,
            fontWeight: 650,
            lineHeight: 1.02,
            letterSpacing: "-0.045em",
            translate: interpolate(frame, [8, 32], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          The land holds
          <br />
          more than it reveals.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 142,
            top: 406,
            width: interpolate(frame, [18, 75], [0, 420], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            height: 2,
            backgroundColor: "#77C8B2",
          }}
        />
        <Interactive.Div
          name="Scene 4 — land subtitle"
          style={{
            position: "absolute",
            left: 142,
            top: 438,
            color: "rgba(243,246,242,0.86)",
            fontFamily: "Inter, sans-serif",
            fontSize: 24,
            fontWeight: 520,
            opacity: interpolate(frame, [34, 58], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Physical landscape → parcel → information
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const TerritoryInterface = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  return (
    <FadeLayer durationInFrames={5 * fps}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 82% 18%, rgba(30,142,120,0.18), transparent 28%), linear-gradient(135deg, #F3F6F2 0%, #E8EFEA 100%)",
        }}
      >
        <Interactive.Div
          name="Scene 4 — territory chapter"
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
          02 / UNDERSTAND THE TERRITORY
        </Interactive.Div>
        <Interactive.Div
          name="Scene 4 — territory title"
          style={{
            position: "absolute",
            left: 108,
            top: 130,
            width: 740,
            color: "#0F2438",
            fontFamily: "Inter, sans-serif",
            fontSize: 64,
            fontWeight: 650,
            lineHeight: 1.05,
            letterSpacing: "-0.038em",
          }}
        >
          Connect the parcel
          <br />
          with context.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 112,
            top: 354,
            width: 670,
            height: 430,
            overflow: "hidden",
            borderRadius: 18,
            border: "1px solid rgba(15,36,56,0.12)",
            backgroundColor: "#163B2C",
            boxShadow: "0 30px 80px rgba(15,36,56,0.16)",
            scale: interpolate(entrance, [0, 1], [0.97, 1]),
            translate: interpolate(entrance, [0, 1], ["0px 18px", "0px 0px"]),
          }}
        >
          <Img
            name="Real TerraVida parcel map capture"
            src={staticFile(
              "chat-attachments/Captura de pantalla 2026-12-20 155329.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "45% 48%",
              scale: interpolate(frame, [0, 5 * fps], [1.02, 1.08], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.45, 0, 0.25, 1),
              }),
            }}
          />
        </div>
        <Interactive.Div
          name="Scene 4 — territory capture status"
          style={{
            position: "absolute",
            left: 112,
            top: 806,
            color: "#60736D",
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          ACTUAL PRODUCT UI · DEMONSTRATION CAPTURE · NOT LIVE
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            right: 112,
            top: 250,
            width: 884,
            height: 520,
            borderRadius: 22,
            backgroundColor: "rgba(255,255,255,0.88)",
            border: "1px solid rgba(15,36,56,0.10)",
            boxShadow: "0 24px 70px rgba(15,36,56,0.12)",
          }}
        >
          <Interactive.Div
            name="Scene 4 — indicator card title"
            style={{
              position: "absolute",
              left: 52,
              top: 48,
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 22,
              fontWeight: 720,
              letterSpacing: "0.08em",
            }}
          >
            AVAILABLE CONTEXT
          </Interactive.Div>
          {[
            ["Parcel", "Geographic boundary"],
            ["Satellite", "Vegetation observations"],
            ["Environment", "Regional and terrain context"],
          ].map(([title, detail], index) => (
            <Interactive.Div
              key={title}
              name={`Scene 4 — ${title} context`}
              style={{
                position: "absolute",
                left: 52,
                top: 116 + index * 112,
                width: 780,
                height: 82,
                borderBottom: "1px solid rgba(15,36,56,0.09)",
                color: "#0F2438",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 700 }}>{title}</div>
              <div
                style={{
                  marginTop: 8,
                  color: "#60736D",
                  fontSize: 17,
                  fontWeight: 500,
                }}
              >
                {detail}
              </div>
            </Interactive.Div>
          ))}
        </div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const EvidenceToUnderstanding = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={6 * fps}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, #0F2438 0%, #163B2C 100%)",
        }}
      >
        <Interactive.Div
          name="Scene 4 — evidence chapter"
          style={{
            position: "absolute",
            left: 112,
            top: 82,
            color: "#77C8B2",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 750,
            letterSpacing: "0.16em",
          }}
        >
          03 / FROM EVIDENCE TO UNDERSTANDING
        </Interactive.Div>
        <Interactive.Div
          name="Scene 4 — evidence title"
          style={{
            position: "absolute",
            left: 108,
            top: 140,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 68,
            fontWeight: 650,
            letterSpacing: "-0.04em",
          }}
        >
          Make the technical understandable.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 108,
            top: 260,
            width: 720,
            height: 610,
            overflow: "hidden",
            borderRadius: 18,
            border: "1px solid rgba(243,246,242,0.16)",
            backgroundColor: "#07151D",
          }}
        >
          <Img
            name="Captured TerraVida AI explanation interface"
            src={staticFile(
              "chat-attachments/Captura de pantalla 2026-12-20 155403.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 50%",
              scale: interpolate(frame, [0, 6 * fps], [1.02, 1.06], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.45, 0, 0.25, 1),
              }),
            }}
          />
        </div>
        {[
          {
            title: "EVIDENCE",
            detail: "Measured or calculated information",
            top: 286,
          },
          {
            title: "EXPLANATION",
            detail: "AI-assisted interpretation",
            top: 470,
          },
          {
            title: "HUMAN OBSERVATION",
            detail: "What deserves attention in the field",
            top: 654,
          },
        ].map((item, index) => {
          const appear = interpolate(
            frame,
            [24 + index * 38, 42 + index * 38],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          );
          return (
            <Interactive.Div
              key={item.title}
              name={`Scene 4 — ${item.title}`}
              style={{
                position: "absolute",
                right: 108,
                top: item.top,
                width: 830,
                height: 132,
                opacity: appear,
                translate: interpolate(
                  appear,
                  [0, 1],
                  ["0px 16px", "0px 0px"],
                ),
              }}
            >
              <div
                style={{
                  height: 8,
                  width: 86,
                  backgroundColor: index === 2 ? "#77C8B2" : "#1E8E78",
                  marginBottom: 18,
                }}
              />
              <div
                style={{
                  color: "#F3F6F2",
                  fontFamily: "Inter, sans-serif",
                  fontSize: 29,
                  fontWeight: 720,
                  letterSpacing: "0.04em",
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  marginTop: 10,
                  color: "rgba(243,246,242,0.72)",
                  fontFamily: "Inter, sans-serif",
                  fontSize: 19,
                  fontWeight: 480,
                }}
              >
                {item.detail}
              </div>
            </Interactive.Div>
          );
        })}
      </AbsoluteFill>
    </FadeLayer>
  );
};

const ReturnToFarmer = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={8 * fps}>
      <AbsoluteFill style={{ backgroundColor: "#102319" }}>
        <Sequence durationInFrames={5 * fps} layout="none">
          <Video
            name="Coffee farmer working in the field"
            src={staticFile("cosecha.mp4")}
            muted
            objectFit="cover"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectPosition: "50% 50%",
              scale: interpolate(frame, [0, 5 * fps], [1.02, 1.12], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.45, 0, 0.25, 1),
              }),
            }}
          />
        </Sequence>
        <Sequence from={4 * fps} durationInFrames={4 * fps} layout="none">
          <Img
            name="Coffee farm and farmer landscape"
            src={staticFile("coffee-farmer-ciat.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 44%",
              scale: interpolate(frame, [4 * fps, 8 * fps], [1.02, 1.10], {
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
              "linear-gradient(90deg, rgba(7,24,19,0.72) 0%, rgba(7,24,19,0.18) 62%, rgba(7,24,19,0.48) 100%), linear-gradient(180deg, transparent 45%, rgba(7,24,19,0.78) 100%)",
          }}
        />
        <Interactive.Div
          name="Scene 4 — return chapter"
          style={{
            position: "absolute",
            left: 112,
            top: 108,
            color: "#77C8B2",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 750,
            letterSpacing: "0.16em",
            opacity: interpolate(frame, [12, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          04 / BACK TO THE FARMER
        </Interactive.Div>
        <Interactive.Div
          name="Scene 4 — final statement"
          style={{
            position: "absolute",
            left: 112,
            bottom: 118,
            width: 1100,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 72,
            fontWeight: 650,
            lineHeight: 1.04,
            letterSpacing: "-0.042em",
            opacity: interpolate(frame, [90, 120], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [90, 120], ["0px 22px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Technology makes information clearer.
          <br />
          <span style={{ color: "#77C8B2" }}>
            People turn understanding into action.
          </span>
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

export const TerraVidaScene4 = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F2438" }}>
      <Audio
        name="Scene 4 English voice-over"
        src={staticFile("vo-escena4.mp3")}
        volume={1}
      />
      <Sequence name="Scene 4A — Land and parcel" durationInFrames={4 * fps} layout="none">
        <LandToParcel />
      </Sequence>
      <Sequence
        name="Scene 4B — Territory"
        from={4 * fps}
        durationInFrames={5 * fps}
        layout="none"
      >
        <TerritoryInterface />
      </Sequence>
      <Sequence
        name="Scene 4C — Evidence and explanation"
        from={9 * fps}
        durationInFrames={6 * fps}
        layout="none"
      >
        <EvidenceToUnderstanding />
      </Sequence>
      <Sequence
        name="Scene 4D — Back to the farmer"
        from={15 * fps}
        durationInFrames={8 * fps}
        layout="none"
      >
        <ReturnToFarmer />
      </Sequence>
    </AbsoluteFill>
  );
};
