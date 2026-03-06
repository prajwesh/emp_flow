export const C = {
  // Brand Colors (HSL for consistency)
  primary: "hsl(221, 83%, 53%)",    // #1d4ed8 renamed
  primaryLight: "hsl(221, 83%, 96%)",
  primaryHover: "hsl(221, 75%, 45%)",

  // Neutral Colors
  white: "#ffffff",
  offWhite: "#f8fafc",
  bg: "#f1f5f9",
  border: "#e2e8f0",

  // Text Colors
  text: "#0f172a",
  textSub: "#475569",
  textMut: "#94a3b8",

  // States
  success: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
  info: "#0ea5e9",

  // Specific Blue tokens for backward compatibility if needed
  blue700: "#1d4ed8", blue600: "#2563eb", blue500: "#3b82f6",
  blue400: "#60a5fa", blue300: "#93c5fd", blue200: "#bfdbfe",
  blue100: "#dbeafe", blue50: "#eff6ff",
};

export const G = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@700;800&family=Outfit:wght@500;600;700&display=swap');
  
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
  
  body{
    font-family:'Inter', sans-serif;
    background:${C.bg};
    color:${C.text};
    overflow-x:hidden;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar{width:6px;height:6px;}
  ::-webkit-scrollbar-track{background: transparent;}
  ::-webkit-scrollbar-thumb{background:${C.blue200};border-radius:10px;}
  ::-webkit-scrollbar-thumb:hover{background:${C.blue300};}
  
  @keyframes up{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fi{from{opacity:0;}to{opacity:1;}}
  @keyframes scale{from{transform:scale(0.97);opacity:0;}to{transform:scale(1);opacity:1;}}
  @keyframes slideIn{from{transform:translateX(-20px);opacity:0;}to{transform:translateX(0);opacity:1;}}

  .up{animation:up 0.6s cubic-bezier(0.16,1,0.3,1) both;}
  .fi{animation:fi 0.5s ease both;}
  .sc{animation:scale 0.4s cubic-bezier(0.16,1,0.3,1) both;}
  .si{animation:slideIn 0.5s cubic-bezier(0.16,1,0.3,1) both;}
  
  .sd{box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05);}
  .sd-hover:hover{box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); transform: translateY(-2px);}
  .glass{background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.3);}

  .d1{animation-delay:0.1s;}.d2{animation-delay:0.15s;}.d3{animation-delay:0.2s;}.d4{animation-delay:0.25s;}

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .full-mobile { width: 100% !important; }
    .stack-mobile { flex-direction: column !important; align-items: flex-start !important; }
  }

  input, select, textarea { outline: none; transition: all 0.2s; border: 1.5px solid ${C.border} !important; }
  input:focus, select:focus { border-color: ${C.primary} !important; box-shadow: 0 0 0 3px ${C.primaryLight}; }
`;
