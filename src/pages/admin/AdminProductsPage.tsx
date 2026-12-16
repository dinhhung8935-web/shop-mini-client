import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../../data/products";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import type { Category } from "../../types/api";
import { getErrorMessage } from "../../services/api";

const EMPTY: ProductInput = { name: "", price: 0, stock: 0, categoryId: 1, image: "", description: "" };

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductInput>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = () => {
    getProducts({ limit: 50 }).then((res) => setProducts(res.items)).catch(() => {});
  };

  useEffect(() => {
    load();
    import("../../services/productService").then((m) => m.getCategories().then(setCategories));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await updateProduct(editingId, form);
        setMessage("Đã cập nhật sản phẩm");
      } else {
        await createProduct(form);
        setMessage("Đã thêm sản phẩm");
      }
      setForm(EMPTY);
      setEditingId(null);
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name, price: p.price, stock: p.stock,
      categoryId: p.categoryId || 1, image: p.image, description: p.description || "",
    });
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Xóa "${p.name}"?`)) return;
    try {
      await deleteProduct(p.id);
      setMessage("Đã xóa sản phẩm");
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container" style={{ padding: "40px 20px" }}>
      <h2 className="section-title">Quản trị sản phẩm</h2>
      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", background: "#f8fafc", padding: "20px", borderRadius: "12px", marginBottom: "30px" }}>
        <input placeholder="Tên sản phẩm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{ padding: "10px" }} />
        <input type="number" placeholder="Giá" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} required style={{ padding: "10px" }} />
        <input type="number" placeholder="Tồn kho" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} required style={{ padding: "10px" }} />
        <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })} style={{ padding: "10px" }}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input placeholder="Link ảnh" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} style={{ padding: "10px", gridColumn: "span 2" }} />
        <textarea placeholder="Mô tả" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} style={{ padding: "10px", gridColumn: "span 2" }} />
        <button className="btn" type="submit" style={{ gridColumn: "span 2" }}>{editingId ? "Lưu thay đổi" : "Thêm sản phẩm"}</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #eee", textAlign: "left" }}>
            <th style={{ padding: "10px" }}>ID</th>
            <th style={{ padding: "10px" }}>Tên</th>
            <th style={{ padding: "10px" }}>Giá</th>
            <th style={{ padding: "10px" }}>Kho</th>
            <th style={{ padding: "10px" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "10px" }}>{p.id}</td>
              <td style={{ padding: "10px" }}>{p.name}</td>
              <td style={{ padding: "10px" }}>{p.price.toLocaleString("vi-VN")} đ</td>
              <td style={{ padding: "10px" }}>{p.stock}</td>
              <td style={{ padding: "10px", display: "flex", gap: "10px" }}>
                <button onClick={() => handleEdit(p)} style={{ color: "blue", cursor: "pointer" }}>Sửa</button>
                <button onClick={() => handleDelete(p)} style={{ color: "red", cursor: "pointer" }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}