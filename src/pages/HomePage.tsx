import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";

export default function HomePage() {
  // Đọc/ghi bộ lọc trực tiếp trên URL
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get("keyword") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const sort = (searchParams.get("sort") as ProductSort) || "newest";
  const page = Number(searchParams.get("page") || "1");

  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getProducts({
        keyword: keyword || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        sort,
        page,
        limit: 8,
      })
        .then((res) => { setData(res); setError(""); })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 400);
    return () => clearTimeout(timer);
  }, [keyword, categoryId, sort, page]);

  // Cập nhật URL khi người dùng đổi bộ lọc (đồng thời đưa về trang 1)
  const updateParams = (updates: Record<string, string | undefined>, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (resetPage) next.set("page", "1");
    setSearchParams(next);
  };

  return (
    <>
      <SearchBar
        keyword={keyword}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={(v) => updateParams({ keyword: v })}
        onCategoryChange={(v) => updateParams({ categoryId: v })}
        onSortChange={(v) => updateParams({ sort: v })}
      />
      {error && <p className="container status error" style={{ color: "red" }}>{error}</p>}
      {loading && !data && <p className="container status">Đang tải sản phẩm...</p>}
      {data && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList title="Danh sách điện thoại" items={data.items} />
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={(p) => updateParams({ page: String(p) }, false)}
          />
        </div>
      )}
    </>
  );
}