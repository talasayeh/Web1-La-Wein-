import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import useAuth from "../../hooks/useAuth";
function Login() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (authLoading) return null;
  if (user) return <Navigate to="/" replace />;
  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#fff5f8] to-[#f3d9e6] px-4">
      <div className="w-full max-w-md rounded-[2rem] bg-[#fff7f9] p-8 shadow-xl">
        <h1 className="text-3xl font-medium text-[#5e2a56]">
          Sign in to La Wein?
        </h1>
        <p className="mt-2 text-base text-[#5b4a58]">
          Access your saved Nablus spots and curated itineraries.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1 ml-1 block text-sm font-semibold text-[#5b4a58]"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-pink-200 bg-white px-5 py-3 text-[#5b4a58] outline-none placeholder:text-pink-200 focus:border-[#7a4575] focus:ring-2 focus:ring-[#7a4575]/30"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 ml-1 block text-sm font-semibold text-[#5b4a58]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-full border border-pink-200 bg-white px-5 py-3 text-[#5b4a58] outline-none placeholder:text-pink-300 focus:border-[#7a4575] focus:ring-2 focus:ring-[#7a4575]/30"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#7a4575] py-3 font-semibold text-white transition hover:bg-[#693a65] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
