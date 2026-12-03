import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService"; // Thêm getProducts
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import ProductCard from "../components/ProductCard"; // Thêm import

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [similar, setSimilar] = useState<Product[]>([]); // State cho sản phẩm tương tự
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    // Lấy sản phẩm hiện tại
    getProductById(Number(id))
      .then((p) => {
        setProduct(p);
        // Nếu tìm thấy sản phẩm, lấy danh sách tất cả để lọc ra sản phẩm tương tự
        if (p) {
          getProducts().then((all) => {
            const related = all.filter(
              (item) => item.category === p.category && item.id !== p.id
            ).slice(0, 3); // Lấy tối đa 3 cái
            setSimilar(related);
          });
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (!product) return (
    <div className="container status">
      <p>Không tìm thấy sản phẩm.</p>
      <Link to="/">← Về trang chủ</Link>
    </div>
  );

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      {/* Khối chi tiết sản phẩm */}
      <div className="detail" style={{ marginTop: '40px' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', maxWidth: '400px', objectFit: 'contain' }} />
        <div className="detail-info">
          <Link to={`/category/${product.category}`} className="product-category">{product.category}</Link>
          <h1 style={{ fontSize: '32px', margin: '10px 0' }}>{product.name}</h1>
          <p className="product-price" style={{ fontSize: '28px', color: '#e11d48', fontWeight: 'bold' }}>{formatPrice(product.price)}</p>
          <p style={{ margin: '20px 0', color: '#64748b' }}>{product.description}</p>
          <p>Còn lại: <strong>{product.stock}</strong> sản phẩm</p>
          
          {product.stock > 0 ? (
            <div className="detail-actions" style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
              <input
                type="number" min={1} max={product.stock} value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                style={{ width: '80px', padding: '10px', fontSize: '16px' }}
              />
              <button className="btn" onClick={handleBuy} style={{ padding: '10px 30px' }}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out-of-stock" style={{ marginTop: '20px', display: 'inline-block' }}>Hết hàng</span>
          )}
        </div>
      </div>

      {/* Khối sản phẩm tương tự */}
      {similar.length > 0 && (
        <div style={{ marginTop: '60px' }}>
          <h2 className="section-title">Sản phẩm tương tự</h2>
          <div className="product-grid">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}