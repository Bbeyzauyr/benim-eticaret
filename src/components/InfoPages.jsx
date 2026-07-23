import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowLeft, ChevronDown, ChevronUp, Shield, Truck, HelpCircle } from 'lucide-react';

export default function InfoPages({ view, setView }) {
  const [openFaq, setOpenFaq] = useState({});
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleFaq = (index) => {
    setOpenFaq(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFormSubmitted(true);
      setContactForm({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }
  };

  return (
    <div className="container fade-in" style={{ padding: '60px 0 100px' }}>
      {/* Geri Dön Butonu */}
      <button
        onClick={() => setView('home')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--color-text-secondary)',
          fontSize: '0.9rem',
          marginBottom: '30px',
          fontWeight: 600,
          background: 'none',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        <ArrowLeft size={16} /> Anasayfaya Geri Dön
      </button>

      {/* --- SIKÇA SORULAN SORULAR --- */}
      {view === 'faq' && (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <HelpCircle size={48} strokeWidth={1} style={{ color: 'var(--color-accent)', marginBottom: '15px' }} />
            <h1 className="section-title" style={{ margin: 0 }}>Sıkça Sorulan Sorular</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '10px' }}>Alışveriş deneyiminizle ilgili merak ettiğiniz tüm soruların cevapları.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              {
                q: "Nasıl sipariş verebilirim?",
                a: "Beğendiğiniz ürünleri bedeninizi seçerek sepetinize ekleyebilir, ardından sepet sayfasındaki 'Satın Al' butonuna tıklayarak teslimat ve ödeme bilgilerinizi girip siparişinizi tamamlayabilirsiniz."
              },
              {
                q: "Kargo ücreti ne kadar ve ne zaman ulaşır?",
                a: "₺2.000 ve üzeri alışverişlerinizde kargo ücretsizdir. Bu tutarın altındaki siparişleriniz için standart kargo ücreti ₺79.90'dir. Siparişleriniz 24-48 saat içerisinde kargoya teslim edilmekte olup, ortalama 2-4 iş günü içerisinde size ulaşmaktadır."
              },
              {
                q: "Aldığım ürünü nasıl iade edebilirim?",
                a: "Ürünü teslim aldığınız tarihten itibaren 14 gün içerisinde iade edebilirsiniz. İade edilecek ürünün kullanılmamış, etiketlerinin koparılmamış ve satılabilirlik özelliğini yitirmemiş olması gerekmektedir. İade işlemini üye panelinizden ya da müşteri hizmetlerimizle iletişime geçerek başlatabilirsiniz."
              },
              {
                q: "Ödeme seçenekleriniz nelerdir?",
                a: "Web sitemiz üzerinden tüm banka ve kredi kartları ile PayTR güvencesiyle 3D Secure korumalı olarak ödeme yapabilirsiniz. Kartınıza özel taksit seçenekleri ödeme adımında sunulmaktadır."
              },
              {
                q: "Hangi beden bana uygun?",
                a: "Ürün detay sayfalarında bulunan beden tablosunu inceleyerek kendi ölçülerinize en uygun bedeni bulabilirsiniz. Ayrıca genel olarak standart kalıplar kullandığımız için kendi bedeninizi tercih edebilirsiniz."
              }
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--border-radius-md)',
                  backgroundColor: 'var(--color-bg-secondary)',
                  overflow: 'hidden',
                  transition: 'var(--transition-fast)'
                }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontWeight: 600,
                    textAlign: 'left',
                    color: 'var(--color-text-primary)',
                    fontSize: '1rem'
                  }}
                >
                  <span>{item.q}</span>
                  {openFaq[index] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {openFaq[index] && (
                  <div
                    style={{
                      padding: '0 24px 20px',
                      color: 'var(--color-text-secondary)',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      borderTop: '1px solid var(--color-border)',
                      paddingTop: '15px'
                    }}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- KARGO, TESLİMAT & İADE --- */}
      {view === 'shipping-returns' && (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <Truck size={48} strokeWidth={1} style={{ color: 'var(--color-accent)', marginBottom: '15px' }} />
            <h1 className="section-title" style={{ margin: 0 }}>Kargo, Teslimat & İade</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '10px' }}>Kargo gönderim süreçleri ve kolay iade politikamız hakkında detaylı bilgiler.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
            {/* Kargo ve Teslimat */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                padding: '40px',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid var(--color-border)'
              }}
            >
              <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Truck size={24} style={{ color: 'var(--color-accent)' }} /> Kargo & Teslimat
              </h2>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--color-text-secondary)' }}>
                <li>Hafta içi saat 14:00'e kadar verilen siparişler aynı gün kargoya teslim edilir.</li>
                <li>₺2.000 ve üzerindeki tüm siparişlerinizde <strong>Kargo Ücretsizdir</strong>.</li>
                <li>Anlaşmalı kargo firmamız Yurtiçi Kargo'dur.</li>
                <li>Siparişiniz kargoya verildiğinde SMS ve E-posta yoluyla kargo takip linki iletilir.</li>
                <li>Teslimat süresi Türkiye'nin her yerine ortalama 2-4 iş günüdür.</li>
              </ul>
            </div>

            {/* İade ve Değişim */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                padding: '40px',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid var(--color-border)'
              }}
            >
              <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Shield size={24} style={{ color: 'var(--color-accent)' }} /> İade & Değişim
              </h2>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--color-text-secondary)' }}>
                <li>Teslim aldığınız tarihten itibaren <strong>14 gün</strong> içerisinde iade hakkınız mevcuttur.</li>
                <li>İade edilecek ürünün koruma etiketi sökülmemiş, kullanılmamış ve hasar görmemiş olması gerekmektedir.</li>
                <li>Anlaşmalı kargo kodumuz ile gönderilen iadelerde kargo ücreti firmamız tarafından karşılanır.</li>
                <li>İade kargonuz tarafımıza ulaştıktan sonra 3 iş günü içinde kontrol edilir ve ücret iadeniz kartınıza yapılır.</li>
                <li>Ücret iadesinin hesabınıza yansıması bankanıza bağlı olarak 1-7 iş günü sürebilir.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* --- HAKKIMIZDA & SÜRDÜRÜLEBİLİRLİK --- */}
      {view === 'about' && (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h1 className="section-title" style={{ margin: 0, fontSize: '3rem' }}>Biz Kimiz?</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '10px', fontSize: '1.1rem' }}>Librestore: Zamansız Stil ve Sürdürülebilir Premium Giyim</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', marginTop: '40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '40px', alignItems: 'center' }}>
              <img
                src="/images/hero_banner_1.png"
                alt="Librestore Stil"
                style={{ width: '100%', borderRadius: 'var(--border-radius-lg)', objectFit: 'cover', height: '400px' }}
              />
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Hikayemiz</h2>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8', marginBottom: '15px' }}>
                  Librestore, modern kadının gardırobunda zamansız, kaliteli ve asil bir dokunuş yapma tutkusuyla kuruldu. Hızlı tüketim trendlerinin aksine, yıllarca keyifle giyilebilecek kalıcı parçalar tasarlıyoruz.
                </p>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                  Koleksiyonlarımızda doğal elyaflar, keten, pamuk ve ipek kumaşlar tercih ederek hem teninize nefes aldırıyor hem de doğaya olan saygımızı koruyoruz. Zarafet, sadelik ve işçilik kalitesi tasarım felsefemizin temelini oluşturmaktadır.
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Sürdürülebilirlik Taahhüdümüz</h2>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8', marginBottom: '15px' }}>
                  Gelecek nesillere daha yaşanabilir bir dünya bırakmak için üretim süreçlerimizin tamamında çevre dostu adımlar atıyoruz. Su tüketimini minimuma indiren doğal boyama teknikleri ve %100 geri dönüştürülebilir paketleme malzemeleri kullanıyoruz.
                </p>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                  Sınırlı sayıda üretim (slow fashion) yaparak israfın önüne geçiyor ve adil ticaret (fair trade) prensipleriyle yerel üreticileri destekliyoruz. Her bir Librestore ürünü, etik üretim standartlarına uygun olarak tasarlanmaktadır.
                </p>
              </div>
              <img
                src="/images/linen_dress.png"
                alt="Doğal Koleksiyon"
                style={{ width: '100%', borderRadius: 'var(--border-radius-lg)', objectFit: 'cover', height: '400px' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* --- GİZLİLİK, KULLANIM KOŞULLARI & KVKK --- */}
      {view === 'privacy' && (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <Shield size={48} strokeWidth={1} style={{ color: 'var(--color-accent)', marginBottom: '15px' }} />
            <h1 className="section-title" style={{ margin: 0 }}>Yasal Metinler & Gizlilik</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '10px' }}>Gizlilik sözleşmesi, KVKK aydınlatma metni ve kullanım koşulları.</p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              padding: '40px',
              borderRadius: 'var(--border-radius-lg)',
              border: '1px solid var(--color-border)',
              maxHeight: '600px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '30px'
            }}
          >
            <section>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '12px', fontWeight: 600 }}>1. Gizlilik Sözleşmesi</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                Librestore olarak, kullanıcılarımızın kişisel verilerinin korunmasına büyük önem veriyoruz. Sitemize üye olurken paylaştığınız ad, soyad, e-posta ve telefon gibi bilgiler, yalnızca siparişlerinizin teslimatı, güvenli ödeme süreçleri ve onay verdiğiniz takdirde bülten gönderimleri için kullanılmaktadır. Üçüncü şahıslarla asla paylaşılmamaktadır.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '12px', fontWeight: 600 }}>2. KVKK Aydınlatma Metni</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca, veri sorumlusu sıfatıyla Librestore, kişisel verilerinizi kanunda öngörülen amaçlar doğrultusunda işlemektedir. Verileriniz, siparişlerin yönetilmesi, faturalandırılması ve yasal yükümlülüklerin yerine getirilmesi amacıyla saklanmaktadır. İstediğiniz zaman verilerinizin silinmesini talep etme hakkına sahipsiniz.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '12px', fontWeight: 600 }}>3. Kullanım Koşulları</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                Bu web sitesini kullanarak, sitemizde sunulan tüm koşulları kabul etmiş sayılırsınız. Sitede yer alan tasarımlar, görseller ve metinler Librestore'a ait olup izinsiz kopyalanması veya ticari amaçla kullanılması yasaktır. Ürün fiyatları ve stok bilgileri önceden haber verilmeksizin güncellenebilir.
              </p>
            </section>
          </div>
        </div>
      )}

      {/* --- İLETİŞİM --- */}
      {view === 'contact' && (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h1 className="section-title" style={{ margin: 0 }}>İletişim</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '10px' }}>Bize ulaşın. Sorularınız, önerileriniz ve işbirlikleri için buradayız.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '50px', marginTop: '30px' }}>
            {/* İletişim Bilgileri */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>İletişim Bilgileri</h2>
              
              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)', marginTop: '4px' }}><Mail size={20} /></div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>E-Posta</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>destek@librestore.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)', marginTop: '4px' }}><Phone size={20} /></div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>Telefon</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>+90 (212) 555 01 99</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)', marginTop: '4px' }}><MapPin size={20} /></div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>Adres</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>Teşvikiye Mah. Abdi İpekçi Cad. No:12 Nişantaşı, İstanbul</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--color-accent)', marginTop: '4px' }}><Clock size={20} /></div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>Çalışma Saatleri</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>Hafta içi: 09:00 - 18:00 / Cumartesi: 10:00 - 15:00</p>
                </div>
              </div>
            </div>

            {/* İletişim Formu */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                padding: '40px',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid var(--color-border)'
              }}
            >
              <h2 style={{ fontSize: '1.8rem', marginBottom: '25px' }}>Bize Yazın</h2>
              
              {formSubmitted ? (
                <div
                  style={{
                    backgroundColor: '#F0FDF4',
                    color: 'var(--color-success)',
                    border: '1px solid #BBF7D0',
                    padding: '20px',
                    borderRadius: 'var(--border-radius-md)',
                    textAlign: 'center',
                    fontWeight: 600
                  }}
                >
                  Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağız.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label className="form-label" style={{ fontSize: '0.8rem', marginBottom: '6px' }}>Adınız Soyadınız</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      style={{ width: '100%', padding: '12px 16px', fontSize: '0.95rem' }}
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div>
                    <label className="form-label" style={{ fontSize: '0.8rem', marginBottom: '6px' }}>E-Posta Adresiniz</label>
                    <input
                      type="email"
                      required
                      className="form-input"
                      style={{ width: '100%', padding: '12px 16px', fontSize: '0.95rem' }}
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>

                  <div>
                    <label className="form-label" style={{ fontSize: '0.8rem', marginBottom: '6px' }}>Mesajınız</label>
                    <textarea
                      required
                      rows={5}
                      className="form-input"
                      style={{ width: '100%', padding: '12px 16px', fontSize: '0.95rem', resize: 'vertical', fontFamily: 'inherit' }}
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--color-text-primary)',
                      color: 'var(--color-bg-primary)',
                      padding: '14px',
                      borderRadius: 'var(--border-radius-sm)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginTop: '10px'
                    }}
                  >
                    Gönder
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
