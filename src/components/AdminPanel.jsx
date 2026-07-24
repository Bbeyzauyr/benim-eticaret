import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Plus,
  Trash2,
  Users,
  ClipboardList,
  CheckCircle,
  TrendingUp,
  Coins,
  ArrowLeft,
  X
} from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function AdminPanel({
  productList,
  onAddProduct,
  onDeleteProduct,
  onBackToShop,
  user,
  onLoginSuccess
}) {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'orders', 'products', 'users'
  const [orders, setOrders] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Yönetici Giriş Formu State
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Ürün Ekleme Form Durumları
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'elbise',
    price: '',
    originalPrice: '',
    description: '',
    details: '',
    sizes: ['S', 'M', 'L'],
    colors: [{ name: 'Naturel Bej', hex: '#E6DFD3' }],
    image: '/images/linen_dress.png'
  });

  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    setUploadError('');

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { data, error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath);

      setNewProduct(prev => ({ ...prev, image: publicUrl }));
      console.log("Görsel yüklendi:", publicUrl);
    } catch (err) {
      console.error("Görsel yükleme hatası:", err);
      setUploadError('Görsel yüklenemedi. Supabase Storage panelinde "products" adında Public bir bucket oluşturduğunuzdan emin olun.');
    } finally {
      setUploadingImage(false);
    }
  };

  // Siparişleri ve Üyeleri Supabase'den Yükle
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Siparişleri Yükle
        const { data: dbOrders, error: errO } = await supabase.from('orders').select('*');
        if (errO) throw errO;
        setOrders(dbOrders || []);

        // Üyeleri Yükle
        const { data: dbProfiles, error: errP } = await supabase.from('profiles').select('*');
        if (errP) throw errP;
        setProfiles(dbProfiles || []);
      } catch (e) {
        console.error('Admin veri yükleme hatası:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: adminEmail.trim(),
        password: adminPassword
      });

      if (error) throw error;

      // Yönetici yetkisini Auth metadata üzerinden kontrol et
      if (data.user?.user_metadata?.role !== 'admin' && data.user?.email !== 'azyebuyr.65@gmail.com') {
        throw new Error('Erişim Reddedildi: Bu e-posta adresi yönetici yetkilerine sahip değil.');
      }

      onLoginSuccess(data.user);
    } catch (err) {
      setLoginError(err.message || 'Giriş başarısız.');
      await supabase.auth.signOut();
    } finally {
      setLoginLoading(false);
    }
  };

  // Eğer giriş yapan kullanıcı admin değilse, Login Kartını göster
  const isAdmin = user && (user.email === 'azyebuyr.65@gmail.com' || user.user_metadata?.role === 'admin');

  if (!user || !isAdmin) {
    return (
      <div className="container" style={{ padding: '80px 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <button
          onClick={onBackToShop}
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
          <ArrowLeft size={16} /> Mağazaya Dön
        </button>

        <div
          className="fade-in"
          style={{
            width: '100%',
            maxWidth: '420px',
            backgroundColor: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '40px',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '8px' }}>Yönetici Girişi</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Librestore yönetim paneline erişmek için giriş yapın.</p>
          </div>

          {loginError && (
            <div
              style={{
                padding: '12px 16px',
                backgroundColor: '#FFF5F5',
                color: '#C53030',
                border: '1px solid #FEB2B2',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.85rem',
                marginBottom: '20px',
                lineHeight: '1.4'
              }}
            >
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.75rem' }}>Yönetici E-Posta</label>
              <input
                type="email"
                required
                placeholder="admin@librestore.com"
                className="form-input"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.75rem' }}>Şifre</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="form-input"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              style={{
                width: '100%',
                backgroundColor: 'var(--color-text-primary)',
                color: 'var(--color-bg-primary)',
                height: '46px',
                borderRadius: 'var(--border-radius-sm)',
                fontWeight: 600,
                fontSize: '0.95rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                marginTop: '10px',
                cursor: loginLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {loginLoading ? 'Giriş Yapılıyor...' : 'Yönetici Girişi'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Sipariş Durumu Güncelleme
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);
      
      if (error) throw error;

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (e) {
      console.error('Sipariş durumu güncellenemedi:', e);
    }
  };

  // Yeni Ürün Gönderimi
  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    
    const productData = {
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      description: newProduct.description,
      image_url: newProduct.image,
      colors: newProduct.colors,
      is_new: true
    };

    try {
      const { data, error } = await supabase.from('products').insert([productData]).select();
      if (error) throw error;
      
      // Ürünü arayüze ekle
      if (data && data[0]) {
        onAddProduct({
            ...data[0],
            image: data[0].image_url,
            sizes: ['S', 'M', 'L'],
            rating: 5,
            reviewCount: 0
        });
      }
      
      // Formu Sıfırla
      setNewProduct({
        name: '',
        category: 'elbise',
        price: '',
        originalPrice: '',
        description: '',
        details: '',
        sizes: ['S', 'M', 'L'],
        colors: [{ name: 'Naturel Bej', hex: '#E6DFD3' }],
        image: '/images/linen_dress.png'
      });

      setActiveTab('products');
    } catch (e) {
      alert("Ürün eklenirken hata oluştu: " + e.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
      if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
      try {
          const { error } = await supabase.from('products').delete().eq('id', productId);
          if (error) throw error;
          onDeleteProduct(productId);
      } catch (err) {
          alert("Silme hatası: " + err.message);
      }
  };

  // Dashboard Hesaplamaları
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
  const totalOrders = orders.length;
  const totalProducts = productList.length;
  const totalUsers = profiles.length || 1; // En azından admin kendisi var

  return (
    <div className="container" style={{ padding: '60px 0', minHeight: '80vh' }}>
      {/* Geri Dön Butonu */}
      <button
        onClick={onBackToShop}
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
        <ArrowLeft size={16} /> Mağazaya Dön
      </button>

      <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
        {/* Sol Menü (Sidebar) */}
        <aside
          style={{
            width: '260px',
            backgroundColor: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--border-radius-md)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', paddingLeft: '10px' }}>Yönetici Menüsü</h3>
          
          <button
            onClick={() => setActiveTab('dashboard')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-sm)',
              width: '100%',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: activeTab === 'dashboard' ? 'white' : 'var(--color-text-primary)',
              backgroundColor: activeTab === 'dashboard' ? 'var(--color-accent)' : 'transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            <LayoutDashboard size={18} /> Panel Özetleri
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-sm)',
              width: '100%',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: activeTab === 'orders' ? 'white' : 'var(--color-text-primary)',
              backgroundColor: activeTab === 'orders' ? 'var(--color-accent)' : 'transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            <ClipboardList size={18} /> Sipariş Yönetimi
            {totalOrders > 0 && (
              <span style={{ marginLeft: 'auto', backgroundColor: activeTab === 'orders' ? 'rgba(255,255,255,0.3)' : 'var(--color-border)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem' }}>
                {totalOrders}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('products')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-sm)',
              width: '100%',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: activeTab === 'products' ? 'white' : 'var(--color-text-primary)',
              backgroundColor: activeTab === 'products' ? 'var(--color-accent)' : 'transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            <ShoppingBag size={18} /> Ürün Yönetimi
          </button>

          <button
            onClick={() => setActiveTab('add-product')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-sm)',
              width: '100%',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: activeTab === 'add-product' ? 'white' : 'var(--color-text-primary)',
              backgroundColor: activeTab === 'add-product' ? 'var(--color-accent)' : 'transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            <Plus size={18} /> Yeni Ürün Ekle
          </button>

          <button
            onClick={() => setActiveTab('users')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-sm)',
              width: '100%',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: activeTab === 'users' ? 'white' : 'var(--color-text-primary)',
              backgroundColor: activeTab === 'users' ? 'var(--color-accent)' : 'transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            <Users size={18} /> Müşteri Listesi
          </button>
        </aside>

        {/* Sağ Kolon: Aktif Tab İçeriği */}
        <main
          style={{
            flexGrow: 1,
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--border-radius-md)',
            padding: '40px',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {loading && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-text-secondary)' }}>
              Veriler yükleniyor...
            </div>
          )}

          {!loading && activeTab === 'dashboard' && (
            /* SEKME 1: DASHBOARD */
            <div className="fade-in">
              <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Yönetim Paneli Özetleri</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
                {/* Gelir Kartı */}
                <div style={{ padding: '24px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent)', marginBottom: '12px' }}>
                    <Coins size={24} />
                    <TrendingUp size={16} />
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>Toplam Gelir</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>₺{totalRevenue.toLocaleString('tr-TR')}</div>
                </div>

                {/* Sipariş Kartı */}
                <div style={{ padding: '24px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6B8E23', marginBottom: '12px' }}>
                    <ClipboardList size={24} />
                    <CheckCircle size={16} />
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>Toplam Sipariş</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{totalOrders}</div>
                </div>

                {/* Ürün Kartı */}
                <div style={{ padding: '24px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FF7F50', marginBottom: '12px' }}>
                    <ShoppingBag size={24} />
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>Ürün Sayısı</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{totalProducts}</div>
                </div>

                {/* Müşteri Kartı */}
                <div style={{ padding: '24px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4682B4', marginBottom: '12px' }}>
                    <Users size={24} />
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>Kayıtlı Müşteri</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{totalUsers}</div>
                </div>
              </div>

              {/* Son Gelen Siparişler Önizleme */}
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '20px' }}>Son Siparişler</h3>
                {orders.length === 0 ? (
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Henüz sipariş kaydı bulunmamaktadır.</p>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', color: 'var(--color-text-secondary)' }}>
                          <th style={{ padding: '12px' }}>Tarih</th>
                          <th style={{ padding: '12px' }}>Müşteri</th>
                          <th style={{ padding: '12px' }}>Tutar</th>
                          <th style={{ padding: '12px' }}>Durum</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: '12px' }}>{new Date(order.created_at).toLocaleDateString('tr-TR')}</td>
                            <td style={{ padding: '12px' }}>{order.shipping_address?.firstName} {order.shipping_address?.lastName}</td>
                            <td style={{ padding: '12px', fontWeight: 700 }}>₺{order.total_amount.toLocaleString('tr-TR')}</td>
                            <td style={{ padding: '12px' }}>
                              <span style={{
                                padding: '4px 10px',
                                borderRadius: '12px',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                backgroundColor: order.status === 'Tamamlandı' ? '#E6F4EA' : '#FEF3C7',
                                color: order.status === 'Tamamlandı' ? '#137333' : '#B25E00'
                              }}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {!loading && activeTab === 'orders' && (
            /* SEKME 2: SİPARİŞ YÖNETİMİ */
            <div className="fade-in">
              <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Sipariş Yönetimi</h2>
              
              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-text-secondary)' }}>Sipariş bulunmuyor.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {orders.map((order) => (
                    <div key={order.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--border-radius-md)', padding: '24px', backgroundColor: 'var(--color-bg-secondary)' }}>
                      {/* Üst Kısım */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px', marginBottom: '16px' }}>
                        <div>
                          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Tarih: {new Date(order.created_at).toLocaleDateString('tr-TR')}</span>
                          <h4 style={{ fontSize: '1.1rem', margin: '4px 0 0' }}>Alıcı: {order.shipping_address?.firstName} {order.shipping_address?.lastName}</h4>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginRight: '10px' }}>Sipariş Durumu:</span>
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                            style={{
                              padding: '6px 12px',
                              borderRadius: '4px',
                              border: '1px solid var(--color-border)',
                              fontSize: '0.85rem',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            <option value="Sipariş Alındı">Sipariş Alındı</option>
                            <option value="Hazırlanıyor">Hazırlanıyor</option>
                            <option value="Kargoya Verildi">Kargoya Verildi</option>
                            <option value="Tamamlandı">Tamamlandı</option>
                          </select>
                        </div>
                      </div>

                      {/* Orta Kısım: Ürünler */}
                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>Sepet İçeriği</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                          {order.items?.map((item, idx) => (
                            <div key={idx} style={{ backgroundColor: 'var(--color-white)', border: '1px solid var(--color-border)', borderRadius: '4px', padding: '8px 16px', fontSize: '0.85rem' }}>
                              <strong>{item.name}</strong> - {item.size} / {item.color} | Adet: {item.quantity} | ₺{item.price}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Alt Kısım: Adres ve Tutar */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '0.85rem' }}>
                        <div>
                          <span style={{ fontWeight: 700, color: 'var(--color-text-secondary)' }}>Teslimat Adresi:</span>
                          <p style={{ margin: '4px 0 0', color: 'var(--color-text-secondary)' }}>{order.shipping_address?.address}, {order.shipping_address?.city} | Tel: {order.shipping_address?.phone}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ color: 'var(--color-text-secondary)' }}>Toplam Tutar:</span>
                          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>₺{order.total_amount.toLocaleString('tr-TR')}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {!loading && activeTab === 'products' && (
            /* SEKME 3: ÜRÜN LİSTESİ */
            <div className="fade-in">
              <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Kayıtlı Ürünler ({productList.length})</h2>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', color: 'var(--color-text-secondary)' }}>
                      <th style={{ padding: '12px' }}>Görsel</th>
                      <th style={{ padding: '12px' }}>Ürün Adı</th>
                      <th style={{ padding: '12px' }}>Kategori</th>
                      <th style={{ padding: '12px' }}>Fiyat</th>
                      <th style={{ padding: '12px', textAlign: 'center' }}>İşlemler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productList.map((product) => (
                      <tr key={product.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '12px' }}>
                          <img
                            src={product.image}
                            alt={product.name}
                            style={{ width: '40px', height: '55px', objectFit: 'cover', borderRadius: '4px', backgroundColor: 'var(--color-bg-secondary)' }}
                          />
                        </td>
                        <td style={{ padding: '12px', fontWeight: 600 }}>{product.name}</td>
                        <td style={{ padding: '12px', textTransform: 'capitalize' }}>{product.category}</td>
                        <td style={{ padding: '12px', fontWeight: 700 }}>₺{product.price.toLocaleString('tr-TR')}</td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            style={{ color: '#E25C5C', padding: '6px', borderRadius: '4px', cursor: 'pointer', border: 'none', background: 'transparent' }}
                            title="Ürünü Sil"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!loading && activeTab === 'add-product' && (
            /* SEKME 4: YENİ ÜRÜN EKLEME */
            <div className="fade-in" style={{ maxWidth: '600px' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Yeni Ürün Ekle</h2>
              
              <form onSubmit={handleAddProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div className="form-group">
                  <label className="form-label">Ürün Adı</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label className="form-label">Kategori</label>
                    <select
                      className="form-input"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="elbise">Elbise</option>
                      <option value="ust-giyim">Üst Giyim</option>
                      <option value="dis-giyim">Dış Giyim</option>
                      <option value="triko">Triko & Örme</option>
                      <option value="pantolon">Pantolon</option>
                      <option value="aksesuar">Aksesuar</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Ürün Görseli</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        id="admin-image-upload"
                      />
                      <label
                        htmlFor="admin-image-upload"
                        style={{
                          display: 'inline-block',
                          textAlign: 'center',
                          padding: '10px 15px',
                          backgroundColor: 'var(--color-bg-secondary)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--border-radius-sm)',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          transition: 'all 0.2s'
                        }}
                      >
                        {uploadingImage ? 'Görsel Yükleniyor...' : 'Cihazdan Görsel Seç / Yükle 📸'}
                      </label>
                      
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Veya görsel web URL'si yapıştırın..."
                        value={newProduct.image}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                      />

                      {uploadError && (
                        <p style={{ color: '#E25C5C', fontSize: '0.75rem', margin: '4px 0 0' }}>{uploadError}</p>
                      )}

                      {newProduct.image && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
                          <img
                            src={newProduct.image}
                            alt="Önizleme"
                            style={{
                              width: '50px',
                              height: '50px',
                              objectFit: 'cover',
                              borderRadius: 'var(--border-radius-sm)',
                              border: '1px solid var(--color-border)'
                            }}
                          />
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '250px' }}>
                            Yüklendi: {newProduct.image}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label className="form-label">Satış Fiyatı (₺)</label>
                    <input
                      type="number"
                      required
                      className="form-input"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Orijinal Fiyat (₺ - İndirim için)</label>
                    <input
                      type="number"
                      placeholder="İsteğe bağlı"
                      className="form-input"
                      value={newProduct.originalPrice}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, originalPrice: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Kısa Açıklama</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Detaylı Ürün Açıklaması</label>
                  <textarea
                    rows="3"
                    className="form-input"
                    style={{ resize: 'none', fontFamily: 'inherit' }}
                    value={newProduct.details}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, details: e.target.value }))}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: 'var(--color-accent)',
                    color: 'white',
                    height: '46px',
                    borderRadius: 'var(--border-radius-sm)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginTop: '10px'
                  }}
                >
                  Ürünü Kaydet ve Yayınla
                </button>
              </form>
            </div>
          )}

          {!loading && activeTab === 'users' && (
            /* SEKME 5: MÜŞTERİ LİSTESİ */
            <div className="fade-in">
              <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Kayıtlı Müşteriler ({totalUsers})</h2>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', color: 'var(--color-text-secondary)' }}>
                      <th style={{ padding: '12px' }}>Adı Soyadı</th>
                      <th style={{ padding: '12px' }}>E-Posta</th>
                      <th style={{ padding: '12px' }}>Telefon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profiles.length === 0 ? (
                      <tr>
                        <td style={{ padding: '12px' }}>Demo Kullanıcı (Yönetici)</td>
                        <td style={{ padding: '12px' }}>admin@librestore.com</td>
                        <td style={{ padding: '12px' }}>-</td>
                      </tr>
                    ) : (
                      profiles.map((profile) => (
                        <tr key={profile.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                          <td style={{ padding: '12px', fontWeight: 600 }}>{profile.first_name} {profile.last_name}</td>
                          <td style={{ padding: '12px' }}>{profile.email || '-'}</td>
                          <td style={{ padding: '12px' }}>{profile.phone || '-'}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
