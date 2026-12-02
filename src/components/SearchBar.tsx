import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onlyInStock: boolean; // BTVN 2
  onOnlyInStockChange: (value: boolean) => void; // BTVN 2
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar" style={{ flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Tìm điện thoại..."
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
      />
      <select value={props.category} onChange={(e) => props.onCategoryChange(e.target.value)}>
        <option value="">Tất cả thương hiệu</option>
        {props.categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select
        value={props.sort}
        onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>
      
      {/* BTVN 2: Checkbox còn hàng */}
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '15px' }}>
        <input
          type="checkbox"
          checked={props.onlyInStock}
          onChange={(e) => props.onOnlyInStockChange(e.target.checked)}
          style={{ width: '18px', height: '18px' }}
        />
        Chỉ hiện sản phẩm còn hàng
      </label>
    </div>
  );
}