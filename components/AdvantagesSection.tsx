"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const advantages = [
  { icon:"🌍", title:"Local Knowledge, Global Perspective", desc:"Our consultants understand both institutional priorities and regional market realities — a rare combination in this industry." },
  { icon:"🤝", title:"Trusted Partnerships", desc:"Long-term relationships built on transparency, integrity, and measurable outcomes with every institution we represent." },
  { icon:"📊", title:"Data-Driven Decisions", desc:"Every strategy is backed by market intelligence, recruitment trends, and regional insights — not guesswork." },
  { icon:"🌏", title:"Global Network", desc:"Working with education partners, institutions, schools, and recruitment professionals across multiple countries." },
  { icon:"🌱", title:"Sustainable Growth", desc:"We don't chase numbers — we build recruitment models designed for long-term success, not short-term spikes." },
  { icon:"📋", title:"Dedicated Account Management", desc:"Transparent reporting and a dedicated account manager for every partner, so you always know where things stand." },
];

export default function AdvantagesSection() {
  return (
    <section style={{ background: "var(--off)", padding: "120px clamp(24px,5vw,80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        {/* Header row */}
        <div style={{
          display: "grid", gridTemplateColumns: "340px 1fr",
          gap: "80px", alignItems: "center",
          marginBottom: "72px",
        }}>
          <div>
            <p className="label" style={{ marginBottom: "16px" }}>Our Advantages</p>
            <h2 className="display" style={{ fontSize: "clamp(34px,4vw,52px)", color: "var(--navy)", lineHeight: 1.1 }}>
              Why Choose<br/><em style={{ color: "var(--teal)" }}>ARINTLS</em>
            </h2>
          </div>
          <div style={{
            borderLeft: "3px solid var(--teal)",
            paddingLeft: "32px",
          }}>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: "17px", fontWeight: 300, lineHeight: 1.8,
              color: "var(--slate)",
            }}>
              Regional expertise, proven recruitment experience, and trusted
              institutional relationships — backed by strategic market intelligence
              and transparent reporting at every step.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "0",
          border: "1px solid var(--border)",
          background: "var(--border)",
        }}>
          {advantages.map((a, i) => (
            <div key={a.title} style={{
              background: "var(--white)",
              padding: "40px 36px",
              margin: "1px",
              transition: "all 0.3s ease",
              cursor: "default",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--navy)";
              el.style.transform = "scale(1.01)";
              el.style.zIndex = "2";
              el.style.position = "relative";
              const icon = el.querySelector(".adv-icon") as HTMLElement;
              const title = el.querySelector(".adv-title") as HTMLElement;
              const desc = el.querySelector(".adv-desc") as HTMLElement;
              if (icon) icon.style.background = "rgba(184,137,42,0.15)";
              if (title) title.style.color = "#FAFAF8";
              if (desc) desc.style.color = "rgba(250,250,248,0.5)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--white)";
              el.style.transform = "scale(1)";
              el.style.zIndex = "1";
              const icon = el.querySelector(".adv-icon") as HTMLElement;
              const title = el.querySelector(".adv-title") as HTMLElement;
              const desc = el.querySelector(".adv-desc") as HTMLElement;
              if (icon) icon.style.background = "rgba(11,79,108,0.07)";
              if (title) title.style.color = "var(--navy)";
              if (desc) desc.style.color = "var(--slate)";
            }}
            >
              <div className="adv-icon" style={{
                width: "48px", height: "48px",
                background: "rgba(11,79,108,0.07)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", marginBottom: "20px",
                transition: "background 0.3s",
              }}>
                {a.icon}
              </div>
              <h3 className="adv-title" style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: "14px", fontWeight: 700,
                letterSpacing: "0.02em",
                color: "var(--navy)", marginBottom: "12px",
                transition: "color 0.3s",
              }}>{a.title}</h3>
              <p className="adv-desc" style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: "13px", fontWeight: 300, lineHeight: 1.75,
                color: "var(--slate)", transition: "color 0.3s",
              }}>{a.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: "48px", textAlign: "center" }}>
          <Link href="/about#advantages" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: "12px", fontWeight: 600,
            letterSpacing: "0.1em", textTransform: "uppercase",
            color: "var(--teal)", textDecoration: "none",
            borderBottom: "1px solid rgba(11,79,108,0.3)",
            paddingBottom: "3px",
          }}>
            More About Us <ArrowRight size={12}/>
          </Link>
        </div>
      </div>
    </section>
  );
}
