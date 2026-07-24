import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function createCanAdmin() {
    console.log("canbalakan@outlook.com kullanıcısı yönetici olarak oluşturuluyor...");
    const { data, error } = await supabase.auth.signUp({
        email: 'canbalakan@outlook.com',
        password: 'balakan65123!.',
        options: {
            data: {
                role: 'admin',
                first_name: 'Can',
                last_name: 'Balakan'
            }
        }
    });
    if (error) {
        console.error("Hata:", error.message);
    } else {
        console.log("✅ Yönetici hesabı oluşturuldu!");
        console.log("E-posta: canbalakan@outlook.com");
        console.log("Şifre: balakan65123!.");
    }
}
createCanAdmin();
