import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart(); // Thêm clear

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
        {/* Nút Xóa hết */}
        <button 
          onClick={clear} 
          style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Xóa tất cả
        </button>
      </div>
      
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
      <div className="cart-summary" style={{ marginTop: '30px', textAlign: 'right', fontSize: '20px' }}>
        <span>Tổng cộng: <strong style={{ color: '#e11d48' }}>{formatPrice(total)}</strong></span>
        <button className="btn" disabled style={{ marginLeft: '20px', padding: '12px 30px' }}>Đặt hàng</button>
      </div>
    </div>
  );
}