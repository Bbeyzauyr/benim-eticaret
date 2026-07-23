import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Gerçek Supabase bilgilerinin girilip girilmediğini kontrol et
const isRealSupabaseConfigured = 
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project-id') && 
  supabaseUrl.trim() !== '' && 
  supabaseAnonKey.trim() !== '';

export let supabase;

if (isRealSupabaseConfigured) {
  console.log('⚡ Supabase: Gerçek bulut sunucusuna başarıyla bağlanıldı.');
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  console.warn('⚠️ Supabase: API bilgileri eksik. Sistem otomatik olarak "Simülatör Modu"nda çalışıyor.');
  
  // Yerel depolama kullanan Simüle Supabase İstemcisi (Mock Client)
  const getMockUsers = () => JSON.parse(localStorage.getItem('librestore_mock_users') || '[]');
  const saveMockUsers = (users) => localStorage.setItem('librestore_mock_users', JSON.stringify(users));
  
  const getMockOrders = () => JSON.parse(localStorage.getItem('librestore_mock_orders') || '[]');
  const saveMockOrders = (orders) => localStorage.setItem('librestore_mock_orders', JSON.stringify(orders));

  const authCallbacks = [];
  let currentUser = JSON.parse(localStorage.getItem('librestore_mock_current_user') || 'null');

  const triggerAuthChange = (event, session) => {
    authCallbacks.forEach(cb => cb(event, session));
  };

  supabase = {
    isMock: true,
    auth: {
      signUp: async ({ email, password, options }) => {
        const users = getMockUsers();
        if (users.find(u => u.email === email)) {
          return { data: { user: null }, error: new Error('Bu e-posta adresiyle kayıtlı bir kullanıcı zaten var.') };
        }
        
        const newUser = {
          id: Math.random().toString(36).substring(2, 15),
          email,
          user_metadata: options?.data || {},
          created_at: new Date().toISOString()
        };
        
        users.push({ ...newUser, password });
        saveMockUsers(users);
        
        currentUser = newUser;
        localStorage.setItem('librestore_mock_current_user', JSON.stringify(newUser));
        triggerAuthChange('SIGNED_IN', { user: newUser });
        
        return { data: { user: newUser }, error: null };
      },

      signInWithPassword: async ({ email, password }) => {
        const users = getMockUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (!user) {
          return { data: { user: null }, error: new Error('E-posta adresi veya şifre hatalı.') };
        }
        
        const { password: _, ...userWithoutPassword } = user;
        currentUser = userWithoutPassword;
        localStorage.setItem('librestore_mock_current_user', JSON.stringify(userWithoutPassword));
        triggerAuthChange('SIGNED_IN', { user: userWithoutPassword });
        
        return { data: { user: userWithoutPassword }, error: null };
      },

      signOut: async () => {
        currentUser = null;
        localStorage.removeItem('librestore_mock_current_user');
        triggerAuthChange('SIGNED_OUT', null);
        return { error: null };
      },

      getSession: async () => {
        return { data: { session: currentUser ? { user: currentUser } : null }, error: null };
      },

      getUser: async () => {
        return { data: { user: currentUser }, error: null };
      },

      onAuthStateChange: (callback) => {
        authCallbacks.push(callback);
        // İlk bağlantıda mevcut durumu bildir
        callback(currentUser ? 'SIGNED_IN' : 'SIGNED_OUT', currentUser ? { user: currentUser } : null);
        return {
          data: {
            subscription: {
              unsubscribe: () => {
                const idx = authCallbacks.indexOf(callback);
                if (idx > -1) authCallbacks.splice(idx, 1);
              }
            }
          }
        };
      }
    },

    // Veritabanı sorguları için simülasyon (Builder deseni)
    from: (table) => {
      let data = [];
      if (table === 'orders') {
        data = getMockOrders();
      } else if (table === 'profiles') {
        // Profil tablosunu kullanıcı meta verilerinden üret
        const users = getMockUsers();
        data = users.map(u => ({
          id: u.id,
          first_name: u.user_metadata.first_name || '',
          last_name: u.user_metadata.last_name || '',
          phone: u.user_metadata.phone || '',
          email: u.email
        }));
      }

      const builder = {
        select: (columns) => {
          return builder;
        },
        insert: async (insertData) => {
          const insertArray = Array.isArray(insertData) ? insertData : [insertData];
          
          if (table === 'orders') {
            const orders = getMockOrders();
            const newOrders = insertArray.map(item => ({
              ...item,
              id: item.id || Math.random().toString(36).substring(2, 15),
              created_at: new Date().toISOString()
            }));
            orders.push(...newOrders);
            saveMockOrders(orders);
            return { data: newOrders, error: null };
          }
          return { data: insertArray, error: null };
        },
        update: async (updateData) => {
          if (table === 'profiles' && currentUser) {
            const users = getMockUsers();
            const userIdx = users.findIndex(u => u.id === currentUser.id);
            if (userIdx > -1) {
              users[userIdx].user_metadata = {
                ...users[userIdx].user_metadata,
                ...updateData
              };
              saveMockUsers(users);
              currentUser = {
                ...currentUser,
                user_metadata: users[userIdx].user_metadata
              };
              localStorage.setItem('librestore_mock_current_user', JSON.stringify(currentUser));
              triggerAuthChange('USER_UPDATED', { user: currentUser });
            }
          }
          return { data: updateData, error: null };
        },
        eq: (field, val) => {
          // Basit filtreleme
          data = data.filter(item => item[field] === val);
          return builder;
        },
        single: async () => {
          return { data: data[0] || null, error: null };
        },
        // Sonuçları getirmek için async then metodu (await desteği)
        then: (resolve) => {
          resolve({ data, error: null });
        }
      };

      return builder;
    }
  };
}
