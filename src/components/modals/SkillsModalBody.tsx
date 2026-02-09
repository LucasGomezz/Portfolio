// src/components/modals/SkillsModalBody.tsx
import { useState } from "react";
import { SKILL_GROUPS, type SkillGroupId } from "../../data/skills";

export function SkillsModalBody() {
  const [activeGroupId, setActiveGroupId] = useState<SkillGroupId>("frontend");
  const active =
    SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];

  return (
    <div
      style={{
        marginTop: 12,
        display: "grid",
        gap: 12,
        gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 2.1fr)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {SKILL_GROUPS.map((g) => {
          const isActive = g.id === activeGroupId;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroupId(g.id)}
              style={{
                borderRadius: 999,
                border: "2px solid rgba(0,0,0,0.85)",
                padding: "6px 10px",
                background: isActive ? "#111827" : "#f9fafb",
                color: isActive ? "#f9fafb" : "#111827",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>{g.label}</span>
              <span style={{ opacity: 0.7 }}>●</span>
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
        <div style={{ fontSize: 15, fontWeight: 900 }}>{active.label}</div>
        <div style={{ fontSize: 12, opacity: 0.8, lineHeight: 1.5 }}>
          {active.description}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 4,
          }}
        >
          {active.skills.map((s) => (
            <span
              key={s}
              style={{
                fontSize: 11,
                padding: "6px 10px",
                borderRadius: 999,
                border: "1px solid rgba(0,0,0,0.25)",
                background: "#f3f4f6",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
