import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function setCanAdminMeta() {
    console.log("canbalakan@outlook.com için yönetici yetkisi veriliyor...");
    
    // Giriş yap
    const { data: loginData, error: loginErr } = await supabase.auth.signInWithPassword({
        email: 'canbalakan@outlook.com',
        password: 'balakan65123!.'
    });
    
    if (loginErr) {
        console.error("Giriş Hatası:", loginErr.message);
        return;
    }
    
    // Auth Metadata güncelle
    const { data, error } = await supabase.auth.updateUser({
        data: { role: 'admin' }
    });
    
    if (error) {
        console.error("Yetkilendirme Hatası:", error.message);
    } else {
        console.log("✅ canbalakan@outlook.com başarıyla YÖNETİCİ (Admin) yapıldı!");
        console.log("Şimdi bu hesapla yönetim paneline giriş yapabilirsiniz.");
    }
    
    // Çıkış yap
    await supabase.auth.signOut();
}

setCanAdminMeta();
