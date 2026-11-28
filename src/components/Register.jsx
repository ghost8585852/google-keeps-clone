import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import "./styles/register.css";
import asset2 from "../assets/images/asset-2.webp";
import { API_URL } from "../fileurl/Url.js";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    setIsSubmitting(true);
    setMessage("");
    try {
      await axios.post(`${API_URL}/api/auth/register`, { name: form.name, email: form.email, password: form.password });
      navigate("/login", {
        replace: true,
        state: { email: form.email, registrationMessage: "Account created. Enter your password to continue." },
      });
    } catch (error) {
      setMessage(error.response?.data?.error || "Could not create the account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <main className="auth-page Register-background">
    <nav className="auth-nav"><h1>MarkDown</h1><Link className="nav-login-link" to="/login">Log in</Link></nav>
    <div className="auth-layout Register-container">
      <img className="auth-art Register-form-image" src={asset2} alt="" />
      <form className="auth-card Register-form" onSubmit={handleSubmit}>
        <span className="auth-eyebrow">GET STARTED</span><h1>Create account</h1><p className="auth-subtitle">Save ideas, organize notes, and pick up where you left off.</p>
        <label htmlFor="name">Name</label><input id="name" placeholder="Your name" name="name" type="text" value={form.name} onChange={handleChange} autoComplete="name" required />
        <label htmlFor="email">Email</label><input id="email" placeholder="you@example.com" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required />
        <label htmlFor="password">Password</label><input id="password" placeholder="At least 8 characters" name="password" type="password" value={form.password} onChange={handleChange} autoComplete="new-password" minLength="8" required />
        <label htmlFor="confirmPassword">Confirm password</label><input id="confirmPassword" placeholder="Repeat your password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} autoComplete="new-password" minLength="8" required />
        <button className="auth-submit Register-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Creating account…" : "Create account"}</button>
        {message && <p className="auth-message error" role="alert">{message}</p>}
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  </main>;
}
export default Register;