"use client";
import Link from "next/link";

type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  stat?: string;
};

export function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/work/${project.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "3rem 1fr auto",
          gap: "1.5rem",
          alignItems: "start",
          padding: "2rem 0",
          borderBottom: "1px solid var(--border)",
          transition: "opacity 0.15s",
          cursor: "pointer",
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = "0.5")}
        onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
      >
        <span className="font-display" style={{
          fontSize: "1.1rem",
          color: "var(--border)",
          fontStyle: "italic",
          paddingTop: 3,
        }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 400, marginBottom: "0.4rem" }}>
            {project.title}
          </h2>
          <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5, maxWidth: 460 }}>
            {project.description}
          </p>
          {project.stat && (
            <p style={{ fontSize: 12, color: "var(--accent)", marginTop: "0.5rem", letterSpacing: "0.04em" }}>
              {project.stat}
            </p>
          )}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end", marginBottom: "0.5rem" }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                fontSize: 11,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "var(--muted)",
                border: "1px solid var(--border)",
                padding: "2px 8px",
                borderRadius: 2,
              }}>
                {tag}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>{project.year}</span>
        </div>
      </div>
    </Link>
  );
}
