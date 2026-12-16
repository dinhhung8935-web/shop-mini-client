import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import { createOrder } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";
import { useAuth } from "../hooks/useAuth";

type FormData = { customerName: string; phone: string; address: string };

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
    const [form, setForm] = useState<FormData>({
    customerName: user?.fullName ?? "",
    phone: "",
    address: ""
    });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  if (items.length === 0) return (
    <div className="container status" style={{ textAlign: 'center', padding: '60px 0' }}>
      <p>Giỏ hàng đang trống.</p>
      <Link to="/" style={{ color: 'var(--primary)', marginTop: '10px', display: 'inline-block' }}>← Tiếp tục mua sắm</Link>
    </div>
  );

  const handleChange = (name: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (form.customerName.trim().length < 2) e.customerName = "Nhập họ tên";
    if (!/^0\d{9}$/.test(form.phone.trim())) e.phone = "Số điện thoại gồm 10 số, bắt đầu bằng 0";
    if (form.address.trim().length < 5) e.address = "Nhập địa chỉ giao hàng";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setServerError("");
    try {
      const order = await createOrder({
        ...form,
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
      });
      clear();
      navigate(`/orders/${order.id}`, { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container checkout" style={{ display: 'flex', gap: '40px', padding: '40px 20px', flexWrap: 'wrap' }}>
      <form className="form" onSubmit={handleSubmit} noValidate style={{ flex: 2, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2>Thông tin giao hàng</h2>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          Họ tên
          <input value={form.customerName} onChange={(e) => handleChange("customerName", e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
          {errors.customerName && <small style={{ color: 'red' }}>{errors.customerName}</small>}
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          Số điện thoại
          <input value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
          {errors.phone && <small style={{ color: 'red' }}>{errors.phone}</small>}
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          Địa chỉ
          <textarea rows={3} value={form.address} onChange={(e) => handleChange("address", e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
          {errors.address && <small style={{ color: 'red' }}>{errors.address}</small>}
        </label>
        {serverError && <p style={{ color: 'red' }}>{serverError}</p>}
        <button className="btn" type="submit" disabled={submitting} style={{ padding: '14px' }}>
          {submitting ? "Đang gửi..." : `Đặt hàng · ${formatPrice(total)}`}
        </button>
      </form>
      <aside className="order-summary" style={{ flex: 1, minWidth: '250px', background: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
        <h3>Đơn hàng ({items.length} sản phẩm)</h3>
        {items.map(({ product, quantity }) => (
          <p key={product.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '10px 0' }}>
            {product.name} × {quantity}
            <span>{formatPrice(product.price * quantity)}</span>
          </p>
        ))}
        <hr style={{ margin: '16px 0', border: 'none', borderTop: '1px solid #cbd5e1' }} />
        <p style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
          Tổng cộng <strong style={{ color: '#e11d48' }}>{formatPrice(total)}</strong>
        </p>
      </aside>
    </div>
  );
}