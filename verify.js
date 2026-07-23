import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    const { data, error } = await supabase.from('products').select('id');
    if (error) {
        console.error("Hata:", error.message);
    } else {
        console.log(`Veritabanında tam ${data.length} adet ürün bulunuyor!`);
    }
}
check();
