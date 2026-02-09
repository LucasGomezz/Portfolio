// src/components/scene/PixelBoardWithHoop.tsx
import { useEffect, useMemo, useRef } from "react";
import { Html, useTexture } from "@react-three/drei";
import { type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { configurePixelTexture } from "../../utils/threeHelpers";
import { type SectionKey } from "../../data/sections";

type Props = {
  x: number;
  y: number;
  label: string;
  sectionKey: SectionKey;
  onShoot: (section: SectionKey, targetWorld: THREE.Vector3, isHit: boolean) => void;
  registerBoard: (section: SectionKey, group: THREE.Group) => void;
};

export function PixelBoardWithHoop({
  x,
  y,
  label,
  sectionKey,
  onShoot,
  registerBoard,
}: Props) {
  const hoopTex = useTexture("/hoop.png", configurePixelTexture);
  const boardGroupRef = useRef<THREE.Group>(null);
  const rimTargetRef = useRef<THREE.Mesh>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const W = 3;
  const H = 2.15;

  useEffect(() => {
    if (boardGroupRef.current) registerBoard(sectionKey, boardGroupRef.current);
  }, [registerBoard, sectionKey, x, y]);

  const handleClick = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();

    const g = boardGroupRef.current;
    const rim = rimTargetRef.current;
    if (!g || !rim) return;

    rim.getWorldPosition(tmp);
    const rimWorld = tmp.clone();

    const localPoint = g.worldToLocal(e.point.clone());
    const rimLocalX = rim.position.x;
    const dx = localPoint.x - rimLocalX;

    const tolerance = W * 0.1;
    const isHit = Math.abs(dx) <= tolerance;

    const missClamp = THREE.MathUtils.clamp(dx, -W * 0.35, W * 0.35);
    const targetWorld = rimWorld.clone();

    if (!isHit) {
      targetWorld.add(new THREE.Vector3(missClamp * 0.9, -0.25, 0));
    }

    onShoot(sectionKey, targetWorld, isHit);
  };

  return (
    <group ref={boardGroupRef} position={[x, y, 0]} onPointerDown={handleClick}>
      <mesh>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial map={hoopTex} transparent alphaTest={0.1} />
      </mesh>

      <mesh ref={rimTargetRef} position={[0, -0.12, 0.2]} visible={false}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshBasicMaterial />
      </mesh>

      <Html position={[0, H / 2 + 0.12, 0]} center>
        <div
          style={{
            background: "#fff",
            border: "2px solid rgba(0,0,0,0.85)",
            borderRadius: 999,
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 900,
            color: "#111",
            userSelect: "none",
            cursor: "pointer",
            boxShadow: "0 10px 22px rgba(0,0,0,0.25)",
          }}
          onClick={(ev) => {
            ev.stopPropagation();
            const rim = rimTargetRef.current;
            if (!rim) return;
            rim.getWorldPosition(tmp);
            onShoot(sectionKey, tmp.clone(), true);
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}
