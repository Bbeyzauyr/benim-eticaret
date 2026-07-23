import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { categories } from '../data/products';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const COLORS = [
  { name: 'Naturel Bej', hex: '#E6DFD3' },
  { name: 'Yumuşak Beyaz', hex: '#FFFFFF' },
  { name: 'Klasik Bej', hex: '#D2C3A3' },
  { name: 'Kömür Siyahı', hex: '#1E1E1E' },
  { name: 'Ekru', hex: '#FDFBF7' },
  { name: 'Gece Mavisi', hex: '#1A2A3A' },
  { name: 'Adaçayı Yeşili', hex: '#9BA898' },
  { name: 'Taş Rengi', hex: '#D2C3B2' },
  { name: 'Terrakotta', hex: '#C67A60' }
];

export default function ProductCatalog({
  products,
  selectedCategory,
  onCategorySelect,
  onProductClick,
  onWishlistToggle,
  wishlist,
  onQuickAdd,
  searchQuery
}) {
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [maxPrice, setMaxPrice] = useState(4000);
  const [sortBy, setSortBy] = useState('recommended');

  // Filtre Sıfırlama
  const resetFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(4000);
    setSortBy('recommended');
  };

  // Çoklu beden filtreleme tetikleyici
  const handleSizeToggle = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  // Çoklu renk filtreleme tetikleyici
  const handleColorToggle = (colorName) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  // Filtreleme ve Sıralama Mantığı
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Arama sorgusu filtresi
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(query);
          const matchesDesc = p.description.toLowerCase().includes(query);
          const matchesCat = p.category.toLowerCase().includes(query);
          if (!matchesName && !matchesDesc && !matchesCat) return false;
        }

        // Kategori filtresi
        if (selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }

        // Beden filtresi
        if (selectedSizes.length > 0) {
          const hasSize = p.sizes.some((s) => selectedSizes.includes(s));
          if (!hasSize) return false;
        }

        // Renk filtresi
        if (selectedColors.length > 0) {
          const hasColor = p.colors.some((c) => selectedColors.includes(c.name));
          if (!hasColor) return false;
        }

        // Fiyat filtresi
        if (p.price > maxPrice) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // 'recommended'
      });
  }, [products, selectedCategory, selectedSizes, selectedColors, maxPrice, sortBy, searchQuery]);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="container">
      {/* Mobil Filtreleme ve Sıralama Butonu */}
      <div className="mobile-filter-bar">
        <button
          className="mobile-filter-trigger-btn"
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
        >
          {isMobileFilterOpen ? 'Filtreleri Kapat' : 'Filtrele ve Sırala'}
        </button>
      </div>

      <div className="catalog-layout">
        {/* Sol Filtreleme Barı */}
        <aside className={`filter-sidebar ${isMobileFilterOpen ? 'open' : ''}`}>
        {/* Kategori Filtresi */}
        <div className="filter-section">
          <h3 className="filter-title">Kategoriler</h3>
          <div className="filter-options">
            {categories.map((cat) => (
              <label key={cat.id} className="filter-label">
                <input
                  type="radio"
                  name="category"
                  className="filter-checkbox"
                  checked={selectedCategory === cat.id}
                  onChange={() => onCategorySelect(cat.id)}
                  style={{ borderRadius: '50%' }}
                />
                {cat.name}
              </label>
            ))}
          </div>
        </div>

        {/* Beden Filtresi */}
        <div className="filter-section">
          <h3 className="filter-title">Beden</h3>
          <div className="size-chips">
            {SIZES.map((size) => (
              <button
                key={size}
                className={`size-chip ${selectedSizes.includes(size) ? 'active' : ''}`}
                onClick={() => handleSizeToggle(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Renk Filtresi */}
        <div className="filter-section">
          <h3 className="filter-title">Renk</h3>
          <div className="color-chips">
            {COLORS.map((col) => (
              <button
                key={col.name}
                className={`color-chip ${selectedColors.includes(col.name) ? 'active' : ''}`}
                style={{ backgroundColor: col.hex }}
                onClick={() => handleColorToggle(col.name)}
                title={col.name}
              />
            ))}
          </div>
        </div>

        {/* Fiyat Filtresi */}
        <div className="filter-section">
          <h3 className="filter-title">Maksimum Fiyat</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="range"
              min="1000"
              max="4000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{
                accentColor: 'var(--color-accent)',
                width: '100%',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span>₺1.000</span>
              <span style={{ fontWeight: 700 }}>₺{maxPrice.toLocaleString('tr-TR')}</span>
            </div>
          </div>
        </div>

        {/* Filtreleri Temizle */}
        {(selectedSizes.length > 0 || selectedColors.length > 0 || maxPrice < 4000) && (
          <button
            onClick={resetFilters}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid var(--color-accent)',
              color: 'var(--color-accent)',
              borderRadius: 'var(--border-radius-sm)',
              fontWeight: 600,
              fontSize: '0.85rem',
              marginTop: '10px'
            }}
          >
            Filtreleri Temizle
          </button>
        )}
      </aside>

      {/* Sağ Katalog Alanı */}
      <main>
        <div className="catalog-header">
          <div className="catalog-info">
            Toplam <strong style={{ color: 'var(--color-text-primary)' }}>{filteredProducts.length}</strong> ürün bulundu.
          </div>
          <div className="sort-wrapper">
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Sırala:</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Önerilen</option>
              <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
              <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
              <option value="rating">En Yüksek Puan</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 20px',
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)'
            }}
          >
            Aradığınız kriterlere uygun ürün bulunamadı.
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={onProductClick}
                onWishlistToggle={onWishlistToggle}
                isWishlisted={wishlist.includes(product.id)}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
