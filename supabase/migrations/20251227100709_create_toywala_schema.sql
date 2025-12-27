/*
  # Toywala E-Commerce Database Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `slug` (text, unique)
      - `icon` (text) - for storing icon name
      - `created_at` (timestamp)
    
    - `products`
      - `id` (uuid, primary key)
      - `name` (text)
      - `slug` (text, unique)
      - `description` (text)
      - `price` (decimal)
      - `category_id` (uuid, foreign key)
      - `age_group` (text)
      - `material_safety` (text)
      - `image_url` (text)
      - `images` (jsonb) - array of image URLs
      - `is_bestseller` (boolean)
      - `is_new_arrival` (boolean)
      - `stock_status` (text)
      - `created_at` (timestamp)
    
    - `orders`
      - `id` (uuid, primary key)
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `customer_address` (text)
      - `items` (jsonb) - cart items
      - `total_amount` (decimal)
      - `status` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add public read policies for products and categories
    - Add authenticated policies for orders
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  icon text DEFAULT 'box',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO public
  USING (true);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  price decimal(10,2) NOT NULL,
  category_id uuid REFERENCES categories(id),
  age_group text DEFAULT '',
  material_safety text DEFAULT '',
  image_url text DEFAULT '',
  images jsonb DEFAULT '[]'::jsonb,
  is_bestseller boolean DEFAULT false,
  is_new_arrival boolean DEFAULT false,
  stock_status text DEFAULT 'in_stock',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text DEFAULT '',
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  items jsonb NOT NULL,
  total_amount decimal(10,2) NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO public
  WITH CHECK (true);

-- Insert sample categories
INSERT INTO categories (name, slug, icon) VALUES
  ('Educational Toys', 'educational-toys', 'graduation-cap'),
  ('Soft Toys', 'soft-toys', 'heart'),
  ('Remote Control Toys', 'remote-control-toys', 'gamepad-2'),
  ('Baby Toys', 'baby-toys', 'baby'),
  ('Games & Puzzles', 'games-puzzles', 'puzzle')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, slug, description, price, category_id, age_group, material_safety, image_url, is_bestseller, is_new_arrival) 
SELECT 
  'Building Blocks Set', 
  'building-blocks-set', 
  'Colorful building blocks set perfect for developing creativity and motor skills. Includes 100+ pieces in various shapes and sizes.',
  899.00,
  id,
  '3-6 years',
  'Non-toxic plastic, BIS certified',
  'https://images.pexels.com/photos/5387241/pexels-photo-5387241.jpeg?auto=compress&cs=tinysrgb&w=800',
  true,
  false
FROM categories WHERE slug = 'educational-toys'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, age_group, material_safety, image_url, is_bestseller, is_new_arrival) 
SELECT 
  'Teddy Bear - Brown', 
  'teddy-bear-brown', 
  'Soft and cuddly teddy bear made with premium quality fabric. Perfect companion for kids of all ages.',
  599.00,
  id,
  '1-10 years',
  'Soft fabric, washable, CE certified',
  'https://images.pexels.com/photos/4835408/pexels-photo-4835408.jpeg?auto=compress&cs=tinysrgb&w=800',
  true,
  false
FROM categories WHERE slug = 'soft-toys'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, age_group, material_safety, image_url, is_bestseller, is_new_arrival) 
SELECT 
  'RC Car - Racing Edition', 
  'rc-car-racing-edition', 
  'High-speed remote control car with LED lights and rechargeable battery. Includes remote controller.',
  1499.00,
  id,
  '6-12 years',
  'ABS plastic, electronic safety certified',
  'https://images.pexels.com/photos/163945/pexels-photo-163945.jpeg?auto=compress&cs=tinysrgb&w=800',
  false,
  true
FROM categories WHERE slug = 'remote-control-toys'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, age_group, material_safety, image_url, is_bestseller, is_new_arrival) 
SELECT 
  'Musical Rattle Set', 
  'musical-rattle-set', 
  'Colorful musical rattles for babies. Helps develop auditory and motor skills. Set of 5 rattles.',
  399.00,
  id,
  '0-2 years',
  'BPA-free plastic, baby safe',
  'https://images.pexels.com/photos/8612992/pexels-photo-8612992.jpeg?auto=compress&cs=tinysrgb&w=800',
  true,
  false
FROM categories WHERE slug = 'baby-toys'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, category_id, age_group, material_safety, image_url, is_bestseller, is_new_arrival) 
SELECT 
  'Jigsaw Puzzle - Animals', 
  'jigsaw-puzzle-animals', 
  '500-piece jigsaw puzzle featuring cute animals. Great for family fun and cognitive development.',
  349.00,
  id,
  '5-10 years',
  'Cardboard, eco-friendly',
  'https://images.pexels.com/photos/3661263/pexels-photo-3661263.jpeg?auto=compress&cs=tinysrgb&w=800',
  false,
  true
FROM categories WHERE slug = 'games-puzzles'
ON CONFLICT (slug) DO NOTHING;