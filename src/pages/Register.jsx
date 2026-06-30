import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { isRequired, isValidEmail, isValidPassword } from "../utils/validators";
import { register } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear field-level error messages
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
    if (!isRequired(formData.fullName)) {
      tempErrors.fullName = "Full Name is required";
    }
    if (!isRequired(formData.email)) {
      tempErrors.email = "Email address is required";
    } else if (!isValidEmail(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!isRequired(formData.phone)) {
      tempErrors.phone = "Phone number is required";
    }
    if (!isRequired(formData.password)) {
      tempErrors.password = "Password is required";
    } else if (!isValidPassword(formData.password)) {
      tempErrors.password = "Password must be at least 6 characters long";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError("");
    setSuccessMessage("");

    try {
      const response = await register(
        formData.fullName,
        formData.email,
        formData.phone,
        formData.password
      );

      if (response.success) {
        setSuccessMessage(response.message || "Registration successful! Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setServerError(response.message || "Registration failed. Please check details.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      const errMsg = error.response?.data?.message || "An unexpected error occurred. Please try again.";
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
            Create Account
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-medium">
            Join TurfPlay and find slot bookings near you
          </p>
        </div>

        {successMessage && (
          <div className="mb-6 p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-sm text-center font-medium">
            {successMessage}
          </div>
        )}

        {serverError && (
          <div className="mb-6 p-3 rounded-lg bg-red-950/40 border border-red-500/20 text-red-300 text-sm text-center font-medium animate-shake">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            error={errors.fullName}
            required
          />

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
            label="Phone Number"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="9876543210"
            error={errors.phone}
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
              Sign Up
            </Button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400 font-medium">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors select-none"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
