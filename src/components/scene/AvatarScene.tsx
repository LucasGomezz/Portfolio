// src/components/scene/AvatarScene.tsx
import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { IntroWorld } from "./IntroWorld";
import { MenuWorld } from "./MenuWorld";

type Mode = "intro" | "menu";

export default function AvatarScene() {
  const [mode, setMode] = useState<Mode>("intro");

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `url("/bg.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(800px 500px at 50% 40%, rgba(0,0,0,0.10), rgba(0,0,0,0.70) 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <Canvas
        orthographic
        camera={{ position: [0, 0, 10], zoom: 140 }}
        dpr={[1, 2]}
        gl={{ alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        style={{ position: "relative", zIndex: 1 }}
        onPointerDown={() => {
          if (mode === "intro") setMode("menu");
        }}
      >
        <Suspense fallback={null}>
          {mode === "intro" ? <IntroWorld /> : <MenuWorld />}
        </Suspense>
      </Canvas>
    </div>
  );
}
