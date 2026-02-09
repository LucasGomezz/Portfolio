import {
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { Html, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import {
  SECTIONS,
  type SectionKey,
  SECTION_TITLES,
} from "../../data/sections";
import {
  configurePixelTexture,
  getTextureAspect,
  quadraticBezier,
} from "../../utils/threeHelpers";
import { PixelBoardWithHoop } from "./PixelBoardWithHoop";
import { ProjectsModalBody } from "../modals/ProjectsModalBody";
import { StudiesModalBody } from "../modals/StudiesModalBody";
import { ExperienceModalBody } from "../modals/ExperienceModalBody";
import { SkillsModalBody } from "../modals/SkillsModalBody";

type Pose = "idleBall" | "idleBack" | "set" | "release";

function getPoseYOffset(p: Pose): number {
  switch (p) {
    case "idleBall":
      return 0;      
    case "idleBack":
      return 0.03;    
    case "set":
    case "release":
      return 0.015;  
    default:
      return 0;
  }
}

export function MenuWorld() {
  const avatarRef = useRef<THREE.Group>(null);
  const ballRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();


  const texIdleBall = useTexture("/avatar_back_ball.png", configurePixelTexture);
  const texIdleBack = useTexture("/avatar_back.png", configurePixelTexture);
  const texSet = useTexture("/avatar_back_set.png", configurePixelTexture);
  const texRelease = useTexture("/avatar_back_release.png", configurePixelTexture);

  const [pose, setPose] = useState<Pose>("idleBall");
  const poseRef = useRef<Pose>("idleBall");
  const setPoseSafe = useCallback((p: Pose) => {
    if (poseRef.current !== p) {
      poseRef.current = p;
      setPose(p);
    }
  }, []);

  const avatarTex =
    pose === "set"
      ? texSet
      : pose === "release"
        ? texRelease
        : pose === "idleBack"
          ? texIdleBack
          : texIdleBall; 

  const aspect = useMemo(() => getTextureAspect(texIdleBall), [texIdleBall]);

  const ballTex = useTexture("/ball.png", configurePixelTexture);
  const ballAspect = useMemo(() => getTextureAspect(ballTex), [ballTex]);

  const ballH = 0.45;
  const ballW = ballH * ballAspect;
  const ballHalf = ballH / 2;

  const avatarH = 2.1;
  const avatarW = avatarH * aspect;

  const floorY = useMemo(() => -viewport.height / 2 + 0.22, [viewport.height]);
  const ballFloorY = floorY + ballHalf;

  const footOffset = avatarH * 0.145;
  const baseY = useMemo(
    () => floorY + avatarH / 2 - footOffset,
    [floorY, avatarH, footOffset]
  );

  const gravity = 5;


  const boardRefs = useRef<Record<SectionKey, THREE.Group | null>>({
    estudios: null,
    experiencia: null,
    proyectos: null,
    habilidades: null,
  });

  const boardBase = useRef<Record<
    SectionKey,
    { x: number; y: number; rz: number }
  >>({
    estudios: { x: 0, y: 0, rz: 0 },
    experiencia: { x: 0, y: 0, rz: 0 },
    proyectos: { x: 0, y: 0, rz: 0 },
    habilidades: { x: 0, y: 0, rz: 0 },
  });

  const impactRef = useRef<Record<SectionKey, number>>({
    estudios: 0,
    experiencia: 0,
    proyectos: 0,
    habilidades: 0,
  });

  const registerBoard = useCallback(
    (section: SectionKey, group: THREE.Group) => {
      boardRefs.current[section] = group;
      boardBase.current[section] = {
        x: group.position.x,
        y: group.position.y,
        rz: group.rotation.z,
      };
    },
    []
  );

  const boardsY = useMemo(() => {
    const ideal = baseY + avatarH + 2.0;
    const topLimit = viewport.height / 2 - 1.0;
    return Math.min(ideal, topLimit);
  }, [baseY, avatarH, viewport.height]);

  const boardPositions = useMemo(() => {
    if (viewport.width < 6.5) {
      const dx = viewport.width * 0.22;
      return [
        [-dx, boardsY + 0.7],
        [dx, boardsY + 0.7],
        [-dx, boardsY - 0.25],
        [dx, boardsY - 0.25],
      ] as const;
    }
    const spacing = viewport.width / 5;
    return [
      [-1.5 * spacing, boardsY],
      [-0.5 * spacing, boardsY],
      [0.5 * spacing, boardsY],
      [1.5 * spacing, boardsY],
    ] as const;
  }, [viewport.width, boardsY]);

  const [openSection, setOpenSection] = useState<SectionKey | null>(null);

  const shotRef = useRef({
    active: false,
    duration: 0.85,
    section: null as SectionKey | null,
    start: new THREE.Vector3(),
    control: new THREE.Vector3(),
    end: new THREE.Vector3(),
    pinned: new THREE.Vector3(),

    hit: true,
    missHold: 0,
    missActive: false,
    missVel: new THREE.Vector3(),
    missBounces: 0,

    elapsed: 0,
    windup: 0.25,       
    releaseHold: 0.14, 
    didRelease: false,
    releaseW: new THREE.Vector3(),
  });

  const tmpPos = useMemo(() => new THREE.Vector3(), []);



  const getReleaseWorld = useCallback(() => {
    const g = avatarRef.current;
    if (!g) return new THREE.Vector3(0, baseY + 0.9, 0.25);
    const releaseLocal = new THREE.Vector3(-avatarW * 0.06, avatarH * 0.34, 0.25);
    return g.localToWorld(releaseLocal.clone());
  }, [avatarW, avatarH, baseY]);

  const shootTo = useCallback(
    (section: SectionKey, targetWorld: THREE.Vector3, isHit: boolean) => {
      const shot = shotRef.current;
      if (shot.active) return;
      if (openSection) return;

      shot.active = true;
      shot.elapsed = 0;
      shot.didRelease = false;

      shot.section = section;
      shot.hit = isHit;
      shot.missHold = 0;
      shot.missActive = false;
      shot.missBounces = 0;

      shot.releaseW.copy(getReleaseWorld());

      const start = shot.releaseW.clone();
      const end = targetWorld.clone();
      const control = start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, 1.6, 0));

      shot.start.copy(start);
      shot.end.copy(end);
      shot.control.copy(control);

      setPoseSafe("set");
    },
    [getReleaseWorld, openSection, setPoseSafe]
  );

  useFrame(({ clock }, delta) => {
    const avatar = avatarRef.current;
    const ball = ballRef.current;
    if (!avatar || !ball) return;

    const shot = shotRef.current;

    const currentPose = poseRef.current;
    const poseOffsetY = getPoseYOffset(currentPose);

    const isBusy = shot.active || shot.missActive;
    if (isBusy) {
      avatar.position.y = baseY + poseOffsetY;
    } else {
      const bob = Math.max(0, Math.sin(clock.getElapsedTime() * 1.2)) * 0.03;
      avatar.position.y = baseY + poseOffsetY + bob;
    }

    if (shot.active) {
      shot.elapsed += delta;

      if (shot.elapsed < shot.windup) {
        setPoseSafe("set");
        ball.visible = false; 
        return;
      }

      const sinceRelease = shot.elapsed - shot.windup;

      if (sinceRelease < shot.releaseHold) {
        setPoseSafe("release");
      } else {
        setPoseSafe("idleBack");
      }

      if (!shot.didRelease) {
        shot.didRelease = true;
        ball.visible = true;
        ball.position.copy(shot.releaseW);
      }

      const flightT = Math.min(1, sinceRelease / shot.duration);
      quadraticBezier(tmpPos, shot.start, shot.control, shot.end, flightT);
      ball.position.copy(tmpPos);
      ball.rotation.z += delta * 10;

      if (flightT >= 1) {
        shot.active = false;
        shot.pinned.copy(shot.end);

        const key = shot.section;

        if (key && shot.hit) {
          impactRef.current[key] = 1;
          setOpenSection(key);
        } else {
          shot.missActive = true;
          shot.missBounces = 0;
          shot.missVel.set((Math.random() - 0.5) * 0.9, -0.2, 0);

          if (key) {
            impactRef.current[key] = 0.45;
          }
        }

        setPoseSafe("idleBack");
      }
      return;
    }

    for (const s of SECTIONS) {
      const key = s.key;
      const gBoard = boardRefs.current[key];
      if (!gBoard) continue;

      const base = boardBase.current[key];
      const p = impactRef.current[key];

      if (p <= 0) {
        gBoard.position.x = base.x;
        gBoard.position.y = base.y;
        gBoard.rotation.z = base.rz;
        continue;
      }

      const next = Math.max(0, p - delta * 3.5);
      impactRef.current[key] = next;

      const phase = (1 - next) * Math.PI * 10;
      gBoard.rotation.z = base.rz + Math.sin(phase) * (0.1 * next);
      gBoard.position.x = base.x + Math.cos(phase * 1.1) * (0.06 * next);
      gBoard.position.y = base.y + Math.sin(phase * 0.9) * (0.03 * next);
    }

    if (!openSection && shot.missActive) {
      shot.missVel.y -= gravity * delta;
      ball.position.addScaledVector(shot.missVel, delta);
      ball.rotation.z += delta * 10;

      if (ball.position.y <= ballFloorY) {
        ball.position.y = ballFloorY;
        shot.missVel.y = -shot.missVel.y * 0.42;
        shot.missVel.x *= 0.72;

        shot.missBounces += 1;

        if (shot.missBounces >= 2 || Math.abs(shot.missVel.y) < 0.35) {
          shot.missActive = false;
          shot.missHold = 0.25;
          shot.pinned.copy(ball.position);
        }
      }
      return;
    }

    if (!openSection && shot.missHold > 0) {
      shot.missHold = Math.max(0, shot.missHold - delta);
      ball.visible = true;
      ball.position.copy(shot.pinned);
      setPoseSafe("idleBack");
      return;
    }

    if (openSection) {
      ball.visible = true;
      ball.position.copy(shot.pinned);
      setPoseSafe("idleBack");
      return;
    }

    setPoseSafe("idleBall");
    ball.visible = false; 
  });

  return (
    <group>
      {/* Avatar */}
      <group ref={avatarRef} position={[0, baseY, 0]}>
        <mesh>
          <planeGeometry args={[avatarW, avatarH]} />
          <meshBasicMaterial
            map={avatarTex}
            transparent
            alphaTest={0.5}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Pelota 3D */}
      <group ref={ballRef}>
        <mesh>
          <planeGeometry args={[ballW, ballH]} />
          <meshBasicMaterial
            map={ballTex}
            transparent
            alphaTest={0.1}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Tableros */}
      {SECTIONS.map((s, i) => {
        const p = boardPositions[i];
        return (
          <PixelBoardWithHoop
            key={s.key}
            x={p?.[0] ?? 0}
            y={p?.[1] ?? boardsY}
            label={s.label}
            sectionKey={s.key}
            onShoot={shootTo}
            registerBoard={registerBoard}
          />
        );
      })}

      {/* Modal */}
      {openSection && (
        <Html fullscreen style={{ pointerEvents: "auto" }}>
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              padding: 24,
              boxSizing: "border-box",
              fontFamily:
                'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
            }}
            onClick={() => setOpenSection(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: "80vw",
                maxWidth: "1200px",
                maxHeight: "90vh",
                borderRadius: 18,
                background: "#fff",
                border: "2px solid rgba(0,0,0,0.85)",
                boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
                padding: 22,
                display: "flex",
                flexDirection: "column",
                color: "black",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 900 }}>
                  {SECTION_TITLES[openSection]}
                </div>
                <button
                  onClick={() => setOpenSection(null)}
                  style={{
                    borderRadius: 12,
                    border: "2px solid rgba(0,0,0,0.85)",
                    background: "#fff",
                    padding: "6px 10px",
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Cerrar
                </button>
              </div>

              <div style={{ flex: 1, overflow: "auto" }}>
                {openSection === "proyectos" ? (
                  <ProjectsModalBody />
                ) : openSection === "experiencia" ? (
                  <ExperienceModalBody />
                ) : openSection === "estudios" ? (
                  <StudiesModalBody />
                ) : openSection === "habilidades" ? (
                  <SkillsModalBody />
                ) : null}
              </div>

              <div style={{ marginTop: 8, fontSize: 12, opacity: 0.6 }}>
                Elegí otro aro para ir a otra sección.
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
