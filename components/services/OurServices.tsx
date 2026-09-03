'use client';

import { useEffect } from 'react';

const educationServices = [
  { num: '01', title: 'International Student Recruitment', body: 'Helping institutions recruit qualified, genuine students through carefully selected recruitment partners, targeted marketing campaigns, and regional expertise — including agent network management, conversion campaigns, applicant support, and market diversification.' },
  { num: '02', title: 'Global Market Development', body: 'Expand confidently into new regions through research-driven market entry strategies — market intelligence, competitor analysis, recruitment planning, regional strategy, and country reports.' },
  { num: '03', title: 'Institutional Partnerships', body: 'Connecting universities with schools, colleges, governments, scholarship bodies, and educational organisations worldwide — from partnership identification and MOUs to academic alliances and government engagement.' },
  { num: '04', title: 'In-Country Representation', body: 'Become your institution\'s trusted local presence. We represent universities in key international markets, providing local expertise, relationship management, recruitment oversight, and stakeholder engagement.' },
  { num: '05', title: 'International Marketing', body: 'Grow your global visibility through strategic campaigns designed specifically for international education — digital marketing, education fairs, school outreach, webinars, and brand positioning.' },
  { num: '06', title: 'Strategic Consultancy', body: 'Supporting leadership teams with evidence-based recommendations — internationalisation strategy, recruitment performance reviews, market entry planning, risk assessment, and growth roadmaps.' },
];

export default function OurServices() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('animate-in')),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.ep-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ background: 'var(--cream)', padding: '120px 5%', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '80px', marginBottom: '80px', alignItems: 'end' }}>
          <div>
            <div className="ep-fade" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px', opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
              <div style={{ width: '40px', height: '1px', background: 'var(--gold)' }} />
              <span style={{ fontFamily: 'var(--font-syne)', fontSize: '11px', letterSpacing: '0.25em', color: 'var(--gold)', textTransform: 'uppercase' }}>Our Services</span>
            </div>
            <h2 className="ep-fade" style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(40px, 5vw, 68px)', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.08, opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s' }}>
              What We{' '}<span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Do</span>
            </h2>
          </div>
          <p className="ep-fade" style={{ fontFamily: 'var(--font-dm)', fontSize: '16px', lineHeight: 1.85, color: 'rgba(15,15,25,0.6)', alignSelf: 'end', opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s' }}>
            We help universities, colleges, educational organisations, and recruitment partners expand into South and Southeast Asian markets with confidence — spanning every phase of the international growth journey.
          </p>
        </div>

        {/* Services grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: 'rgba(197,160,85,0.15)' }}>
          {educationServices.map((s, i) => (
            <div key={s.num} className="ep-fade svc-card" style={{ background: 'var(--cream)', padding: '44px 36px', opacity: 0, transform: 'translateY(24px)', transition: `opacity 0.6s ease ${0.07 * i}s, transform 0.6s ease ${0.07 * i}s`, position: 'relative', overflow: 'hidden' }}>
              <div className="svc-bar" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'var(--gold)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.4s ease' }} />
              <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '48px', fontWeight: 700, color: 'rgba(197,160,85,0.18)', lineHeight: 1, marginBottom: '20px' }}>{s.num}</div>
              <h3 style={{ fontFamily: 'var(--font-syne)', fontSize: '14px', fontWeight: 600, color: 'var(--ink)', letterSpacing: '0.04em', marginBottom: '14px', lineHeight: 1.4 }}>{s.title}</h3>
              <p style={{ fontFamily: 'var(--font-dm)', fontSize: '14px', lineHeight: 1.8, color: 'rgba(15,15,25,0.58)' }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`.animate-in { opacity: 1 !important; transform: translateY(0) !important; } .svc-card:hover .svc-bar { transform: scaleX(1) !important; }`}</style>
    </section>
  );
}
