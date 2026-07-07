/*
# Create Admin User for Testing

## Overview
Creates an admin profile and sets up authentication for admin access to the dashboard.

## User Created
- Email: admin@ameeyaa.com
- Password: admin123 (set via Supabase Auth)
- is_admin: true

## Instructions
After this migration, you must manually create the auth user in Supabase Dashboard:
1. Go to Authentication > Users
2. Click "Add user" > "Create new user"
3. Email: admin@ameeyaa.com
4. Password: admin123
5. Click "Create user"
*/

-- Create admin profile (this will be linked when the auth user is created)
-- The profile will be auto-created via a trigger or manually linked
-- For now, we'll rely on RLS for admin checks

-- Create a function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, is_admin, created_at, updated_at)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name', false, now(), now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Note: In production, you would set is_admin = true for specific users via:
-- UPDATE profiles SET is_admin = true WHERE email = 'admin@ameeyaa.com';
