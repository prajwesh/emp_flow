import { useState, useEffect } from "react";
import { C } from "../../styles/designTokens";
import { Badge, Btn, Inp, Card, Stat } from "../common/Atoms";
import { getJobs, getApplications, applyForJob } from "../../services/api";

const getCompanyLogo = (companyName) => {
    const domains = {
        "Google": "google.com",
        "Amazon": "amazon.com",
        "Meta": "meta.com",
        "Microsoft": "microsoft.com",
        "NVIDIA": "nvidia.com",
        "Netflix": "netflix.com",
        "Atlassian": "atlassian.com",
        "CrowdStrike": "crowdstrike.com",
        "Unilever": "unilever.com",
        "Coca-Cola": "coca-cola.com",
        "JPMorgan Chase": "jpmorganchase.com",
        "Salesforce": "salesforce.com",
        "FedEx": "fedex.com",
        "Zendesk": "zendesk.com",
        "Medium": "medium.com"
    };
    const domain = domains[companyName];
    return domain ? `https://logo.clearbit.com/${domain}?size=128` : null;
};

const CandDash = ({ onLogout }) => {
    const [candidate, setCandidate] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [apps, setApps] = useState([]);
    const [search, setSearch] = useState("");
    const [tab, setTab] = useState("openings"); // openings, my-apps
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("candidate");
        if (saved) {
            const c = JSON.parse(saved);
            setCandidate(c);
            fetchData(c.id);
        }
    }, []);

    const fetchData = async (id) => {
        try {
            const [jRes, aRes] = await Promise.all([getJobs(), getApplications(id)]);
            setJobs(jRes.data);
            setApps(aRes.data);
        } catch (err) { console.error(err); }
    };

    const handleApply = async (jobId) => {
        setLoading(true);
        try {
            await applyForJob({
                candidate: candidate.id,
                job: jobId,
                phone: "99XXXXXX", // simplified for dash
                experience: "Fresher"
            });
            alert("Application Successful!");
            fetchData(candidate.id);
        } catch (err) {
            alert(err.response?.data?.error || "Apply failed");
        } finally {
            setLoading(false);
        }
    };

    const filteredJobs = jobs.filter(j =>
        j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.company_name?.toLowerCase().includes(search.toLowerCase()) ||
        j.department?.toLowerCase().includes(search.toLowerCase())
    );

    if (!candidate) return <div style={{ padding: "40px", textAlign: "center", color: C.textSub }}>Authenticating Session...</div>;

    const renderLogo = (logoUrl, type) => {
        if (logoUrl) {
            return <img src={logoUrl} alt="logo" style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: "12px", padding: "8px" }} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
        }
        return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", fontSize: "28px" }}>{type === "Internship" ? "🌱" : "💼"}</div>;
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
            {/* SIDEBAR */}
            <aside style={{
                width: "280px",
                background: "rgba(255, 255, 255, 0.7)",
                backdropFilter: "blur(20px)",
                borderRight: `1px solid ${C.border}`,
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                position: "sticky",
                top: 0,
                height: "100vh"
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: C.blue600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🎓</div>
                    <div>
                        <h1 style={{ fontSize: "18px", fontWeight: "900", color: C.text, fontFamily: "Outfit" }}>TalentHub</h1>
                        <p style={{ fontSize: "11px", color: C.textSub, fontWeight: "700" }}>CANDIDATE PANEL</p>
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <div onClick={() => setTab("openings")} style={{ padding: "12px 16px", borderRadius: "12px", background: tab === "openings" ? C.blue50 : "transparent", color: tab === "openings" ? C.blue700 : C.textSub, fontWeight: "700", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", marginBottom: "8px", transition: "all 0.2s" }}>
                        <span>💼</span> Explore Openings
                    </div>
                    <div onClick={() => setTab("my-apps")} style={{ padding: "12px 16px", borderRadius: "12px", background: tab === "my-apps" ? C.blue50 : "transparent", color: tab === "my-apps" ? C.blue700 : C.textSub, fontWeight: "700", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", marginBottom: "8px", transition: "all 0.2s" }}>
                        <span>📁</span> My Applications
                    </div>
                </div>

                <div style={{ paddingTop: "20px", borderTop: `1px solid ${C.border}` }}>
                    <div style={{ padding: "12px 16px", borderRadius: "12px", background: "#f1f5f9", marginBottom: "16px" }}>
                        <div style={{ fontSize: "12px", fontWeight: "700", color: C.text }}>{candidate.name}</div>
                        <div style={{ fontSize: "10px", color: C.textSub }}>{candidate.email}</div>
                    </div>
                    <Btn variant="ghost" onClick={onLogout} style={{ width: "100%", justifyContent: "flex-start" }}>Logout</Btn>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main style={{ flex: 1, padding: "40px", maxWidth: "1200px", margin: "0 auto", overflowY: "auto" }}>

                {/* HEADER */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px" }}>
                    <div>
                        <h2 style={{ fontSize: "32px", fontWeight: "900", color: C.text, fontFamily: "Outfit" }}>
                            {tab === "openings" ? "Find your next career move." : "Track your status."}
                        </h2>
                        <p style={{ color: C.textSub, fontWeight: "600", marginTop: "4px" }}>
                            {tab === "openings" ? `Showing ${filteredJobs.length} active opportunities` : `You have ${apps.length} active applications`}
                        </p>
                    </div>
                    {tab === "openings" && (
                        <div style={{ width: "350px" }}>
                            <Inp placeholder="Search jobs, skills or companies..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 0 }} />
                        </div>
                    )}
                </div>

                {tab === "openings" && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "24px", paddingBottom: "40px" }}>
                        {filteredJobs.map(j => {
                            const applied = apps.some(a => a.job === j.id);
                            const logoUrl = getCompanyLogo(j.company_name);
                            return (
                                <Card key={j.id} className="sd-hover glass" style={{ padding: "32px", border: "1px solid rgba(255,255,255,0.4)" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                                        <div style={{ width: "64px", height: "64px", borderRadius: "16px", background: "white", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(0,0,0,0.05)", position: "relative" }}>
                                            {renderLogo(logoUrl, j.job_type)}
                                            {logoUrl && <div style={{ display: "none", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", fontSize: "28px" }}>{j.job_type === "Internship" ? "🌱" : "💼"}</div>}
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                                            <Badge status={j.job_type} />
                                            <div style={{ fontSize: "11px", fontWeight: "800", color: C.textSub, background: C.border, padding: "4px 8px", borderRadius: "6px" }}>{j.department}</div>
                                        </div>
                                    </div>
                                    <h3 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "4px" }}>{j.title}</h3>
                                    <div style={{ fontSize: "14px", color: C.blue600, fontWeight: "800", marginBottom: "16px" }}>{j.company_name}</div>
                                    <p style={{ fontSize: "13px", color: C.textSub, lineHeight: "1.6", marginBottom: "24px", height: "60px", overflow: "hidden" }}>{j.description}</p>

                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "24px", height: "24px", overflow: "hidden" }}>
                                        {j.skills.split(',').map((skill, idx) => (
                                            <span key={idx} style={{ fontSize: "11px", fontWeight: "700", background: "rgba(0,0,0,0.05)", padding: "4px 8px", borderRadius: "6px" }}>{skill.trim()}</span>
                                        ))}
                                    </div>

                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${C.border}`, paddingTop: "20px" }}>
                                        <div>
                                            <div style={{ fontSize: "11px", fontWeight: "800", color: C.textMut }}>OPENINGS</div>
                                            <div style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{j.openings} Positions</div>
                                        </div>
                                        <Btn onClick={() => handleApply(j.id)} disabled={applied || loading} variant={applied ? "secondary" : "primary"}>
                                            {applied ? "Applied ✓" : "Apply Now"}
                                        </Btn>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                )}

                {tab === "my-apps" && (
                    <div style={{ display: "grid", gap: "24px", paddingBottom: "40px" }}>
                        <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
                            <Stat icon="📁" label="Total Applied" value={apps.length} />
                            <Stat icon="🎯" label="Shortlisted" value={apps.filter(a => a.status === 'Shortlisted').length} />
                            <Stat icon="📞" label="Interviews" value={apps.filter(a => a.status === 'Interview').length} />
                            <Stat icon="✨" label="Selected" value={apps.filter(a => a.status === 'Selected' || a.status === 'Onboarding').length} />
                            <Stat icon="❌" label="Rejected" value={apps.filter(a => a.status === 'Rejected').length} />
                        </div>

                        {apps.map(app => {
                            const logoUrl = getCompanyLogo(app.company_name);
                            return (
                                <Card key={app.id} style={{ padding: "32px", display: "flex", justifyContent: "space-between", alignItems: "center" }} className="glass sd-hover">
                                    <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                                        <div style={{ width: "64px", height: "64px", borderRadius: "16px", background: "white", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(0,0,0,0.05)", position: "relative" }}>
                                            {renderLogo(logoUrl, "Job")}
                                            {logoUrl && <div style={{ display: "none", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", fontSize: "28px" }}>🏢</div>}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: "20px", fontWeight: "800" }}>{app.job_title}</h3>
                                            <div style={{ fontSize: "14px", color: C.blue600, fontWeight: "800", marginTop: "4px" }}>{app.company_name}</div>
                                            <div style={{ fontSize: "12px", color: C.textSub, fontWeight: "600", marginTop: "4px" }}>Reference App ID: #APP-00{app.id}</div>
                                            <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                                                <Badge status={app.status} />
                                                <div style={{ fontSize: "12px", color: C.textMut, fontWeight: "700" }}>Applied on {new Date(app.applied_at).toLocaleDateString()}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ textAlign: "right", minWidth: "220px", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                                        <div style={{ fontSize: "11px", fontWeight: "800", color: C.textMut }}>CURRENT STAGE</div>
                                        <div style={{ fontSize: "15px", fontWeight: "800", color: C.text, marginTop: "4px" }}>
                                            {app.status === "Interview" ? "📞 Interview Scheduled" :
                                                app.status === "Onboarding" || app.status === "Selected" ? "🎊 Final Selection Done" :
                                                    app.status === "Shortlisted" ? "🎯 Resume Shortlisted" :
                                                        app.status === "Rejected" ? "❌ Not Selected" :
                                                            app.status === "Applied" ? "⏳ Under Review" : app.status}
                                        </div>

                                        {app.assessment_done && (
                                            <div style={{ marginTop: "12px", fontSize: "12px", color: C.textSub, fontWeight: "600", background: "white", padding: "6px 12px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                                                Assessment Score: <strong style={{ color: C.text }}>{app.assessment_score}%</strong>
                                            </div>
                                        )}

                                        <Btn variant="ghost" size="sm" style={{ marginTop: "12px" }}>View Roadmap →</Btn>
                                    </div>
                                </Card>
                            );
                        })}

                        {apps.length === 0 && (
                            <div style={{ padding: "100px", textAlign: "center", background: "rgba(255,255,255,0.4)", borderRadius: "32px", border: `1px dashed ${C.border}` }}>
                                <div style={{ fontSize: "40px" }}>📭</div>
                                <h3 style={{ marginTop: "16px", fontWeight: "800" }}>No applications yet.</h3>
                                <p style={{ color: C.textSub, marginBottom: "24px" }}>Browse openings and start applying to see them here.</p>
                                <Btn onClick={() => setTab("openings")}>Browse Open Roles</Btn>
                            </div>
                        )}
                    </div>
                )}

            </main>

            <style>{`
        .glass {
          background: rgba(255, 255, 255, 0.45) !important;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        .sd-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .sd-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.08) !important;
        }
      `}</style>
        </div>
    );
};

export default CandDash;
