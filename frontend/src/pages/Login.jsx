import { useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API = "http://localhost:5000";

// ── SVG Icons ────────────────────────────────────────────────────
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const GridPattern = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4ade80" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

export default function Login() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const error = params.get("error");

  useEffect(() => {
    if (!loading && user) navigate("/home", { replace: true });
  }, [user, loading]);

  const handleGoogle = () => {
    window.location.href = `${API}/auth/google`;
  };

  const handleGitHub = () => {
    window.location.href = `${API}/auth/github`;
  };

  return (
    <div className="min-h-screen bg-dark-900 relative overflow-hidden flex items-center justify-center noise">
      {/* Background effects */}
      <GridPattern />
      <div className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] rounded-full bg-brand-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] rounded-full bg-brand-500/5 blur-[100px] pointer-events-none" />

      {/* Floating code tag */}
      <div className="absolute top-8 left-8 flex items-center gap-2 opacity-40">
        <span className="font-mono text-xs text-brand-400">&lt;OAuth /&gt;</span>
      </div>

      {/* Card */}
      <div className="relative w-full max-w-md mx-4">
        {/* Top accent line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-400/60 to-transparent mb-px" />

        <div className="glass rounded-2xl p-8 md:p-10">
          {/* Logo / heading */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-dark-700 border border-dark-500 mb-6 animate-float">
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-brand-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
              </svg>
            </div>
            <h1 className="font-display text-2xl font-800 text-white tracking-tight mb-2">
              Welcome back
            </h1>
            <p className="text-dark-400 font-body text-sm leading-relaxed">
              Sign in to continue learning Google OAuth
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-body text-center animate-fade-in">
              Authentication failed. Please try again.
            </div>
          )}

          {/* OAuth buttons */}
          <div className="flex flex-col gap-3">
            {/* Google */}
            <button
              onClick={handleGoogle}
              className="group relative w-full flex items-center gap-3 px-5 py-3.5 bg-dark-700 hover:bg-dark-600 border border-dark-500 hover:border-dark-400 rounded-xl text-white font-body font-medium text-sm transition-all duration-200 hover:shadow-lg hover:shadow-black/20 active:scale-[0.98]"
            >
              <GoogleIcon />
              <span className="flex-1 text-left">Continue with Google</span>
              <svg className="w-4 h-4 text-dark-400 group-hover:text-dark-300 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* GitHub */}
            <button
              onClick={handleGitHub}
              className="group relative w-full flex items-center gap-3 px-5 py-3.5 bg-dark-700 hover:bg-dark-600 border border-dark-500 hover:border-dark-400 rounded-xl text-white font-body font-medium text-sm transition-all duration-200 hover:shadow-lg hover:shadow-black/20 active:scale-[0.98]"
            >
              <GitHubIcon />
              <span className="flex-1 text-left">Continue with GitHub</span>
              <svg className="w-4 h-4 text-dark-400 group-hover:text-dark-300 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Divider */}
          {/* <div className="flex items-center gap-3 my-7">
            <div className="flex-1 h-px bg-dark-600" />
            <span className="text-xs font-mono text-dark-400 tracking-widest uppercase">how it works</span>
            <div className="flex-1 h-px bg-dark-600" />
          </div> */}

          {/* Steps */}
          {/* <div className="flex flex-col gap-3">
            {[
              { step: "01", text: "Click a provider above" },
              { step: "02", text: "Authorize on Google / GitHub" },
              { step: "03", text: "JWT issued → you're in" },
            ].map(({ step, text }) => (
              <div key={step} className="flex items-center gap-3">
                <span className="font-mono text-xs text-brand-400/70 w-6">{step}</span>
                <div className="flex-1 h-px bg-dark-600/60" />
                <span className="text-xs text-dark-400 font-body">{text}</span>
              </div>
            ))}
          </div> */}
        </div>

        {/* Bottom accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-400/30 to-transparent mt-px" />

        <p className="text-center text-dark-400 text-xs font-body mt-6">
          No password needed · Secured by OAuth 2.0
        </p>
        <p className="text-center text-dark-400 text-xs font-body mt-6">
          ANSAN-YABESH
        </p>
      </div>
    </div>
  );
}
