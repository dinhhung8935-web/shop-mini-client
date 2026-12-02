import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
};

export default function ProductList({ title, items, onAdd }: Props) {
  return (
    <section className="container" style={{ marginTop: '40px' }}>
      <h2 className="section-title">
        {title} <small style={{ fontSize: '16px', color: '#64748b', fontWeight: 'normal' }}>({items.length})</small>
      </h2>
      {items.length === 0 ? (
        <p style={{ color: '#64748b', fontStyle: 'italic' }}>Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}