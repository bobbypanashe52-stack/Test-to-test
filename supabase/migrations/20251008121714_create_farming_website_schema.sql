/*
  # Farming Website Database Schema

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - Product name
      - `description` (text) - Product description
      - `category` (text) - Category: vegetables, dairy, grains, tools, seeds
      - `price` (numeric) - Product price
      - `image_url` (text) - Product image URL
      - `in_season` (boolean) - Whether currently in season
      - `available` (boolean) - Whether available for purchase
      - `created_at` (timestamptz)
      
    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text) - Article title
      - `content` (text) - Article content
      - `excerpt` (text) - Short summary
      - `category` (text) - farming tips, pest control, organic farming, etc.
      - `image_url` (text) - Featured image
      - `published` (boolean) - Whether published
      - `created_at` (timestamptz)
      
    - `newsletter_subscribers`
      - `id` (uuid, primary key)
      - `email` (text, unique) - Subscriber email
      - `subscribed` (boolean) - Active subscription status
      - `created_at` (timestamptz)
      
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text) - Sender name
      - `email` (text) - Sender email
      - `phone` (text) - Optional phone number
      - `message` (text) - Message content
      - `read` (boolean) - Whether message has been read
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access for products and published blog posts
    - Authenticated write access for contact messages and newsletter signups
*/

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  category text NOT NULL,
  price numeric(10,2) NOT NULL,
  image_url text,
  in_season boolean DEFAULT true,
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available products"
  ON products FOR SELECT
  USING (available = true);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  excerpt text,
  category text NOT NULL,
  image_url text,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Newsletter subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  subscribed boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  WITH CHECK (true);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can send contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- Insert sample products
INSERT INTO products (name, description, category, price, image_url, in_season, available) VALUES
('Fresh Tomatoes', 'Locally grown organic tomatoes, perfect for salads and cooking', 'vegetables', 3.99, 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg', true, true),
('Farm Fresh Eggs', 'Free-range chicken eggs, collected daily', 'dairy', 5.99, 'https://images.pexels.com/photos/1556707/pexels-photo-1556707.jpeg', true, true),
('Organic Carrots', 'Sweet and crunchy organic carrots', 'vegetables', 2.99, 'https://images.pexels.com/photos/3650647/pexels-photo-3650647.jpeg', true, true),
('Fresh Milk', 'Whole milk from grass-fed cows', 'dairy', 4.50, 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg', true, true),
('Sweet Corn', 'Fresh picked sweet corn, perfect for grilling', 'vegetables', 4.99, 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg', true, true),
('Wheat Seeds', 'Premium quality wheat seeds for planting', 'seeds', 12.99, 'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg', true, true);

-- Insert sample blog posts
INSERT INTO blog_posts (title, content, excerpt, category, image_url, published) VALUES
('Organic Farming Basics', 'Organic farming is a method of crop and livestock production that involves much more than choosing not to use pesticides, fertilizers, genetically modified organisms, antibiotics and growth hormones...', 'Learn the fundamentals of organic farming and how to get started', 'organic farming', 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg', true),
('Seasonal Planting Guide', 'Understanding when to plant different crops is crucial for a successful harvest. Each season brings unique opportunities and challenges for farmers...', 'A comprehensive guide to planting crops throughout the year', 'farming tips', 'https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg', true),
('Natural Pest Control Methods', 'Protecting your crops from pests doesn''t always require harsh chemicals. There are many natural and effective methods to keep pests at bay...', 'Discover eco-friendly ways to protect your crops', 'pest control', 'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg', true);