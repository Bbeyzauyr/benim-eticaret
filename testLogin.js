import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function login() {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: 'azyebuyr.65@gmail.com',
        password: 'Yedinciev6565.'
    });
    if (error) {
        console.error("Login Hatası:", error.message);
    } else {
        console.log("Giriş Başarılı:", data.user.id);
    }
}
login();
