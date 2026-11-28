import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import axios from "axios";
import "./styles/login.css";
import loginassetimage from "../assets/images/asset-1.webp";
import { API_URL } from "../fileurl/Url.js";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const passwordInputRef = useRef(null);
  const [loginval, setloginval] = useState({ email: location.state?.email || "", password: "" });
  const [loginmessage, setloginmessage] = useState(location.state?.registrationMessage || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { if (location.state?.email) passwordInputRef.current?.focus(); }, [location.state]);
  function handlechange(event) { const { name, value } = event.target; setloginval((previous) => ({ ...previous, [name]: value })); }
  async function handlesubmit(event) {
    event.preventDefault();
    if (!loginval.email || !loginval.password) return;
    setIsSubmitting(true); setloginmessage("");
    try {
      await axios.post(`${API_URL}/api/auth/login`, loginval, { withCredentials: true });
      navigate("/notes");
    } catch (error) {
      setloginmessage(error.response?.data?.error || "We could not log you in. Please try again.");
    } finally { setIsSubmitting(false); }
  }

  return <main className="auth-page login-page-background">
    <nav className="auth-nav login-nav"><h1>MarkDown</h1></nav>
    <div className="auth-layout login-form-container">
      <img className="auth-art login-form-image" src={loginassetimage} alt="" />
      <form className="auth-card login-form" onSubmit={handlesubmit}>
        <span className="auth-eyebrow">WELCOME BACK</span><h1>Log in</h1><p className="auth-subtitle">Your notes are waiting for you.</p>
        <label htmlFor="email">Email</label><input id="email" name="email" placeholder="you@example.com" type="email" autoComplete="email" value={loginval.email} onChange={handlechange} required />
        <label htmlFor="password">Password</label><input id="password" name="password" placeholder="Enter your password" type="password" autoComplete="current-password" value={loginval.password} ref={passwordInputRef} onChange={handlechange} required />
        <button className="auth-submit login-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Logging in…" : "Log in"}</button>
        {loginmessage && <p className="auth-message" role="status">{loginmessage}</p>}
        <p className="auth-switch">New to MarkDown? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  </main>;
}
export default Login;