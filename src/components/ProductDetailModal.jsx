import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onWishlistToggle,
  isWishlisted
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details'); // details, reviews, shipping
  const [openAccordions, setOpenAccordions] = useState({
    details: true,
    features: false,
    shipping: false
  });

  const toggleAccordion = (sec) => {
    setOpenAccordions((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  const handleQtyChange = (type) => {
    if (type === 'dec' && quantity > 1) {
      setQuantity((q) => q - 1);
    } else if (type === 'inc') {
      setQuantity((q) => q + 1);
    }
  };

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="modal-grid">
          {/* Sol Galeri */}
          <div className="modal-gallery">
            <img src={product.image} alt={product.name} className="modal-main-img" />
            <div className="modal-thumbnails">
              <img src={product.image} alt="Thumbnail 1" className="modal-thumb active" />
              {product.secondaryImage && (
                <img src={product.secondaryImage} alt="Thumbnail 2" className="modal-thumb" />
              )}
            </div>
          </div>

          {/* Sağ Detay Paneli */}
          <div className="modal-info-col">
            <span className="product-brand" style={{ fontSize: '0.85rem' }}>Librestore Premium</span>
            <h2 className="modal-title">{product.name}</h2>

            <div className="modal-meta">
              <div className="rating-stars" style={{ marginBottom: 0 }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < Math.floor(product.rating) ? '#FFB020' : 'transparent'}
                    color={i < Math.floor(product.rating) ? '#FFB020' : '#CCCCCC'}
                  />
                ))}
                <span className="rating-count" style={{ fontSize: '0.85rem' }}>
                  {product.rating} ({product.reviewCount} Değerlendirme)
                </span>
              </div>
            </div>

            <div className="modal-price-box">
              <span className="modal-price-current">₺{product.price.toLocaleString('tr-TR')}</span>
              {hasDiscount && (
                <span className="modal-price-old">₺{product.originalPrice.toLocaleString('tr-TR')}</span>
              )}
            </div>

            <p className="modal-desc">{product.description}</p>

            {/* Renk Seçimi */}
            <div style={{ marginBottom: '24px' }}>
              <div className="modal-option-title">Renk: <span style={{ fontWeight: 500 }}>{selectedColor}</span></div>
              <div className="modal-colors-list">
                {product.colors.map((col) => (
                  <button
                    key={col.name}
                    className={`color-chip ${selectedColor === col.name ? 'active' : ''}`}
                    style={{ backgroundColor: col.hex, width: '28px', height: '28px' }}
                    onClick={() => setSelectedColor(col.name)}
                    title={col.name}
                  />
                ))}
              </div>
            </div>

            {/* Beden Seçimi */}
            <div style={{ marginBottom: '24px' }}>
              <div className="modal-option-title">Beden: <span style={{ fontWeight: 500 }}>{selectedSize}</span></div>
              <div className="modal-sizes-list">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-chip ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                    style={{ minWidth: '46px', height: '40px' }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Adet Seçici ve Sepete Ekle */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="modal-option-title">Adet</div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div className="qty-picker">
                  <button className="qty-btn" onClick={() => handleQtyChange('dec')}>-</button>
                  <span className="qty-val">{quantity}</span>
                  <button className="qty-btn" onClick={() => handleQtyChange('inc')}>+</button>
                </div>

                <button
                  className="add-to-cart-btn"
                  onClick={() => {
                    onAddToCart(product, selectedSize, selectedColor, quantity);
                    onClose();
                  }}
                >
                  <ShoppingBag size={18} /> Sepete Ekle
                </button>

                <button
                  className={`modal-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                  onClick={() => onWishlistToggle(product.id)}
                  title={isWishlisted ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
                >
                  <Heart size={20} fill={isWishlisted ? 'white' : 'transparent'} />
                </button>
              </div>
            </div>

            {/* Accordion / Katlanabilir Detaylar */}
            <div style={{ marginTop: '40px' }}>
              {/* Ürün Detayı */}
              <div className="accordion-item">
                <div className="accordion-header" onClick={() => toggleAccordion('details')}>
                  <span>Ürün Detayı</span>
                  {openAccordions.details ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
                {openAccordions.details && (
                  <div className="accordion-body">
                    <p>{product.details}</p>
                  </div>
                )}
              </div>

              {/* Materyal & Bakım */}
              <div className="accordion-item">
                <div className="accordion-header" onClick={() => toggleAccordion('features')}>
                  <span>Materyal & Bakım</span>
                  {openAccordions.features ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
                {openAccordions.features && (
                  <div className="accordion-body">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="accordion-bullet">
                        <span style={{ color: 'var(--color-accent)' }}>•</span> {feature}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Kargo ve İadeler */}
              <div className="accordion-item">
                <div className="accordion-header" onClick={() => toggleAccordion('shipping')}>
                  <span>Ücretsiz Kargo & Kolay İade</span>
                  {openAccordions.shipping ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
                {openAccordions.shipping && (
                  <div className="accordion-body">
                    <p>₺2.000 ve üzeri alışverişlerinizde kargo ücretsizdir. Teslimat süresi ortalama 2-4 iş günüdür.</p>
                    <p>Satın aldığınız ürünleri, teslim aldığınız tarihten itibaren 14 gün içerisinde orijinal kutusuyla birlikte ücretsiz olarak iade edebilirsiniz.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Müşteri Değerlendirmeleri */}
            <div style={{ marginTop: '40px' }}>
              <h3 className="modal-option-title" style={{ marginBottom: '20px', fontSize: '1rem' }}>Müşteri Yorumları ({product.reviewCount})</h3>
              <div className="reviews-section">
                {product.reviews.map((rev, idx) => (
                  <div key={idx} className="review-item">
                    <div className="review-header">
                      <span className="review-author">{rev.author}</span>
                      <span className="review-date">{rev.date}</span>
                    </div>
                    <div className="rating-stars" style={{ marginBottom: '8px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          fill={i < rev.rating ? '#FFB020' : 'transparent'}
                          color={i < rev.rating ? '#FFB020' : '#CCCCCC'}
                        />
                      ))}
                    </div>
                    <p className="review-comment">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
