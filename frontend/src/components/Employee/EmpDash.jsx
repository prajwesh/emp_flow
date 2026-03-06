import { useState, useEffect, useRef } from "react";
import { C } from "../../styles/designTokens";
import { Badge, Btn, Card, Stat, Inp, DashTabs } from "../common/Atoms";
import { getEmployees, getLeaves, applyLeave, updateEmployee } from "../../services/api";

const SidebarItem = ({ icon, label, active, onClick }) => (
  <div
    onClick={onClick}
    style={{
      padding: "12px 16px",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      cursor: "pointer",
      color: active ? C.white : C.textSub,
      background: active ? "linear-gradient(135deg, #2563eb, #1d4ed8)" : "transparent",
      transition: "all 0.2s ease",
      marginBottom: "4px",
      fontWeight: "600",
      fontSize: "14px"
    }}
    onMouseEnter={e => !active && (e.currentTarget.style.background = C.primaryLight)}
    onMouseLeave={e => !active && (e.currentTarget.style.background = "transparent")}
  >
    <span style={{ fontSize: "18px" }}>{icon}</span>
    {label}
  </div>
);

const EmpDash = ({ onLogout }) => {
  const [emp, setEmp] = useState(null);
  const [tab, setTab] = useState("profile");
  const [leaves, setLeaves] = useState([]);
  const [lf, setLf] = useState({ from: "", to: "", reason: "" });
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eRes, lRes] = await Promise.all([getEmployees(), getLeaves()]);
        // Support demo: always take the first employee or the one recently added
        setEmp(eRes.data[eRes.data.length - 1]);
        setLeaves(lRes.data);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const handleApplyLeave = async () => {
    if (!lf.from || !lf.to || !lf.reason) return;
    try {
      const res = await applyLeave({
        employee: emp.id,
        from_date: lf.from,
        to_date: lf.to,
        reason: lf.reason,
      });
      setLeaves(p => [res.data, ...p]);
      setLf({ from: "", to: "", reason: "" });
      alert("Leave application submitted!");
    } catch (err) { console.error(err); }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const newDocs = [...(emp.documents || []), file.name];
      await updateEmployee(emp.id, { documents: newDocs });
      setEmp(p => ({ ...p, documents: newDocs }));
    } catch (err) {
      console.error(err);
      alert("Error uploading document.");
    } finally {
      setUploading(false);
    }
  };

  const handleUploadDoc = () => {
    fileInputRef.current.click();
  };

  if (!emp) return <div style={{ padding: "40px", textAlign: "center", color: C.textMut, fontFamily: "Inter" }}>Syncing Workspace...</div>;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
      <input type="file" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />

      {/* SIDEBAR */}
      <aside style={{
        width: "280px",
        background: C.white,
        borderRight: `1px solid ${C.border}`,
        padding: "32px 20px",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        height: "100vh",
        zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px", padding: "0 12px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "linear-gradient(135deg, #10b981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", color: "white" }}>👤</div>
          <div>
            <h1 style={{ fontSize: "16px", fontWeight: "800", color: C.text, fontFamily: "Manrope", lineHeight: 1 }}>Employee Hub</h1>
            <p style={{ fontSize: "11px", color: C.textSub, fontWeight: "600", marginTop: "4px" }}>{emp.emp_id}</p>
          </div>
        </div>

        <nav style={{ flex: 1 }}>
          <SidebarItem icon="🏠" label="My Profile" active={tab === "profile"} onClick={() => setTab("profile")} />
          <SidebarItem icon="🌴" label="Leave Management" active={tab === "leaves"} onClick={() => setTab("leaves")} />
          <SidebarItem icon="📁" label="My Documents" active={tab === "documents"} onClick={() => setTab("documents")} />
          <SidebarItem icon="💸" label="Payroll & Tax" active={tab === "payroll"} onClick={() => setTab("payroll")} />
        </nav>

        <div style={{ paddingTop: "20px", borderTop: `1px solid ${C.border}` }}>
          <Btn variant="ghost" onClick={onLogout} style={{ width: "100%", justifyContent: "flex-start", padding: "12px 16px" }}>
            🚪 Exit System
          </Btn>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "32px 40px", maxWidth: "1200px" }}>

        {/* HEADER */}
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <div style={{ fontSize: "13px", color: C.textMut, marginBottom: "4px", fontWeight: "600" }}>Workspace / {tab.charAt(0).toUpperCase() + tab.slice(1)}</div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: C.text, fontFamily: "Manrope" }}>Hello, {emp.name.split(' ')[0]} 👋</h2>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <Badge status={emp.status} />
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: C.blue50, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: C.blue600, border: `1px solid ${C.blue100}` }}>
              {emp.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* STATS */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "40px", flexWrap: "wrap" }}>
          <Stat icon="🏢" label="Current Department" value={emp.department} delay="d1" />
          <Stat icon="📅" label="Leave Balance" value={emp.leaves_total - emp.leaves_used} delay="d2" />
          <Stat icon="💰" label="Net Fixed Pay" value={emp.ctc.split(' ')[0] + " /Yr"} delay="d3" />
        </div>

        {tab === "profile" && (
          <div className="fi" style={{ display: "grid", gridTemplateColumns: "350px 1fr", gap: "24px" }}>
            <Card style={{ textAlign: "center", padding: "40px" }} className="sc">
              <div style={{ width: "120px", height: "120px", borderRadius: "30px", background: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px", margin: "0 auto 24px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: `2px solid ${C.white}` }}>👨‍💻</div>
              <h2 style={{ fontSize: "22px", fontWeight: "900", color: C.text, fontFamily: "Manrope" }}>{emp.name}</h2>
              <p style={{ color: C.textSub, fontSize: "14px", marginBottom: "20px", fontWeight: "600" }}>{emp.role}</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                <Badge status={emp.department} />
                <Badge status={emp.status} />
              </div>
            </Card>

            <div style={{ display: "grid", gap: "24px" }}>
              <Card className="sc">
                <h3 style={{ fontSize: "16px", fontWeight: "800", marginBottom: "20px", color: C.text, letterSpacing: "0.5px" }}>Official Overview</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                  {[
                    ["Public ID", emp.emp_id],
                    ["Email Address", `${emp.name.toLowerCase().replace(' ', '.')}@company.com`],
                    ["Job Location", "Remote / Hybrid"],
                    ["Contract Tier", "Standard Tier 1"],
                    ["Reporting Manager", "Vikram Joshi (HR)"],
                    ["Joining Date", "Nov 12, 2025"]
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: "11px", color: C.textMut, fontWeight: "700", textTransform: "uppercase", marginBottom: "4px" }}>{k}</div>
                      <div style={{ fontSize: "14px", color: C.text, fontWeight: "600" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </Card>

              {emp.status === "Onboarding" && (
                <div style={{ padding: "24px", background: "linear-gradient(135deg, #eff6ff, #dbeafe)", borderRadius: "20px", border: `1px solid ${C.blue100}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                    <span style={{ fontSize: "24px" }}>🚀</span>
                    <h3 style={{ fontSize: "16px", fontWeight: "800", color: C.blue800 }}>Onboarding in Progress</h3>
                  </div>
                  <div style={{ display: "flex", gap: "4px", marginBottom: "12px" }}>
                    {[1, 1, 1, 0, 0].map((s, i) => (
                      <div key={i} style={{ flex: 1, height: "6px", borderRadius: "3px", background: s ? C.blue600 : C.white }}></div>
                    ))}
                  </div>
                  <p style={{ fontSize: "13px", color: C.blue700, fontWeight: "600" }}>You are 60% through your onboarding. Please complete document upload.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "leaves" && (
          <div className="fi" style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: "24px" }}>
            <Card className="sc">
              <h3 style={{ fontSize: "18px", fontWeight: "800", marginBottom: "24px" }}>Apply for Absence</h3>
              <div style={{ display: "grid", gap: "12px" }}>
                <Inp label="Commencement Date" type="date" value={lf.from} onChange={e => setLf({ ...lf, from: e.target.value })} />
                <Inp label="Conclusion Date" type="date" value={lf.to} onChange={e => setLf({ ...lf, to: e.target.value })} />
                <Inp label="Justification" placeholder="Reason for leave" value={lf.reason} onChange={e => setLf({ ...lf, reason: e.target.value })} />
                <Btn onClick={handleApplyLeave} style={{ width: "100%", marginTop: "12px" }}>Request Approval</Btn>
              </div>
            </Card>
            <Card className="sc" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "20px 24px", background: C.offWhite, borderBottom: `1px solid ${C.border}`, fontWeight: "800", fontSize: "14px", color: C.textSub }}>
                Request History
              </div>
              <div style={{ display: "grid" }}>
                {leaves.length > 0 ? leaves.map(l => (
                  <div key={l.id} style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: "700", color: C.text }}>{l.reason}</div>
                      <div style={{ fontSize: "12px", color: C.textSub, fontWeight: "500" }}>{l.from_date} — {l.to_date}</div>
                    </div>
                    <Badge status={l.status} />
                  </div>
                )) : (
                  <div style={{ textAlign: "center", padding: "60px 20px", color: C.textMut, fontSize: "13px" }}>No previous records found.</div>
                )}
              </div>
            </Card>
          </div>
        )}

        {tab === "documents" && (
          <div className="fi">
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "800" }}>Verify Credentials</h2>
              <Btn onClick={handleUploadDoc} disabled={uploading} icon="+">
                {uploading ? "Uploading..." : "Add New File"}
              </Btn>
            </header>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
              {(emp.documents || []).length > 0 ? emp.documents.map((doc, idx) => (
                <Card key={idx} className="sd-hover" style={{ textAlign: "center", padding: "32px", border: `1.5px solid transparent` }}>
                  <div style={{ fontSize: "40px", marginBottom: "16px" }}>📄</div>
                  <div style={{ fontSize: "15px", fontWeight: "800", color: C.text }}>{doc}</div>
                  <div style={{ fontSize: "11px", color: C.success, marginTop: "8px", fontWeight: "800" }}>VERIFIED ✓</div>
                </Card>
              )) : (
                <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "100px", color: C.textMut, border: `2px dashed ${C.border}`, borderRadius: "24px" }}>
                  Upload your identity and contract documents here.
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "payroll" && (
          <div className="fi" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <Card className="sc" style={{ padding: "40px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
                <h2 style={{ fontSize: "20px", fontWeight: "800" }}>Net Salary Slip</h2>
                <span style={{ fontSize: "12px", fontWeight: "700", color: C.textSub }}>MARCH 2026</span>
              </div>
              <div style={{ display: "grid", gap: "20px" }}>
                {[
                  ["Basic Components", "₹1,20,000", "plus"],
                  ["Rent Allowance (HRA)", "₹30,000", "plus"],
                  ["Internet Reimbursement", "₹2,500", "plus"],
                  ["Provident Fund (PF)", "₹12,000", "minus"],
                  ["Income Tax (TDS)", "₹4,800", "minus"]
                ].map(([k, v, type]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", color: C.textSub, fontWeight: "500" }}>{k}</span>
                    <span style={{ fontSize: "14px", fontWeight: "800", color: type === 'minus' ? '#ef4444' : C.text }}>{type === 'minus' ? '-' : '+'} {v}</span>
                  </div>
                ))}
                <div style={{ borderTop: `2px solid ${C.border}`, paddingTop: "24px", marginTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontSize: "14px", fontWeight: "800", color: C.text }}>Monthly Snapshot</span>
                    <div style={{ fontSize: "11px", color: C.textMut }}>After all deductions</div>
                  </div>
                  <span style={{ fontSize: "24px", fontWeight: "900", color: C.blue600 }}>₹1,35,700</span>
                </div>
              </div>
            </Card>

            <div style={{ display: "grid", gap: "24px" }}>
              <Card className="sc" style={{ background: "linear-gradient(135deg, #1e293b, #0f172a)", color: "white" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "800", marginBottom: "16px" }}>Tax Strategy 2026</h3>
                <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: "1.6", marginBottom: "20px" }}>You have utilized 85% of your 80C deductions. Add ₹22,500 more to maximize savings.</p>
                <Btn variant="primary" size="sm" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>View Investment Guide</Btn>
              </Card>
              <Btn variant="secondary" size="lg" style={{ height: "fit-content" }}>Download Official Payslip (PDF)</Btn>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default EmpDash;