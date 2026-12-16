import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Hu<span>Shop</span>
        </Link>
        <nav className="nav">
          <NavLink to="/" end>Trang chủ</NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
          {user && <NavLink to="/my-orders">Đơn của tôi</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin/products">Quản trị</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin/orders">Đơn hàng</NavLink>}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Link to="/cart" className="cart-link">🛒 Giỏ hàng ({count})</Link>
          {user ? (
            <>
              <span style={{ fontSize: "14px", fontWeight: 500 }}>Chào, {user.fullName}</span>
              <button 
                onClick={logout} 
                style={{ background: "#fee2e2", color: "#b91c1c", border: "none", padding: "8px 12px", borderRadius: "8px", cursor: "pointer", fontWeight: 500 }}
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <Link to="/login" style={{ fontWeight: 600, color: "var(--primary)" }}>Đăng nhập</Link>
          )}
        </div>
      </div>
    </header>
  );
} 