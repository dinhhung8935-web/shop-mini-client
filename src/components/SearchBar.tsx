import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onlyInStock: boolean;
  onOnlyInStockChange: (value: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
      <input
        type="text"
        placeholder="Tìm điện thoại..."
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
        style={{ flex: '1 1 300px', padding: '10px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
      />
      <select 
        value={props.category} 
        onChange={(e) => props.onCategoryChange(e.target.value)}
        style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
      >
        <option value="">Tất cả thương hiệu</option>
        {props.categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select
        value={props.sort}
        onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
        style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>
      
      {/* Checkbox được thiết kế lại nhỏ gọn, dùng flexbox để căn giữa */}
      <label style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px', 
        cursor: 'pointer', 
        fontSize: '14px', 
        color: '#475569',
        backgroundColor: '#f8fafc',
        padding: '8px 12px',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        whiteSpace: 'nowrap'
      }}>
        <input
          type="checkbox"
          checked={props.onlyInStock}
          onChange={(e) => props.onOnlyInStockChange(e.target.checked)}
          
        />
        Chỉ hiện còn hàng
      </label>
    </div>
  );
}