// src/Root.tsx
import React from "react";
import { Composition } from "remotion";
import { NeonCat, FPS, WIDTH, HEIGHT, TOTAL_FRAMES } from "./NeonCat";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="NeonCat"
    component={NeonCat}
    durationInFrames={TOTAL_FRAMES} // 1800 frames @ 60fps = 30s
    fps={FPS}
    width={WIDTH} // 1080
    height={HEIGHT} // 1920 (9:16)
  />
);
