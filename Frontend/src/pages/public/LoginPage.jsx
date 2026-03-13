import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axios";
import useAuthStore from "../../store/authStore";
import PublicLayout from "../../layouts/PublicLayout";
import { useLocation } from "react-router-dom";
export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
const location = useLocation();
const message = location.state?.message || "";
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/accounts/login/", form);
      const { access, refresh } = res.data;

      const profileRes = await api.get("/accounts/profile/", {
        headers: { Authorization: `Bearer ${access}` },
      });

      login(profileRes.data, access, refresh);
      navigate("/dashboard");
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <PublicLayout>
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="text-center text-3xl font-bold text-blue-600">Resume AI</h1>
          <h2 className="mt-4 text-center text-4xl font-bold">Welcome Back</h2>
          <p className="mt-2 text-center text-gray-500">
            Login to access your workspace
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={form.username}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-lg border px-4 py-3"
            />

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-blue-600 py-3 font-semibold text-white"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-sm">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-600">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}