import { Link } from "react-router";
export default function NotFoundPage() {
  return (
    <div className="container status" style={{ padding: '60px 0', textAlign: 'center' }}>
      <h2 style={{ fontSize: '40px' }}>404</h2>
      <p>Trang bạn tìm kiếm không tồn tại.</p>
      <Link to="/" style={{ color: 'var(--primary)' }}>← Về trang chủ</Link>
    </div>
  );
}