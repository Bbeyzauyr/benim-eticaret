import React from 'react';
import { Heart, Star } from 'lucide-react';

export default function ProductCard({
  product,
  onProductClick,
  onWishlistToggle,
  isWishlisted,
  onQuickAdd
}) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card fade-in">
      {/* Ürün Görsel Alanı */}
      <div className="product-card-img-link">
        {hasDiscount && (
          <span className="card-tag">%{discountPercent} İNDİRİM</span>
        )}

        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onWishlistToggle(product.id);
          }}
          title={isWishlisted ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
        >
          <Heart size={18} fill={isWishlisted ? '#E25C5C' : 'transparent'} />
        </button>

        <div onClick={() => onProductClick(product)} style={{ cursor: 'pointer', height: '100%' }}>
          <img src={product.image} alt={product.name} className="product-card-img" />
          <img
            src={product.secondaryImage || product.image}
            alt={product.name}
            className="product-card-img-secondary"
          />
        </div>

        {/* Hızlı Ekleme Katmanı */}
        <div className="quick-add-overlay">
          <div className="quick-add-title">Hızlı Sepete Ekle</div>
          <div className="quick-sizes">
            {product.sizes.map((size) => (
              <button
                key={size}
                className="quick-size-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAdd(product, size);
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Ürün Bilgi Alanı */}
      <div className="product-info" onClick={() => onProductClick(product)} style={{ cursor: 'pointer' }}>
        <span className="product-brand">Librestore</span>
        <h3 className="product-name-title">{product.name}</h3>

        {/* Yıldız Değerlendirmesi */}
        <div className="rating-stars">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              fill={i < Math.floor(product.rating) ? '#FFB020' : 'transparent'}
              color={i < Math.floor(product.rating) ? '#FFB020' : '#CCCCCC'}
            />
          ))}
          <span className="rating-count">({product.reviewCount})</span>
        </div>

        {/* Fiyat Bilgisi */}
        <div className="price-box">
          <span className="current-price">₺{product.price.toLocaleString('tr-TR')}</span>
          {hasDiscount && (
            <span className="old-price">₺{product.originalPrice.toLocaleString('tr-TR')}</span>
          )}
        </div>
      </div>
    </div>
  );
}
