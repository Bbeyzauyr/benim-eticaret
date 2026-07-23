import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  
  // Form durumları
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (activeTab === 'login') {
        const { data, error: authErr } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (authErr) throw authErr;
        
        onAuthSuccess(data.user);
        onClose();
      } else {
        // Üye Ol
        const { data, error: authErr } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              first_name: firstName,
              last_name: lastName,
              phone: phone
            }
          }
        });
        if (authErr) throw authErr;

        // Gerçek Supabase'de profile kaydı tetiklemek için tetikleyici
        if (!supabase.isMock) {
          const { error: profileErr } = await supabase.from('profiles').insert({
            id: data.user.id,
            first_name: firstName,
            last_name: lastName,
            phone: phone
          });
          if (profileErr) console.error('Profil kaydedilirken hata oluştu:', profileErr);
        }

        setSuccessMsg('Kaydınız başarıyla oluşturuldu! Giriş yapılıyor...');
        setTimeout(() => {
          onAuthSuccess(data.user);
          onClose();
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'Bir hata oluştu. Lütfen bilgilerinizi kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTab = (tab) => {
    setActiveTab(tab);
    setError('');
    setSuccessMsg('');
    setPassword('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ zIndex: 300 }}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '460px',
          padding: '40px',
          borderRadius: 'var(--border-radius-lg)',
          animation: 'scaleUp 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) forwards'
        }}
      >
        <button className="modal-close-btn" onClick={onClose} style={{ top: '20px', right: '20px' }}>
          <X size={20} />
        </button>

        {/* Tab Butonları */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--color-border)',
            marginBottom: '30px',
            gap: '24px'
          }}
        >
          <button
            onClick={() => toggleTab('login')}
            style={{
              fontSize: '1.2rem',
              fontWeight: activeTab === 'login' ? 700 : 500,
              color: activeTab === 'login' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              paddingBottom: '12px',
              borderBottom: activeTab === 'login' ? '2px solid var(--color-accent)' : '2px solid transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            Giriş Yap
          </button>
          <button
            onClick={() => toggleTab('signup')}
            style={{
              fontSize: '1.2rem',
              fontWeight: activeTab === 'signup' ? 700 : 500,
              color: activeTab === 'signup' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              paddingBottom: '12px',
              borderBottom: activeTab === 'signup' ? '2px solid var(--color-accent)' : '2px solid transparent',
              transition: 'var(--transition-fast)'
            }}
          >
            Üye Ol
          </button>
        </div>

        {/* Hata veya Başarı Bildirimleri */}
        {error && (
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
            {error}
          </div>
        )}

        {successMsg && (
          <div
            style={{
              padding: '12px 16px',
              backgroundColor: '#F0FDF4',
              color: 'var(--color-success)',
              border: '1px solid #BBF7D0',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.85rem',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} /> {successMsg}
          </div>
        )}

        {/* Form Alanı */}
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {activeTab === 'signup' && (
            <>
              {/* Ad & Soyad */}
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '6px' }}>Adı</label>
                  <div style={{ position: 'relative' }}>
                    <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                    <input
                      type="text"
                      required
                      className="form-input"
                      style={{ paddingLeft: '40px', width: '100%', fontSize: '0.9rem' }}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '6px' }}>Soyadı</label>
                  <div style={{ position: 'relative' }}>
                    <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                    <input
                      type="text"
                      required
                      className="form-input"
                      style={{ paddingLeft: '40px', width: '100%', fontSize: '0.9rem' }}
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Telefon */}
              <div>
                <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '6px' }}>Telefon</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                  <input
                    type="tel"
                    required
                    placeholder="05XX XXX XX XX"
                    className="form-input"
                    style={{ paddingLeft: '40px', width: '100%', fontSize: '0.9rem' }}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {/* E-Posta */}
          <div>
            <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '6px' }}>E-Posta</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
              <input
                type="email"
                required
                placeholder="ornek@mail.com"
                className="form-input"
                style={{ paddingLeft: '40px', width: '100%', fontSize: '0.9rem' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Şifre */}
          <div>
            <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '6px' }}>Şifre</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                className="form-input"
                style={{ paddingLeft: '40px', paddingRight: '40px', width: '100%', fontSize: '0.9rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Gönderme Butonu */}
          <button
            type="submit"
            disabled={loading}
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
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.8 : 1,
              transition: 'var(--transition-fast)'
            }}
          >
            {loading ? 'Yükleniyor...' : (activeTab === 'login' ? 'Giriş Yap' : 'Kayıt Ol')}
          </button>
        </form>
      </div>
    </div>
  );
}
