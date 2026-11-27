// src/NeonCat.tsx
// "Where's Mochi?" — 30s, 9:16 (1080x1920), 60 fps, neon style.
// Install first:
//   npm i @remotion/transitions
//   npx shadcn@latest add @remocn/kinetic-center-build @remocn/per-word-crossfade \
//     @remocn/tracking-in @remocn/spring-scale-in @remocn/confetti \
//     @remocn/shader-mesh-gradient-aurora @remocn/shader-mesh-gradient-synthwave

import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { KineticCenterBuild } from "@/components/remocn/kinetic-center-build";
import { PerWordCrossfade } from "@/components/remocn/per-word-crossfade";
import { TrackingIn } from "@/components/remocn/tracking-in";
import { SpringScaleIn } from "@/components/remocn/spring-scale-in";
import { Confetti } from "@/components/remocn/confetti";
import { ShaderMeshGradientAurora } from "@/components/remocn/shader-mesh-gradient-aurora";
import { ShaderMeshGradientSynthwave } from "@/components/remocn/shader-mesh-gradient-synthwave";

export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;

const T = 18; // transition length in frames @60fps
// Scene lengths in frames @60fps. Overlaps from transitions are subtracted below.
const SCENES = [240, 270, 270, 270, 210, 300, 348];
export const TOTAL_FRAMES =
  SCENES.reduce((a, b) => a + b, 0) - T * (SCENES.length - 1); // = 1800 (30s)

const NEON = {
  pink: "#ff3df2",
  cyan: "#3df5ff",
  yellow: "#fff03d",
  green: "#7dff3d",
};

// Neon glow wrapper: layered drop-shadows around whatever is rendered inside.
const Glow: React.FC<{ color: string; children: React.ReactNode }> = ({
  color,
  children,
}) => (
  <AbsoluteFill
    style={{
      filter: `drop-shadow(0 0 8px ${color}) drop-shadow(0 0 26px ${color})`,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Custom neon line-art: the edge of a bed with two glowing cat eyes in the dark.
const NeonEyes: React.FC<{ appearAt: number }> = ({ appearAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - appearAt;

  const t = spring({ frame: local, fps, config: { damping: 200 } });
  const cycle = local > 0 ? local % 150 : 0;
  const blink = cycle > 132 && cycle < 142 ? 0.08 : 1;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 300,
      }}
    >
      <svg viewBox="0 0 400 220" width={780} style={{ overflow: "visible" }}>
        {/* bed frame */}
        <g
          stroke={NEON.pink}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
          style={{ filter: `drop-shadow(0 0 8px ${NEON.pink})` }}
        >
          <path d="M20 40 H380" />
          <path d="M40 40 V80" />
          <path d="M360 40 V80" />
          <path d="M20 40 Q200 10 380 40" opacity={0.6} />
        </g>

        {/* eyes */}
        <g
          opacity={t}
          style={{
            transformOrigin: "200px 140px",
            transform: `scaleY(${blink})`,
            filter: `drop-shadow(0 0 10px ${NEON.green}) drop-shadow(0 0 24px ${NEON.green})`,
          }}
        >
          <ellipse cx={150} cy={140} rx={26} ry={30} fill={NEON.green} />
          <ellipse cx={250} cy={140} rx={26} ry={30} fill={NEON.green} />
          <ellipse cx={150} cy={140} rx={5} ry={24} fill="#06040f" />
          <ellipse cx={250} cy={140} rx={5} ry={24} fill="#06040f" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const ReunionScene: React.FC = () => (
  <AbsoluteFill>
    <ShaderMeshGradientSynthwave />

    {/* "Found you!" pops in, with the confetti burst */}
    <Sequence durationInFrames={150}>
      <Glow color={NEON.yellow}>
        <SpringScaleIn
          text="Found you!"
          fontSize={170}
          fontWeight={800}
          color={NEON.yellow}
          staggerDelay={4}
        />
      </Glow>
      <Confetti
        startFrame={20}
        originY={0.55}
        particleCount={180}
        colors={[NEON.pink, NEON.cyan, NEON.yellow, NEON.green]}
        seed={7}
      />
    </Sequence>

    {/* then the phrase swaps to the closing line */}
    <Sequence from={150} durationInFrames={198}>
      <Glow color={NEON.pink}>
        <PerWordCrossfade
          fromText="Found you!"
          toText="Welcome home, Mochi."
          fontSize={92}
          color={NEON.pink}
        />
      </Glow>
    </Sequence>
  </AbsoluteFill>
);

const timing = linearTiming({ durationInFrames: T });

export const NeonCat: React.FC = () => (
  <AbsoluteFill style={{ background: "#06040f" }}>
    {/* One persistent dark neon backdrop for the whole search (scenes 1–6) */}
    <ShaderMeshGradientAurora speed={0.6} />

    <TransitionSeries>
      {/* 1 — The loss */}
      <TransitionSeries.Sequence durationInFrames={SCENES[0]}>
        <Glow color={NEON.pink}>
          <KineticCenterBuild
            text="Where's Mochi?"
            fontSize={120}
            fontWeight={800}
            color={NEON.pink}
          />
        </Glow>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />

      {/* 2 — Kitchen */}
      <TransitionSeries.Sequence durationInFrames={SCENES[1]}>
        <Glow color={NEON.cyan}>
          <PerWordCrossfade
            fromText="Where's Mochi?"
            toText="Not in the kitchen."
            fontSize={88}
            color={NEON.cyan}
          />
        </Glow>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={timing}
      />

      {/* 3 — Closet */}
      <TransitionSeries.Sequence durationInFrames={SCENES[2]}>
        <Glow color={NEON.cyan}>
          <PerWordCrossfade
            fromText="Not in the kitchen."
            toText="Not in the closet."
            fontSize={88}
            color={NEON.cyan}
          />
        </Glow>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-left" })}
        timing={timing}
      />

      {/* 4 — Couch */}
      <TransitionSeries.Sequence durationInFrames={SCENES[3]}>
        <Glow color={NEON.cyan}>
          <PerWordCrossfade
            fromText="Not in the closet."
            toText="Not behind the couch."
            fontSize={88}
            color={NEON.cyan}
          />
        </Glow>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />

      {/* 5 — The pause */}
      <TransitionSeries.Sequence durationInFrames={SCENES[4]}>
        <Glow color={NEON.yellow}>
          <TrackingIn
            text="Wait…"
            fontSize={150}
            color={NEON.yellow}
            startTracking={0.6}
            startBlur={14}
          />
        </Glow>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />

      {/* 6 — The discovery: text swap, then eyes glow under the bed */}
      <TransitionSeries.Sequence durationInFrames={SCENES[5]}>
        <Glow color={NEON.pink}>
          <PerWordCrossfade
            fromText="Wait…"
            toText="Under the bed?"
            fontSize={100}
            color={NEON.pink}
          />
        </Glow>
        <NeonEyes appearAt={150} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={timing}
      />

      {/* 7 — The reunion */}
      <TransitionSeries.Sequence durationInFrames={SCENES[6]}>
        <ReunionScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
