import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/Layout";
import Button from "../components/Button";
import { UserContext } from "../context/UserContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = () => {
    setUser({
      fullName: "PopX User",
      email: form.email,
      password: form.password,
      phone: "",
      company: "",
      isAgency: "",
    });
    navigate("/account");
  };

  return (
    <Layout>
      <div style={{ marginTop: "240px", padding: "0 20px" }}>
        <h1>Login to PopX</h1>

        <div style={{ margin: "24px 0" }}>
          <label style={{ display: "block", marginBottom: "8px" }}>
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              marginBottom: "16px",
            }}
          />

          <label style={{ display: "block", marginBottom: "8px" }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              marginBottom: "24px",
            }}
          />
        </div>

        <Button primary title="Login" onClick={handleLogin} />
      </div>
    </Layout>
  );
}
