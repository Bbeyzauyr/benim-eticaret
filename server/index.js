const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// --- PayTR Yapılandırması ---
// Müşteriye teslim edildiğinde gerçek API anahtarlarını girmesi gerekecek.
const merchant_id = process.env.PAYTR_MERCHANT_ID || 'sizin_merchant_id';
const merchant_key = process.env.PAYTR_MERCHANT_KEY || 'sizin_merchant_key';
const merchant_salt = process.env.PAYTR_MERCHANT_SALT || 'sizin_merchant_salt';

// SUNUM VE TESTLER İÇİN DEMO MODU
// Varsayılan olarak aktiftir. Canlıya geçerken ortam değişkenlerinden IS_DEMO_MODE=false yapılmalıdır.
const IS_DEMO_MODE = process.env.IS_DEMO_MODE !== 'false';

app.post('/api/pay', (req, res) => {
    // React'ten gelen (Checkout.jsx) aynı payload'ı okuyoruz
    const { paymentCard, buyer, price } = req.body;

    // Hata ayıklama / Sunum sırasında gelen veriyi konsola yaz
    console.log("💳 PayTR - Ödeme Talebi Alındı! Tutar:", price);
    
    // DEMO MODU DEVREDEYSE (Gerçek PayTR API'sine gitmeden başarılı simülasyonu yap)
    if (IS_DEMO_MODE) {
        setTimeout(() => {
            if (paymentCard.cardNumber === "4900000000000000" || paymentCard.cardNumber.startsWith("4")) {
                console.log("✅ PayTR Demo Ödeme Başarılı!");
                return res.status(200).json({ status: 'success', paymentId: 'PAYTR_' + Math.floor(Math.random() * 1000000) });
            } else {
                console.log("❌ PayTR Demo Ödeme Reddedildi!");
                return res.status(400).json({ status: 'failure', errorMessage: 'PayTR Reddi: Kart numarası geçersiz veya bloke.' });
            }
        }, 1500); // 1.5 saniye banka gecikmesi animasyonu
        return;
    }

    // --- GERÇEK PAYTR DIREKT API ENTEGRASYONU (Demo modu kapatıldığında burası çalışır) ---
    // (PayTR API'si doğrudan kart verisini özel bir hash HMAC-SHA256 ile bekler)
    
    const user_ip = buyer.ip || '85.34.78.112';
    const merchant_oid = 'LBR' + new Date().getTime(); // Benzersiz sipariş no
    const email = buyer.email;
    const payment_amount = parseFloat(price) * 100; // PayTR kuruş cinsinden bekler
    
    // Hash (Güvenlik Kodu) Oluşturma
    const hashString = merchant_id + user_ip + merchant_oid + email + payment_amount + paymentCard.cardNumber + merchant_salt;
    const paytr_token = crypto.createHmac('sha256', merchant_key).update(hashString).digest('base64');
    
    console.log("PayTR Hash Token Oluşturuldu:", paytr_token);
    console.log("NOT: Demo modu kapalı, gerçek PayTR API'sine gitmiyor çünkü üretimde aktif edilecek.");

    // Eğer Canlı API bağlantısı kursaydık burada fetch('https://www.paytr.com/odeme/direkt-api') çalışacaktı.
    res.status(500).json({ status: 'error', errorMessage: 'Canlı PayTR API Anahtarları Bekleniyor.' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`🚀 PayTR Backend Sunucusu Çalışıyor: port ${PORT}`);
});
