import React, { useState } from "react";
import "../styles/Auth.css";

function Auth() {
  const [isLogin, setIsLogin] = useState(true); // true = login, false = register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      alert(`Login with:\nEmail: ${email}\nPassword: ${password}`);
    } else {
      alert(`Register with:\nName: ${name}\nEmail: ${email}\nPassword: ${password}`);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{isLogin ? "Login" : "Register"}</h2>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">{isLogin ? "Login" : "Register"}</button>

        {/* Switch login/register */}
        <p className="switch-text">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span className="switch-link" onClick={() => setIsLogin(false)}>
                Register
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span className="switch-link" onClick={() => setIsLogin(true)}>
                Login
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
}

export default Auth;
