import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryList from './components/CategoryList';
import ProductCatalog from './components/ProductCatalog';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import InfoPages from './components/InfoPages';
import { products } from './data/products';
import { supabase } from './supabaseClient';
import { Heart, ShoppingBag, ArrowLeft, Trash2, Home, Grid, User } from 'lucide-react';

export default function App() {
  const [view, setView] = useState('home'); // 'home', 'shop', 'checkout', 'wishlist', 'admin'
  const [productList, setProductList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isComingSoon, setIsComingSoon] = useState(true); // Canlı onay sürecinde false yapılabilir

  // Supabase'den ürünleri çekme
  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('products').select('*');
      if (data && !error) {
        // Veritabanı şemasını frontend bileşenlerinin (ProductCard vb.) beklediği formata uyarlıyoruz
        const formattedProducts = data.map(p => ({
          ...p,
          image: p.image_url,
          sizes: p.sizes || ['S', 'M', 'L'],
          colors: p.colors && p.colors.length > 0 ? p.colors : [{ name: 'Standart', hex: '#1E1E1E' }],
          features: p.features || [
            '%100 Kaliteli Dokuma Kumaş',
            'Nefes alan hafif doku',
            'Hassas makine yıkama önerilir'
          ],
          details: p.details || p.description || 'Bu premium tasarım ürün, yüksek kaliteli malzemelerle özenle üretilmiştir.',
          reviews: p.reviews || [
            { author: 'Zeynep Y.', rating: 5, date: '15 Haziran 2026', comment: 'Ürünün kalitesi ve duruşu harika, tavsiye ederim.' }
          ],
          rating: p.rating || 5.0,
          reviewCount: p.reviewCount || 1
        }));
        // Yeniden eskiye sıralı
        setProductList(formattedProducts.sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
      } else {
        console.error('Ürünler çekilirken hata:', error);
      }
    }
    fetchProducts();
  }, []);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('librestore_cart');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Cart parse error:', e);
      return [];
    }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('librestore_wishlist');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error('Wishlist parse error:', e);
      return [];
    }
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('librestore_theme');
      return saved || 'light';
    } catch (e) {
      return 'light';
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Supabase Oturum Durumu Dinleyici
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    if (view === 'admin') {
      window.location.hash = '';
    }
  };

  // URL Hash'e Göre Sayfa Yönlendirme (#admin)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setView('admin');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (view !== 'admin' && window.location.hash === '#admin') {
      window.location.hash = '';
    }
  }, [view]);

  // Cart & Wishlist & Theme Kalıcılığı
  useEffect(() => {
    localStorage.setItem('librestore_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('librestore_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('librestore_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Sayfa görünümü değiştiğinde sepet drawer'ını otomatik kapat
  useEffect(() => {
    setIsCartOpen(false);
  }, [view]);

  // Tema Değiştirici
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Favori Ekle/Çıkar
  const handleWishlistToggle = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Sepete Ürün Ekleme (Modal veya Hızlı Ekleme)
  const handleAddToCart = (product, size, color, quantity = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.id === product.id && item.size === size && item.color === color
      );
      if (existingIdx > -1) {
        const newCart = [...prev];
        newCart[existingIdx].quantity += quantity;
        return newCart;
      }
      return [...prev, { ...product, size, color, quantity }];
    });
    setIsCartOpen(true);
  };

  // Hızlı Ekleme (Beden seçildiğinde kart üzerinden ekleme)
  const handleQuickAdd = (product, size) => {
    const defaultColor = product.colors[0]?.name || 'Varsayılan';
    handleAddToCart(product, size, defaultColor, 1);
  };

  // Sepette Adet Güncelleme
  const handleUpdateCartQty = (productId, size, color, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId, size, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId && item.size === size && item.color === color
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  // Sepetten Ürün Silme
  const handleRemoveCartItem = (productId, size, color) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === productId && item.size === size && item.color === color))
    );
  };

  // Kategori Seçiminde View Güncellemesi
  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setView('shop');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Sipariş Sonrası Supabase Veritabanına Kayıt
  const handleOrderComplete = async (shippingForm, orderDetails) => {
    try {
      const { data, error } = await supabase.from('orders').insert({
        user_id: user?.id || null,
        total_amount: orderDetails.total,
        status: 'Sipariş Alındı',
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          size: item.size,
          color: item.color,
          quantity: item.quantity
        })),
        shipping_address: shippingForm
      });
      if (error) throw error;
      console.log('Sipariş başarıyla Supabase veritabanına kaydedildi:', data);
    } catch (e) {
      console.error('Sipariş veritabanına kaydedilirken hata oluştu:', e);
    }
    setCart([]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Üst Bilgi (Header) */}
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setView('wishlist')}
        currentView={view}
        setView={setView}
        theme={theme}
        toggleTheme={toggleTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCategorySelect={handleCategorySelect}
        user={user}
        onAuthClick={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
        isComingSoon={isComingSoon}
      />

      {/* Ana İçerik Alanı */}
      <main style={{ flexGrow: 1 }}>
        {view === 'home' && (
          <>
            {/* Banner ve Harekete Geçirici Slaytlar */}
            <Hero onShopClick={() => { setView('shop'); setSelectedCategory('all'); }} />
            
            {/* Kategori Vitrinleri */}
            {!isComingSoon && <CategoryList onCategorySelect={handleCategorySelect} />}
            
            {/* Öne Çıkan Ürünler (Katalog Görünümünün bir kısmı) */}
            <section className="container" style={{ padding: '40px 0 80px' }}>
              <h2 className="section-title">Öne Çıkanlar</h2>
              {isComingSoon ? (
                <div style={{
                  textAlign: 'center',
                  padding: '80px 20px',
                  backgroundColor: 'var(--color-bg-secondary)',
                  borderRadius: 'var(--border-radius-lg)',
                  border: '1px solid var(--color-border)',
                  marginTop: '30px',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '10px' }}>Yeni Sezon Yakında Sizlerle</h3>
                  <p style={{ color: 'var(--color-text-secondary)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    Yeni sezon koleksiyonumuz çok yakında burada listelenecektir. İlk 100 üyemize özel indirim fırsatlarından yararlanmak için şimdiden üye olabilirsiniz.
                  </p>
                </div>
              ) : (
                <div className="product-grid" style={{ marginTop: '30px' }}>
                  {productList.slice(0, 3).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onProductClick={setSelectedProduct}
                      onWishlistToggle={handleWishlistToggle}
                      isWishlisted={wishlist.includes(product.id)}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {view === 'shop' && (
          <div style={{ padding: '60px 0' }}>
            {isComingSoon ? (
              <div style={{ padding: '40px 0', minHeight: '40vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '15px' }}>Koleksiyon Yakında</h2>
                  <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto 30px', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    Özel tasarım parçalarımız ve yeni sezon koleksiyonumuz çok yakında burada sergilenecektir. Üye olup bildirimleri açarak lansmandan ilk siz haberdar olabilirsiniz.
                  </p>
                  <button 
                    onClick={() => setView('home')}
                    style={{
                      padding: '12px 28px',
                      backgroundColor: 'var(--color-text-primary)',
                      color: 'var(--color-bg-primary)',
                      border: 'none',
                      borderRadius: 'var(--border-radius-sm)',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    Ana Sayfaya Dön
                  </button>
                </div>
              </div>
            ) : (
              <ProductCatalog
                products={productList}
                selectedCategory={selectedCategory}
                onCategorySelect={setSelectedCategory}
                onProductClick={setSelectedProduct}
                onWishlistToggle={handleWishlistToggle}
                wishlist={wishlist}
                onQuickAdd={handleQuickAdd}
                searchQuery={searchQuery}
              />
            )}
          </div>
        )}

        {view === 'checkout' && (
          <Checkout
            cartItems={cart}
            appliedPromo={appliedPromo}
            user={user}
            onOrderComplete={handleOrderComplete}
            onBackToShop={() => setView('shop')}
          />
        )}

        {view === 'wishlist' && (
          <div className="container wishlist-container fade-in">
            <button
              onClick={() => setView('shop')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--color-text-secondary)',
                fontSize: '0.9rem',
                marginBottom: '30px',
                fontWeight: 600
              }}
            >
              <ArrowLeft size={16} /> Alışverişe Geri Dön
            </button>
            <h2 className="section-title" style={{ margin: '0 0 40px' }}>Favorilerim</h2>

            {wishlist.length === 0 ? (
              <div className="wishlist-empty">
                <Heart size={48} strokeWidth={1} style={{ color: 'var(--color-text-secondary)' }} />
                <p>Henüz favori ürününüz bulunmamaktadır.</p>
                <button
                  onClick={() => setView('shop')}
                  style={{
                    backgroundColor: 'var(--color-text-primary)',
                    color: 'var(--color-bg-primary)',
                    padding: '10px 24px',
                    borderRadius: 'var(--border-radius-sm)',
                    fontWeight: 600,
                    fontSize: '0.85rem'
                  }}
                >
                  Ürünleri İncele
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {productList
                  .filter((p) => wishlist.includes(p.id))
                  .map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onProductClick={setSelectedProduct}
                      onWishlistToggle={handleWishlistToggle}
                      isWishlisted={true}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
              </div>
            )}
          </div>
        )}

        {view === 'admin' && (
          <AdminPanel
            productList={productList}
            onAddProduct={(p) => setProductList(prev => [p, ...prev])}
            onDeleteProduct={(id) => setProductList(prev => prev.filter(p => p.id !== id))}
            onBackToShop={() => setView('home')}
            user={user}
            onLoginSuccess={(u) => setUser(u)}
          />
        )}

        {['faq', 'shipping-returns', 'about', 'privacy', 'contact'].includes(view) && (
          <InfoPages view={view} setView={setView} />
        )}
      </main>

      {/* Alt Bilgi (Footer) */}
      <Footer setView={setView} />

      {/* Detay Modalı */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onWishlistToggle={handleWishlistToggle}
          isWishlisted={wishlist.includes(selectedProduct.id)}
        />
      )}

      {/* Sepet Drawer (Sağdan Açılır) */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setView('checkout');
        }}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
      />

      {/* Üyelik / Giriş Modalı */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(u) => setUser(u)}
      />

      {/* Mobil Alt Navigasyon Barı (Beymen & Lufian Style Bottom Bar) */}
      <div className="mobile-bottom-nav">
        <button
          className={`bottom-nav-item ${view === 'home' ? 'active' : ''}`}
          onClick={() => { setView('home'); setIsCartOpen(false); }}
        >
          <Home size={20} />
          <span>Ana Sayfa</span>
        </button>
        <button
          className={`bottom-nav-item ${view === 'shop' ? 'active' : ''}`}
          onClick={() => { setView('shop'); setSelectedCategory('all'); setIsCartOpen(false); }}
        >
          <Grid size={20} />
          <span>Kategoriler</span>
        </button>
        <button
          className="bottom-nav-item"
          onClick={() => setIsCartOpen(true)}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="bottom-badge-count">{cartCount}</span>}
          </div>
          <span>Sepet</span>
        </button>
        <button
          className={`bottom-nav-item ${view === 'wishlist' ? 'active' : ''}`}
          onClick={() => { setView('wishlist'); setIsCartOpen(false); }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={20} />
            {wishlist.length > 0 && <span className="bottom-badge-count">{wishlist.length}</span>}
          </div>
          <span>Favorilerim</span>
        </button>
        <button
          className={`bottom-nav-item ${view === 'admin' ? 'active' : ''}`}
          onClick={() => {
            setIsCartOpen(false);
            if (user) {
              setView('admin');
            } else {
              setIsAuthModalOpen(true);
            }
          }}
        >
          <User size={20} />
          <span>{user ? 'Hesabım' : 'Giriş Yap'}</span>
        </button>
      </div>
    </div>
  );
}
