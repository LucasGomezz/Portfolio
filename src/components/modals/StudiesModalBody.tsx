// src/components/modals/StudiesModalBody.tsx
import { STUDIES } from "../../data/studies";

export function StudiesModalBody() {
  return (
    <div
      style={{
        marginTop: 12,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: 10,
      }}
    >
      {STUDIES.map((s, index) => (
        <div
          key={s.id}
          style={{
            display: "grid",
            gridTemplateColumns: "80px minmax(0, 1fr)",
            gap: 12,
            alignItems: "flex-start",
            borderRadius: 16,
            border: "2px solid rgba(0,0,0,0.85)",
            padding: "10px 12px",
            background: index % 2 === 0 ? "#f9fafb" : "#f3f4f6",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
            }}
          >
            <div
              style={{
                padding: "4px 8px",
                borderRadius: 999,
                border: "1px solid rgba(0,0,0,0.8)",
                background: "#fff",
                fontWeight: 700,
              }}
            >
              {s.period}
            </div>
            <div
              style={{
                width: 2,
                flex: 1,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)",
                opacity: 0.4,
              }}
            />
          </div>

          <div>
            <div style={{ fontSize: 14, fontWeight: 900 }}>{s.title}</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>{s.place}</div>
            <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.5 }}>
              {s.details}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
