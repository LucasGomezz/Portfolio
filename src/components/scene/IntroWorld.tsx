// src/components/scene/IntroWorld.tsx
import { Html, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { configurePixelTexture, getTextureAspect } from "../../utils/threeHelpers";

export function IntroWorld() {
  useTexture.preload("/avatar_back.png");
  useTexture.preload("/hoop.png");
  useTexture.preload("/ball.png");

  const { viewport } = useThree();
  const tex = useTexture("/avatar.png", configurePixelTexture);
  const aspect = useMemo(() => getTextureAspect(tex), [tex]);

  const height = 2.1;
  const width = height * aspect;
  const doneRef = useRef(false);

  const avatarRef = useRef<THREE.Group>(null);
  const bubbleDomRef = useRef<HTMLDivElement>(null);
  const tRef = useRef(0);

  const walkDuration = 2.2;
  const fadeDuration = 0.6;

  const startX = useMemo(
    () => -viewport.width / 2 - width / 2 - 0.6,
    [viewport.width, width]
  );
  const targetX = 0;

  useFrame((_, delta) => {
    if (doneRef.current) return;

    tRef.current += delta;
    const t = tRef.current;

    const p = Math.min(1, t / walkDuration);
    const easeOutCubic = 1 - Math.pow(1 - p, 3);
    const x = THREE.MathUtils.lerp(startX, targetX, easeOutCubic);

    const g = avatarRef.current;
    if (g) {
      g.position.x = x;

      if (p < 1) {
        const walkPhase = t * 12;
        const bob = Math.sin(walkPhase) * 0.05;
        const tilt = Math.sin(walkPhase) * 0.04;
        g.position.y = bob;
        g.rotation.z = tilt;
      } else {
        g.position.y = 0;
        g.rotation.z = 0;
      }
    }

    const bubble = bubbleDomRef.current;
    if (bubble) {
      const f = THREE.MathUtils.clamp((t - walkDuration) / fadeDuration, 0, 1);
      bubble.style.opacity = String(f);
      bubble.style.transform = `translateY(${(1 - f) * 6}px)`;

      if (p === 1 && f >= 1) {
        doneRef.current = true;
        bubble.style.opacity = "1";
        bubble.style.transform = "translateY(0px)";
      }
    }
  });

  return (
    <group ref={avatarRef} position={[startX, 0, 0]}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>

      <Html
        position={[0.4, height / 2 + 0.6, 0]}
        center
        style={{ pointerEvents: "none" }}
      >
        <div
          ref={bubbleDomRef}
          style={{
            opacity: 0,
            transform: "translateY(6px)",
            position: "relative",
            width: "min(520px, 86vw)",
            background: "#fff",
            color: "#111",
            border: "2px solid rgba(0,0,0,0.85)",
            borderRadius: 18,
            padding: "14px 16px",
            boxShadow: "0 14px 34px rgba(0,0,0,0.35)",
            textAlign: "left",
            userSelect: "none",
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 12,
              height: 12,
              left: "50%",
              bottom: -7,
              marginLeft: -6,
              background: "#fff",
              borderLeft: "2px solid rgba(0,0,0,0.85)",
              borderBottom: "2px solid rgba(0,0,0,0.85)",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 2 }}>
            Hola 👋 Soy
          </div>
          <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 8 }}>
            Lucas Gómez Villa
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.45 }}>
            En este portfolio quiero unir mis dos pasiones:{" "}
            <b>programación</b> y <b>básquet</b>.
          </div>
          <div style={{ fontSize: 12, opacity: 0.6, marginTop: 10 }}>
            Click en cualquier lado para empezar
          </div>
        </div>
      </Html>
    </group>
  );
}
