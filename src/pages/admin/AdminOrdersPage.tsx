import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";

const STATUSES = ["pending", "confirmed", "shipping", "done", "cancelled"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [error, setError] = useState("");

  const load = () => {
    getAllOrders().then(setOrders).catch((err) => setError(getErrorMessage(err)));
  };
  useEffect(() => { load(); }, []);

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateOrderStatus(id, status);
      load(); // Tải lại danh sách
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  return (
    <div className="container" style={{ padding: "40px 20px" }}>
      <h2 className="section-title">Quản trị đơn hàng</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #eee", textAlign: "left" }}>
            <th style={{ padding: "10px" }}>Mã đơn</th>
            <th style={{ padding: "10px" }}>Khách hàng</th>
            <th style={{ padding: "10px" }}>Tổng tiền</th>
            <th style={{ padding: "10px" }}>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "10px" }}>#{o.id}</td>
              <td style={{ padding: "10px" }}>{o.customerName} - {o.phone}</td>
              <td style={{ padding: "10px" }}>{formatPrice(o.total)}</td>
              <td style={{ padding: "10px" }}>
                <select value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)} style={{ padding: "6px", borderRadius: "6px" }}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}