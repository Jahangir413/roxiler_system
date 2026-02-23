import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user } = res.data;

      // ✅ Save token + user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login Successful ✅");


      // ✅ Role-based redirect
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      }
      else if (user.role === "manager") {
        navigate("/manager/dashboard");
      }
      else {
        navigate("/employee/dashboard");
      }

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Login Failed ❌ Check email/password");
    }
  };


  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "auto" }}>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

      </form>

      <p style={{ marginTop: "15px" }}>
        No account? <Link to="/signup">Signup</Link>
      </p>

    </div>
  );
}

export default Login;