import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../services/api";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from: string = location.state?.from || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page" style={{ maxWidth: "400px", margin: "60px auto" }}>
      <form className="form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2>Đăng nhập</h2>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          Mật khẩu
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        </label>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button className="btn" type="submit" disabled={submitting}>{submitting ? "Đang đăng nhập..." : "Đăng nhập"}</button>
        <p>Chưa có tài khoản? <Link to="/register" style={{ color: "var(--primary)" }}>Đăng ký</Link></p>
      </form>
    </div>
  );
}