import React, { useState, useEffect } from 'react';
import { ArrowLeft, CreditCard, ShieldCheck, CheckCircle } from 'lucide-react';
import { promoCodes } from '../data/products';

const SHIPPING_LIMIT = 2000;
const SHIPPING_COST = 49;

export default function Checkout({ cartItems, appliedPromo, user, onOrderComplete, onBackToShop }) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });

  useEffect(() => {
    if (user) {
      setShippingForm((prev) => ({
        ...prev,
        firstName: user.user_metadata?.first_name || '',
        lastName: user.user_metadata?.last_name || '',
        email: user.email || '',
        phone: user.user_metadata?.phone || ''
      }));
    }
  }, [user]);

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });
  const [orderNumber, setOrderNumber] = useState('');

  // Hesaplamalar
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isShippingFree = subtotal >= SHIPPING_LIMIT;
  let discountAmount = 0;
  if (appliedPromo && promoCodes[appliedPromo]) {
    discountAmount = subtotal * promoCodes[appliedPromo];
  }
  const shippingPrice = subtotal === 0 ? 0 : (isShippingFree ? 0 : SHIPPING_COST);
  const total = subtotal - discountAmount + shippingPrice;

  // Shipping Form Değişikliği
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingForm((prev) => ({ ...prev, [name]: value }));
  };

  // Payment Form Değişikliği ve Biçimlendirme
  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    if (name === 'cardNumber') {
      // Sadece sayıları al, 16 karakterle sınırla ve her 4 hanede bir boşluk ekle
      const digitsOnly = value.replace(/\D/g, '').substring(0, 16);
      const formatted = digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ');
      setPaymentForm((prev) => ({ ...prev, cardNumber: formatted }));
    } else if (name === 'expiry') {
      // MM/YY biçimi
      const digitsOnly = value.replace(/\D/g, '').substring(0, 4);
      let formatted = digitsOnly;
      if (digitsOnly.length > 2) {
        formatted = `${digitsOnly.substring(0, 2)}/${digitsOnly.substring(2, 4)}`;
      }
      setPaymentForm((prev) => ({ ...prev, expiry: formatted }));
    } else if (name === 'cvv') {
      const digitsOnly = value.replace(/\D/g, '').substring(0, 3);
      setPaymentForm((prev) => ({ ...prev, cvv: digitsOnly }));
    } else {
      setPaymentForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Kargo formu doğrulama
  const isShippingValid = () => {
    const { firstName, lastName, email, phone, address, city, postalCode } = shippingForm;
    return firstName && lastName && email && phone && address && city && postalCode;
  };

  // Kart formu doğrulama
  const isPaymentValid = () => {
    const { cardNumber, cardName, expiry, cvv } = paymentForm;
    return cardNumber.replace(/\s/g, '').length === 16 && cardName && expiry.length === 5 && cvv.length === 3;
  };

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // Gerçek Iyzico API (Backend) Entegrasyonu
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!isPaymentValid()) return;
    setPaymentError('');
    setIsProcessing(true);

    try {
        const payload = {
            price: total.toString(),
            paymentCard: {
                cardHolderName: paymentForm.cardName,
                cardNumber: paymentForm.cardNumber.replace(/\s+/g, ''),
                expireMonth: paymentForm.expiry.split('/')[0],
                expireYear: '20' + paymentForm.expiry.split('/')[1],
                cvc: paymentForm.cvv,
                registerCard: '0'
            },
            buyer: {
                id: user?.id || 'GUEST',
                name: shippingForm.firstName,
                surname: shippingForm.lastName,
                email: shippingForm.email,
                identityNumber: '11111111111',
                registrationAddress: shippingForm.address,
                ip: '85.34.78.112',
                city: shippingForm.city,
                country: 'Turkey'
            },
            shippingAddress: {
                contactName: shippingForm.firstName + ' ' + shippingForm.lastName,
                city: shippingForm.city,
                country: 'Turkey',
                address: shippingForm.address
            },
            billingAddress: {
                contactName: shippingForm.firstName + ' ' + shippingForm.lastName,
                city: shippingForm.city,
                country: 'Turkey',
                address: shippingForm.address
            },
            basketItems: cartItems.map(i => ({
                id: i.id,
                name: i.name,
                category1: i.category,
                itemType: 'PHYSICAL',
                price: (i.price * i.quantity).toString()
            }))
        };

        const apiBaseUrl = import.meta.env.VITE_API_URL || 'https://benim-eticaret.onrender.com';
        const response = await fetch(`${apiBaseUrl}/api/pay`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (data.status === 'success') {
             // Sipariş başarılı, Supabase'e onaylı olarak aktar (App.jsx dinliyor)
             const randomNum = Math.floor(100000 + Math.random() * 900000);
             const orderNo = `LBR-${randomNum}-2026`;
             setOrderNumber(orderNo);
             setStep(3); // Success Screen
             onOrderComplete(shippingForm, { total, orderNo });
        } else {
             setPaymentError(data.errorMessage || "Ödeme reddedildi. Bakiye yetersiz veya kart bilgileri hatalı.");
        }
    } catch (error) {
        setPaymentError("Ödeme sunucusuna ulaşılamıyor (Backend kapalı olabilir).");
    } finally {
        setIsProcessing(false);
    }
  };

  if (step === 3) {
    return (
      <div className="container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="success-screen fade-in">
          <div className="success-icon-circle">
            <CheckCircle size={40} />
          </div>
          <h2 className="success-title">Siparişiniz Alındı!</h2>
          <p className="success-text">
            Sayın <strong>{shippingForm.firstName} {shippingForm.lastName}</strong>, siparişiniz başarıyla oluşturuldu. Sipariş takip bilgileriniz <strong>{shippingForm.email}</strong> adresinize gönderilecektir.
          </p>
          <div className="order-number">
            Sipariş Kodu: {orderNumber}
          </div>
          <button
            onClick={onBackToShop}
            style={{
              marginTop: '20px',
              backgroundColor: 'var(--color-text-primary)',
              color: 'var(--color-bg-primary)',
              padding: '14px 36px',
              borderRadius: 'var(--border-radius-sm)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Alışverişe Devam Et
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-container">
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
        <ArrowLeft size={16} /> Alışverişe Geri Dön
      </button>

      <div className="checkout-grid">
        {/* Sol Kolon: Giriş Alanları */}
        <div className="checkout-card">
          <div className="checkout-steps-nav">
            <span className={`checkout-step-tab ${step === 1 ? 'active' : ''}`}>
              1. Teslimat Adresi
            </span>
            <span className={`checkout-step-tab ${step === 2 ? 'active' : ''}`}>
              2. Ödeme Yöntemi
            </span>
          </div>

          {step === 1 ? (
            /* ADIM 1: Teslimat Adresi Formu */
            <form onSubmit={(e) => { e.preventDefault(); if (isShippingValid()) setStep(2); }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>Teslimat Bilgileri</h3>
              
              <div className="form-group-row">
                <div className="form-group">
                  <label className="form-label">Adı</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    className="form-input"
                    value={shippingForm.firstName}
                    onChange={handleShippingChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Soyadı</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    className="form-input"
                    value={shippingForm.lastName}
                    onChange={handleShippingChange}
                  />
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label className="form-label">E-Posta Adresi</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="form-input"
                    value={shippingForm.email}
                    onChange={handleShippingChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Telefon</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="05XX XXX XX XX"
                    className="form-input"
                    value={shippingForm.phone}
                    onChange={handleShippingChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Açık Adres</label>
                <textarea
                  name="address"
                  required
                  rows="3"
                  className="form-input"
                  style={{ resize: 'none', fontFamily: 'inherit' }}
                  value={shippingForm.address}
                  onChange={handleShippingChange}
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label className="form-label">Şehir</label>
                  <input
                    type="text"
                    name="city"
                    required
                    className="form-input"
                    value={shippingForm.city}
                    onChange={handleShippingChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Posta Kodu</label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    className="form-input"
                    value={shippingForm.postalCode}
                    onChange={handleShippingChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!isShippingValid()}
                style={{
                  width: '100%',
                  marginTop: '20px',
                  backgroundColor: isShippingValid() ? 'var(--color-text-primary)' : 'var(--color-border)',
                  color: isShippingValid() ? 'var(--color-bg-primary)' : 'var(--color-text-secondary)',
                  height: '52px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  borderRadius: 'var(--border-radius-sm)',
                  cursor: isShippingValid() ? 'pointer' : 'not-allowed'
                }}
              >
                Ödeme Adımına Geç
              </button>
            </form>
          ) : (
            /* ADIM 2: Ödeme Formu */
            <form onSubmit={handlePlaceOrder}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>Kredi / Banka Kartı Bilgileri</h3>

              {/* Sanal Kart Görseli */}
              <div className="card-visual">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="card-visual-chip" />
                  <CreditCard size={32} opacity={0.8} />
                </div>
                <div className="card-visual-num">
                  {paymentForm.cardNumber || '•••• •••• •••• ••••'}
                </div>
                <div className="card-visual-row">
                  <div>
                    <div className="card-visual-label">Kart Sahibi</div>
                    <div className="card-visual-val">{paymentForm.cardName || 'İSİM SOYİSİM'}</div>
                  </div>
                  <div>
                    <div className="card-visual-label">S.K.T</div>
                    <div className="card-visual-val">{paymentForm.expiry || 'AA/YY'}</div>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Kart Sahibi Adı</label>
                <input
                  type="text"
                  name="cardName"
                  required
                  placeholder="Kartın üzerindeki isim"
                  className="form-input"
                  value={paymentForm.cardName}
                  onChange={handlePaymentChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Kart Numarası</label>
                <input
                  type="text"
                  name="cardNumber"
                  required
                  placeholder="0000 0000 0000 0000"
                  className="form-input"
                  value={paymentForm.cardNumber}
                  onChange={handlePaymentChange}
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label className="form-label">Son Kullanma Tarihi</label>
                  <input
                    type="text"
                    name="expiry"
                    required
                    placeholder="AA/YY"
                    className="form-input"
                    value={paymentForm.expiry}
                    onChange={handlePaymentChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">CVC / CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    required
                    placeholder="***"
                    className="form-input"
                    value={paymentForm.cvv}
                    onChange={handlePaymentChange}
                  />
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: 'var(--color-bg-primary)',
                  padding: '16px',
                  borderRadius: 'var(--border-radius-sm)',
                  fontSize: '0.85rem',
                  color: 'var(--color-text-secondary)',
                  border: '1px solid var(--color-border)',
                  marginBottom: '24px'
                }}
              >
                <ShieldCheck size={28} style={{ color: 'var(--color-success)' }} />
                <span>Kart bilgileriniz 256-bit SSL sertifikası ile şifrelenerek korunur. Altyapımızda kart bilginiz saklanmaz.</span>
              </div>

              {paymentError && (
                  <div style={{
                      backgroundColor: '#FFF5F5',
                      color: '#C53030',
                      border: '1px solid #FEB2B2',
                      padding: '12px',
                      borderRadius: '4px',
                      marginBottom: '16px',
                      fontSize: '0.85rem'
                  }}>
                      <strong>Hata:</strong> {paymentError}
                  </div>
              )}

              <div style={{ display: 'flex', gap: '16px' }}>
                <button
                  type="button"
                  className="form-input"
                  style={{ flexGrow: 1, fontWeight: 600, textAlign: 'center', cursor: 'pointer' }}
                  onClick={() => setStep(1)}
                  disabled={isProcessing}
                >
                  Geri Dön
                </button>
                <button
                  type="submit"
                  disabled={!isPaymentValid() || isProcessing}
                  style={{
                    flexGrow: 2,
                    backgroundColor: (isPaymentValid() && !isProcessing) ? 'var(--color-accent)' : 'var(--color-border)',
                    color: (isPaymentValid() && !isProcessing) ? 'white' : 'var(--color-text-secondary)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    borderRadius: 'var(--border-radius-sm)',
                    cursor: (isPaymentValid() && !isProcessing) ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {isProcessing ? 'Ödeme İşleniyor...' : `Siparişi Tamamla (₺${total.toLocaleString('tr-TR')})`}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sağ Kolon: Sipariş Özeti */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div
            className="checkout-card"
            style={{
              padding: '30px',
              backgroundColor: 'var(--color-bg-primary)',
              borderColor: 'var(--color-border)'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', borderBottom: '1px solid var(--color-border)', paddingBottom: '10px' }}>Sipariş Özeti</h3>
            
            {/* Ürünler Listesi */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: 'flex', gap: '12px' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '50px', height: '70px', objectFit: 'cover', borderRadius: '4px', backgroundColor: 'var(--color-bg-secondary)' }}
                  />
                  <div style={{ flexGrow: 1, fontSize: '0.85rem' }}>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>Beden: {item.size} | Adet: {item.quantity}</div>
                    <div style={{ fontWeight: 700, marginTop: '4px' }}>₺{(item.price * item.quantity).toLocaleString('tr-TR')}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Fiyatlar */}
            <div className="cart-summary-line">
              <span>Ara Toplam</span>
              <span>₺{subtotal.toLocaleString('tr-TR')}</span>
            </div>
            {discountAmount > 0 && (
              <div className="cart-summary-line" style={{ color: 'var(--color-success)' }}>
                <span>Kupon İndirimi</span>
                <span>-₺{discountAmount.toLocaleString('tr-TR')}</span>
              </div>
            )}
            <div className="cart-summary-line">
              <span>Kargo</span>
              <span>{shippingPrice === 0 ? 'Ücretsiz' : `₺${shippingPrice.toLocaleString('tr-TR')}`}</span>
            </div>
            <div className="cart-summary-line total" style={{ marginBottom: 0, paddingBottom: 0 }}>
              <span>Ödenecek Tutar</span>
              <span>₺{total.toLocaleString('tr-TR')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
