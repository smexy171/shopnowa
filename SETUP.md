# ShopNova Pakistan
Next.js 15 storefront with Supabase Auth, PostgreSQL, Row Level Security and product image storage. WhatsApp ordering goes to 03160258737. Nationwide delivery is the store policy; confirm courier coverage and delivery fee before dispatch.

## Supabase
The Supabase project and schema were prepared previously. If you need to recreate the schema, run supabase/schema.sql in the SQL Editor.
Create your own administrator in Authentication > Users, then add its UUID to public.admin_users:
```sql
insert into public.admin_users(user_id) values ('YOUR_AUTH_USER_UUID');
```
Turn off public sign-ups. Do not expose a service-role key.

## Environment
Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your hosting provider. The anon/publishable key is intended for browser use; never use the service-role secret here.

## Run locally
npm install
npm run dev

## Features
- Responsive storefront, product search and category filters.
- Cart and WhatsApp order submission with customer name, phone, city and address.
- Orders saved in Supabase and visible to authenticated admins.
- Admin login, product creation/deletion, image uploads and order status management.
