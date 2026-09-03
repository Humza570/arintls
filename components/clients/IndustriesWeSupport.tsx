'use client';
import { useEffect } from 'react';

const industries = [
  { name: 'Universities', desc: 'Full-cycle student recruitment, market development, and in-country representation for universities expanding across South and Southeast Asia.' },
  { name: 'Colleges', desc: 'Recruitment strategy and institutional partnerships tailored to the college and further-education sector.' },
  { name: 'Pathway Providers', desc: 'Articulation support and partner network access for pathway and foundation programme providers.' },
  { name: 'Language Schools', desc: 'Targeted marketing and agent network management to build sustainable enrolment pipelines.' },
  { name: 'Government Organisations', desc: 'Strategic representation and stakeholder engagement for government-backed education initiatives.' },
  { name: 'Scholarship Bodies', desc: 'Partnership identification and institutional collaboration for scholarship and funding organisations.' },
  { name: 'Education Agents', desc: 'Structured, performance-based relationships that align incentives and protect institutional brands.' },
  { name: 'Corporate Learning Providers', desc: 'Market entry and brand positioning support for corporate and professional learning organisations.' },
];

const testimonials = [
  { quote: 'ARINTLS gave us a credible, sustainable presence in a market we barely understood within months. Their transparency and accountability set them apart from every partner we have worked with.', name: 'Director of International Relations', company: 'UK University Partner' },
  { quote: 'The dedicated account management model means we always have people who truly represent our institution\'s values on the ground. Recruitment results have exceeded our expectations.', name: 'Head of Global Recruitment', company: 'Regional University Partner' },
  { quote: 'The market intelligence ARINTLS provided before we committed to a new region genuinely changed our strategy — and saved us significant time and resource. Their honesty is what sets them apart.', name: 'Director of Global Partnerships', company: 'Pathway Provider' },
];

export default function IndustriesWeSupport() {
  useEffect(() => {
    const obs = new IntersectionObserver((e) => e.forEach((x) => x.isIntersecting && x.target.classList.add('animate-in')), { threshold: 0.08 });
    document.querySelectorAll('.cc-fade').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Industries We Support */}
      <section style={{ background: '#0f0f19', padding: '120px 5%', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse 50% 60% at 20% 40%, rgba(197,160,85,0.05) 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1300px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '72px', flexWrap: 'wrap', gap: '32px' }}>
            <div>
              <div className="cc-fade" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px', opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
                <div style={{ width: '40px', height: '1px', background: 'var(--gold)' }} />
                <span style={{ fontFamily: 'var(--font-syne)', fontSize: '11px', letterSpacing: '0.25em', color: 'var(--gold)', textTransform: 'uppercase' }}>Industries We Support</span>
              </div>
              <h2 className="cc-fade" style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.08, opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s' }}>
                A Diverse Range of<br /><span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Education Partners</span>
              </h2>
            </div>
            <p className="cc-fade" style={{ fontFamily: 'var(--font-dm)', fontSize: '15px', lineHeight: 1.8, color: 'rgba(240,232,215,0.5)', maxWidth: '380px', opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s' }}>
              Helping education providers connect with students and partners across every corner of the sector.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(197,160,85,0.12)' }}>
            {industries.map((c, i) => (
              <div key={c.name} className="cc-fade" style={{ background: '#0f0f19', padding: '36px 28px', opacity: 0, transform: 'translateY(20px)', transition: `opacity 0.5s ease ${0.06 * i}s, transform 0.5s ease ${0.06 * i}s` }}>
                <div style={{ fontFamily: 'var(--font-syne)', fontSize: '13px', fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.02em', marginBottom: '12px' }}>{c.name}</div>
                <p style={{ fontFamily: 'var(--font-dm)', fontSize: '13px', lineHeight: 1.75, color: 'rgba(240,232,215,0.5)' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: 'var(--ink)', padding: '120px 5%', borderTop: '1px solid rgba(197,160,85,0.1)' }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
          <div className="cc-fade" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px', opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
            <div style={{ width: '40px', height: '1px', background: 'var(--gold)' }} />
            <span style={{ fontFamily: 'var(--font-syne)', fontSize: '11px', letterSpacing: '0.25em', color: 'var(--gold)', textTransform: 'uppercase' }}>Client Voices</span>
          </div>
          <h2 className="cc-fade" style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.08, marginBottom: '72px', opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s' }}>
            What Our Clients<br /><span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Say</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="cc-fade" style={{ border: '1px solid rgba(197,160,85,0.15)', padding: '48px 36px', position: 'relative', opacity: 0, transform: 'translateY(24px)', transition: `opacity 0.6s ease ${0.12 * i}s, transform 0.6s ease ${0.12 * i}s` }}>
                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '80px', color: 'rgba(197,160,85,0.15)', lineHeight: 0.6, marginBottom: '24px', userSelect: 'none' }}>"</div>
                <p style={{ fontFamily: 'var(--font-dm)', fontSize: '15px', lineHeight: 1.85, color: 'rgba(240,232,215,0.65)', marginBottom: '36px', fontStyle: 'italic' }}>{t.quote}</p>
                <div style={{ borderTop: '1px solid rgba(197,160,85,0.2)', paddingTop: '24px' }}>
                  <div style={{ fontFamily: 'var(--font-syne)', fontSize: '13px', fontWeight: 600, color: 'var(--cream)', marginBottom: '4px' }}>{t.name}</div>
                  <div style={{ fontFamily: 'var(--font-dm)', fontSize: '12px', color: 'var(--gold)' }}>{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`.animate-in { opacity: 1 !important; transform: translateY(0) !important; }`}</style>
      </section>
    </>
  );
}
