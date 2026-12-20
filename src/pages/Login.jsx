
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Login() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    resetMessages();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password.trim()) {
      setError("Please enter your email address and password.");
      return;
    }

    if (!isLogin && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!isLogin && password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    const endpoint = isLogin
      ? "/auth/login"
      : "/auth/register";

    const requestBody = isLogin
      ? {
          email: cleanEmail,
          password,
        }
      : {
          name: name.trim(),
          email: cleanEmail,
          password,
        };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok) {
        const detail = data.detail || data.message;

        throw new Error(
          typeof detail === "string"
            ? detail
            : "Authentication failed. Please check your details."
        );
      }

      if (data.success === false) {
        throw new Error(
          data.message || "Unable to complete your request."
        );
      }

      if (!isLogin) {
        setSuccess(
          data.message ||
            "Your account has been created. You can now log in."
        );

        setIsLogin(true);
        setPassword("");
        setName("");
        return;
      }

      const token =
        data.access_token ||
        data.token ||
        data.accessToken;

      if (!token) {
        throw new Error(
          "Login response did not contain an authentication token. Please check the backend response."
        );
      }

      const user = data.user || data.data?.user || {
        name: data.name || name || cleanEmail.split("@")[0],
        email: cleanEmail,
      };

      localStorage.setItem("smartbiteToken", token);
      localStorage.setItem("smartbiteUser", JSON.stringify(user));

      setSuccess("Welcome back to SmartBite!");

      navigate("/");
    } catch (err) {
      console.error("SmartBite authentication error:", err);

      setError(
        err.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin((previous) => !previous);
    setName("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    resetMessages();
  };

  const continueAsGuest = () => {
    localStorage.removeItem("smartbiteToken");
    localStorage.removeItem("smartbiteUser");
    navigate("/");
  };

  return (
    <main className="login-page">

      {/* LEFT BRAND SECTION */}
      <section className="login-left">

        <div className="login-brand">
          <span className="login-brand-icon">🍽️</span>
          <span>SmartBite</span>
        </div>

        <div className="login-left-content">

          <span className="login-tagline">
            YOUR SMART FOOD COMPANION
          </span>

          <h1>
            Eat what you love.
            <br />
            <span>Spend what you plan.</span>
          </h1>

          <p>
            Make every meal smarter with personalized food
            recommendations, intelligent budget planning
            and delicious discoveries.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <span>💰</span>
              <div>
                <strong>Smart Food Budgeting</strong>
                <small>Keep your food expenses under control.</small>
              </div>
            </div>

            <div className="login-feature">
              <span>🍕</span>
              <div>
                <strong>Personalized Food Discovery</strong>
                <small>Find meals that match your cravings.</small>
              </div>
            </div>

            <div className="login-feature">
              <span>👥</span>
              <div>
                <strong>Group Food Planning</strong>
                <small>Enjoy delicious meals with friends.</small>
              </div>
            </div>

            <div className="login-feature">
              <span>🤖</span>
              <div>
                <strong>AI Food Assistant</strong>
                <small>Make smarter food decisions.</small>
              </div>
            </div>

          </div>
        </div>

        <div className="login-left-footer">
          Made with ❤️ for smarter eating.
        </div>

        <div className="login-decoration login-decoration-one" />
        <div className="login-decoration login-decoration-two" />

      </section>

      {/* RIGHT FORM SECTION */}
      <section className="login-right">

        <div className="login-card">

          <div className="login-card-icon">
            {isLogin ? "👋" : "🎉"}
          </div>

          <span className="login-card-eyebrow">
            {isLogin ? "WELCOME BACK" : "JOIN THE SMARTBITE FAMILY"}
          </span>

          <h2>
            {isLogin ? "Hello Again!" : "Create Your Account"}
          </h2>

          <p className="login-description">
            {isLogin
              ? "Sign in to continue your smarter food journey."
              : "Create an account and start eating smarter."}
          </p>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="login-field">
                <label htmlFor="login-name">
                  Full Name
                </label>

                <div className="login-input-wrapper">
                  <span className="login-input-icon">👤</span>

                  <input
                    id="login-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            <div className="login-field">
              <label htmlFor="login-email">
                Email Address
              </label>

              <div className="login-input-wrapper">
                <span className="login-input-icon">✉️</span>

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="login-password">
                Password
              </label>

              <div className="login-input-wrapper">
                <span className="login-input-icon">🔒</span>

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={
                    isLogin ? "current-password" : "new-password"
                  }
                  minLength={isLogin ? undefined : 8}
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-alert login-error" role="alert">
                ⚠️ {error}
              </div>
            )}

            {success && (
              <div className="login-alert login-success" role="status">
                ✓ {success}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign In →"
                  : "Create Account →"}
            </button>

          </form>

          <div className="login-switch">
            <span>
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}
            </span>

            <button type="button" onClick={switchMode}>
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>

          <div className="login-divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="guest-button"
            onClick={continueAsGuest}
          >
            Continue as Guest
            <span>→</span>
          </button>

          <p className="login-privacy">
            By continuing, you agree to use SmartBite responsibly
            and keep your account details secure.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Login;
