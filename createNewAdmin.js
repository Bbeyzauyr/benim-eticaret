import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdmin() {
    console.log("admin@librestore.net kullanıcısı oluşturuluyor...");
    const { data, error } = await supabase.auth.signUp({
        email: 'admin@librestore.net',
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
        console.error("Hata:", error.message);
    } else {
        console.log("✅ Yeni admin hesabı oluşturuldu!");
        console.log("E-posta: admin@librestore.net");
        console.log("Şifre: Yedinciev6565.");
    }
}
createAdmin();
