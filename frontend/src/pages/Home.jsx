import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const STEPS = [
  {
    num: "01",
    title: "Redirect to Google",
    tag: "GET /auth/google",
    color: "from-blue-500/20 to-blue-500/5",
    border: "border-blue-500/30",
    dot: "bg-blue-400",
    description:
      "User clicks the button. Your backend redirects them to Google's consent screen with your client_id, redirect_uri, and requested scopes.",
    code: `passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
}, async (accessToken, refreshToken, 
         profile, done) => {
  // find or create user in DB
  const user = await User.findOrCreate(
    { googleId: profile.id }
  );
  return done(null, user);
}));`,
  },
  {
    num: "02",
    title: "Google Returns Code",
    tag: "GET /auth/google/callback",
    color: "from-yellow-500/20 to-yellow-500/5",
    border: "border-yellow-500/30",
    dot: "bg-yellow-400",
    description:
      "After the user consents, Google redirects to your callback URL with a short-lived auth code. Your backend exchanges it for an access_token and id_token.",
    code: `// Google sends:
// GET /auth/google/callback?code=4/XYZ

// Passport automatically exchanges the 
// code for tokens and calls your verify 
// callback with the decoded profile.

// id_token contains:
{
  email: "user@gmail.com",
  name: "John Doe",
  picture: "https://...",
  sub: "google-user-id"
}`,
  },
  {
    num: "03",
    title: "Find or Create User",
    tag: "MongoDB findOrCreate",
    color: "from-green-500/20 to-green-500/5",
    border: "border-green-500/30",
    dot: "bg-green-400",
    description:
      "Your backend checks if a user with that Google ID exists in MongoDB. If not, it creates one. Either way, it signs a JWT and sends it to the frontend.",
    code: `let user = await User.findOne({ 
  $or: [
    { googleId: profile.id },
    { email: profile.emails[0].value }
  ]
});

if (!user) {
  user = await User.create({
    googleId: profile.id,
    email: profile.emails[0].value,
    name: profile.displayName,
    avatar: profile.photos[0].value,
  });
}

const token = jwt.sign(
  { userId: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);`,
  },
  {
    num: "04",
    title: "JWT Stored on Client",
    tag: "localStorage.setItem",
    color: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/30",
    dot: "bg-purple-400",
    description:
      "React receives the JWT from the redirect URL params, stores it in localStorage, and fetches the user profile. All future API calls include it in the Authorization header.",
    code: `// AuthSuccess.jsx — handles the redirect
const token = params.get("token");
localStorage.setItem("token", token);

// Every protected API call:
axios.get("/auth/me", {
  headers: {
    Authorization: \`Bearer \${token}\`
  }
});

// Backend middleware verifies it:
const decoded = jwt.verify(
  token, 
  process.env.JWT_SECRET
);
req.user = await User.findById(
  decoded.userId
);`,
  },
];

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const step = STEPS[activeStep];

  return (
    <div className="min-h-screen bg-dark-900 text-white font-body">
      {/* ── Nav ─────────────────────────────────────────── */}
      <nav className="border-b border-dark-700 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-brand-400 text-sm">&lt;OAuth /&gt;</span>
          </div>
          <div className="flex items-center gap-3">
            {/* {user?.avatar && (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full ring-2 ring-dark-500"
              />
            )} */}
            <span className="text-sm text-dark-300 hidden sm:block">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="text-xs text-dark-400 hover:text-white font-body px-3 py-1.5 rounded-lg border border-dark-600 hover:border-dark-400 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* ── Hero ──────────────────────────────────────── */}
        <div className="mb-14 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            <span className="text-xs font-mono text-brand-400 tracking-wide">
              Logged in via {user?.provider}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-800 leading-tight mb-4">
            <span className="text-shimmer">Learn Google OAuth</span>
            <br />
            <span className="text-white">Login</span>
          </h1>
          <p className="text-dark-300 text-lg max-w-xl leading-relaxed">
            You just authenticated with {user?.provider}. Here's exactly how it worked —
            step by step, with real code.
          </p>
        </div>

        {/* ── User card ─────────────────────────────────── */}
        <div className="glass rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-start sm:items-center gap-5 animate-fade-up delay-100">
          {/* <div className="relative">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-2xl ring-2 ring-brand-500/30"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-dark-600 flex items-center justify-center text-2xl font-display font-bold text-brand-400">
                {user?.name?.[0]}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-dark-800 border-2 border-brand-400 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-brand-400" />
            </div>
          </div> */}
          <div className="flex-1">
            <p className="font-display font-600 text-lg text-white">{user?.name}</p>
            <p className="text-dark-300 text-sm">{user?.email}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-dark-700 border border-dark-500 text-xs font-mono text-dark-300">
              provider: {user?.provider}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-xs font-mono text-brand-400">
              JWT active ✓
            </span>
          </div>
        </div>

        {/* ── Steps interactive section ─────────────────── */}
        <div className="animate-fade-up delay-200">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display text-xl font-600 text-white">How your login worked</h2>
            <div className="flex-1 h-px bg-dark-700" />
            <span className="text-xs font-mono text-dark-400">{activeStep + 1} / {STEPS.length}</span>
          </div>

          {/* Step tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none">
            {STEPS.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-body transition-all duration-200 ${
                  activeStep === i
                    ? "bg-dark-600 border-dark-400 text-white"
                    : "bg-dark-800 border-dark-700 text-dark-400 hover:text-dark-300 hover:border-dark-600"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    activeStep === i ? s.dot : "bg-dark-500"
                  }`}
                />
                <span className="font-mono text-xs">{s.num}</span>
                <span className="hidden sm:block">{s.title}</span>
              </button>
            ))}
          </div>

          {/* Step content */}
          <div
            key={activeStep}
            className={`grid md:grid-cols-2 gap-6 glass rounded-2xl p-6 border ${step.border} bg-gradient-to-br ${step.color} animate-fade-in`}
          >
            {/* Left: description */}
            <div className="flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`w-3 h-3 rounded-full ${step.dot}`} />
                  <span className="font-mono text-xs text-dark-300 bg-dark-700 px-2 py-1 rounded">
                    {step.tag}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-700 text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-dark-300 text-sm leading-relaxed">{step.description}</p>
              </div>

              <div className="flex gap-2">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((p) => p - 1)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 border border-dark-500 text-sm text-dark-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                  Prev
                </button>
                <button
                  disabled={activeStep === STEPS.length - 1}
                  onClick={() => setActiveStep((p) => p + 1)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 border border-dark-500 text-sm text-dark-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  Next
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right: code */}
            <div className="bg-dark-900/80 rounded-xl border border-dark-600 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-dark-700">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                <span className="ml-2 text-xs font-mono text-dark-400">
                  step-{String(activeStep + 1).padStart(2, "0")}.js
                </span>
              </div>
              <pre className="p-4 text-xs font-mono text-dark-300 leading-relaxed overflow-x-auto whitespace-pre-wrap break-words">
                <code>{step.code}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* ── Summary cards ─────────────────────────────── */}
        <div className="mt-12 grid sm:grid-cols-3 gap-4 animate-fade-up delay-300">
          {[
            { label: "No password stored", icon: "🔒", desc: "Auth delegated to Google / GitHub" },
            { label: "JWT stateless auth", icon: "🪙", desc: "7-day token, no server sessions" },
            { label: "MongoDB user record", icon: "🗄️", desc: "findOrCreate on first login" },
          ].map(({ label, icon, desc }) => (
            <div key={label} className="glass rounded-xl p-5 border border-dark-600">
              <span className="text-2xl mb-3 block">{icon}</span>
              <p className="font-display font-600 text-sm text-white mb-1">{label}</p>
              <p className="text-xs text-dark-400">{desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
