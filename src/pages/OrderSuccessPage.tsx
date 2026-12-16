import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../types/api";
import { getOrderById } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((o) => { setOrder(o); setError(""); })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải đơn hàng...</p>;
  if (error || !order) return (
    <div className="container status" style={{ textAlign: 'center', padding: '60px 0' }}>
      <p style={{ color: 'red' }}>{error || "Không tìm thấy đơn hàng"}</p>
      <Link to="/">← Về trang chủ</Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '60px', marginBottom: '10px' }}>🎉</div>
        <h2 style={{ color: '#16a34a' }}>Đặt hàng thành công!</h2>
        <p>Mã đơn hàng: <strong>#{order.id}</strong></p>
        <p>Ngày đặt: {new Date(order.createdAt).toLocaleString("vi-VN")}</p>
      </div>
      
      <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px' }}>Thông tin người nhận</h3>
        <p><strong>Họ tên:</strong> {order.customerName}</p>
        <p><strong>Số điện thoại:</strong> {order.phone}</p>
        <p><strong>Địa chỉ:</strong> {order.address}</p>
        <p><strong>Trạng thái:</strong> <span style={{ color: '#e11d48', fontWeight: 'bold' }}>{order.status}</span></p>
      </div>

      <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ marginBottom: '16px' }}>Chi tiết sản phẩm</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #cbd5e1', textAlign: 'left' }}>
              <th style={{ padding: '10px' }}>Sản phẩm</th>
              <th style={{ padding: '10px' }}>Số lượng</th>
              <th style={{ padding: '10px' }}>Đơn giá</th>
              <th style={{ padding: '10px', textAlign: 'right' }}>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.productId} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '12px 10px' }}>{item.name}</td>
                <td style={{ padding: '12px 10px' }}>{item.quantity}</td>
                <td style={{ padding: '12px 10px' }}>{formatPrice(item.unitPrice)}</td>
                <td style={{ padding: '12px 10px', textAlign: 'right', fontWeight: 'bold' }}>{formatPrice(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ textAlign: 'right', marginTop: '20px', fontSize: '20px' }}>
          Tổng cộng: <strong style={{ color: '#e11d48' }}>{formatPrice(order.total)}</strong>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <Link to="/" className="btn" style={{ display: 'inline-block', padding: '12px 30px', textDecoration: 'none' }}>← Tiếp tục mua sắm</Link>
      </div>
    </div>
  );
}