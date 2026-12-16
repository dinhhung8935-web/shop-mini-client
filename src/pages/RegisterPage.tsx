import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../services/api";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Mật khẩu nhập lại không khớp");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await register(fullName, email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page" style={{ maxWidth: "400px", margin: "60px auto" }}>
      <form className="form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2>Đăng ký</h2>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          Họ tên
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          Mật khẩu
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          Nhập lại mật khẩu
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        </label>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button className="btn" type="submit" disabled={submitting}>{submitting ? "Đang đăng ký..." : "Đăng ký"}</button>
        <p>Đã có tài khoản? <Link to="/login" style={{ color: "var(--primary)" }}>Đăng nhập</Link></p>
      </form>
    </div>
  );
}