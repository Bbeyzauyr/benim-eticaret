import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function setAdminMeta() {
    console.log("Admin yetkisi veriliyor (Metadata üzerinden)...");
    
    // Giriş yap
    const { data: loginData, error: loginErr } = await supabase.auth.signInWithPassword({
        email: 'azyebuyr.65@gmail.com',
        password: 'Yedinciev6565.'
    });
    
    if (loginErr) {
        console.error("Giriş Hatası:", loginErr.message);
        return;
    }
    
    // Auth Metadata güncelle (Kullanıcı profili bağımsız)
    const { data, error } = await supabase.auth.updateUser({
        data: { role: 'admin' }
    });
    
    if (error) {
        console.error("Güncelleme Hatası:", error.message);
    } else {
        console.log("✅ Hesap başarıyla Admin yapıldı! (Metadata yoluyla)");
    }
}

setAdminMeta();
