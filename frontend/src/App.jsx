import { useState } from "react";
import { G } from "./styles/designTokens";
import Landing from "./components/Landing/Landing";
import Login from "./components/Login/Login";
import HRDash from "./components/HR/HRDash";
import EmpDash from "./components/Employee/EmpDash";
import CandDash from "./components/Candidate/CandDash";

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [portal, setPortal] = useState(null);

  const pick = p => { setPortal(p); setScreen("login"); };
  const login = () => setScreen("dashboard");
  const logout = () => { setScreen("landing"); setPortal(null); };

  return (
    <>
      <style>{G}</style>
      {screen === "landing" && (
        <Landing onSelect={pick} />
      )}
      {screen === "login" && (
        <Login portal={portal} onLogin={login} onBack={() => setScreen("landing")} />
      )}
      {screen === "dashboard" && portal === "hr" && (
        <HRDash onLogout={logout} />
      )}
      {screen === "dashboard" && portal === "employee" && (
        <EmpDash onLogout={logout} />
      )}
      {screen === "dashboard" && portal === "candidate" && (
        <CandDash onLogout={logout} />
      )}
    </>
  );
}