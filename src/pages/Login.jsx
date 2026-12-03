import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Success message passed from Register via navigate state
  const successMessage = location.state?.message;

  // If already logged in, skip the login page and go to products
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      navigate("/products", { replace: true });
    }
  }, [navigate]);

  // -------- Validation --------
  const validateField = (name, value) => {
    switch (name) {
      case "email":
        if (!value.trim()) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
          return "Enter a valid email address.";
        return "";
      case "password":
        if (!value) return "Password is required.";
        if (value.length < 8) return "Password must be at least 8 characters.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
    setServerError("");
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  // -------- Submit --------
  const handleLogin = async (event) => {
    event.preventDefault();
    setServerError("");

    const newErrors = {
      email: validateField("email", email),
      password: validateField("password", password),
    };
    const hasErrors = Object.values(newErrors).some(Boolean);
    setErrors(newErrors);
    setTouched({ email: true, password: true });

    if (hasErrors) return;

    setSubmitting(true);

    try {
      // TODO: connect to Spring Boot backend
      // const res = await fetch("http://localhost:8080/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });
      // if (!res.ok) {
      //   if (res.status === 401) throw new Error("Invalid email or password.");
      //   const data = await res.json().catch(() => ({}));
      //   throw new Error(data.message || "Login failed. Try again.");
      // }
      // const data = await res.json();
      // localStorage.setItem("token", data.token);

      await new Promise((r) => setTimeout(r, 800));

      localStorage.setItem("isLoggedIn", "true");
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      // ✅ CHANGED: Default redirect is now "/products" instead of "/"
      const redirectTo = location.state?.from || "/products";
      
      navigate(redirectTo, { replace: true });
      window.location.reload(); // ensures Navbar updates
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Prefill remembered email
  useEffect(() => {
    const saved = localStorage.getItem("rememberedEmail");
    if (saved) setEmail(saved);
  }, []);

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-heading">
          <h1>Welcome Back</h1>
          <p>Sign in to your Rapid Xtrusions account.</p>
        </div>

        {successMessage && (
          <p className="form-success" role="status">
            {successMessage}
          </p>
        )}

        <form onSubmit={handleLogin} noValidate>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.email && errors.email ? "input-error" : ""}
              autoComplete="email"
              disabled={submitting}
            />
            {touched.email && errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={touched.password && errors.password ? "input-error" : ""}
                autoComplete="current-password"
                disabled={submitting}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            {touched.password && errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          {/* Remember me + Forgot password */}
          <div className="login-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={submitting}
              />
              <span>Remember me</span>
            </label>

            <Link to="/forgot-password" className="forgot-link">
              Forgot password?
            </Link>
          </div>

          {/* Server error */}
          {serverError && <p className="form-error" role="alert">{serverError}</p>}

          {/* Submit */}
          <button type="submit" className="auth-button" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign In"}
          </button>

          <p className="auth-footer">
            New to Rapid Xtrusions? <Link to="/register">Create an account</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;