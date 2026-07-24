import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdminUser() {
    console.log("Admin kullanıcısı oluşturuluyor...");
    
    // Üye yap (Sign Up)
    const { data, error } = await supabase.auth.signUp({
        email: 'azyebuyr.65@gmail.com',
        password: 'Yedinciev6565.',
        options: {
            data: {
                role: 'admin',
                first_name: 'Yönetici',
                last_name: 'Librestore'
            }
        }
    });
    
    if (error) {
        console.error("Kayıt Hatası:", error.message);
        return;
    }
    
    console.log("✅ Admin hesabı başarıyla oluşturuldu!");
    console.log("Kullanıcı Bilgileri:", data.user ? { email: data.user.email, id: data.user.id } : "Veri yok");
}

createAdminUser();
