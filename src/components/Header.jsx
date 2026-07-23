import React from 'react';
import { ShoppingBag, Heart, Search, Sun, Moon, Menu, X, User, LogOut } from 'lucide-react';

export default function Header({
  cartCount,
  wishlistCount,
  onCartClick,
  onWishlistClick,
  currentView,
  setView,
  theme,
  toggleTheme,
  searchQuery,
  setSearchQuery,
  onCategorySelect,
  user,
  onAuthClick,
  onSignOut
}) {
  return (
    <header className="header-wrapper">
      <div className="container header-container">
        {/* Sol: Logo */}
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); setView('home'); }}>
          Librestore
        </a>

        {/* Orta: Navigasyon Linkleri */}
        <nav className="nav-links">
          <a
            href="#"
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setView('home'); }}
          >
            Anasayfa
          </a>
          <a
            href="#"
            className={`nav-link ${currentView === 'shop' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); setView('shop'); onCategorySelect('all'); }}
          >
            Koleksiyon
          </a>
          <a
            href="#"
            className="nav-link"
            onClick={(e) => { e.preventDefault(); setView('shop'); onCategorySelect('elbise'); }}
          >
            Elbiseler
          </a>
          <a
            href="#"
            className="nav-link"
            onClick={(e) => { e.preventDefault(); setView('shop'); onCategorySelect('triko'); }}
          >
            Triko
          </a>
          <a
            href="#"
            className="nav-link"
            onClick={(e) => { e.preventDefault(); setView('shop'); onCategorySelect('aksesuar'); }}
          >
            Aksesuar
          </a>
        </nav>

        {/* Sağ: Arama, İstek Listesi, Sepet, Tema Değiştirici */}
        <div className="header-actions">
          {/* Arama Çubuğu */}
          <div className="search-bar-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Ürün veya kategori ara..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentView !== 'shop') {
                  setView('shop');
                }
              }}
            />
          </div>

          {/* Tema Değiştirici */}
          <button className="icon-btn" onClick={toggleTheme} title="Tema Değiştir">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Üye Girişi / Profil */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                title={`${user.user_metadata?.first_name || ''} ${user.user_metadata?.last_name || ''}`}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-accent)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase'
                }}
              >
                {user.user_metadata?.first_name ? user.user_metadata.first_name[0] : user.email[0]}
              </div>
              <button className="icon-btn" onClick={onSignOut} title="Çıkış Yap">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button className="icon-btn" onClick={onAuthClick} title="Giriş Yap / Üye Ol">
              <User size={20} />
            </button>
          )}

          {/* İstek Listesi (Favoriler) */}
          <button className="icon-btn" onClick={onWishlistClick} title="Favorilerim">
            <Heart size={20} />
            {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
          </button>

          {/* Sepet İkonu */}
          <button className="icon-btn" onClick={onCartClick} title="Sepetim">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
