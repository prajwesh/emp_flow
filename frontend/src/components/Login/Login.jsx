import { useState } from "react";
import { C } from "../../styles/designTokens";
import { Btn, Inp, Card } from "../common/Atoms";
import { candidateLogin } from "../../services/api";

const Login = ({ portal, onLogin, onBack }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (portal === "candidate") {
      try {
        const res = await candidateLogin({ email, password: pass });
        localStorage.setItem("candidate", JSON.stringify(res.data));
        onLogin();
      } catch (err) {
        setError(err.response?.data?.error || "Login failed. Check credentials.");
      } finally {
        setLoading(false);
      }
    } else {
      // HR & Employee Simulation
      setTimeout(() => {
        onLogin();
        setLoading(false);
      }, 1000);
    }
  };

  const isHr = portal === "hr";
  const isCand = portal === "candidate";

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.bg, padding: "20px" }}>
      <div className="fi up" style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: C.blue600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", margin: "0 auto 16px", boxShadow: "0 8px 16px rgba(37,99,235,0.2)" }}>
            {isHr ? "🔑" : isCand ? "🎓" : "👋"}
          </div>
          <h1 style={{ fontFamily: "Outfit", fontSize: "28px", fontWeight: "900", color: C.text, marginBottom: "8px" }}>
            {isHr ? "HR Admin Portal" : isCand ? "Candidate Access" : "Employee Workspace"}
          </h1>
          <p style={{ fontSize: "14px", color: C.textSub, fontWeight: "600" }}>ELITE TALENT ECOSYSTEM V2.0</p>
        </div>

        <Card style={{ padding: "40px", boxShadow: "0 30px 60px rgba(0,0,0,0.08)", borderRadius: "32px", border: "1px solid white", background: "rgba(255,255,255,0.8)", backdropFilter: "blur(20px)" }}>
          <form onSubmit={handleSubmit}>
            <Inp
              label="Official Email Address"
              type="email"
              placeholder={isHr ? "admin@portal.com" : isCand ? "registered@email.com" : "emp@portal.com"}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Inp
              label="Portal Password"
              type="password"
              placeholder="••••••••"
              value={pass}
              onChange={e => setPass(e.target.value)}
              required
            />

            {error && <div style={{ color: C.danger, fontSize: "12px", marginBottom: "16px", fontWeight: "600" }}>{error}</div>}

            <Btn type="submit" disabled={loading} style={{ width: "100%", padding: "14px", justifyContent: "center" }} size="lg">
              {loading ? "Authenticating..." : `Secure ${isCand ? "Candidate" : "Member"} Login →`}
            </Btn>
          </form>
        </Card>

        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <Btn variant="ghost" onClick={onBack}>← Back to Gateway</Btn>
        </div>

        <div style={{ marginTop: "32px", background: "#f8fafc", padding: "16px", borderRadius: "16px", border: `1px dashed ${C.border}`, textAlign: "center" }}>
          <p style={{ fontSize: "11px", color: C.textSub, fontWeight: "800", marginBottom: "6px" }}>DEMO ACCESS IDENTITIES</p>
          <code style={{ fontSize: "11px", color: C.blue600, fontWeight: "700" }}>
            {isHr ? "hr@portal.com / hr123" : isCand ? "Use your registered email / password" : "emp001 / emp123"}
          </code>
        </div>
      </div>
    </div>
  );
};

export default Login;