import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyOrders } from "../services/orderService";
import type { OrderSummary } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyOrders().then(setOrders).catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <p className="container status error" style={{ color: "red" }}>{error}</p>;
  if (!orders) return <p className="container status">Đang tải...</p>;

  return (
    <div className="container" style={{ padding: "40px 20px" }}>
      <h2 className="section-title">Đơn hàng của tôi</h2>
      {orders.length === 0 ? (
        <p className="empty">Bạn chưa có đơn hàng nào.</p>
      ) : (
        <table className="cart-table" style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #eee", textAlign: "left" }}>
              <th style={{ padding: "10px" }}>Mã đơn</th>
              <th style={{ padding: "10px" }}>Ngày đặt</th>
              <th style={{ padding: "10px" }}>Tổng tiền</th>
              <th style={{ padding: "10px" }}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}><Link to={`/orders/${o.id}`}>#{o.id}</Link></td>
                <td style={{ padding: "10px" }}>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                <td style={{ padding: "10px" }}>{formatPrice(o.total)}</td>
                <td style={{ padding: "10px" }}>{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}