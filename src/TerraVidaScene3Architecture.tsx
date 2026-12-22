import { Audio } from "@remotion/media";
import type { ReactNode } from "react";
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

type FadeLayerProps = {
  readonly children: ReactNode;
  readonly durationInFrames: number;
};

type TerraVidaScene3ArchitectureProps = {
  readonly narrationSrc?: string;
};

const FadeLayer = ({ children, durationInFrames }: FadeLayerProps) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          frame,
          [0, 12, durationInFrames - 12, durationInFrames],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.42, 0, 0.58, 1),
          },
        ),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const ObservationShot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={4 * fps}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 82% 18%, rgba(30,142,120,0.24), transparent 34%), linear-gradient(118deg, #0F2438 0%, #163B2C 100%)",
        }}
      >
        <Interactive.Div
          name="Scene 3A chapter — The land"
          style={{
            position: "absolute",
            left: 142,
            top: 110,
            color: "#77C8B2",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          01 / THE LAND
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3A title — Observe the land"
          style={{
            position: "absolute",
            left: 138,
            top: 186,
            width: 730,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 78,
            fontWeight: 650,
            lineHeight: 1.04,
            letterSpacing: "-0.045em",
            opacity: interpolate(frame, [0, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0, 18], ["0px 18px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Observe the land.
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3A source — Sentinel-2"
          style={{
            position: "absolute",
            left: 144,
            top: 326,
            width: 690,
            color: "#C2D3D0",
            fontFamily: "Inter, sans-serif",
            fontSize: 28,
            fontWeight: 450,
            lineHeight: 1.45,
          }}
        >
          Sentinel-2 L2A supplies observations — not diagnoses.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 144,
            top: 480,
            width: 660,
            height: 1,
            background:
              "linear-gradient(90deg, rgba(119,200,178,0.75), rgba(119,200,178,0))",
          }}
        />
        <Interactive.Div
          name="Scene 3A STAC catalog"
          style={{
            position: "absolute",
            left: 144,
            top: 512,
            color: "#77C8B2",
            fontFamily: "Inter, sans-serif",
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: "0.04em",
          }}
        >
          AWS Earth Search STAC · Sentinel-2 L2A
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3A optional radar source"
          style={{
            position: "absolute",
            left: 144,
            top: 570,
            color: "rgba(243,246,242,0.78)",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 500,
          }}
        >
          Sentinel-1 RTC · conditional complementary evidence
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 966,
            top: 132,
            width: 820,
            height: 738,
            overflow: "hidden",
            border: "1px solid rgba(243,246,242,0.2)",
            borderRadius: 22,
            backgroundColor: "#07151D",
            boxShadow: "0 30px 90px rgba(0,0,0,0.32)",
            scale: interpolate(frame, [0, 4 * fps], [0.985, 1.015], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          }}
        >
          <Img
            name="TerraVida parcel editor — user-provided captured UI"
            src={staticFile(
              "chat-attachments/Captura de pantalla 2026-12-20 155329.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </div>
        <Interactive.Div
          name="Scene 3A capture status"
          style={{
            position: "absolute",
            left: 972,
            top: 892,
            color: "rgba(243,246,242,0.72)",
            fontFamily: "Inter, sans-serif",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.1em",
          }}
        >
          CAPTURED PRODUCT UI · DEMONSTRATION STATE · NOT LIVE
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3A observation limitation"
          style={{
            position: "absolute",
            left: 144,
            top: 966,
            width: 720,
            color: "rgba(243,246,242,0.7)",
            fontFamily: "Inter, sans-serif",
            fontSize: 17,
            fontWeight: 450,
            lineHeight: 1.5,
          }}
        >
          A satellite signal is evidence to inspect, never a verdict about a crop.
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const ProcessingShot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={6 * fps}>
      <AbsoluteFill style={{ backgroundColor: "#F3F6F2" }}>
        <Interactive.Div
          name="Scene 3B chapter — The data"
          style={{
            position: "absolute",
            left: 132,
            top: 84,
            color: "#1E8E78",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          02 / THE DATA
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3B title — Measurable information"
          style={{
            position: "absolute",
            left: 130,
            top: 130,
            width: 1120,
            color: "#0F2438",
            fontFamily: "Inter, sans-serif",
            fontSize: 62,
            fontWeight: 650,
            lineHeight: 1.08,
            letterSpacing: "-0.045em",
          }}
        >
          Turn observations into measurable information.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 116,
            top: 264,
            width: 1000,
            height: 650,
            overflow: "hidden",
            border: "1px solid rgba(15,36,56,0.12)",
            borderRadius: 22,
            backgroundColor: "#0F2438",
            boxShadow: "0 28px 75px rgba(15,36,56,0.18)",
            scale: interpolate(frame, [0, 6 * fps], [0.99, 1.02], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          }}
        >
          <Img
            name="TerraVida indicator panel — user-provided captured UI"
            src={staticFile(
              "chat-attachments/Captura de pantalla 2026-12-20 155538.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
        <Interactive.Div
          name="Scene 3B screenshot caveat"
          style={{
            position: "absolute",
            left: 132,
            top: 934,
            color: "#52675F",
            fontFamily: "Inter, sans-serif",
            fontSize: 15,
            fontWeight: 650,
            letterSpacing: "0.1em",
          }}
        >
          CAPTURED UI · DEMONSTRATION STATE · NO LIVE QUERY
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 1170,
            top: 276,
            width: 630,
            height: 610,
            padding: 34,
            borderRadius: 22,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 20px 60px rgba(15,36,56,0.1)",
          }}
        >
          <Interactive.Div
            name="Scene 3B processing label"
            style={{
              color: "#62756B",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            PYTHON · QUALITY-CONTROLLED PROCESSING
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3B index NDVI"
            style={{
              position: "absolute",
              left: 34,
              top: 92,
              width: 252,
              padding: "20px 22px",
              borderRadius: 14,
              backgroundColor: "#E8F1EB",
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            NDVI
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3B index GNDVI"
            style={{
              position: "absolute",
              left: 320,
              top: 92,
              width: 252,
              padding: "20px 22px",
              borderRadius: 14,
              backgroundColor: "#E8F1EB",
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            GNDVI
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3B index NDRE"
            style={{
              position: "absolute",
              left: 34,
              top: 174,
              width: 252,
              padding: "20px 22px",
              borderRadius: 14,
              backgroundColor: "#E8F1EB",
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            NDRE
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3B index EVI"
            style={{
              position: "absolute",
              left: 320,
              top: 174,
              width: 252,
              padding: "20px 22px",
              borderRadius: 14,
              backgroundColor: "#E8F1EB",
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            EVI
          </Interactive.Div>
          <div
            style={{
              position: "absolute",
              left: 34,
              top: 276,
              width: 540,
              height: 1,
              backgroundColor: "rgba(15,36,56,0.12)",
            }}
          />
          <Interactive.Div
            name="Scene 3B SCL quality mask"
            style={{
              position: "absolute",
              left: 34,
              top: 302,
              width: 540,
              color: "#0F2438",
              fontFamily: "Inter, sans-serif",
              fontSize: 21,
              fontWeight: 600,
              lineHeight: 1.4,
            }}
          >
            SCL quality screening · invalid pixels remain excluded.
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3B historical index limitation"
            style={{
              position: "absolute",
              left: 34,
              top: 388,
              width: 540,
              color: "#52675F",
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: 450,
              lineHeight: 1.45,
            }}
          >
            VCI is available only with at least 12 valid, comparable historical observations.
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3B native-resolution note"
            style={{
              position: "absolute",
              left: 34,
              top: 500,
              width: 540,
              color: "#62756B",
              fontFamily: "Inter, sans-serif",
              fontSize: 15,
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            NDVI, GNDVI and EVI use 10 m bands; NDRE uses native 20 m bands. Resampling adds no detail.
          </Interactive.Div>
        </div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const ContextShot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={6 * fps}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(128deg, #F3F6F2 0%, #E6EEE8 58%, #D7E8E0 100%)",
        }}
      >
        <Interactive.Div
          name="Scene 3C chapter — The context"
          style={{
            position: "absolute",
            left: 136,
            top: 92,
            color: "#1E8E78",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          03 / THE CONTEXT
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3C title — Add environmental context"
          style={{
            position: "absolute",
            left: 132,
            top: 142,
            width: 1400,
            color: "#0F2438",
            fontFamily: "Inter, sans-serif",
            fontSize: 68,
            fontWeight: 650,
            lineHeight: 1.06,
            letterSpacing: "-0.045em",
          }}
        >
          Add context. Keep its scale.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 132,
            top: 308,
            width: 786,
            height: 500,
            padding: 38,
            overflow: "hidden",
            borderRadius: 24,
            backgroundColor: "#0F2438",
            boxShadow: "0 28px 70px rgba(15,36,56,0.18)",
            translate: interpolate(frame, [0, 6 * fps], ["0px 20px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -88,
              top: -90,
              width: 420,
              height: 420,
              border: "1px solid rgba(119,200,178,0.34)",
              borderRadius: "50%",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -26,
              top: -26,
              width: 300,
              height: 300,
              border: "1px solid rgba(119,200,178,0.28)",
              borderRadius: "50%",
            }}
          />
          <Interactive.Div
            name="Scene 3C NASA POWER source"
            style={{
              color: "#77C8B2",
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            NASA POWER
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C rainfall context"
            style={{
              position: "absolute",
              left: 38,
              top: 124,
              width: 590,
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 39,
              fontWeight: 650,
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
            }}
          >
            Regional rainfall context.
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C NASA POWER scale limitation"
            style={{
              position: "absolute",
              left: 40,
              top: 240,
              width: 600,
              color: "#C2D3D0",
              fontFamily: "Inter, sans-serif",
              fontSize: 23,
              fontWeight: 500,
              lineHeight: 1.45,
            }}
          >
            Approx. 50–55 km spatial scale. Not a measurement from the parcel.
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C NASA POWER parameter"
            style={{
              position: "absolute",
              left: 40,
              top: 388,
              color: "#77C8B2",
              fontFamily: "Inter, sans-serif",
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            PRECTOTCORR · REGIONAL PRECIPITATION
          </Interactive.Div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 1000,
            top: 308,
            width: 786,
            height: 500,
            padding: 38,
            overflow: "hidden",
            borderRadius: 24,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 28px 70px rgba(15,36,56,0.12)",
            translate: interpolate(frame, [0, 6 * fps], ["0px 26px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.48,
              backgroundImage:
                "radial-gradient(ellipse at 72% 45%, transparent 33%, rgba(30,142,120,0.28) 33.3%, transparent 33.8%, transparent 46%, rgba(30,142,120,0.2) 46.3%, transparent 46.8%, transparent 59%, rgba(30,142,120,0.16) 59.3%, transparent 59.8%)",
            }}
          />
          <Interactive.Div
            name="Scene 3C Copernicus DEM source"
            style={{
              position: "relative",
              color: "#1E8E78",
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            COPERNICUS DEM GLO-30
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C terrain context"
            style={{
              position: "relative",
              marginTop: 54,
              width: 640,
              color: "#0F2438",
              fontFamily: "Inter, sans-serif",
              fontSize: 39,
              fontWeight: 650,
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
            }}
          >
            Terrain context from a surface model.
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C DEM indicators"
            style={{
              position: "relative",
              marginTop: 32,
              width: 630,
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 22,
              fontWeight: 600,
              lineHeight: 1.55,
            }}
          >
            Elevation · derived slope · aspect · relief
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C DEM limitation"
            style={{
              position: "relative",
              marginTop: 42,
              width: 630,
              color: "#52675F",
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: 500,
              lineHeight: 1.45,
            }}
          >
            Nominal ~30 m DSM. Not a field survey, soil test or measure of crop suitability.
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3C contextual layers limitation"
            style={{
              position: "absolute",
              left: 40,
              bottom: 32,
              color: "#62756B",
              fontFamily: "Inter, sans-serif",
              fontSize: 15,
              fontWeight: 650,
              letterSpacing: "0.08em",
            }}
          >
            SOURCES MAY BE UNAVAILABLE · LIMITATIONS ARE PRESERVED
          </Interactive.Div>
        </div>
        <Interactive.Div
          name="Scene 3C illustrative graphic notice"
          style={{
            position: "absolute",
            left: 140,
            top: 864,
            width: 1500,
            color: "#52675F",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          Context layers are separate evidence sources; these graphics are illustrative, not parcel measurements.
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const IntelligenceShot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={5 * fps}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 80% 36%, rgba(30,142,120,0.2), transparent 33%), #0F2438",
        }}
      >
        <Interactive.Div
          name="Scene 3D chapter — The intelligence"
          style={{
            position: "absolute",
            left: 134,
            top: 78,
            color: "#77C8B2",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          04 / THE INTELLIGENCE
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3D title — Python calculates, AI explains"
          style={{
            position: "absolute",
            left: 130,
            top: 126,
            width: 1640,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 60,
            fontWeight: 650,
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
          }}
        >
          Python calculates. AI explains.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 132,
            top: 270,
            width: 760,
            height: 632,
            padding: 28,
            border: "1px solid rgba(243,246,242,0.14)",
            borderRadius: 22,
            backgroundColor: "rgba(7,21,29,0.72)",
          }}
        >
          <Interactive.Div
            name="Scene 3D analysis persistence stage"
            style={{
              padding: "18px 22px",
              borderRadius: 12,
              backgroundColor: "rgba(30,142,120,0.14)",
              color: "#C2D3D0",
              fontFamily: "Inter, sans-serif",
              fontSize: 19,
              fontWeight: 600,
            }}
          >
            STORED ANALYSIS · analysis_id · SQLite
          </Interactive.Div>
          <div
            style={{
              width: 2,
              height: 28,
              marginLeft: 26,
              backgroundColor: "rgba(119,200,178,0.55)",
            }}
          />
          <Interactive.Div
            name="Scene 3D Python priority stage"
            style={{
              padding: "20px 22px",
              borderRadius: 12,
              backgroundColor: "#163B2C",
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 22,
              fontWeight: 650,
            }}
          >
            PYTHON · evidence + experimental priority
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3D separation of calculation and AI"
            style={{
              marginTop: 12,
              marginBottom: 8,
              color: "#AFC5BE",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            Deterministic calculations stay outside the language model.
          </Interactive.Div>
          <div
            style={{
              width: 2,
              height: 28,
              marginLeft: 26,
              backgroundColor: "rgba(119,200,178,0.55)",
            }}
          />
          <Interactive.Div
            name="Scene 3D AI provider stage"
            style={{
              padding: "20px 22px",
              borderRadius: 12,
              backgroundColor: "#1B3348",
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 22,
              fontWeight: 650,
            }}
          >
            GEMINI · MISTRAL WHEN ENABLED
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3D AI evidence constraint"
            style={{
              marginTop: 12,
              color: "#AFC5BE",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            Receives structured, persisted evidence — not satellite pixels.
          </Interactive.Div>
          <div
            style={{
              width: 2,
              height: 28,
              marginLeft: 26,
              backgroundColor: "rgba(119,200,178,0.55)",
            }}
          />
          <Interactive.Div
            name="Scene 3D language explanation stage"
            style={{
              padding: "20px 22px",
              borderRadius: 12,
              backgroundColor: "rgba(30,142,120,0.2)",
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 22,
              fontWeight: 650,
            }}
          >
            PLAIN-LANGUAGE EXPLANATION
          </Interactive.Div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 974,
            top: 270,
            width: 808,
            height: 632,
            overflow: "hidden",
            border: "1px solid rgba(243,246,242,0.2)",
            borderRadius: 22,
            backgroundColor: "#07151D",
            boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
            scale: interpolate(frame, [0, 5 * fps], [0.99, 1.015], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          }}
        >
          <Img
            name="TerraVida assistant explanation — user-provided captured UI"
            src={staticFile(
              "chat-attachments/Captura de pantalla 2026-12-20 155403.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
        <Interactive.Div
          name="Scene 3D explanation screenshot notice"
          style={{
            position: "absolute",
            left: 978,
            top: 920,
            color: "rgba(243,246,242,0.72)",
            fontFamily: "Inter, sans-serif",
            fontSize: 15,
            fontWeight: 650,
            letterSpacing: "0.1em",
          }}
        >
          CAPTURED EXPLANATION UI · NO LIVE REQUEST
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const ValidationShot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={9 * fps}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, #0F2438 0%, #102F3A 58%, #163B2C 100%)",
        }}
      >
        <Interactive.Div
          name="Scene 3E chapter — Validation"
          style={{
            position: "absolute",
            left: 136,
            top: 78,
            color: "#77C8B2",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          05 / THE VALIDATION
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3E title — Every AI answer is checked"
          style={{
            position: "absolute",
            left: 132,
            top: 126,
            width: 1580,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 62,
            fontWeight: 650,
            lineHeight: 1.06,
            letterSpacing: "-0.04em",
          }}
        >
          Every AI response is checked.
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3E validation requirements"
          style={{
            position: "absolute",
            left: 136,
            top: 226,
            color: "#C2D3D0",
            fontFamily: "Inter, sans-serif",
            fontSize: 21,
            fontWeight: 500,
          }}
        >
          Schema · supported facts · figures and units · prohibited claims · limitations
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 138,
            top: 334,
            width: 516,
            height: 204,
            padding: 26,
            border: "1px solid rgba(243,246,242,0.16)",
            borderRadius: 18,
            backgroundColor: "rgba(7,21,29,0.66)",
            opacity: interpolate(frame, [0, 20], [0.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Interactive.Div
            name="Scene 3E model response input"
            style={{
              color: "#77C8B2",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            AI-GENERATED RESPONSE
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3E validation service"
            style={{
              marginTop: 28,
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 30,
              fontWeight: 650,
            }}
          >
            Independent validator
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3E validation service role"
            style={{
              marginTop: 14,
              color: "#C2D3D0",
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            AI explains · Python rules verify
          </Interactive.Div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 680,
            top: 432,
            width: 130,
            height: 2,
            backgroundColor: "#77C8B2",
            opacity: interpolate(frame, [12, 38], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 812,
            top: 334,
            width: 388,
            height: 204,
            padding: 26,
            border: "1px solid rgba(119,200,178,0.48)",
            borderRadius: 18,
            backgroundColor: "rgba(30,142,120,0.2)",
            opacity: interpolate(frame, [26, 48], [0.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [26, 48], [0.97, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <Interactive.Div
            name="Scene 3E validation accepted branch"
            style={{
              color: "#77C8B2",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            VALIDATION ACCEPTED
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3E accepted explanation branch"
            style={{
              marginTop: 30,
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 28,
              fontWeight: 650,
              lineHeight: 1.2,
            }}
          >
            Supported explanation
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3E accepted branch audit"
            style={{
              marginTop: 18,
              color: "#C2D3D0",
              fontFamily: "Inter, sans-serif",
              fontSize: 17,
              fontWeight: 500,
            }}
          >
            Origin and validation state are recorded.
          </Interactive.Div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 1200,
            top: 432,
            width: 132,
            height: 2,
            backgroundColor: "#D7B77A",
            opacity: interpolate(frame, [42, 66], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 1334,
            top: 334,
            width: 448,
            height: 204,
            padding: 26,
            border: "1px solid rgba(215,183,122,0.48)",
            borderRadius: 18,
            backgroundColor: "rgba(215,183,122,0.1)",
            opacity: interpolate(frame, [52, 74], [0.35, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [52, 74], [0.97, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <Interactive.Div
            name="Scene 3E rejected or unavailable branch"
            style={{
              color: "#D7B77A",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            REJECTED OR UNAVAILABLE
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3E deterministic fallback branch"
            style={{
              marginTop: 24,
              color: "#F3F6F2",
              fontFamily: "Inter, sans-serif",
              fontSize: 25,
              fontWeight: 650,
              lineHeight: 1.18,
            }}
          >
            Clearly labeled deterministic fallback
          </Interactive.Div>
          <Interactive.Div
            name="Scene 3E fallback distinction"
            style={{
              marginTop: 14,
              color: "#E0D3B7",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            A fixed template — not a generative AI answer.
          </Interactive.Div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 138,
            top: 626,
            width: 1644,
            height: 1,
            backgroundColor: "rgba(243,246,242,0.18)",
          }}
        />
        <Interactive.Div
          name="Scene 3E missing data principle"
          style={{
            position: "absolute",
            left: 138,
            top: 674,
            width: 1644,
            color: "#F3F6F2",
            fontFamily: "Inter, sans-serif",
            fontSize: 38,
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          Missing data stays missing.
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3E missing data explanation"
          style={{
            position: "absolute",
            left: 260,
            top: 740,
            width: 1400,
            color: "#C2D3D0",
            fontFamily: "Inter, sans-serif",
            fontSize: 20,
            fontWeight: 450,
            lineHeight: 1.45,
            textAlign: "center",
          }}
        >
          Clouds, limited history or unavailable sources are surfaced as limitations — not turned into crop diagnoses.
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3E provider option"
          style={{
            position: "absolute",
            left: 138,
            bottom: 72,
            color: "rgba(243,246,242,0.68)",
            fontFamily: "Inter, sans-serif",
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.08em",
          }}
        >
          GEMINI DEFAULT · MISTRAL OPTIONAL WHEN ENABLED · SQLITE AUDIT
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

const DecisionShot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <FadeLayer durationInFrames={6 * fps}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(120deg, #F3F6F2 0%, #E6EEE8 62%, #D7E8E0 100%)",
        }}
      >
        <Interactive.Div
          name="Scene 3F chapter — The decision"
          style={{
            position: "absolute",
            left: 140,
            top: 84,
            color: "#1E8E78",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          06 / THE DECISION
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3F title — Better-informed field decisions"
          style={{
            position: "absolute",
            left: 136,
            top: 142,
            width: 780,
            color: "#0F2438",
            fontFamily: "Inter, sans-serif",
            fontSize: 59,
            fontWeight: 650,
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
            opacity: interpolate(frame, [0, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Better-informed field decisions.
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3F decision support flow"
          style={{
            position: "absolute",
            left: 142,
            top: 310,
            width: 720,
            color: "#52675F",
            fontFamily: "Inter, sans-serif",
            fontSize: 21,
            fontWeight: 500,
            lineHeight: 1.55,
          }}
        >
          Evidence → explanation → a focused field observation.
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 138,
            top: 434,
            width: 770,
            height: 1,
            backgroundColor: "rgba(15,36,56,0.16)",
          }}
        />
        <Img
          name="TerraVida field guide — user-provided captured UI"
          src={staticFile(
            "chat-attachments/Captura de pantalla 2026-12-20 155724.png",
          )}
          style={{
            position: "absolute",
            left: 1010,
            top: 160,
            width: 760,
            height: 620,
            objectFit: "contain",
            border: "1px solid rgba(15,36,56,0.12)",
            borderRadius: 22,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 28px 70px rgba(15,36,56,0.14)",
            scale: interpolate(frame, [0, 6 * fps], [0.985, 1.01], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            }),
          }}
        />
        <Interactive.Div
          name="Scene 3F field guide screenshot notice"
          style={{
            position: "absolute",
            left: 1012,
            top: 796,
            color: "#62756B",
            fontFamily: "Inter, sans-serif",
            fontSize: 15,
            fontWeight: 650,
            letterSpacing: "0.09em",
          }}
        >
          CAPTURED PRODUCT UI · DEMONSTRATION STATE · NOT LIVE
        </Interactive.Div>
        <Img
          name="TerraVida logo — user-provided asset"
          src={staticFile("chat-attachments/logo_terravida.webp")}
          style={{
            position: "absolute",
            left: 132,
            top: 558,
            width: 126,
            height: 126,
            objectFit: "contain",
          }}
        />
        <Interactive.Div
          name="Scene 3F final statement"
          style={{
            position: "absolute",
            left: 274,
            top: 570,
            width: 620,
            color: "#163B2C",
            fontFamily: "Inter, sans-serif",
            fontSize: 34,
            fontWeight: 650,
            lineHeight: 1.22,
            letterSpacing: "-0.02em",
          }}
        >
          TerraVida supports observation. People make the decisions.
        </Interactive.Div>
        <Interactive.Div
          name="Scene 3F final limitation"
          style={{
            position: "absolute",
            left: 138,
            top: 928,
            width: 1620,
            color: "#52675F",
            fontFamily: "Inter, sans-serif",
            fontSize: 17,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          Field verification and local expertise remain essential. No automated agronomic diagnosis.
        </Interactive.Div>
      </AbsoluteFill>
    </FadeLayer>
  );
};

export const TerraVidaScene3Architecture = ({
  narrationSrc,
}: TerraVidaScene3ArchitectureProps) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F2438" }}>
      {narrationSrc ? (
        <Audio
          name="Scene 3 voice-over"
          src={staticFile(narrationSrc)}
        />
      ) : null}
      <Sequence durationInFrames={4 * fps} layout="none">
        <ObservationShot />
      </Sequence>
      <Sequence from={4 * fps} durationInFrames={6 * fps} layout="none">
        <ProcessingShot />
      </Sequence>
      <Sequence from={10 * fps} durationInFrames={6 * fps} layout="none">
        <ContextShot />
      </Sequence>
      <Sequence from={16 * fps} durationInFrames={5 * fps} layout="none">
        <IntelligenceShot />
      </Sequence>
      <Sequence from={21 * fps} durationInFrames={9 * fps} layout="none">
        <ValidationShot />
      </Sequence>
      <Sequence from={30 * fps} durationInFrames={12 * fps} layout="none">
        <DecisionShot />
      </Sequence>
    </AbsoluteFill>
  );
};
