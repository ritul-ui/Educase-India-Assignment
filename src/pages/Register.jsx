import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import "../styles/Register.css";
import Layout from "../components/Layout";

export default function Register() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    setUser(form);
    navigate("/account");
  };

  return (
    <Layout>
    <div className="register-container">
      <h1>
        Create your <br /> PopX account
      </h1>

      <div className="input-group">
        <label>Full Name*</label>
        <input
          type="text"
          name="fullName"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Phone Number*</label>
        <input
          type="text"
          name="phone"
          placeholder="9876543210"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Email Address*</label>
        <input
          type="email"
          name="email"
          placeholder="abc@gmail.com"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Password*</label>
        <input
          type="password"
          name="password"
          placeholder="********"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Company Name</label>
        <input
          type="text"
          name="company"
          placeholder="ABC Pvt Ltd"
          value={form.company}
          onChange={handleChange}
        />
      </div>

      <div className="agency">
        <p>Are you an Agency?*</p>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="isAgency"
              value="Yes"
              checked={form.isAgency === "Yes"}
              onChange={handleChange}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="isAgency"
              value="No"
              checked={form.isAgency === "No"}
              onChange={handleChange}
            />
            No
          </label>
        </div>
      </div>

      <button className="create-btn" onClick={handleSubmit}>
        Create Account
      </button>
    </div>
    </Layout>
  );
}