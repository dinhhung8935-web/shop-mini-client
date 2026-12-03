import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  
  // Thêm state cho checkbox
  const [onlyInStock, setOnlyInStock] = useState(false);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error" style={{color:'red'}}>{error}</p>;

  // 1. Lọc sản phẩm theo từ khóa, danh mục, sắp xếp
  let visible = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  // 2. Nếu checkbox được tích, lọc tiếp các sản phẩm còn hàng
  if (onlyInStock) {
    visible = visible.filter((p) => p.stock > 0);
  }

  return (
    <div className="container">
      <SearchBar
        keyword={keyword}
        category={category}
        sort={sort}
        categories={getCategories(products)}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        // Truyền state và hàm xuống SearchBar
        onlyInStock={onlyInStock}
        onOnlyInStockChange={setOnlyInStock}
      />
      <ProductList title="Danh sách điện thoại" items={visible} />
    </div>
  );
}