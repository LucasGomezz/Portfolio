// src/components/modals/ProjectsModalBody.tsx
import { useState } from "react";
import { PROJECTS } from "../../data/projects";

export function ProjectsModalBody() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0]?.id ?? "");
  const active =
    PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0] ?? null;

  if (!active) return <div>No hay proyectos cargados todavía.</div>;

  const statusLabel =
    active.status === "online"
      ? "Online"
      : active.status === "wip"
      ? "En desarrollo"
      : active.status === "private"
      ? "Repo privado"
      : undefined;

  const statusColor =
    active.status === "online"
      ? "#16a34a"
      : active.status === "wip"
      ? "#f97316"
      : "#6b7280";

  return (
    <div
      style={{
        marginTop: 12,
        display: "grid",
        gap: 12,
        gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.9fr)",
      }}
    >
      {/* Lista proyectos */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {PROJECTS.map((p) => {
          const isActive = p.id === activeId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              style={{
                textAlign: "left",
                borderRadius: 14,
                border: "2px solid rgba(0,0,0,0.85)",
                padding: "8px 10px",
                background: isActive ? "#111827" : "#f9fafb",
                color: isActive ? "#f9fafb" : "#111827",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                transform: isActive ? "translateY(-1px)" : "translateY(0)",
                transition: "all 0.15s ease-out",
                fontFamily:
                  'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 800 }}>
                {p.label} <span style={{ opacity: 0.7, fontWeight: 500 }}>· 🏀</span>
              </span>
              <span style={{ fontSize: 11, opacity: 0.8 }}>
                {p.org} · {p.period}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detalle */}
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
            gap: 8,
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 900 }}>{active.title}</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>{active.org}</div>
          </div>

          <div style={{ textAlign: "right", fontSize: 11, opacity: 0.75 }}>
            <div>{active.period}</div>
            {active.remote && <div>Remoto</div>}
            {statusLabel && (
              <div
                style={{
                  marginTop: 4,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "2px 8px",
                  borderRadius: 999,
                  border: "1px solid rgba(0,0,0,0.8)",
                  fontWeight: 700,
                  color: statusColor,
                  background: "#fff",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "999px",
                    background: statusColor,
                  }}
                />
                <span>{statusLabel}</span>
              </div>
            )}
          </div>
        </div>

        <div style={{ fontSize: 13, lineHeight: 1.5 }}>{active.description}</div>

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
          {active.tech.map((t) => (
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

        {active.note && (
          <div style={{ marginTop: 6, fontSize: 11, opacity: 0.7 }}>
            {active.note}
          </div>
        )}

        {active.demoUrl && (
          <a
            href={active.demoUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              marginTop: 8,
              alignSelf: "flex-start",
              fontSize: 12,
              fontWeight: 800,
              padding: "6px 12px",
              borderRadius: 999,
              border: "2px solid rgba(0,0,0,0.9)",
              background: "#111827",
              color: "#f9fafb",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
            }}
          >
            Ver sitio
            <span aria-hidden>↗</span>
          </a>
        )}
      </div>
    </div>
  );
}
