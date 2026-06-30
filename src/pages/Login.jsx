import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";
import useAuth from "../hooks/useAuth";
import { isRequired, isValidEmail } from "../utils/validators";
import { login as apiLogin } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
    setServerError("");
  };

  const validate = () => {
    const tempErrors = {};
    if (!isRequired(formData.email)) {
      tempErrors.email = "Email address is required";
    } else if (!isValidEmail(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!isRequired(formData.password)) {
      tempErrors.password = "Password is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError("");

    try {
      const response = await apiLogin(formData.email, formData.password);

      if (response.success && response.data) {
        // Update context authentication state
        login({
          token: response.data.token,
          role: response.data.role,
          email: response.data.email,
        });
        // Redirect user to home
        navigate("/home");
      } else {
        setServerError(response.message || "Login failed. Please verify credentials.");
      }
    } catch (error) {
      console.error("Login request error:", error);
      const errMsg = error.response?.data?.message || "Invalid email or password. Please try again.";
      setServerError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="glass-panel p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow element inside card */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-emerald-500/10 blur-2xl rounded-full pointer-events-none"></div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-white tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-medium">
            Sign in to check bookings and lock slots
          </p>
        </div>

        {serverError && (
          <div className="mb-6 p-3 rounded-lg bg-red-950/40 border border-red-500/20 text-red-300 text-sm text-center font-medium animate-shake">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="johndoe@example.com"
            error={errors.email}
            required
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            error={errors.password}
            required
          />

          <div className="pt-2">
            <Button type="submit" loading={loading}>
              Sign In
            </Button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400 font-medium">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors select-none"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
