import { useState, useEffect, useRef } from "react";
import { C } from "../../styles/designTokens";
import { Badge, Btn, Inp, Card } from "../common/Atoms";
import { getJobs, candidateSignup } from "../../services/api";

const Carousel = ({ items, type }) => {
  const [active, setActive] = useState(0);
  const scrollRef = useRef(null);

  const next = () => setActive(p => (p + 1) % items.length);
  const prev = () => setActive(p => (p - 1 + items.length) % items.length);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: active * (360 + 24), // card width + gap
        behavior: "smooth"
      });
    }
  }, [active]);

  return (
    <div style={{ position: "relative", padding: "20px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "900", color: C.text, fontFamily: "Outfit" }}>{type} Openings</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={prev} style={{ width: "40px", height: "40px", borderRadius: "50%", border: `1px solid ${C.border}`, background: C.white, cursor: "pointer", fontSize: "18px" }}>←</button>
          <button onClick={next} style={{ width: "40px", height: "40px", borderRadius: "50%", border: `1px solid ${C.border}`, background: C.white, cursor: "pointer", fontSize: "18px" }}>→</button>
        </div>
      </div>

      <div ref={scrollRef} style={{ display: "flex", gap: "24px", overflowX: "hidden", scrollBehavior: "smooth", paddingBottom: "20px" }}>
        {items.map((j, i) => (
          <div key={j.id} style={{ minWidth: "360px", opacity: Math.abs(active - i) > 2 ? 0.3 : 1, transition: "all 0.5s", transform: `scale(${active === i ? 1.05 : 0.95})` }}>
            <Card className="glass sd-hover" style={{ padding: "32px", height: "100%", border: "1px solid rgba(255, 255, 255, 0.4)", borderRadius: "24px" }}>
              <div style={{ background: "rgba(255,255,255,0.7)", width: "56px", height: "56px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", marginBottom: "24px" }}>
                {type === "Internship" ? "🌱" : "💼"}
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: "800", color: C.text, marginBottom: "8px" }}>{j.title}</h3>
              <div style={{ fontSize: "14px", color: C.blue600, fontWeight: "800", marginBottom: "16px" }}>{j.company_name}</div>
              <p style={{ fontSize: "14px", color: C.textSub, lineHeight: "1.6", marginBottom: "24px", height: "60px", overflow: "hidden" }}>{j.description}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${C.border}`, paddingTop: "20px" }}>
                <div style={{ fontSize: "12px", color: C.textMut, fontWeight: "700" }}>{j.department}</div>
                <Badge status={j.job_type} />
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

const Landing = ({ onSelect }) => {
  const [jobs, setJobs] = useState([]);
  const [showApplyDD, setShowDD] = useState(false);
  const [showReg, setShowReg] = useState(false);
  const [regType, setRegType] = useState("Job");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  useEffect(() => {
    getJobs().then(res => setJobs(res.data)).catch(err => console.error(err));
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await candidateSignup(form);
      setRegSuccess(true);
      setTimeout(() => {
        setShowReg(false);
        setRegSuccess(false);
        setForm({ name: "", email: "", password: "" });
      }, 5000);
    } catch (err) {
      alert("Registration failed. Email might exist.");
    } finally {
      setLoading(false);
    }
  };

  const navJobs = jobs.filter(j => j.job_type === "Full-time");
  const navInts = jobs.filter(j => j.job_type === "Internship");

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      {/* NAVBAR */}
      <nav style={{ height: "72px", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, #2563eb, #1e40af)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>💎</div>
          <span style={{ fontFamily: "Outfit", fontSize: "20px", fontWeight: "900", color: C.text, letterSpacing: "-0.5px" }}>TalentPortal <span style={{ color: C.blue600 }}>Elite</span></span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <div style={{ position: "relative" }} onMouseEnter={() => setShowDD(true)} onMouseLeave={() => setShowDD(false)}>
            <Btn size="md">Apply Now ↓</Btn>
            {showApplyDD && (
              <div style={{ position: "absolute", top: "100%", left: 0, width: "200px", padding: "10px", background: "white", borderRadius: "16px", boxShadow: "0 20px 40px rgba(0,0,0,0.1)", border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: "4px" }}>
                <div onClick={() => { setRegType("Job"); setShowReg(true); }} style={{ padding: "12px", borderRadius: "8px", fontWeight: "700", cursor: "pointer", color: C.textSub, transition: "0.2s" }} onMouseEnter={e => e.target.style.background = C.bg} onMouseLeave={e => e.target.style.background = "transparent"}>💼 Full-Time Jobs</div>
                <div onClick={() => { setRegType("Internship"); setShowReg(true); }} style={{ padding: "12px", borderRadius: "8px", fontWeight: "700", cursor: "pointer", color: C.textSub, transition: "0.2s" }} onMouseEnter={e => e.target.style.background = C.bg} onMouseLeave={e => e.target.style.background = "transparent"}>🌱 Internships</div>
              </div>
            )}
          </div>

          <div onClick={() => onSelect("candidate")} style={{ fontSize: "14px", fontWeight: "800", color: C.blue600, cursor: "pointer", border: `1.5px solid ${C.blue600}`, padding: "8px 20px", borderRadius: "10px", transition: "0.2s" }} onMouseEnter={e => { e.target.style.background = C.blue600; e.target.style.color = "white"; }} onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = C.blue600; }}>
            Candidate Login
          </div>

          <div style={{ height: "24px", width: "1px", background: C.border }}></div>

          <div style={{ display: "flex", gap: "12px" }}>
            <div onClick={() => onSelect("hr")} style={{ color: C.textSub, fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>Admin</div>
            <div onClick={() => onSelect("employee")} style={{ color: C.textSub, fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>Employee</div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 24px" }}>
        <section style={{ textAlign: "center", marginBottom: "80px" }}>
          <div style={{ display: "inline-block", padding: "8px 24px", background: "white", borderRadius: "100px", border: `1px solid ${C.border}`, fontSize: "12px", fontWeight: "800", color: C.blue600, marginBottom: "24px", boxShadow: "0 4px 10px rgba(0,0,0,0.02)" }}>OFFICIAL HIRING PARTNER 2026</div>
          <h1 style={{ fontSize: "clamp(40px, 10vw, 72px)", fontWeight: "900", color: C.text, fontFamily: "Outfit", lineHeight: "1", letterSpacing: "-2px", marginBottom: "24px" }}>
            Where Talent Meets <br /> <span style={{ color: C.blue600 }}>Pure Innovation.</span>
          </h1>
          <p style={{ fontSize: "18px", color: C.textSub, maxWidth: "600px", margin: "0 auto", lineHeight: "1.6", fontWeight: "500" }}>
            Access exclusive roles from global innovators. Join our premium elite talent network and elevate your career today.
          </p>
        </section>

        {/* CAROUSELS */}
        <Carousel items={navInts} type="Internship" />
        <div style={{ height: "80px" }}></div>
        <Carousel items={navJobs} type="Full-Time" />

      </main>

      {/* REGISTRATION MODAL */}
      {showReg && (
        <div className="fi" style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.8)", backdropFilter: "blur(12px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Card style={{ width: "100%", maxWidth: "450px", padding: "40px", background: "rgba(255,255,255,0.9)", border: "1px solid white", borderRadius: "32px" }}>
            {regSuccess ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: "64px", marginBottom: "20px" }}>📩</div>
                <h2 style={{ fontSize: "28px", fontWeight: "900", marginBottom: "12px" }}>Mail Sent!</h2>
                <p style={{ color: C.textSub, lineHeight: "1.6", fontWeight: "600" }}>
                  We've sent your official login credentials to <strong>{form.email}</strong>. Please check your inbox (including spam) to access your dashboard.
                </p>
                <div style={{ marginTop: "32px", padding: "16px", background: C.blue50, borderRadius: "16px", color: C.blue700, fontSize: "12px", fontWeight: "700" }}>
                  DEMO: You can now use those credentials to login!
                </div>
              </div>
            ) : (
              <>
                <div style={{ textAlign: "center", marginBottom: "32px" }}>
                  <h2 style={{ fontSize: "26px", fontWeight: "900", color: C.text }}>{regType} Registration</h2>
                  <p style={{ fontSize: "14px", color: C.textSub, marginTop: "8px" }}>Enter your details to create your elite profile.</p>
                </div>
                <form onSubmit={handleRegister}>
                  <Inp label="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  <Inp label="Email Address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  <Inp label="Portal Password" type="password" placeholder="Min 6 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />

                  <div style={{ margin: "24px 0", padding: "16px", background: "#f8fafc", borderRadius: "16px", fontSize: "11px", color: C.textSub, lineHeight: "1.5" }}>
                    By registering, you agree to our Terms of Service and Privacy Policy. Official credentials will be dispatched to your email immediately.
                  </div>

                  <Btn type="submit" disabled={loading} style={{ width: "100%", justifyContent: "center" }} size="lg">
                    {loading ? "Initializing..." : "Register & Get Access →"}
                  </Btn>
                </form>
                <Btn variant="ghost" style={{ width: "100%", marginTop: "16px" }} onClick={() => setShowReg(false)}>Dismiss</Btn>
              </>
            )}
          </Card>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${C.border}`, background: "white", padding: "80px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h3 style={{ fontSize: "20px", fontWeight: "900" }}>TalentPortal Elite</h3>
          <p style={{ color: C.textSub, fontSize: "14px", marginTop: "8px" }}>The global standard for professional hiring.</p>
        </div>
        <div style={{ fontSize: "12px", color: C.textMut, fontWeight: "700" }}>© 2026 GLOBAL TALENT GROUP</div>
      </footer>

      <style>{`
        .glass {
          background: rgba(255, 255, 255, 0.45) !important;
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
        }
        .sd-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.1);
          border-color: ${C.blue600} !important;
        }
      `}</style>
    </div>
  );
};

export default Landing;