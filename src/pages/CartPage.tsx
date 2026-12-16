import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // State lưu thông tin người mua
  const [customerInfo, setCustomerInfo] = useState({
    customerName: "",
    phone: "",
    address: "",
  });

  // Hàm xử lý khi người dùng gõ vào form
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  // Hàm xử lý khi bấm nút Đặt hàng
  const handleCheckout = async () => {
    // 1. Kiểm tra thông tin đã nhập đủ chưa
    if (!customerInfo.customerName.trim() || !customerInfo.phone.trim() || !customerInfo.address.trim()) {
      alert("Vui lòng nhập đầy đủ Tên, Số điện thoại và Địa chỉ!");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:4000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...customerInfo,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Có lỗi xảy ra khi đặt hàng");
      }

      alert("🎉 Đặt hàng thành công! Mã đơn hàng của bạn là: " + data.id);
      clear(); // Xóa sạch giỏ hàng
      navigate("/"); // Về trang chủ

    } catch (error: any) {
      alert("Lỗi: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) return (
    <div className="container status" style={{ padding: '60px 0', textAlign: 'center' }}>
      <p>Giỏ hàng đang trống.</p>
      <Link to="/" style={{ color: 'var(--primary)', marginTop: '10px', display: 'inline-block' }}>← Tiếp tục mua sắm</Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="section-title">Giỏ hàng của bạn</h2>
        <button 
          onClick={clear} 
          style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Xóa tất cả
        </button>
      </div>
      
      {/* BẢNG DANH SÁCH SẢN PHẨM */}
      <table className="cart-table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #eee' }}>
            <th style={{ padding: '10px' }}>Sản phẩm</th>
            <th style={{ padding: '10px' }}>Đơn giá</th>
            <th style={{ padding: '10px' }}>Số lượng</th>
            <th style={{ padding: '10px' }}>Thành tiền</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '15px 10px' }}><Link to={`/products/${product.id}`}>{product.name}</Link></td>
              <td style={{ padding: '15px 10px' }}>{formatPrice(product.price)}</td>
              <td style={{ padding: '15px 10px' }}>
                <div className="qty">
                  <button onClick={() => changeQuantity(product.id, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button onClick={() => changeQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock}>+</button>
                </div>
              </td>
              <td style={{ padding: '15px 10px', color: '#e11d48', fontWeight: 'bold' }}>{formatPrice(product.price * quantity)}</td>
              <td style={{ padding: '15px 10px' }}><button className="link-btn" onClick={() => remove(product.id)}>Xóa</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* KHU VỰC THANH TOÁN VÀ NHẬP THÔNG TIN */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '40px', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Form nhập thông tin */}
        <div style={{ flex: '1', minWidth: '300px', background: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '20px' }}>Thông tin người mua</h3>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Họ và tên</label>
            <input 
              type="text" name="customerName" value={customerInfo.customerName} onChange={handleInputChange}
              placeholder="VD: Nguyễn Văn A" 
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Số điện thoại</label>
            <input 
              type="text" name="phone" value={customerInfo.phone} onChange={handleInputChange}
              placeholder="VD: 0987654321" 
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Địa chỉ giao hàng</label>
            <textarea 
              name="address" value={customerInfo.address} onChange={handleInputChange}
              placeholder="VD: Số 1, Đường ABC, Quận X, TP. Hà Nội" 
              rows={3}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', resize: 'vertical' }}
            />
          </div>
        </div>

        {/* Tổng tiền và nút đặt hàng */}
        <div style={{ flex: '1', minWidth: '300px', background: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'right' }}>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>Tạm tính: <strong>{formatPrice(total)}</strong></p>
          <p style={{ fontSize: '18px', marginBottom: '20px' }}>Phí vận chuyển: <strong>Miễn phí</strong></p>
          <hr style={{ border: 'none', borderTop: '1px solid #cbd5e1', margin: '20px 0' }} />
          <p style={{ fontSize: '20px', marginBottom: '24px' }}>
            Tổng cộng: <strong style={{ color: '#e11d48', fontSize: '24px' }}>{formatPrice(total)}</strong>
          </p>
          
          <button 
            className="btn" 
            onClick={handleCheckout} 
            disabled={loading}
            style={{ width: '100%', padding: '14px', fontSize: '16px' }}
          >
            {loading ? "Đang xử lý..." : "Xác nhận Đặt hàng"}
          </button>
        </div>

      </div>
    </div>
  );
}