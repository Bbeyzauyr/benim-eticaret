import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { promoCodes } from '../data/products';

const SHIPPING_LIMIT = 2000;
const SHIPPING_COST = 49;

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  appliedPromo,
  onApplyPromo
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  // Hesaplamalar
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isShippingFree = subtotal >= SHIPPING_LIMIT;
  const remainingForFreeShipping = SHIPPING_LIMIT - subtotal;
  const shippingPercent = Math.min((subtotal / SHIPPING_LIMIT) * 100, 100);

  // İndirim Kodu Hesaplama
  let discountAmount = 0;
  let promoRate = 0;
  if (appliedPromo && promoCodes[appliedPromo]) {
    promoRate = promoCodes[appliedPromo];
    discountAmount = subtotal * promoRate;
  }

  const shippingPrice = subtotal === 0 ? 0 : (isShippingFree ? 0 : SHIPPING_COST);
  const total = subtotal - discountAmount + shippingPrice;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const cleanCode = promoInput.trim().toUpperCase();
    if (promoCodes[cleanCode]) {
      onApplyPromo(cleanCode);
      setPromoError('');
    } else {
      setPromoError('Geçersiz indirim kodu.');
    }
  };

  return (
    <div className="cart-drawer-backdrop" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Başlık */}
        <div className="cart-drawer-header">
          <h3 className="cart-drawer-title">Alışveriş Sepetim</h3>
          <button className="close-drawer-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Ücretsiz Kargo Barem Göstergesi */}
        {subtotal > 0 && (
          <div className="shipping-progress-container">
            <p className="shipping-progress-text">
              {isShippingFree ? (
                <>Tebrikler! <span>Kargonuz ücretsiz.</span></>
              ) : (
                <>Kargonun ücretsiz olmasına <span>₺{remainingForFreeShipping.toLocaleString('tr-TR')}</span> kaldı.</>
              )}
            </p>
            <div className="shipping-progress-bar-bg">
              <div
                className="shipping-progress-bar-fill"
                style={{ width: `${shippingPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Sepet Ürünleri */}
        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="cart-empty-text">Sepetiniz şu anda boş.</p>
              <button
                onClick={onClose}
                style={{
                  marginTop: '10px',
                  backgroundColor: 'var(--color-text-primary)',
                  color: 'var(--color-bg-primary)',
                  padding: '10px 24px',
                  borderRadius: 'var(--border-radius-sm)',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}
              >
                Alışverişe Başla
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <div className="cart-item-meta">
                    <span>Beden: {item.size}</span>
                    <span>Renk: {item.color}</span>
                  </div>

                  <div className="cart-item-qty-row">
                    {/* Miktar Seçici */}
                    <div className="qty-picker" style={{ scale: '0.9', originX: '0' }}>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.id, item.size, item.color, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.id, item.size, item.color, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    {/* Fiyat ve Silme */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span className="cart-item-price">₺{(item.price * item.quantity).toLocaleString('tr-TR')}</span>
                      <button
                        className="cart-item-remove-btn"
                        onClick={() => onRemoveItem(item.id, item.size, item.color)}
                        title="Ürünü Sil"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sepet Özeti Alt Alanı */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            {/* Kupon Alanı */}
            <form className="promo-code-row" onSubmit={handlePromoSubmit}>
              <input
                type="text"
                placeholder="İNDİRİM KODU (Örn: LIBRE10)"
                className="promo-input"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              <button type="submit" className="promo-apply-btn">Uygula</button>
            </form>
            {promoError && <p style={{ color: '#E25C5C', fontSize: '0.8rem', marginTop: '-15px', marginBottom: '15px' }}>{promoError}</p>}
            {appliedPromo && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--color-bg-secondary)', padding: '6px 12px', borderRadius: '4px', marginBottom: '15px', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>Kupon Uygulandı: {appliedPromo} (-%{promoRate * 100})</span>
                <button type="button" onClick={() => onApplyPromo('')} style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center' }}><X size={14} /></button>
              </div>
            )}

            {/* Fiyat Detayları */}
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

            <div className="cart-summary-line total">
              <span>Toplam</span>
              <span>₺{total.toLocaleString('tr-TR')}</span>
            </div>

            <button className="checkout-btn" onClick={onCheckout}>
              Ödemeye Geç <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
