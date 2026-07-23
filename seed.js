import { createClient } from '@supabase/supabase-js';
import { products } from './src/data/products.js';

// .env yerine direk keyleri alıyoruz
const supabaseUrl = 'https://ccmilxcldklzedzebeec.supabase.co';
const supabaseKey = 'sb_publishable_wLi6OUtl6ivh4cxiT3-GFg__QXcTQsO';
const supabase = createClient(supabaseUrl, supabaseKey);

async function seedProducts() {
    console.log("Veritabanına bağlanılıyor...");
    
    for (const prod of products) {
        // ID veritabanı tarafından oluşturulacak, biz diğer bilgileri atıyoruz
        const productData = {
            name: prod.name,
            price: prod.price,
            category: prod.category,
            description: prod.description,
            image_url: prod.image, // products.js'de image olarak kayıtlı
            // products.js'de colors bir array [ {name:'Siyah', hex:'#000'}, ... ]
            colors: prod.colors || [],
            is_new: prod.isNew || false
        };

        const { error } = await supabase.from('products').insert([productData]);
        
        if (error) {
            console.error(`${prod.name} eklenirken hata:`, error.message);
        } else {
            console.log(`✅ ${prod.name} veritabanına kaydedildi.`);
        }
    }
    console.log("🚀 Tüm ürünler Supabase veritabanına başarıyla aktarıldı!");
}

seedProducts();
