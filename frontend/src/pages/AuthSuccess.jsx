import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthSuccess() {
  const { loginWithToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Parse token from URL manually (more reliable than useSearchParams
    // during the initial redirect before React Router fully hydrates)
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");

    if (token) {
      loginWithToken(token);
      // Replace history so the token doesn't stay in the URL
      window.history.replaceState({}, document.title, "/home");
      navigate("/home", { replace: true });
    } else {
      navigate("/login?error=no_token", { replace: true });
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-dark-400 font-body text-sm">Signing you in...</p>
      </div>
    </div>
  );
}
