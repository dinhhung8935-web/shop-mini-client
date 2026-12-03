import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import ProductList from "../components/ProductList";

export default function CategoryPage() {
  const { name } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((data) => {
        // Lọc các sản phẩm thuộc danh mục được chọn
        const filtered = data.filter((p) => p.category === name);
        setProducts(filtered);
      })
      .finally(() => setLoading(false));
  }, [name]); // Chạy lại khi đổi danh mục trên URL

  if (loading) return <p className="container status">Đang tải...</p>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h2 className="section-title">Danh mục: {name}</h2>
      <ProductList title={`Sản phẩm ${name}`} items={products} />
    </div>
  );
}