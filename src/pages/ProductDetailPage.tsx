import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    getProductById(Number(id))
      .then((p) => {
        setProduct(p);
        setError("");
        // BTVN 2: Lấy tối đa 4 sản phẩm cùng danh mục
        if (p.categoryId) {
          getProducts({ categoryId: p.categoryId, limit: 5 })
            .then((res) => {
              const sameCategory = res.items.filter((item) => item.id !== p.id).slice(0, 4);
              setRelated(sameCategory);
            })
            .catch(() => setRelated([]));
        }
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (error || !product) return (
    <div className="container status" style={{ textAlign: "center", padding: "60px 0" }}>
      <p className="error" style={{ color: "red" }}>{error || "Không tìm thấy sản phẩm"}</p>
      <Link to="/" style={{ color: "var(--primary)", marginTop: "10px", display: "inline-block" }}>← Về trang chủ</Link>
    </div>
  );

  const handleBuy = () => { add(product, quantity); navigate("/cart"); };

  return (
    <div className="container" style={{ paddingBottom: "60px" }}>
      {/* Khối chi tiết */}
      <div className="detail" style={{ padding: "40px 0" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", maxWidth: "400px", objectFit: "contain" }} />
        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1 style={{ fontSize: "32px", margin: "10px 0" }}>{product.name}</h1>
          <p className="product-price" style={{ fontSize: "28px", color: "#e11d48", fontWeight: "bold" }}>{formatPrice(product.price)}</p>
          <p style={{ margin: "20px 0", color: "#64748b" }}>{product.description}</p>
          <p>Còn lại: <strong>{product.stock}</strong> sản phẩm</p>
          {product.stock > 0 ? (
            <div className="detail-actions" style={{ marginTop: "20px", display: "flex", gap: "15px" }}>
              <input type="number" min={1} max={product.stock} value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                style={{ width: "80px", padding: "10px", fontSize: "16px" }}
              />
              <button className="btn" onClick={handleBuy} style={{ padding: "10px 30px" }}>Mua ngay</button>
            </div>
          ) : (
            <span className="badge-out-of-stock" style={{ marginTop: "20px", display: "inline-block" }}>Hết hàng</span>
          )}
        </div>
      </div>

      {/* BTVN 2: Sản phẩm cùng danh mục */}
      {related.length > 0 && (
        <div style={{ marginTop: "40px" }}>
          <h2 className="section-title">Sản phẩm cùng danh mục</h2>
          <div className="product-grid">
            {related.map((p) => (
              <div key={p.id} className="product-card">
                <Link to={`/products/${p.id}`}>
                  <img src={p.image} alt={p.name} />
                </Link>
                <div className="product-body">
                  <span className="product-category">{p.category}</span>
                  <Link to={`/products/${p.id}`}><h3>{p.name}</h3></Link>
                  <p className="product-price">{formatPrice(p.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}