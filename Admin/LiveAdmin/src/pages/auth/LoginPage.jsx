import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Eye, EyeOff, Radio, AlertCircle, ArrowRight, Shield, Wifi, Lock, Zap } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

// ─── GRID LINES (light) ──────────────────────────────────────────────────────
function GridLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.045 }}>
        <defs>
          <pattern id="lgrid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#6366f1" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lgrid)" />
      </svg>
      <motion.div
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
        className="absolute inset-y-0 w-px"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(99,102,241,0.25), transparent)" }}
      />
    </div>
  );
}

// ─── FLOATING PARTICLES ──────────────────────────────────────────────────────
function Particle({ x, y, delay, size }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: "rgba(99,102,241,0.25)" }}
      animate={{ y: [0, -18, 0], opacity: [0, 0.8, 0] }}
      transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}
function Particles() {
  const pts = Array.from({ length: 10 }, (_, i) => ({
    x: 10 + (i * 8) % 80, y: 15 + (i * 14) % 65,
    delay: i * 0.45, size: 2 + (i % 3),
  }));
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pts.map((p, i) => <Particle key={i} {...p} />)}
    </div>
  );
}

// ─── LEFT PANEL ──────────────────────────────────────────────────────────────
function LeftPanel() {
  const features = [
    { icon: Zap,    label: "Live Streaming",    desc: "Real-time broadcast control" },
    { icon: Shield, label: "Role-Based Access", desc: "SUPER_ADMIN & MODERATOR" },
    { icon: Wifi,   label: "Live Analytics",    desc: "Viewer & engagement data" },
    { icon: Lock,   label: "Secure by Default", desc: "JWT + Spring Security" },
  ];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  return (
    <div
      className="hidden lg:flex flex-col justify-between relative overflow-hidden h-full"
      style={{ background: "linear-gradient(145deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%)" }}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - r.left - r.width / 2);
        mouseY.set(e.clientY - r.top - r.height / 2);
      }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
    >
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)", transform: "translate(-25%,-25%)" }} />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)", transform: "translate(25%,25%)" }} />
      <Particles />

      <div className="relative z-10 p-12 flex flex-col justify-between h-full">
        <motion.div
          initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
              <Radio size={18} className="text-white" />
            </div>
            <motion.div
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="absolute inset-0 rounded-2xl"
              style={{ border: "2px solid rgba(255,255,255,0.3)" }}
            />
          </div>
          <div>
            <p className="text-white font-black text-xl tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>StreamCMS</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <p className="text-xs" style={{ color: "rgba(196,181,253,0.7)", fontFamily: "'DM Mono', monospace" }}>Live Platform</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}
          style={{ perspective: 900 }}>
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
            <h1 className="font-black leading-none text-white mb-5"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.2rem,3.2vw,3rem)", letterSpacing: "-0.03em" }}>
              Command your<br />
              <span style={{ background: "linear-gradient(90deg, #c4b5fd, #a5b4fc, #7dd3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                live streams
              </span>
            </h1>
            <p className="text-sm leading-relaxed max-w-xs"
              style={{ color: "rgba(196,181,253,0.6)", fontFamily: "'DM Sans', sans-serif" }}>
              A unified control center for broadcasts, bookings, analytics, and team access.
            </p>
          </motion.div>
        </motion.div>

        <div className="space-y-2.5">
          {features.map((f, i) => (
            <motion.div key={f.label}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 cursor-default"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              whileHover={{ background: "rgba(255,255,255,0.08)", x: 4, transition: { duration: 0.2 } }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
                <f.icon size={14} className="text-violet-200" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-none" style={{ fontFamily: "'DM Sans', sans-serif" }}>{f.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(196,181,253,0.5)", fontFamily: "'DM Mono', monospace" }}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-xs" style={{ color: "rgba(196,181,253,0.3)", fontFamily: "'DM Mono', monospace" }}>
          © {new Date().getFullYear()} StreamCMS · All rights reserved
        </p>
      </div>
    </div>
  );
}

// ─── INPUT FIELD (light) ─────────────────────────────────────────────────────
function InputField({ label, id, type = "text", value, onChange, placeholder, autoComplete, suffix, error }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="block mb-1.5"
        style={{
          fontFamily: "'DM Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: error ? "#e11d48" : focused ? "#4f46e5" : "#94a3b8",
          transition: "color 0.2s",
        }}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id} type={type} value={value} onChange={onChange}
          placeholder={placeholder} autoComplete={autoComplete}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="w-full text-sm outline-none transition-all duration-200"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            padding: "0.8rem 1rem",
            paddingRight: suffix ? "2.75rem" : "1rem",
            borderRadius: "0.75rem",
            background: focused ? "#fafafe" : "#f8fafc",
            border: `1.5px solid ${error ? "#fda4af" : focused ? "#6366f1" : "#e2e8f0"}`,
            color: "#1e293b",
            boxShadow: focused
              ? (error ? "0 0 0 3px rgba(225,29,72,0.08)" : "0 0 0 3px rgba(99,102,241,0.1)")
              : "0 1px 2px rgba(0,0,0,0.04)",
          }}
        />
        {suffix && <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{suffix}</div>}
        <motion.div
          animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="absolute bottom-0 left-3 right-3 h-px origin-left"
          style={{ background: error ? "#e11d48" : "linear-gradient(90deg,#6366f1,#a78bfa)" }}
        />
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErr, setFieldErr] = useState({ username: "", password: "" });
  const [success, setSuccess] = useState(false);

  useEffect(() => { if (user) navigate("/dashboard", { replace: true }); }, [user, navigate]);

  function validate() {
    const errs = { username: "", password: "" };
    let valid = true;
    if (!username.trim()) { errs.username = "Username is required."; valid = false; }
    else if (username.length < 3 || username.length > 50) { errs.username = "Must be 3–50 characters."; valid = false; }
    else if (!/^[a-zA-Z0-9._-]+$/.test(username)) { errs.username = "Only letters, numbers, . _ - allowed."; valid = false; }
    if (!password) { errs.password = "Password is required."; valid = false; }
    else if (password.length < 8) { errs.password = "Minimum 8 characters."; valid = false; }
    setFieldErr(errs);
    return valid;
  }

  async function handleSubmit(e) {
    e?.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await login(username.trim(), password);
      setSuccess(true);
      setTimeout(() => navigate("/dashboard", { replace: true }), 700);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Invalid username or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        ::placeholder { color: #cbd5e1 !important; }
      `}</style>

      <div className="w-full min-h-screen flex" style={{ background: "#ffffff" }}>

        {/* ── Left decorative panel (lg+) ── */}
        <div className="hidden lg:block lg:w-[440px] xl:w-[500px] flex-shrink-0 min-h-screen">
          <LeftPanel />
        </div>

        {/* ── Right form area ── */}
        <div className="flex-1 w-full flex items-center justify-center relative overflow-hidden min-h-screen"
          style={{ background: "#ffffff" }}>

          <GridLines />
          <div className="absolute top-0 right-0 w-[480px] h-[480px] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 65%)", transform: "translate(20%,-20%)" }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 65%)", transform: "translate(-20%,20%)" }} />

          <div className="relative z-10 w-full max-w-[440px] px-5 sm:px-8 py-10">

            {/* Mobile brand */}
            <motion.div
              initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex lg:hidden items-center gap-2.5 mb-9"
            >
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)", boxShadow: "0 6px 20px rgba(79,70,229,0.3)" }}>
                <Radio size={16} className="text-white" />
              </div>
              <p className="font-black text-xl text-gray-900" style={{ fontFamily: "'Syne', sans-serif" }}>StreamCMS</p>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <h2 className="font-black leading-none mb-2"
                style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem,4.5vw,2.75rem)", letterSpacing: "-0.03em", color: "#0f172a" }}>
                Welcome back
              </h2>
              <p className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "#94a3b8" }}>
                Sign in to access your admin console
              </p>
            </motion.div>

            {/* Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: "#ffffff",
                borderRadius: "1.25rem",
                padding: "clamp(1.5rem,4vw,2rem)",
                border: "1.5px solid #e2e8f0",
                boxShadow: "0 4px 6px rgba(0,0,0,0.03), 0 20px 48px rgba(99,102,241,0.07), 0 0 0 1px rgba(99,102,241,0.04)",
              }}
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-5">

                <InputField
                  label="Username" id="username" value={username}
                  onChange={e => { setUsername(e.target.value); if (fieldErr.username) setFieldErr(p => ({ ...p, username: "" })); }}
                  placeholder="e.g. super_admin" autoComplete="username" error={fieldErr.username}
                />
                <AnimatePresence>
                  {fieldErr.username && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-1.5 -mt-3"
                      style={{ color: "#e11d48", fontSize: "0.68rem", fontFamily: "'DM Mono', monospace" }}>
                      <AlertCircle size={11} /> {fieldErr.username}
                    </motion.p>
                  )}
                </AnimatePresence>

                <InputField
                  label="Password" id="password" type={showPw ? "text" : "password"} value={password}
                  onChange={e => { setPassword(e.target.value); if (fieldErr.password) setFieldErr(p => ({ ...p, password: "" })); }}
                  placeholder="Min. 8 characters" autoComplete="current-password" error={fieldErr.password}
                  suffix={
                    <button type="button" onClick={() => setShowPw(p => !p)} tabIndex={-1}
                      style={{ color: "#94a3b8", transition: "color 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.color = "#4f46e5"}
                      onMouseLeave={e => e.currentTarget.style.color = "#94a3b8"}>
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  }
                />
                <AnimatePresence>
                  {fieldErr.password && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-1.5 -mt-3"
                      style={{ color: "#e11d48", fontSize: "0.68rem", fontFamily: "'DM Mono', monospace" }}>
                      <AlertCircle size={11} /> {fieldErr.password}
                    </motion.p>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      className="flex items-start gap-2.5 rounded-xl px-4 py-3"
                      style={{ background: "#fff1f2", border: "1.5px solid #fecdd3" }}>
                      <AlertCircle size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#e11d48" }} />
                      <p style={{ color: "#be123c", fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif" }}>{error}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={loading || success}
                  whileHover={!loading && !success ? { scale: 1.01 } : {}}
                  whileTap={!loading && !success ? { scale: 0.985 } : {}}
                  className="w-full flex items-center justify-center gap-2.5 relative overflow-hidden"
                  style={{
                    padding: "0.875rem 1.5rem",
                    borderRadius: "0.75rem",
                    background: success
                      ? "linear-gradient(135deg, #059669, #10b981)"
                      : "linear-gradient(135deg, #4f46e5 0%, #6d28d9 100%)",
                    color: "white",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    border: "none",
                    cursor: loading || success ? "not-allowed" : "pointer",
                    boxShadow: success
                      ? "0 8px 20px rgba(16,185,129,0.28)"
                      : "0 8px 20px rgba(79,70,229,0.28)",
                    transition: "background 0.4s, box-shadow 0.3s",
                    opacity: loading ? 0.85 : 1,
                  }}
                >
                  <motion.div
                    animate={{ x: ["-100%", "220%"] }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)", transform: "skewX(-15deg)" }}
                  />
                  {loading ? (
                    <>
                      <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
                        className="w-4 h-4 rounded-full block"
                        style={{ border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white" }} />
                      <span>Authenticating…</span>
                    </>
                  ) : success ? (
                    <>
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 320 }}>✓</motion.span>
                      <span>Redirecting…</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </motion.button>

              </form>
            </motion.div>

            {/* Role pills */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
              className="mt-5 flex items-center gap-2 flex-wrap">
              {[
                { label: "MODERATOR",   color: "#4f46e5", bg: "rgba(99,102,241,0.07)",  border: "rgba(99,102,241,0.18)" },
                { label: "SUPER_ADMIN", color: "#be123c", bg: "rgba(225,29,72,0.06)",   border: "rgba(225,29,72,0.18)", icon: Shield },
              ].map(r => (
                <div key={r.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{ background: r.bg, border: `1px solid ${r.border}` }}>
                  {r.icon
                    ? <r.icon size={9} style={{ color: r.color }} />
                    : <span className="w-1.5 h-1.5 rounded-full" style={{ background: r.color }} />}
                  <span style={{ color: r.color, fontFamily: "'DM Mono', monospace", fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.08em" }}>
                    {r.label}
                  </span>
                </div>
              ))}
              <p style={{ color: "#94a3b8", fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem" }}>roles supported</p>
            </motion.div>

          </div>
        </div>
      </div>
    </>
  );
}