CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    image_url TEXT,
    colors JSONB DEFAULT '[]'::jsonb,
    is_new BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    status TEXT DEFAULT 'Sipariş Alındı',
    items JSONB NOT NULL,
    shipping_address JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    email TEXT,
    role TEXT DEFAULT 'user',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    DROP POLICY IF EXISTS "Products_Select_Policy" ON public.products;
    DROP POLICY IF EXISTS "Orders_Insert_Policy" ON public.orders;
    DROP POLICY IF EXISTS "Orders_Select_Policy" ON public.orders;
    DROP POLICY IF EXISTS "Profiles_All_Policy" ON public.profiles;
END $$;

CREATE POLICY "Products_Select_Policy" ON public.products FOR SELECT USING (true);
CREATE POLICY "Orders_Insert_Policy" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Orders_Select_Policy" ON public.orders FOR SELECT USING (auth.uid() = user_id OR auth.jwt() -> 'user_metadata' ->> 'role' = 'admin' OR auth.jwt() ->> 'email' = 'azyebuyr.65@gmail.com');
CREATE POLICY "Profiles_All_Policy" ON public.profiles FOR ALL USING (auth.uid() = id OR auth.jwt() -> 'user_metadata' ->> 'role' = 'admin' OR auth.jwt() ->> 'email' = 'azyebuyr.65@gmail.com');

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $func$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name, phone)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'first_name',
    new.raw_user_meta_data->>'last_name',
    new.raw_user_meta_data->>'phone'
  )
  ON CONFLICT (id) DO UPDATE SET
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    phone = EXCLUDED.phone,
    email = EXCLUDED.email;
  RETURN new;
END;
$func$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
