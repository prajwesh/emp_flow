import { C } from "../../styles/designTokens";

export const Badge = ({ status }) => {
    const map = {
        'Full-time': { b: "#e0f2fe", c: "#0369a1", t: 'Full Time' },
        'Internship': { b: "#f5f3ff", c: "#7c3aed", t: 'Internship' },
        'Applied': { b: "#f1f5f9", c: "#475569", t: 'Applied' },
        'Shortlisted': { b: "#dcfce7", c: "#15803d", t: 'Shortlisted' },
        'Interview': { b: "#fef3c7", c: "#b45309", t: 'Interview' },
        'Selected': { b: "#dcfce7", c: "#15803d", t: 'Selected' },
        'Rejected': { b: "#fee2e2", c: "#b91c1c", t: 'Rejected' },
        'Active': { b: "#dcfce7", c: "#15803d", t: 'Active' },
        'Pending': { b: "#ffedd5", c: "#c2410c", t: 'Pending' },
        'Onboarding': { b: "#dbeafe", c: "#1d4ed8", t: 'Onboarding' }
    };
    const s = map[status] || { b: "#f1f5f9", c: "#475569", t: status };
    return (
        <span style={{
            background: s.b,
            color: s.c,
            fontSize: "11px",
            fontWeight: "700",
            padding: "3px 10px",
            borderRadius: "99px",
            textTransform: "capitalize",
            display: "inline-flex",
            alignItems: "center",
            whiteSpace: "nowrap"
        }}>
            {s.t}
        </span>
    );
};

export const Card = ({ children, style = {}, className = "" }) => (
    <div className={`fi sd ${className}`} style={{
        background: C.white,
        borderRadius: "16px",
        border: `1px solid ${C.border}`,
        padding: "20px",
        ...style
    }}>
        {children}
    </div>
);

export const Stat = ({ icon, label, value, delay = "" }) => (
    <div className={`up ${delay} sd`} style={{
        background: C.white,
        border: `1px solid ${C.border}`,
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        flex: 1,
        minWidth: "200px"
    }}>
        <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "12px",
            background: "linear-gradient(135deg, hsl(221, 83%, 98%), hsl(221, 83%, 94%))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            border: `1px solid ${C.blue100}`
        }}>{icon}</div>
        <div>
            <div style={{ fontSize: "12px", color: C.textSub, fontWeight: "500", marginBottom: "4px" }}>{label}</div>
            <div style={{ fontSize: "24px", fontWeight: "800", color: C.text, fontFamily: "Outfit" }}>{value}</div>
        </div>
    </div>
);

export const Inp = ({ label, type = "text", ...props }) => (
    <div style={{ marginBottom: "16px", width: "100%" }}>
        {label && <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: C.text, marginBottom: "6px" }}>{label}</label>}
        <input type={type} style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: "10px",
            border: `1px solid ${C.border}`,
            background: C.offWhite,
            fontSize: "14px",
            color: C.text,
            fontFamily: "Inter"
        }} {...props} />
    </div>
);

export const Sel = ({ label, options, ...props }) => (
    <div style={{ marginBottom: "16px", width: "100%" }}>
        {label && <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: C.text, marginBottom: "6px" }}>{label}</label>}
        <select style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: "10px",
            border: `1px solid ${C.border}`,
            background: C.offWhite,
            fontSize: "14px",
            color: C.text,
            fontFamily: "Inter",
            cursor: "pointer"
        }} {...props}>
            {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
    </div>
);

export const Btn = ({ children, variant = "primary", size = "md", style = {}, icon, ...props }) => {
    const base = {
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px",
        borderRadius: "10px", fontWeight: "600", cursor: "pointer", transition: "all 0.2s",
        fontFamily: "Inter", border: "1.5px solid transparent", outline: "none"
    };
    const themes = {
        primary: { background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: C.white, boxShadow: "0 4px 10px rgba(37, 99, 235, 0.2)" },
        secondary: { background: C.white, color: C.textSub, border: `1.5px solid ${C.border}` },
        ghost: { background: "transparent", color: C.textSub },
        danger: { background: "#fee2e2", color: "#b91c1c", border: "1.5px solid #fecaca" }
    };
    const sizes = {
        sm: { padding: "8px 16px", fontSize: "12px" },
        md: { padding: "10px 20px", fontSize: "14px" },
        lg: { padding: "14px 28px", fontSize: "16px" }
    };
    return (
        <button className="sd-hover" style={{ ...base, ...themes[variant], ...sizes[size], ...style }} {...props}>
            {icon && <span>{icon}</span>}
            {children}
        </button>
    );
};

export const DashTabs = ({ tabs, active, onChange }) => (
    <div style={{ display: "flex", gap: "6px", marginBottom: "24px", background: "#f1f5f9", padding: "6px", borderRadius: "14px", width: "fit-content", border: `1px solid ${C.border}` }}>
        {tabs.map(t => (
            <button key={t.key} onClick={() => onChange(t.key)}
                style={{
                    padding: "8px 20px",
                    borderRadius: "10px",
                    border: "none",
                    background: active === t.key ? C.white : "transparent",
                    color: active === t.key ? C.primary : C.textSub,
                    fontSize: "14px",
                    fontWeight: "700",
                    cursor: "pointer",
                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    whiteSpace: "nowrap",
                    boxShadow: active === t.key ? "0 4px 12px rgba(37, 99, 235, 0.1)" : "none",
                    fontFamily: "Inter"
                }}>
                {t.label}
            </button>
        ))}
    </div>
);
