
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    if (!isLogin && !name.trim()) {
      alert("Please enter your name.");
      return;
    }

    alert(
      isLogin
        ? "Welcome back to SmartBite! 🎉"
        : "Your SmartBite account has been created! 🎉"
    );

    navigate("/");
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">🍽️ SmartBite</div>

        <h1>
          Eat what you love.
          <br />
          Spend what you plan.
        </h1>

        <p>
          Your personal food companion is here!
          Discover delicious meals, manage your budget
          and enjoy every bite.
        </p>

        <div className="login-features">
          <div>💰 Smart Food Budgeting</div>
          <div>🍕 Personalized Food Discovery</div>
          <div>👥 Group Food Planning</div>
          <div>🤖 AI Food Assistant</div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>
            {isLogin ? "Welcome Back! 👋" : "Create Account 🎉"}
          </h2>

          <p>
            {isLogin
              ? "Login to continue your SmartBite journey."
              : "Join SmartBite and make every meal smarter."}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="login-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
            )}

            <div className="login-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-submit">
              {isLogin ? "Login" : "Create Account"}
            </button>
          </form>

          <div className="login-switch">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setName("");
                setEmail("");
                setPassword("");
              }}
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>

          <button
            className="guest-button"
            onClick={() => navigate("/")}
          >
            Continue as Guest →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
