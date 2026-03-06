import { useState, useEffect } from "react";
import { C } from "../../styles/designTokens";
import { STAGES } from "../../constants/data";
import { Badge, Btn, Card, Stat, Inp, Sel } from "../common/Atoms";
import {
  getEmployees, getCandidates, getNotifications,
  markAllRead, updateCandidate, addEmployee, getJobs,
  deleteCandidate, updateJob, deleteJob, getLeaves, updateLeaveRequest, addJob,
  updateEmployee, deleteEmployee
} from "../../services/api";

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

const HRDash = ({ onLogout }) => {
  const [tab, setTab] = useState("pipeline");
  const [cands, setCands] = useState([]);
  const [emps, setEmps] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [notifs, setNotifs] = useState([]);
  const [search, setSearch] = useState("");
  const [addOpen, setAdd] = useState(false);
  const [onboardOpen, setOnboardOpen] = useState(false);
  const [ne, setNe] = useState({ emp_id: "", name: "", department: "Engineering", role: "", ctc: "", documents: [] });
  const [notifOpen, setNotifOpen] = useState(false);
  const [selCand, setSelCand] = useState(null);
  const [selJob, setSelJob] = useState(null);
  const [selEmp, setSelEmp] = useState(null);
  const [jobOpen, setJobOpen] = useState(false);
  const [nj, setNj] = useState({ title: "", department: "Engineering", openings: 1, deadline: "", skills: "", job_type: "Full-time", description: "" });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [e, c, n, j, l] = await Promise.all([
        getEmployees(), getCandidates(), getNotifications(), getJobs(), getLeaves()
      ]);
      setEmps(e.data);
      setCands(c.data);
      setNotifs(n.data);
      setJobs(j.data);
      setLeaves(l.data);
    } catch (err) { console.error(err); }
  };

  const unread = notifs.filter(n => !n.is_read).length;

  const handleMarkRead = async () => {
    try {
      await markAllRead();
      setNotifs(p => p.map(n => ({ ...n, is_read: true })));
    } catch (err) { console.error(err); }
  };

  const handleUpdateCandidate = async (id, data) => {
    try {
      await updateCandidate(id, data);
      setCands(p => p.map(c => c.id === id ? { ...c, ...data } : c));
      if (selCand && selCand.id === id) setSelCand({ ...selCand, ...data });
    } catch (err) { console.error(err); }
  };

  const handleUpdateEmployee = async (id, data) => {
    try {
      await updateEmployee(id, data);
      setEmps(p => p.map(e => e.id === id ? { ...e, ...data } : e));
      if (selEmp && selEmp.id === id) setSelEmp({ ...selEmp, ...data });
    } catch (err) { console.error(err); }
  };

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee? This action is permanent.")) return;
    try {
      await deleteEmployee(id);
      setEmps(p => p.filter(e => e.id !== id));
      setSelEmp(null);
    } catch (err) { console.error(err); }
  };

  const handleRejectCandidate = async (id) => {
    if (!window.confirm("Are you sure you want to reject this candidate?")) return;
    try {
      await deleteCandidate(id);
      setCands(p => p.filter(c => c.id !== id));
      setSelCand(null);
    } catch (err) { console.error(err); }
  };

  const handleUpdateJob = async (id, data) => {
    try {
      await updateJob(id, data);
      setJobs(p => p.map(j => j.id === id ? { ...j, ...data } : j));
      setSelJob(null);
    } catch (err) { console.error(err); }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to close this job posting?")) return;
    try {
      await deleteJob(id);
      setJobs(p => p.filter(j => j.id !== id));
    } catch (err) { console.error(err); }
  };

  const saveJob = async () => {
    if (!nj.title || !nj.deadline) return;
    try {
      const res = await addJob(nj);
      setJobs(p => [res.data, ...p]);
      setJobOpen(false);
      setNj({ title: "", department: "Engineering", openings: 1, deadline: "", skills: "", job_type: "Full-time", description: "" });
    } catch (err) { console.error(err); }
  };

  const saveEmp = async () => {
    if (!ne.emp_id || !ne.name) return;
    try {
      const res = await addEmployee({ ...ne });
      setEmps(p => [...p, res.data]);
      setAdd(false);
      setNe({ emp_id: "", name: "", department: "Engineering", role: "", ctc: "", documents: [], status: "Active" });
    } catch (err) { console.error(err); }
  };

  const handleOnboardSubmit = async () => {
    try {
      const res = await addEmployee({ ...ne });
      setEmps(p => [...p, res.data]);
      await deleteCandidate(selCand.id);
      setCands(p => p.filter(c => c.id !== selCand.id));
      setOnboardOpen(false);
      setSelCand(null);
      alert(`Onboarding Complete! Employee ID: ${ne.emp_id}`);
    } catch (err) { console.error(err); }
  };

  const startOnboarding = (c) => {
    setNe({
      emp_id: `EMP00${emps.length + 1}`,
      name: c.name,
      department: "Engineering",
      role: c.job_title,
      ctc: "12 LPA",
      documents: [],
      status: "Onboarding"
    });
    setOnboardOpen(true);
  };

  const handleLeaveAction = async (id, status) => {
    try {
      await updateLeaveRequest(id, status);
      setLeaves(p => p.map(l => l.id === id ? { ...l, status } : l));
    } catch (err) { console.error(err); }
  };

  const filteredCands = cands.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  const filteredEmps = emps.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.emp_id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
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
      }} className="hide-mobile">
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px", padding: "0 12px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "linear-gradient(135deg, #2563eb, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", color: "white" }}>🏢</div>
          <div>
            <h1 style={{ fontSize: "18px", fontWeight: "800", color: C.text, fontFamily: "Manrope", lineHeight: 1 }}>Admin Portal</h1>
            <p style={{ fontSize: "11px", color: C.textSub, fontWeight: "600", marginTop: "4px" }}>EMPLOYEE PORTAL V2.0</p>
          </div>
        </div>

        <nav style={{ flex: 1 }}>
          <SidebarItem icon="📊" label="Recruitment Pipeline" active={tab === "pipeline"} onClick={() => setTab("pipeline")} />
          <SidebarItem icon="👥" label="Employee Directory" active={tab === "employees"} onClick={() => setTab("employees")} />
          <SidebarItem icon="📅" label="Leave Requests" active={tab === "leaves"} onClick={() => setTab("leaves")} />
          <SidebarItem icon="🎯" label="Job Postings" active={tab === "jobs"} onClick={() => setTab("jobs")} />
        </nav>

        <div style={{ paddingTop: "20px", borderTop: `1px solid ${C.border}` }}>
          <Btn variant="ghost" onClick={onLogout} style={{ width: "100%", justifyContent: "flex-start", padding: "12px 16px" }}>
            🚪 Logout System
          </Btn>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "32px 40px", maxWidth: "1440px", margin: "0 auto", display: "flex", flexDirection: "column" }}>

        {/* HEADER */}
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: C.textMut, marginBottom: "4px", fontWeight: "600" }}>
              Admin <span style={{ opacity: 0.5 }}>/</span> {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: C.text, fontFamily: "Manrope" }}>
              {tab === "pipeline" && "Hiring Pipeline"}
              {tab === "employees" && "Staff Management"}
              {tab === "leaves" && "Attendance & Leaves"}
              {tab === "jobs" && "Openings Control"}
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ position: "relative" }}>
              <button
                onClick={() => { setNotifOpen(!notifOpen); if (!notifOpen) handleMarkRead(); }}
                style={{ position: "relative", width: "44px", height: "44px", borderRadius: "12px", border: `1px solid ${C.border}`, background: C.white, cursor: "pointer", fontSize: "18px" }}
              >
                🔔
                {unread > 0 && <span style={{ position: "absolute", top: "-5px", right: "-5px", background: C.danger, color: "white", borderRadius: "20px", padding: "2px 6px", fontSize: "10px", fontWeight: "800", border: `2px solid ${C.white}` }}>{unread}</span>}
              </button>
              {notifOpen && (
                <div className="sc sd glass" style={{ position: "absolute", top: "54px", right: 0, width: "320px", borderRadius: "16px", zIndex: 200, maxHeight: "450px", overflowY: "auto", padding: "8px" }}>
                  <div style={{ padding: "12px 16px", fontWeight: "800", fontSize: "14px", borderBottom: `1px solid ${C.border}`, marginBottom: "8px" }}>Activity Notifications</div>
                  {notifs.map(n => (
                    <div key={n.id} style={{ padding: "12px 16px", borderRadius: "10px", marginBottom: "4px", background: n.is_read ? "transparent" : C.blue50 }}>
                      <div style={{ fontWeight: "700", fontSize: "13px", marginBottom: "4px" }}>{n.title}</div>
                      <div style={{ color: C.textSub, fontSize: "11px" }}>{new Date(n.created_at).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ height: "44px", width: "44px", borderRadius: "12px", background: C.blue50, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: C.blue600, border: `1px solid ${C.blue100}` }}>HR</div>
          </div>
        </header>

        {/* STATS OVERVIEW */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "40px", flexWrap: "wrap" }}>
          <Stat icon="🎯" label="Active Applicants" value={cands.length} delay="d1" />
          <Stat icon="💼" label="Active Postings" value={jobs.length} delay="d2" />
          <Stat icon="🌴" label="Leave Requests" value={leaves.filter(l => l.status === "Pending").length} delay="d3" />
          <Stat icon="✨" label="Total Employees" value={emps.length} delay="d4" />
        </div>

        {/* CONTENT SEARCH */}
        <div style={{ marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: "400px" }}>
            <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: C.textMut }}>🔍</span>
            <input
              placeholder="Filter by name, ID or department..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", padding: "12px 12px 12px 40px", borderRadius: "14px", border: `1px solid ${C.border}`, background: C.white, fontSize: "14px", fontWeight: "500" }}
            />
          </div>
          {tab === "jobs" && <Btn onClick={() => setJobOpen(true)} icon="+" size="lg">Create New Posting</Btn>}
          {tab === "employees" && (
            <div style={{ display: "flex", gap: "10px" }}>
              <Btn onClick={() => setAdd(true)} icon="+" size="lg">Add Official</Btn>
            </div>
          )}
        </div>

        {/* TABS VIEWS */}
        <div className="fi" style={{ flex: 1 }}>
          {tab === "pipeline" && (
            <div style={{
              display: "flex",
              gap: "24px",
              height: "calc(100vh - 380px)",
              overflowX: "auto",
              paddingBottom: "24px",
              scrollSnapType: "x mandatory",
              paddingTop: "4px"
            }} className="sc-x">
              {STAGES.map((stage, idx) => {
                const list = filteredCands.filter(c => c.status === stage);
                return (
                  <div key={stage} className={`up d${idx + 1}`} style={{
                    minWidth: "340px",
                    width: "340px",
                    background: "rgba(241, 245, 249, 0.4)",
                    borderRadius: "24px",
                    border: `1px solid ${C.border}`,
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    scrollSnapAlign: "start"
                  }}>
                    {/* STAGE HEADER */}
                    <div style={{
                      padding: "16px 24px",
                      borderBottom: `1px solid ${C.border}`,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: C.white,
                      borderRadius: "24px 24px 0 0"
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: C.blue600 }}></div>
                        <h3 style={{ fontSize: "13px", fontWeight: "800", color: C.text, textTransform: "uppercase", letterSpacing: "1px" }}>{stage}</h3>
                      </div>
                      <div style={{ background: C.blue50, color: C.blue600, padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "800" }}>{list.length}</div>
                    </div>

                    {/* CARDS CONTAINER */}
                    <div className="sc-y" style={{
                      padding: "16px",
                      overflowY: "auto",
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px"
                    }}>
                      {list.map(c => (
                        <Card key={c.id} className="sd-hover" style={{
                          padding: "20px",
                          cursor: "pointer",
                          border: "1.5px solid transparent",
                          background: C.white
                        }} onClick={() => setSelCand(c)}>
                          <div style={{ fontWeight: "800", fontSize: "15px", marginBottom: "4px", color: C.text }}>{c.name}</div>
                          <div style={{ fontSize: "12px", color: C.textSub, marginBottom: "16px", fontWeight: "600" }}>{c.job_title}</div>

                          <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
                            {['ASMT', 'INTV', 'DOCS'].map((s, i) => {
                              const done = (i === 0 && c.assessment_done) || (i === 1 && c.interview_done) || (i === 2 && c.docs_done);
                              return (
                                <div key={s} style={{
                                  flex: 1,
                                  padding: "5px",
                                  borderRadius: "7px",
                                  background: done ? C.success : "#f1f5f9",
                                  color: done ? "white" : "#94a3b8",
                                  fontSize: "9px",
                                  fontWeight: "800",
                                  textAlign: "center"
                                }}>{s}</div>
                              )
                            })}
                          </div>

                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "12px", borderTop: `1px solid #f8fafc` }}>
                            <div style={{ fontSize: "11px", color: C.textMut, fontWeight: "600" }}>📅 {new Date(c.applied_at).toLocaleDateString()}</div>
                            <span style={{ fontSize: "11px", color: C.blue600, fontWeight: "700" }}>Details →</span>
                          </div>
                        </Card>
                      ))}
                      {list.length === 0 && (
                        <div style={{ textAlign: "center", padding: "40px 20px", color: C.textMut, fontSize: "12px", fontWeight: "500", border: `1.5px dashed ${C.border}`, borderRadius: "20px", background: "rgba(255,255,255,0.3)" }}>
                          Ready for intake
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "employees" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: "24px", paddingBottom: "40px" }}>
              {filteredEmps.map(e => (
                <Card key={e.emp_id} className="sd-hover" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px", cursor: "pointer" }} onClick={() => setSelEmp(e)}>
                  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <div style={{ width: "60px", height: "60px", borderRadius: "16px", background: e.status === 'Active' ? C.blue50 : C.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", color: e.status === 'Active' ? C.blue600 : C.textSub }}>
                      {e.status === 'Active' ? "🛡️" : "👤"}
                    </div>
                    <div>
                      <div style={{ fontWeight: "800", fontSize: "17px", color: C.text, fontFamily: "Manrope" }}>{e.name}</div>
                      <div style={{ fontSize: "13px", color: C.textSub, marginBottom: "8px", fontWeight: "600" }}>{e.emp_id} · {e.role}</div>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <Badge status={e.status} />
                        <Badge status={e.department} />
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "11px", color: C.textMut, fontWeight: "700", marginBottom: "4px" }}>ANNUAL COMPENSATION</div>
                    <div style={{ fontSize: "15px", fontWeight: "800", color: C.blue600 }}>{e.ctc}</div>
                    <div style={{ marginTop: "12px", fontSize: "11px", color: C.blue600, fontWeight: "800" }}>View Profile →</div>
                  </div>
                </Card>
              ))}
              {filteredEmps.length === 0 && (
                <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "100px", color: C.textMut }}>
                  <div style={{ fontSize: "40px" }}>🔍</div>
                  <div style={{ fontSize: "16px", fontWeight: "700", marginTop: "10px" }}>No employees found matching "{search}"</div>
                </div>
              )}
            </div>
          )}

          {tab === "leaves" && (
            <div style={{ background: C.white, borderRadius: "20px", border: `1px solid ${C.border}`, overflow: "hidden" }}>
              <div style={{ padding: "24px", background: C.offWhite, borderBottom: `1px solid ${C.border}`, display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr", fontWeight: "700", fontSize: "14px", color: C.textSub }}>
                <span>Employee</span>
                <span>Duration</span>
                <span>Type/Reason</span>
                <span style={{ textAlign: "right" }}>Actions</span>
              </div>
              {leaves.map(l => (
                <div key={l.id} style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}`, display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" }}>🌴</div>
                    <div style={{ fontWeight: "700", fontSize: "14px" }}>{l.employee_name}</div>
                  </div>
                  <div style={{ fontSize: "13px", color: C.textSub }}>{l.from_date} to {l.to_date}</div>
                  <Badge status={l.status} />
                  <div style={{ textAlign: "right", display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                    {l.status === "Pending" && (
                      <>
                        <Btn size="sm" onClick={() => handleLeaveAction(l.id, "Approved")}>Approve</Btn>
                        <Btn size="sm" variant="danger" onClick={() => handleLeaveAction(l.id, "Rejected")}>Reject</Btn>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "jobs" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "24px", paddingBottom: "40px" }}>
              {jobs.map(j => (
                <Card key={j.id} className="sd-hover" style={{ display: "flex", flexDirection: "column", gap: "20px", padding: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: C.blue50, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🎯</div>
                    <Badge status={j.job_type} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: "800", fontSize: "18px", color: C.text, marginBottom: "4px" }}>{j.title}</h3>
                    <div style={{ fontSize: "13px", color: C.textSub, fontWeight: "600" }}>{j.department} · {j.openings} Openings</div>
                  </div>
                  <div style={{ fontSize: "12px", background: "#f8fafc", padding: "12px", borderRadius: "12px", border: `1px solid ${C.border}`, color: C.textSub }}>
                    <span style={{ color: C.danger, fontWeight: "700" }}>Deadline:</span> {j.deadline}
                  </div>
                  <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
                    <Btn variant="secondary" size="sm" onClick={() => setSelJob(j)} style={{ flex: 1 }}>Job Settings</Btn>
                    <Btn variant="danger" size="sm" onClick={() => handleDeleteJob(j.id)}>Close</Btn>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* MODALS */}

      {/* ONBOARDING MODAL */}
      {onboardOpen && (
        <div className="fi" style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Card className="sc" style={{ width: "100%", maxWidth: "500px", padding: "40px" }}>
            <h2 style={{ marginBottom: "24px", fontWeight: "800", color: C.text, fontSize: "24px" }}>🚀 Finalize Hire</h2>
            <div style={{ marginBottom: "24px", padding: "16px", background: C.blue50, borderRadius: "12px", fontSize: "14px", color: C.blue700, fontWeight: "600", border: `1px solid ${C.blue100}` }}>
              Converting candidate <strong>{ne.name}</strong> to permanent staff member.
            </div>
            <Inp label="Company Employee ID" value={ne.emp_id} readOnly />
            <Sel label="Placement Department" options={["Engineering", "Design", "HR", "Analytics", "Marketing"]} value={ne.department} onChange={e => setNe({ ...ne, department: e.target.value })} />
            <Inp label="Formal Role Title" value={ne.role} onChange={e => setNe({ ...ne, role: e.target.value })} />
            <Inp label="Total CTC Package" value={ne.ctc} onChange={e => setNe({ ...ne, ctc: e.target.value })} />

            <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
              <Btn onClick={handleOnboardSubmit} style={{ flex: 2 }}>Confirm Employee Onboarding</Btn>
              <Btn variant="secondary" onClick={() => setOnboardOpen(false)} style={{ flex: 1 }}>Abort</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* NEW/EDIT JOB MODAL */}
      {(jobOpen || selJob) && (
        <div className="fi" style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Card className="sc" style={{ width: "100%", maxWidth: "560px", padding: "40px" }}>
            <h2 style={{ marginBottom: "24px", fontWeight: "800", fontSize: "24px" }}>{selJob ? "Edit Posting" : "Publish Vacancy"}</h2>
            <Inp label="Position Title" value={selJob ? selJob.title : nj.title} onChange={e => selJob ? setSelJob({ ...selJob, title: e.target.value }) : setNj({ ...nj, title: e.target.value })} />
            <div style={{ display: "flex", gap: "16px" }}>
              <Sel label="Department" options={["Engineering", "Design", "HR", "Marketing"]} value={selJob ? selJob.department : nj.department} onChange={e => selJob ? setSelJob({ ...selJob, department: e.target.value }) : setNj({ ...nj, department: e.target.value })} />
              <Sel label="Employment Type" options={["Full-time", "Internship"]} value={selJob ? selJob.job_type : nj.job_type} onChange={e => selJob ? setSelJob({ ...selJob, job_type: e.target.value }) : setNj({ ...nj, job_type: e.target.value })} />
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              <Inp label="Openings" type="number" value={selJob ? selJob.openings : nj.openings} onChange={e => selJob ? setSelJob({ ...selJob, openings: e.target.value }) : setNj({ ...nj, openings: e.target.value })} />
              <Inp label="Deadline" type="date" value={selJob ? selJob.deadline : nj.deadline} onChange={e => selJob ? setSelJob({ ...selJob, deadline: e.target.value }) : setNj({ ...nj, deadline: e.target.value })} />
            </div>
            <Inp label="Description" value={selJob ? selJob.description : nj.description} onChange={e => selJob ? setSelJob({ ...selJob, description: e.target.value }) : setNj({ ...nj, description: e.target.value })} />

            <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
              <Btn onClick={selJob ? () => handleUpdateJob(selJob.id, selJob) : saveJob} style={{ flex: 1 }}>{selJob ? "Update Opening" : "Launch Opening"}</Btn>
              <Btn variant="secondary" onClick={() => { setJobOpen(false); setSelJob(null); }} style={{ flex: 1 }}>Cancel</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* CANDIDATE MASTER MODAL */}
      {selCand && (
        <div className="fi" style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.6)", backdropFilter: "blur(4px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Card className="sc sd glass" style={{ width: "100%", maxWidth: "560px", padding: "40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
              <div>
                <h2 style={{ fontSize: "26px", fontWeight: "800", color: C.text, fontFamily: "Manrope" }}>{selCand.name}</h2>
                <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                  <Badge status={selCand.status} />
                  <span style={{ fontSize: "13px", color: C.textMut, fontWeight: "600" }}>Applied for {selCand.job_title}</span>
                </div>
              </div>
              <button onClick={() => setSelCand(null)} style={{ border: "none", background: C.offWhite, width: "36px", height: "36px", borderRadius: "50%", cursor: "pointer", fontSize: "16px" }}>✕</button>
            </div>

            <div style={{ display: "grid", gap: "24px" }}>
              <Sel label="Current Stage Progress" value={selCand.status} onChange={e => handleUpdateCandidate(selCand.id, { status: e.target.value })} options={STAGES} />

              <div style={{ background: C.bg, padding: "24px", borderRadius: "20px", border: `1px solid ${C.border}` }}>
                <h3 style={{ fontSize: "14px", fontWeight: "800", marginBottom: "16px", color: C.text }}>Screening Checklist</h3>
                <div style={{ display: "grid", gap: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: C.blue600 }} checked={selCand.assessment_done} onChange={e => handleUpdateCandidate(selCand.id, { assessment_done: e.target.checked })} />
                      <span style={{ fontSize: "14px", fontWeight: "600" }}>Pre-Employment Assessment</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: C.blue600 }} checked={selCand.interview_done} onChange={e => handleUpdateCandidate(selCand.id, { interview_done: e.target.checked })} />
                      <span style={{ fontSize: "14px", fontWeight: "600" }}>Technical Screening</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: C.blue600 }} checked={selCand.docs_done} onChange={e => handleUpdateCandidate(selCand.id, { docs_done: e.target.checked })} />
                      <span style={{ fontSize: "14px", fontWeight: "600" }}>Verification & Compliance</span>
                    </div>
                  </div>
                </div>
              </div>

              <Inp label="HR Assessment Notes" placeholder="Add technical internal notes here..." value={selCand.assignments || ""} onChange={e => handleUpdateCandidate(selCand.id, { assignments: e.target.value })} />

              <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                {selCand.status === "Onboarding" ? (
                  <Btn onClick={() => startOnboarding(selCand)} style={{ flex: 2 }}>Complete Hire</Btn>
                ) : (
                  <Btn onClick={() => setSelCand(null)} style={{ flex: 2 }}>Save Updates</Btn>
                )}
                <Btn variant="danger" onClick={() => handleRejectCandidate(selCand.id)} style={{ flex: 1 }}>Reject</Btn>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* DETAILED EMPLOYEE PROFILE MODAL (SECTION-WISE) */}
      {selEmp && (
        <div className="fi" style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.7)", backdropFilter: "blur(8px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Card className="sc glass" style={{ width: "100%", maxWidth: "800px", maxHeight: "90vh", overflowY: "auto", padding: 0 }}>
            {/* PROFILE HEADER SECTION */}
            <div style={{ padding: "40px", background: "linear-gradient(135deg, #f8fafc, #eff6ff)", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                <div style={{ width: "100px", height: "100px", borderRadius: "24px", background: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", boxShadow: "0 10px 25px rgba(37,99,235,0.1)", border: `2px solid ${C.white}` }}>👤</div>
                <div>
                  <h2 style={{ fontSize: "28px", fontWeight: "900", color: C.text, fontFamily: "Manrope" }}>{selEmp.name}</h2>
                  <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                    <Badge status={selEmp.status} />
                    <span style={{ fontSize: "14px", color: C.textSub, fontWeight: "600" }}>Employee ID: {selEmp.emp_id}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelEmp(null)} style={{ border: "none", background: "rgba(0,0,0,0.05)", width: "40px", height: "40px", borderRadius: "50%", cursor: "pointer", fontSize: "18px", transition: "all 0.2s" }}>✕</button>
            </div>

            <div style={{ padding: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>

              {/* SECTION A: PROFESSIONAL INFO */}
              <div>
                <h3 style={{ fontSize: "14px", fontWeight: "800", color: C.blue600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Professional Information</h3>
                <div style={{ display: "grid", gap: "16px" }}>
                  <Inp label="Official Designation" value={selEmp.role} onChange={e => handleUpdateEmployee(selEmp.id, { role: e.target.value })} />
                  <Sel label="Unit / Department" value={selEmp.department} options={["Engineering", "Design", "HR", "Marketing", "Analytics"]} onChange={e => handleUpdateEmployee(selEmp.id, { department: e.target.value })} />
                  <Sel label="Employment Status" value={selEmp.status} options={["Active", "Onboarding", "Probation", "Terminated"]} onChange={e => handleUpdateEmployee(selEmp.id, { status: e.target.value })} />
                </div>
              </div>

              {/* SECTION B: FINANCIALS & ATTENDANCE */}
              <div>
                <h3 style={{ fontSize: "14px", fontWeight: "800", color: C.blue600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Financials & Attendance</h3>
                <div style={{ display: "grid", gap: "16px" }}>
                  <Inp label="Annual CTC Package" value={selEmp.ctc} onChange={e => handleUpdateEmployee(selEmp.id, { ctc: e.target.value })} />
                  <div style={{ display: "flex", gap: "16px" }}>
                    <Inp label="Total Yearly Leaves" type="number" value={selEmp.leaves_total} onChange={e => handleUpdateEmployee(selEmp.id, { leaves_total: parseInt(e.target.value) })} />
                    <Inp label="Leaves Utilized" type="number" value={selEmp.leaves_used} onChange={e => handleUpdateEmployee(selEmp.id, { leaves_used: parseInt(e.target.value) })} />
                  </div>
                  <div style={{ padding: "16px", background: C.bg, borderRadius: "12px", border: `1px solid ${C.border}`, fontSize: "13px", color: C.textSub }}>
                    Current Balance: <strong>{selEmp.leaves_total - selEmp.leaves_used} Days</strong>
                  </div>
                </div>
              </div>

              {/* SECTION C: COMPLIANCE & DOCUMENTS */}
              <div style={{ gridColumn: "1 / -1" }}>
                <h3 style={{ fontSize: "14px", fontWeight: "800", color: C.blue600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "20px" }}>Verified Documents</h3>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {(selEmp.documents || []).length > 0 ? selEmp.documents.map((doc, i) => (
                    <div key={i} style={{ padding: "12px 20px", background: C.white, border: `1px solid ${C.border}`, borderRadius: "12px", display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: "700" }}>
                      📄 {doc} <span style={{ color: C.success }}>✓</span>
                    </div>
                  )) : (
                    <div style={{ width: "100%", padding: "20px", textAlign: "center", background: "#f8fafc", borderRadius: "12px", border: `1px dashed ${C.border}`, color: C.textMut, fontSize: "13px" }}>
                      No documents associated with this profile.
                    </div>
                  )}
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", marginTop: "16px", paddingTop: "32px", borderTop: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", gap: "12px" }}>
                  <Btn variant="danger" onClick={() => handleDeleteEmployee(selEmp.id)}>Terminate Record</Btn>
                  <Btn variant="ghost" onClick={() => setSelEmp(null)}>Back to Directory</Btn>
                </div>
                <Btn onClick={() => { alert("Employee Snapshot Downloaded"); }}>Download Full Dossier</Btn>
              </div>

            </div>
          </Card>
        </div>
      )}

      {/* NEW EMPLOYEE MODAL */}
      {addOpen && (
        <div className="fi" style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <Card className="sc" style={{ width: "100%", maxWidth: "450px", padding: "40px" }}>
            <h2 style={{ marginBottom: "24px", fontWeight: "800", fontSize: "22px" }}>Add New Employee</h2>
            <Inp label="Company ID" value={ne.emp_id} onChange={e => setNe({ ...ne, emp_id: e.target.value })} placeholder="e.g. EMP101" />
            <Inp label="Official Name" value={ne.name} onChange={e => setNe({ ...ne, name: e.target.value })} />
            <Sel label="Unit/Department" options={["Engineering", "Design", "HR", "Marketing", "Analytics"]} value={ne.department} onChange={e => setNe({ ...ne, department: e.target.value })} />
            <Inp label="Designation" value={ne.role} onChange={e => setNe({ ...ne, role: e.target.value })} />
            <Inp label="Annual CTC" value={ne.ctc} onChange={e => setNe({ ...ne, ctc: e.target.value })} />
            <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
              <Btn onClick={saveEmp} style={{ flex: 1 }}>Save Record</Btn>
              <Btn variant="secondary" onClick={() => setAdd(false)} style={{ flex: 1 }}>Cancel</Btn>
            </div>
          </Card>
        </div>
      )}

    </div>
  );
};

export default HRDash;