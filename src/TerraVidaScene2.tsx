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
import "./TerraVidaScene2.css";

type ShotProps = {
  readonly durationInFrames: number;
  readonly name: string;
  readonly src: string;
  readonly objectPosition?: string;
  readonly trimBeforeSeconds?: number;
};

const ShotTone = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(90deg, rgba(15,36,56,0.64) 0%, rgba(15,36,56,0.12) 68%, rgba(15,36,56,0.04) 100%), linear-gradient(0deg, rgba(15,36,56,0.58) 0%, rgba(15,36,56,0) 58%)",
      pointerEvents: "none",
    }}
  />
);

const VideoShot = ({
  durationInFrames,
  name,
  src,
  objectPosition = "50% 50%",
  trimBeforeSeconds = 0,
}: ShotProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          frame,
          [0, 8, durationInFrames - 8, durationInFrames],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.42, 0, 0.58, 1),
          },
        ),
      }}
    >
      <Video
        name={name}
        src={staticFile(src)}
        trimBefore={trimBeforeSeconds * fps}
        muted
        objectFit="cover"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectPosition,
          scale: interpolate(
            frame,
            [0, durationInFrames],
            [1.015, 1.085],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            },
          ),
        }}
      />
      <ShotTone />
    </AbsoluteFill>
  );
};

const PhotoShot = ({
  durationInFrames,
  name,
  src,
  objectPosition = "50% 50%",
}: ShotProps) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          frame,
          [0, 8, durationInFrames - 8, durationInFrames],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.42, 0, 0.58, 1),
          },
        ),
      }}
    >
      <Img
        name={name}
        src={staticFile(src)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          scale: interpolate(
            frame,
            [0, durationInFrames],
            [1.02, 1.1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.25, 1),
            },
          ),
        }}
      />
      <ShotTone />
    </AbsoluteFill>
  );
};

type CaptionProps = {
  readonly align?: "left" | "center";
  readonly bottom?: number;
  readonly children: string;
  readonly fontSize: number;
  readonly from: number;
  readonly left?: number;
  readonly maxWidth?: number;
  readonly name: string;
  readonly to: number;
  readonly top?: number;
};

const Caption = ({
  align = "left",
  bottom = 132,
  children,
  fontSize,
  from,
  left = 126,
  maxWidth = 1280,
  name,
  to,
  top,
}: CaptionProps) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: align === "center" ? 0 : left,
        right: align === "center" ? 0 : undefined,
        top,
        bottom: top === undefined ? bottom : undefined,
        maxWidth: align === "center" ? undefined : maxWidth,
        padding: align === "center" ? "0 104px" : 0,
        color: "#F3F6F2",
        fontFamily: "Inter, sans-serif",
        fontSize,
        fontWeight: 600,
        lineHeight: 1.07,
        letterSpacing: "-0.035em",
        textAlign: align,
        textShadow: "0 3px 28px rgba(0,0,0,0.32)",
        opacity: interpolate(
          frame,
          [from, from + 12, to - 12, to],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
        translate: interpolate(
          frame,
          [from, from + 14],
          ["0px 22px", "0px 0px"],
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

const ArchiveBadge = () => (
  <Interactive.Div
    name="Archive and stock imagery disclaimer"
    style={{
      position: "absolute",
      top: 54,
      right: 112,
      color: "rgba(243,246,242,0.82)",
      fontFamily: "Inter, sans-serif",
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "0.12em",
      textAlign: "right",
      textShadow: "0 2px 14px rgba(0,0,0,0.4)",
    }}
  >
    ARCHIVE &amp; STOCK VISUALS · NOT THE NARANJAL PILOT
  </Interactive.Div>
);

const HumanContext = () => (
  <>
    <Sequence name="Harvest footage" durationInFrames={58} layout="none">
      <VideoShot
        name="Coffee harvest in motion"
        src="cosecha.mp4"
        durationInFrames={58}
        trimBeforeSeconds={0.4}
      />
    </Sequence>
    <Sequence
      name="Colombian Coffee Triangle harvest photo"
      from={50}
      durationInFrames={56}
      layout="none"
    >
      <PhotoShot
        name="Coffee pickers in Colombia — archive photo"
        src="coffee-triangle-012.jpg"
        durationInFrames={56}
        objectPosition="58% 50%"
      />
    </Sequence>
    <Sequence
      name="Ripe coffee cherries photo"
      from={98}
      durationInFrames={36}
      layout="none"
    >
      <PhotoShot
        name="Coffee cherries in the Coffee Triangle"
        src="coffee-triangle-049.jpg"
        durationInFrames={36}
        objectPosition="50% 44%"
      />
    </Sequence>
    <Sequence
      name="Harvest detail cutaway"
      from={126}
      durationInFrames={24}
      layout="none"
    >
      <VideoShot
        name="Hand-picking coffee cherries"
        src="cosecha.mp4"
        durationInFrames={24}
        trimBeforeSeconds={5.2}
        objectPosition="57% 50%"
      />
    </Sequence>
    <Caption
      name="Scene 2A — Behind Colombian coffee"
      from={10}
      to={82}
      fontSize={68}
      maxWidth={1180}
    >
      Behind Colombian coffee are families.
    </Caption>
    <Caption
      name="Scene 2A — Small farms and steep terrain"
      from={74}
      to={148}
      fontSize={48}
      maxWidth={1240}
    >
      Small farms. Steep terrain. Everyday decisions.
    </Caption>
    <ArchiveBadge />
  </>
);

type ProblemLineProps = {
  readonly children: string;
  readonly from: number;
  readonly name: string;
  readonly top: number;
  readonly to: number;
};

const ProblemLine = ({
  children,
  from,
  name,
  top,
  to,
}: ProblemLineProps) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: 132,
        top,
        display: "flex",
        alignItems: "center",
        gap: 20,
        color: "#F3F6F2",
        fontFamily: "Inter, sans-serif",
        fontSize: 36,
        fontWeight: 500,
        letterSpacing: "-0.02em",
        opacity: interpolate(frame, [from, from + 12, to], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(
          frame,
          [from, from + 14],
          ["0px 16px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      <span
        style={{
          display: "block",
          width: 7,
          height: 7,
          flexShrink: 0,
          borderRadius: "50%",
          backgroundColor: "#1E8E78",
        }}
      />
      <span>{children}</span>
    </Interactive.Div>
  );
};

const CloudsPanel = ({ durationInFrames }: { readonly durationInFrames: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0F2438",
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
      <Video
        name="Mountain clouds — vertical stock footage"
        src={staticFile("nubes.mp4")}
        trimBefore={0.8 * fps}
        muted
        objectFit="cover"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "58%",
          height: "100%",
          objectPosition: "50% 44%",
          scale: interpolate(frame, [0, durationInFrames], [1.01, 1.075], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.25, 1),
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, #0F2438 0%, #0F2438 39%, rgba(15,36,56,0.9) 48%, rgba(15,36,56,0) 67%), linear-gradient(0deg, rgba(15,36,56,0.28), transparent 56%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const ProblemContext = () => (
  <>
    <Sequence
      name="Coffee hills in the Coffee Triangle"
      durationInFrames={86}
      layout="none"
    >
      <PhotoShot
        name="Coffee Triangle landscape — archive photo"
        src="coffee-triangle-006.jpg"
        durationInFrames={86}
        objectPosition="50% 46%"
      />
    </Sequence>
    <Sequence
      name="Mountain clouds"
      from={74}
      durationInFrames={136}
      layout="none"
    >
      <CloudsPanel durationInFrames={136} />
    </Sequence>
    <Caption
      name="Scene 2B — Observing a crop is not always easy"
      from={8}
      to={112}
      top={144}
      fontSize={54}
      maxWidth={760}
    >
      Observing a crop is not always easy.
    </Caption>
    <ProblemLine
      name="Scene 2B — Steep slopes"
      from={90}
      to={202}
      top={496}
    >
      Steep slopes.
    </ProblemLine>
    <ProblemLine
      name="Scene 2B — Persistent clouds"
      from={120}
      to={202}
      top={586}
    >
      Persistent clouds.
    </ProblemLine>
    <ProblemLine
      name="Scene 2B — Limited field visits"
      from={150}
      to={202}
      top={676}
    >
      Limited field visits.
    </ProblemLine>
    <ArchiveBadge />
  </>
);

const QuestionScene = () => (
  <>
    <Sequence name="Coffee field question shot" durationInFrames={75} layout="none">
      <VideoShot
        name="Coffee plantation — stock footage"
        src="cafetal.mp4"
        durationInFrames={75}
        trimBeforeSeconds={1.4}
        objectPosition="50% 53%"
      />
    </Sequence>
    <Caption
      name="Scene 2C — Where should I look first"
      from={5}
      to={73}
      align="center"
      top={440}
      fontSize={76}
      maxWidth={1640}
    >
      Where should I look first?
    </Caption>
    <ArchiveBadge />
  </>
);

type MapStepProps = {
  readonly children: string;
  readonly from: number;
  readonly name: string;
  readonly top: number;
};

const MapStep = ({ children, from, name, top }: MapStepProps) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: 128,
        top,
        display: "flex",
        alignItems: "center",
        gap: 22,
        color: "#F3F6F2",
        fontFamily: "Inter, sans-serif",
        fontSize: 40,
        fontWeight: 550,
        letterSpacing: "-0.03em",
        opacity: interpolate(frame, [from, from + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(
          frame,
          [from, from + 16],
          ["0px 14px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      <span
        style={{
          display: "block",
          width: 11,
          height: 11,
          flexShrink: 0,
          borderRadius: "50%",
          backgroundColor: "#1E8E78",
          boxShadow: "0 0 0 7px rgba(30,142,120,0.16)",
        }}
      />
      <span>{children}</span>
    </Interactive.Div>
  );
};

const PriorityMarker = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 670,
        top: 448,
        width: 22,
        height: 22,
        border: "3px solid #F3F6F2",
        borderRadius: "50%",
        backgroundColor: "#1E8E78",
        boxShadow: "0 0 0 10px rgba(30,142,120,0.18)",
        scale: spring({
          frame,
          fps,
          config: { damping: 18, stiffness: 120 },
        }),
      }}
    />
  );
};

const MapVisualization = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F2438" }}>
      <AbsoluteFill
        style={{
          opacity: interpolate(frame, [0, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 700,
            background:
              "linear-gradient(145deg, #163B2C 0%, #0F2438 78%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 790,
            top: 116,
            width: 1030,
            height: 850,
            overflow: "hidden",
            backgroundColor: "#F3F6F2",
            boxShadow: "0 24px 80px rgba(0,0,0,0.24)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 50,
              top: 36,
              zIndex: 2,
              color: "#163B2C",
              fontFamily: "Inter, sans-serif",
              fontSize: 15,
              fontWeight: 650,
              letterSpacing: "0.13em",
            }}
          >
            ILLUSTRATIVE PARCEL · NO LIVE ANALYSIS
          </div>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1030 850"
            aria-hidden="true"
            style={{ position: "absolute", inset: 0 }}
          >
            <rect width="1030" height="850" fill="#E9EFE8" />
            <path
              d="M-70 210 C90 145 185 190 288 132 S490 66 624 120 S827 178 1074 80"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M-60 270 C80 210 191 248 300 192 S495 125 640 174 S844 240 1080 146"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M-44 333 C90 270 198 308 318 250 S514 188 658 232 S858 300 1085 207"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M-60 414 C98 345 218 376 332 320 S531 255 671 300 S864 369 1080 278"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M-40 494 C108 426 226 454 348 391 S548 326 686 370 S883 438 1070 354"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M-20 574 C120 504 240 529 362 465 S565 398 700 441 S896 510 1060 428"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M35 650 C164 584 278 607 390 546 S584 470 724 512 S915 582 1035 512"
              fill="none"
              stroke="#C1CEC2"
              strokeWidth="2"
            />
            <path
              d="M143 158 L642 106 L826 263 L752 672 L363 733 L112 515 Z"
              fill="#D6E4D6"
              stroke="#55765C"
              strokeWidth="4"
            />
            <path
              d="M143 158 L329 312 L363 733 M329 312 L642 106 M329 312 L752 672 M642 106 L534 384 L826 263 M534 384 L363 733 M534 384 L752 672"
              fill="none"
              stroke="#78947B"
              strokeWidth="3"
            />
            <path
              d="M534 384 L642 106 L826 263 L752 672 L534 384 Z"
              fill="#1E8E78"
              fillOpacity="0.22"
              stroke="#1E8E78"
              strokeWidth="5"
              strokeDasharray="12 9"
              strokeDashoffset={interpolate(frame, [58, 108], [48, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.42, 0, 0.58, 1),
              })}
            />
            <path
              d="M605 368 C676 400 716 447 733 511 C747 564 760 597 796 625"
              fill="none"
              stroke="#0F2438"
              strokeWidth="4"
              strokeDasharray="8 10"
              opacity={interpolate(frame, [105, 145], [0, 0.72], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              })}
            />
            <circle cx="796" cy="625" r="13" fill="#163B2C" />
            <circle cx="796" cy="625" r="25" fill="none" stroke="#163B2C" strokeWidth="2" />
            <path
              d="M727 129 L760 96 L794 129 M743 145 L777 111 L810 145"
              fill="none"
              stroke="#0F2438"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect
              x="755"
              y="105"
              width="42"
              height="34"
              rx="4"
              fill="#1E8E78"
              stroke="#0F2438"
              strokeWidth="3"
            />
            <path
              d="M776 139 L648 305 L608 382 Z"
              fill="#1E8E78"
              fillOpacity="0.11"
            />
          </svg>
          <Sequence from={92} durationInFrames={133} layout="none">
            <PriorityMarker />
          </Sequence>
          <div
            style={{
              position: "absolute",
              left: 536,
              top: 346,
              padding: "12px 18px",
              backgroundColor: "#F3F6F2",
              color: "#163B2C",
              borderLeft: "3px solid #1E8E78",
              fontFamily: "Inter, sans-serif",
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              opacity: interpolate(frame, [94, 110], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            Clear priority
          </div>
        </div>
      </AbsoluteFill>
      <MapStep name="Scene 2D — Satellite data" from={26} top={286}>
        Satellite data
      </MapStep>
      <MapStep name="Scene 2D — Clear priority" from={74} top={478}>
        Clear priority
      </MapStep>
      <MapStep name="Scene 2D — Field action" from={124} top={670}>
        Field action
      </MapStep>
    </AbsoluteFill>
  );
};

const ClosingLine = ({
  children,
  from,
  name,
  to,
}: {
  readonly children: string;
  readonly from: number;
  readonly name: string;
  readonly to: number;
}) => (
  <Caption
    name={name}
    from={from}
    to={to}
    align="center"
    top={470}
    fontSize={64}
    maxWidth={1600}
  >
    {children}
  </Caption>
);

const BrandClose = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F3F6F2",
        opacity: interpolate(frame, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 12,
          backgroundColor: "#1E8E78",
        }}
      />
      <Img
        name="Original TerraVida logo"
        src={staticFile("chat-attachments/logo_terravida.webp")}
        style={{
          position: "absolute",
          left: "50%",
          top: 45,
          width: 370,
          height: 370,
          objectFit: "contain",
          translate: "-50% 0px",
        }}
      />
      <Interactive.Div
        name="TerraVida closing brand name"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 402,
          color: "#163B2C",
          fontFamily: "Inter, sans-serif",
          fontSize: 48,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          textAlign: "center",
        }}
      >
        TerraVida
      </Interactive.Div>
      <Interactive.Div
        name="TerraVida closing tagline"
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 490,
          color: "#163B2C",
          fontFamily: "Inter, sans-serif",
          fontSize: 43,
          fontWeight: 600,
          lineHeight: 1.16,
          letterSpacing: "-0.035em",
          textAlign: "center",
        }}
      >
        Observe your crop with information from the land.
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 600,
          width: 100,
          height: 2,
          backgroundColor: "#1E8E78",
          translate: "-50% 0px",
        }}
      />
      <Interactive.Div
        name="TerraVida closing credits"
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 840,
          color: "#0F2438",
          fontFamily: "Inter, sans-serif",
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "0.01em",
          textAlign: "center",
        }}
      >
        Built during ForgeHacks · Pilot case: Naranjal, Chinchiná, Caldas
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const ClosingSequence = () => (
  <>
    <ClosingLine name="Scene 2E — Rules assess" from={0} to={34}>
      Rules assess.
    </ClosingLine>
    <ClosingLine name="Scene 2E — AI explains" from={28} to={60}>
      AI explains.
    </ClosingLine>
    <ClosingLine name="Scene 2E — Validation checks" from={54} to={86}>
      Validation checks.
    </ClosingLine>
    <Sequence
      name="TerraVida brand close"
      from={82}
      durationInFrames={60}
      layout="none"
    >
      <BrandClose />
    </Sequence>
  </>
);

export const TerraVidaScene2 = () => (
  <AbsoluteFill
    className="terravida-scene2"
    style={{ backgroundColor: "#0F2438" }}
  >
    <Audio
      name="Scene 2 master voice-over"
      src={staticFile("vo-escena2.mp3")}
      volume={1}
    />
    <Sequence name="Scene 2A — Human context" durationInFrames={150} layout="none">
      <HumanContext />
    </Sequence>
    <Sequence
      name="Scene 2B — Observation challenges"
      from={150}
      durationInFrames={210}
      layout="none"
    >
      <ProblemContext />
    </Sequence>
    <Sequence
      name="Scene 2C — The question"
      from={360}
      durationInFrames={75}
      layout="none"
    >
      <QuestionScene />
    </Sequence>
    <Sequence
      name="Scene 2D — Geospatial illustration"
      from={435}
      durationInFrames={225}
      layout="none"
    >
      <MapVisualization />
    </Sequence>
    <Sequence
      name="Scene 2E — Trust and close"
      from={660}
      durationInFrames={142}
      layout="none"
    >
      <ClosingSequence />
    </Sequence>
  </AbsoluteFill>
);
