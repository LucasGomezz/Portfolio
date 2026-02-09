// src/components/modals/ExperienceModalBody.tsx
import { useState } from "react";
import { EXPERIENCES } from "../../data/experiences";

export function ExperienceModalBody() {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0]?.id ?? "");
  const active =
    EXPERIENCES.find((e) => e.id === activeId) ?? EXPERIENCES[0] ?? null;

  if (!active) return <div>No hay experiencia cargada todavía.</div>;

  return (
    <div
      style={{
        marginTop: 12,
        display: "grid",
        gap: 12,
        gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.9fr)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {EXPERIENCES.map((e) => {
          const isActive = e.id === activeId;
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => setActiveId(e.id)}
              style={{
                position: "relative",
                textAlign: "left",
                borderRadius: 14,
                border: "2px solid rgba(0,0,0,0.85)",
                padding: "8px 10px 8px 20px",
                background: isActive ? "#020617" : "#f9fafb",
                color: isActive ? "#f9fafb" : "#111827",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                boxShadow: isActive
                  ? "0 10px 26px rgba(0,0,0,0.32)"
                  : "0 6px 16px rgba(0,0,0,0.16)",
                transform: isActive ? "translateY(-1px)" : "translateY(0)",
                transition: "all 0.15s ease-out",
                fontSize: 12,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 8,
                  height: 8,
                  borderRadius: "999px",
                  background: isActive ? "#f97316" : "#9ca3af",
                }}
              />
              <span style={{ fontWeight: 800 }}>{e.company}</span>
              <span style={{ opacity: 0.8 }}>{e.role}</span>
              <span style={{ fontSize: 11, opacity: 0.7 }}>{e.period}</span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          borderRadius: 16,
          border: "2px solid rgba(0,0,0,0.85)",
          padding: "12px 14px",
          background: "#fefefe",
          boxShadow: "0 14px 36px rgba(0,0,0,0.32)",
          display: "grid",
          gap: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 900 }}>{active.role}</div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>{active.company}</div>
          </div>
          <div style={{ fontSize: 11, textAlign: "right", opacity: 0.75 }}>
            {active.period}
          </div>
        </div>

        <ul
          style={{
            margin: 0,
            paddingLeft: 18,
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          {active.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginTop: 4,
          }}
        >
          {active.stack.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 11,
                padding: "3px 8px",
                borderRadius: 999,
                border: "1px solid rgba(0,0,0,0.25)",
                background: "#f3f4f6",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
