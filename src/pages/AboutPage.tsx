import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Phần Hero: Tiêu đề lớn */}
      <section className="about-hero">
        <div className="container">
          <h1>Về HuShop</h1>
          <p>Nâng tầm trải nghiệm công nghệ của bạn với những siêu phẩm điện thoại chính hãng.</p>
        </div>
      </section>

      {/* Phần Câu chuyện & Giá trị */}
      <section className="container about-content">
        <div className="about-story">
          <h2>Câu chuyện của chúng tôi</h2>
          <p>
            Được thành lập với niềm đam mê mãnh liệt dành cho công nghệ, <strong>HuShop</strong> tự hào là điểm đến tin cậy 
            cho những tín đồ yêu thích smartphone. Chúng tôi không chỉ bán điện thoại, chúng tôi mang đến 
            những trải nghiệm công nghệ đỉnh cao, được tuyển chọn kỹ lưỡng từ các thương hiệu hàng đầu thế giới.
          </p>
          <p>
            Với phương châm "Uy tín tạo nên thương hiệu", mọi sản phẩm tại HuShop đều là hàng chính hãng 100%, 
            đi kèm chế độ bảo hành chu đáo và dịch vụ hậu mãi tận tâm.
          </p>
        </div>

        {/* Khối 3 tính năng nổi bật */}
        <div className="about-features">
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Chính hãng 100%</h3>
            <p>Cam kết mang đến những sản phẩm nguyên seal, chất lượng đạt chuẩn quốc tế.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Giao hàng siêu tốc</h3>
            <p>Hỗ trợ giao hàng hỏa tốc trong nội thành, nhận máy ngay trong ngày.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💎</div>
            <h3>Ưu đãi độc quyền</h3>
            <p>Thường xuyên có các chương trình khuyến mãi, giảm giá và quà tặng hấp dẫn.</p>
          </div>
        </div>
      </section>

      {/* Phần Số liệu ấn tượng */}
      <section className="about-stats">
        <div className="container stats-grid">
          <div className="stat-item">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Khách hàng tin dùng</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Dòng máy cao cấp</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">5★</span>
            <span className="stat-label">Đánh giá dịch vụ</span>
          </div>
        </div>
      </section>

      {/* Nút kêu gọi hành động */}
      <section className="container about-cta">
        <h2>Sẵn sàng sở hữu siêu phẩm mới?</h2>
        <Link to="/" className="btn" style={{ padding: '14px 40px', fontSize: '16px', textDecoration: 'none' }}>
          Khám phá cửa hàng
        </Link>
      </section>
    </div>
  );
}