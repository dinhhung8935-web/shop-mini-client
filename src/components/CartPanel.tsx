import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClose: () => void;
  onClear: () => void; // BTVN 1: Hàm xóa hết
};

export default function CartPanel({ items, onChangeQuantity, onRemove, onClose, onClear }: Props) {
  return (
    <aside className="cart-panel">
      <div className="cart-head">
        <h2>Giỏ hàng</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Đóng">✕</button>
      </div>
      
      {items.length === 0 ? (
        <div className="empty" style={{ textAlign: 'center', marginTop: '40px' }}>
          <p>Giỏ hàng đang trống.</p>
          {/* BTVN 3: Nút tiếp tục mua sắm */}
          <button className="btn" style={{ marginTop: '16px', width: 'auto', padding: '10px 24px', margin: '16px auto' }} onClick={onClose}>
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <div style={{ flex: 1 }}>
                  <strong>{product.name}</strong>
                  <p style={{ color: '#e11d48', fontWeight: 'bold', marginTop: '4px' }}>{formatPrice(product.price)}</p>
                </div>
                <div className="qty">
                  <button onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => onChangeQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <button className="link-btn" onClick={() => onRemove(product.id)}>Xóa</button>
              </li>
            ))}
          </ul>
          
          <div style={{ padding: '0 20px 10px' }}>
            {/* BTVN 1: Nút xóa hết */}
            <button className="link-btn" style={{ width: '100%', padding: '10px', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px' }} onClick={onClear}>
              Xóa toàn bộ giỏ hàng
            </button>
          </div>
        </>
      )}
      
      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{formatPrice(calcTotal(items))}</strong>
      </div>
    </aside>
  );
}