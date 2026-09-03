"use client";
import Link from "next/link";
import { ArrowRight, GraduationCap, Globe, Handshake, MapPin, Megaphone, LineChart } from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Student Recruitment",
    subtitle: "Genuine Students, Trusted Partners",
    desc: "Helping institutions recruit qualified, genuine students through carefully selected recruitment partners, targeted marketing campaigns, and regional expertise.",
    tags: ["Agent Network Management", "Conversion Campaigns", "Market Diversification"],
    href: "/services#recruitment",
  },
  {
    icon: Globe,
    number: "02",
    title: "Market Development",
    subtitle: "Expand Confidently Into New Regions",
    desc: "Research-driven market entry strategies backed by market intelligence, competitor analysis, and recruitment planning.",
    tags: ["Market Intelligence", "Regional Strategy", "Country Reports"],
    href: "/services#development",
  },
  {
    icon: Handshake,
    number: "03",
    title: "Institutional Partnerships",
    subtitle: "Connecting You With The Right Partners",
    desc: "Connecting universities with schools, colleges, governments, scholarship bodies, and educational organisations worldwide.",
    tags: ["MOUs", "Academic Alliances", "Government Engagement"],
    href: "/services#partnerships",
  },
  {
    icon: MapPin,
    number: "04",
    title: "In-Country Representation",
    subtitle: "Your Trusted Local Presence",
    desc: "We represent universities in key international markets, providing local expertise, relationship management, recruitment oversight, and stakeholder engagement.",
    tags: ["Local Expertise", "Relationship Management", "Recruitment Oversight"],
    href: "/services#representation",
  },
  {
    icon: Megaphone,
    number: "05",
    title: "International Marketing",
    subtitle: "Grow Your Global Visibility",
    desc: "Strategic campaigns designed specifically for international education — from digital marketing to education fairs and brand positioning.",
    tags: ["Digital Marketing", "Education Fairs", "Brand Positioning"],
    href: "/services#marketing",
  },
  {
    icon: LineChart,
    number: "06",
    title: "Strategic Consultancy",
    subtitle: "Evidence-Based Recommendations",
    desc: "Supporting leadership teams with evidence-based recommendations to strengthen international recruitment and engagement.",
    tags: ["Recruitment Performance", "Market Entry Planning", "Growth Roadmaps"],
    href: "/services#consultancy",
  },
];

export default function ServicesSection() {
  return (
    <section style={{
      background: "var(--white)",
      padding: "120px clamp(24px,5vw,80px)",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "60px", alignItems: "flex-end",
          marginBottom: "64px",
          paddingBottom: "48px",
          borderBottom: "1px solid var(--border)",
        }}>
          <div>
            <p className="label" style={{ marginBottom: "16px" }}>What We Do</p>
            <h2 className="display" style={{ fontSize: "clamp(36px,4.5vw,60px)", color: "var(--navy)" }}>
              Six Pillars of<br/>
              <em style={{ color: "var(--teal)" }}>International Growth</em>
            </h2>
          </div>
          <div>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: "15px", fontWeight: 300, lineHeight: 1.8,
              color: "var(--slate)", marginBottom: "24px",
            }}>
              From student recruitment and market development to institutional
              partnerships and in-country representation — our services span
              every phase of international education expansion.
            </p>
            <Link href="/services" style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: "12px", fontWeight: 600,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "var(--teal)", textDecoration: "none",
              borderBottom: "1px solid var(--teal)", paddingBottom: "3px",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.7"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}
            >
              View All Services <ArrowRight size={12}/>
            </Link>
          </div>
        </div>

        {/* Service cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "0",
          border: "1px solid var(--border)",
        }}>
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Link key={s.number} href={s.href} style={{
                display: "block", textDecoration: "none",
                padding: "48px 40px",
                borderRight: i % 3 !== 2 ? "1px solid var(--border)" : "none",
                borderBottom: i < 3 ? "1px solid var(--border)" : "none",
                background: "#FAFAF8",
                position: "relative", overflow: "hidden",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "var(--navy)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "#FAFAF8";
              }}
              className="service-card-link"
              >
                {/* Hover overlay for text recolor — done via CSS class approach with inline fallback */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, var(--teal), var(--gold))",
                  transform: "scaleX(0)", transformOrigin: "left",
                  transition: "transform 0.4s ease",
                }} className="card-top-line"/>

                {/* Number bg */}
                <div style={{
                  position: "absolute", top: "20px", right: "28px",
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "100px", fontWeight: 700,
                  color: "rgba(11,79,108,0.05)",
                  lineHeight: 1, userSelect: "none",
                  transition: "color 0.3s",
                }}>
                  {s.number}
                </div>

                <div style={{
                  width: "44px", height: "44px",
                  background: "rgba(11,79,108,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "24px",
                  transition: "background 0.3s",
                }}>
                  <Icon size={20} color="var(--teal)" strokeWidth={1.5}/>
                </div>

                <p style={{
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontSize: "9px", fontWeight: 700,
                  letterSpacing: "0.25em", textTransform: "uppercase",
                  color: "var(--gold)", marginBottom: "10px",
                }}>
                  Service {s.number}
                </p>

                <h3 style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(22px,2vw,28px)", fontWeight: 400,
                  color: "var(--navy)", marginBottom: "6px",
                  transition: "color 0.3s",
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontStyle: "italic", fontSize: "13px", fontWeight: 300,
                  color: "var(--teal)", marginBottom: "20px",
                  transition: "color 0.3s",
                }}>
                  {s.subtitle}
                </p>

                <div style={{ height: "1px", background: "var(--border)", marginBottom: "20px" }}/>

                <p style={{
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontSize: "14px", fontWeight: 300, lineHeight: 1.75,
                  color: "var(--slate)", marginBottom: "28px",
                  transition: "color 0.3s",
                }}>
                  {s.desc}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
                  {s.tags.map(t => (
                    <span key={t} style={{
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                      fontSize: "10px", fontWeight: 600,
                      letterSpacing: "0.12em", textTransform: "uppercase",
                      color: "var(--teal)",
                      border: "1px solid rgba(11,79,108,0.2)",
                      padding: "4px 10px",
                      background: "rgba(11,79,108,0.04)",
                      transition: "all 0.3s",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontSize: "11px", fontWeight: 600,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "var(--teal)", transition: "color 0.3s",
                }}>
                  Learn More <ArrowRight size={12}/>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <style>{`
        .service-card-link:hover .card-top-line { transform: scaleX(1) !important; }
        .service-card-link:hover h3 { color: #FAFAF8 !important; }
        .service-card-link:hover p { color: rgba(250,250,248,0.55) !important; }
        .service-card-link:hover .card-top-line + div { color: rgba(11,79,108,0.15) !important; }
        .service-card-link:hover span { border-color: rgba(250,250,248,0.15) !important; background: rgba(250,250,248,0.05) !important; color: var(--gold-lt) !important; }
        .service-card-link:hover > div:last-child { color: var(--gold-lt) !important; }
      `}</style>
    </section>
  );
}
