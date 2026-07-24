import React, { useState } from 'react';
import { Instagram, Facebook, Twitter, Mail, CheckCircle2 } from 'lucide-react';

export default function Footer({ setView }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleLinkClick = (e, targetView) => {
    e.preventDefault();
    if (typeof setView === 'function') {
      setView(targetView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Sütun 1: Marka & Sosyal Medya */}
          <div>
            <h3 className="logo" style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Librestore</h3>
            <p className="footer-about-text">
              Modern kadının zamansız ve kaliteli stil arayışına rehberlik eden premium giyim ve aksesuar koleksiyonları.
            </p>
            <div className="footer-socials" style={{ marginTop: '16px' }}>
              <a
                href="https://www.instagram.com/librestorecollection?igsh=eTQxNG9ydXJrY2Nk&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: 'var(--color-text-primary)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  transition: 'opacity 0.2s'
                }}
                className="instagram-follow-btn"
              >
                <Instagram size={18} />
                <span>Bizi Takip Edin</span>
              </a>
            </div>
          </div>

          {/* Sütun 2: Alışveriş */}
          <div>
            <h4 className="footer-col-title">Müşteri Hizmetleri</h4>
            <div className="footer-links-list">
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'faq')}>Sıkça Sorulan Sorular</a>
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'shipping-returns')}>Kargo & Teslimat</a>
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'shipping-returns')}>Kolay İade & Değişim</a>
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'faq')}>Sipariş Takibi</a>
            </div>
          </div>

          {/* Sütun 3: Kurumsal */}
          <div>
            <h4 className="footer-col-title">Kurumsal</h4>
            <div className="footer-links-list">
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'about')}>Hakkımızda</a>
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'about')}>Sürdürülebilirlik</a>
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'privacy')}>Gizlilik Sözleşmesi</a>
              <a href="#" className="footer-link" onClick={(e) => handleLinkClick(e, 'contact')}>İletişim</a>
            </div>
          </div>

          {/* Sütun 4: Bülten Kaydı */}
          <div>
            <h4 className="footer-col-title">Bültene Katıl</h4>
            <p className="newsletter-desc">
              Yeni koleksiyonlar, özel teklifler ve indirim kodlarından haberdar olmak için e-bültenimize abone olun.
            </p>
            
            {subscribed ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--color-success)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  padding: '10px 0'
                }}
              >
                <CheckCircle2 size={18} /> Kaydınız başarıyla oluşturuldu!
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  placeholder="E-posta adresiniz"
                  className="newsletter-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="newsletter-btn">
                  Kayıt
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Alt Satır */}
        <div className="footer-bottom">
          <p>© 2026 Librestore Women's Apparel. Tüm Hakları Saklıdır.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#" className="footer-link" style={{ fontSize: '0.8rem' }} onClick={(e) => handleLinkClick(e, 'privacy')}>Kullanım Koşulları</a>
            <a href="#" className="footer-link" style={{ fontSize: '0.8rem' }} onClick={(e) => handleLinkClick(e, 'privacy')}>KVKK Aydınlatma Metni</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
