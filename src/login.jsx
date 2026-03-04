import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const { username, password } = credentials;

      if (username === "admin" && password === "admin123") {
        completeLogin("admin", "/admin");
      } else if (username === "user" && password === "user123") {
        completeLogin("user", "/user");
      } else {
        setError("Invalid username or password.");
        setIsLoading(false);
      }
    }, 1000);
  };

  const completeLogin = (role, path) => {
    localStorage.setItem("role", role);
    setRole(role);
    setIsLoading(false);
    navigate(path);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #D2B48C, #8B5E3C)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="card p-4"
        style={{
          maxWidth: "400px",
          width: "100%",
          borderRadius: "20px",
          backgroundColor: "#F5E6D3",
          boxShadow: "0 15px 40px rgba(107,66,38,0.25)",
          border: "none",
        }}
      >
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#6B4226" }}>
          Welcome Back
        </h2>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              name="username"
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={credentials.username}
              onChange={handleChange}
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #D2B48C",
              }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={credentials.password}
              onChange={handleChange}
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #D2B48C",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 text-white"
            style={{
              backgroundColor: "#6B4226",
              borderRadius: "10px",
            }}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;