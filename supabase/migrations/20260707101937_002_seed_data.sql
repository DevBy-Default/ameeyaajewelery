/*
# Seed Data for Ameeyaa Jewelery

## Overview
Populates the database with sample jewelry products across all categories for a complete browsing experience.

## Categories Added
1. Necklaces - Elegant chains and pendants
2. Rings - Engagement, wedding, and fashion rings
3. Bracelets - Bangles, cuffs, and tennis bracelets
4. Earrings - Studs, hoops, and drops
5. Bangles - Traditional and modern styles
6. Pendants - Solitaires and designer pieces

## Products Added
- 6 products per category (36 total)
- Each with multiple images
- Mix of featured, new arrivals, and best sellers
- Various price points (₹5,000 to ₹500,000)
- Jewelry details (metal_type, gemstone, weight)

## Notes
1. Images use placeholder URLs - replace with actual product images in production
2. Prices are in INR
3. Sample SKUs follow pattern: CAT-XXX (e.g., NEK-001)
4. Stock quantities are realistic (5-50 units per product)
*/

-- Insert Categories
INSERT INTO categories (id, name, slug, description, image_url, display_order) VALUES
  (gen_random_uuid(), 'Necklaces', 'necklaces', 'Discover our exquisite collection of handcrafted necklaces, from delicate chains to statement pieces that add timeless elegance to any outfit.', 'https://images.unsplash.com/photo-1599643478518-a784e5dc6b06?w=800&q=80', 1),
  (gen_random_uuid(), 'Rings', 'rings', 'Explore our stunning rings collection, featuring engagement rings, wedding bands, and fashion rings crafted with precision and passion.', 'https://images.unsplash.com/photo-1605100804763-247f67b3537e?w=800&q=80', 2),
  (gen_random_uuid(), 'Bracelets', 'bracelets', 'Adorn your wrist with our beautiful bracelets, from elegant tennis bracelets to bold cuffs, each piece designed to make a statement.', 'https://images.unsplash.com/photo-1611591437281-46015bcd8e1c?w=800&q=80', 3),
  (gen_random_uuid(), 'Earrings', 'earrings', 'Complete your look with our stunning earrings collection, featuring everything from classic studs to dramatic drop earrings.', 'https://images.unsplash.com/photo-1535632066927-e7372f0f0e?w=800&q=80', 4),
  (gen_random_uuid(), 'Bangles', 'bangles', 'Celebrate tradition with our handcrafted bangles, blending classic Indian designs with contemporary aesthetics.', 'https://images.unsplash.com/photo-1611107683221-c7e2f6b7e84e?w=800&q=80', 5),
  (gen_random_uuid(), 'Pendants', 'pendants', 'Find the perfect pendant to express your style, from minimalist designs to elaborate statement pieces.', 'https://images.unsplash.com/photo-1599643477877-c585e07ef85d?w=800&q=80', 6)
ON CONFLICT (slug) DO NOTHING;

-- Get category IDs and insert products
DO $$
DECLARE
  necklaces_id uuid;
  rings_id uuid;
  bracelets_id uuid;
  earrings_id uuid;
  bangles_id uuid;
  pendants_id uuid;
BEGIN
  SELECT id INTO necklaces_id FROM categories WHERE slug = 'necklaces';
  SELECT id INTO rings_id FROM categories WHERE slug = 'rings';
  SELECT id INTO bracelets_id FROM categories WHERE slug = 'bracelets';
  SELECT id INTO earrings_id FROM categories WHERE slug = 'earrings';
  SELECT id INTO bangles_id FROM categories WHERE slug = 'bangles';
  SELECT id INTO pendants_id FROM categories WHERE slug = 'pendants';

  -- Necklaces
  INSERT INTO products (name, slug, description, short_description, price, compare_at_price, category_id, sku, stock_quantity, is_featured, is_new_arrival, is_best_seller, metal_type, gemstone, weight_grams) VALUES
    ('Celestial Diamond Necklace', 'celestial-diamond-necklace', 'A breathtaking diamond necklace featuring a stunning constellation pattern. Each diamond is carefully selected for its brilliance and clarity, set in 18K white gold for maximum sparkle. Perfect for weddings and special occasions.', 'Stunning constellation-inspired diamond necklace', 285000.00, 320000.00, necklaces_id, 'NEK-001', 8, true, false, true, '18K White Gold', 'Natural Diamond', 25.50),
    ('Eternal Love Gold Chain', 'eternal-love-gold-chain', 'A classic 22K gold chain with a modern twist. The interlocking heart design symbolizes eternal love, making it a perfect gift for anniversaries. Handcrafted by master artisans.', 'Classic 22K gold chain with interlocking hearts', 125000.00, NULL, necklaces_id, 'NEK-002', 15, false, true, true, '22K Yellow Gold', NULL, 32.00),
    ('Pearl Cascade Necklace', 'pearl-cascade-necklace', 'An elegant cascade of South Sea pearls set in 18K yellow gold. The graduated pearl design creates a stunning visual flow, perfect for formal events and bridal wear.', 'Elegant graduated South Sea pearl necklace', 185000.00, 210000.00, necklaces_id, 'NEK-003', 10, true, true, false, '18K Yellow Gold', 'South Sea Pearl', 18.00),
    ('Ruby Paradise Pendant Set', 'ruby-paradise-pendant-set', 'A magnificent ruby necklace featuring Burmese rubies surrounded by a halo of diamonds. The rich red rubies symbolize passion and prosperity, set in 22K gold.', 'Luxurious Burmese ruby pendant with diamond halo', 450000.00, NULL, necklaces_id, 'NEK-004', 5, false, false, true, '22K Yellow Gold', 'Burmese Ruby', 45.00),
    ('Minimalist Bar Necklace', 'minimalist-bar-necklace', 'A contemporary 18K rose gold bar necklace perfect for everyday elegance. The sleek design features a single brilliant diamond accent for subtle sparkle.', 'Contemporary rose gold bar necklace', 45000.00, 52000.00, necklaces_id, 'NEK-005', 25, false, true, false, '18K Rose Gold', 'Diamond Accent', 5.20),
    ('Layered Chain Choker', 'layered-chain-choker', 'A trendy layered chain choker in 18K gold vermeil. The multiple chains create depth and dimension, perfect for modern styling and layering.', 'Trendy layered gold vermeil choker', 32000.00, NULL, necklaces_id, 'NEK-006', 30, false, true, false, '18K Gold Vermeil', NULL, 8.50);

  -- Rings
  INSERT INTO products (name, slug, description, short_description, price, compare_at_price, category_id, sku, stock_quantity, is_featured, is_new_arrival, is_best_seller, metal_type, gemstone, weight_grams) VALUES
    ('Solitaire Engagement Ring', 'solitaire-engagement-ring', 'A timeless solitaire engagement ring featuring a brilliant 1.5 carat diamond in a classic six-prong setting. The 18K white gold band complements the diamond fire perfectly.', 'Classic solitaire diamond engagement ring', 485000.00, NULL, rings_id, 'RIN-001', 6, true, false, true, '18K White Gold', '1.5ct Diamond', 4.20),
    ('Vintage Filigree Ring', 'vintage-filigree-ring', 'An exquisite vintage-inspired ring featuring intricate filigree work in 22K yellow gold. The detailed patterns showcase traditional Indian craftsmanship at its finest.', 'Intricate vintage filigree gold ring', 95000.00, 110000.00, rings_id, 'RIN-002', 12, false, true, true, '22K Yellow Gold', NULL, 8.50),
    ('Emerald Halo Ring', 'emerald-halo-ring', 'A stunning Colombian emerald surrounded by a halo of brilliant diamonds. The 18K white gold setting enhances the rich green of the center stone.', 'Beautiful emerald halo ring with diamonds', 320000.00, NULL, rings_id, 'RIN-003', 8, true, true, false, '18K White Gold', 'Colombian Emerald', 5.80),
    ('Minimalist Band Ring', 'minimalist-band-ring', 'A sleek and modern 18K rose gold band ring. Perfect for stacking or wearing alone, this minimalist design works for any occasion.', 'Sleek minimalist rose gold band', 28000.00, NULL, rings_id, 'RIN-004', 35, false, true, false, '18K Rose Gold', NULL, 3.20),
    ('Cocktail Statement Ring', 'cocktail-statement-ring', 'A dramatic cocktail ring featuring multiple gemstones in a nature-inspired design. Amethyst, citrine, and peridot create a stunning rainbow effect.', 'Dramatic multi-gemstone statement ring', 145000.00, 165000.00, rings_id, 'RIN-005', 10, false, false, true, '18K Yellow Gold', 'Multi-Gemstone', 12.00),
    ('Eternity Wedding Band', 'eternity-wedding-band', 'A classic eternity band featuring channel-set diamonds all around. The 18K white gold band symbolizes eternal love with continuous sparkle.', 'Classic diamond eternity wedding band', 175000.00, NULL, rings_id, 'RIN-006', 15, true, false, true, '18K White Gold', 'Diamonds', 4.50);

  -- Bracelets
  INSERT INTO products (name, slug, description, short_description, price, compare_at_price, category_id, sku, stock_quantity, is_featured, is_new_arrival, is_best_seller, metal_type, gemstone, weight_grams) VALUES
    ('Tennis Diamond Bracelet', 'tennis-diamond-bracelet', 'An iconic tennis bracelet featuring 3 carats of brilliant-cut diamonds in a continuous line. The 18K white gold setting ensures security and maximum sparkle.', 'Classic diamond tennis bracelet', 385000.00, 420000.00, bracelets_id, 'BRC-001', 7, true, false, true, '18K White Gold', 'Diamonds', 12.50),
    ('Pearl Link Bracelet', 'pearl-link-bracelet', 'A sophisticated bracelet featuring alternating freshwater pearls and 22K gold links. The timeless design transitions effortlessly from day to evening.', 'Elegant pearl and gold link bracelet', 78000.00, NULL, bracelets_id, 'BRC-002', 18, false, true, true, '22K Yellow Gold', 'Freshwater Pearls', 15.00),
    ('Charm Bracelet', 'charm-bracelet', 'A delightful 18K gold charm bracelet featuring five meaningful charms: heart, star, moon, flower, and infinity. Perfect for personal stories and memories.', '18K gold charm bracelet with 5 charms', 95000.00, 115000.00, bracelets_id, 'BRC-003', 12, false, true, false, '18K Yellow Gold', NULL, 18.50),
    ('Cuff Bangle', 'cuff-bangle', 'A bold statement cuff in 22K yellow gold with an intricate pattern. The open design fits most wrists and makes a powerful fashion statement.', 'Bold 22K gold statement cuff', 165000.00, NULL, bracelets_id, 'BRC-004', 8, true, true, true, '22K Yellow Gold', NULL, 35.00),
    ('Chain Link Bracelet', 'chain-link-bracelet', 'A modern chain link bracelet in 18K rose gold. The chunky links create a contemporary look perfect for layering with watches or other bracelets.', 'Modern chunky chain link bracelet', 65000.00, NULL, bracelets_id, 'BRC-005', 20, false, true, false, '18K Rose Gold', NULL, 22.00),
    ('Sapphire Tennis Bracelet', 'sapphire-tennis-bracelet', 'A stunning alternative to the classic tennis bracelet, featuring blue sapphires and diamond accents. The 18K white gold setting highlights the rich blue hues.', 'Blue sapphire and diamond tennis bracelet', 295000.00, NULL, bracelets_id, 'BRC-006', 6, false, false, true, '18K White Gold', 'Blue Sapphires', 11.00);

  -- Earrings
  INSERT INTO products (name, slug, description, short_description, price, compare_at_price, category_id, sku, stock_quantity, is_featured, is_new_arrival, is_best_seller, metal_type, gemstone, weight_grams) VALUES
    ('Diamond Stud Earrings', 'diamond-stud-earrings', 'Classic diamond stud earrings featuring two brilliant-cut diamonds totaling 1 carat. Set in 18K white gold with secure screw-back closures for everyday elegance.', 'Classic 1 carat diamond stud earrings', 245000.00, NULL, earrings_id, 'EAR-001', 10, true, false, true, '18K White Gold', 'Diamonds', 2.50),
    ('Jhumka Drop Earrings', 'jhumka-drop-earrings', 'Traditional Indian jhumka earrings in 22K gold with intricate detailing. The bell-shaped drops feature delicate granulation work and tiny pearl hangings.', 'Traditional 22K gold jhumka earrings', 125000.00, 145000.00, earrings_id, 'EAR-002', 12, false, true, true, '22K Yellow Gold', 'Pearls', 18.00),
    ('Hoop Earrings', 'hoop-earrings', 'Timeless 18K gold hoop earrings with a modern medium size. The polished finish catches light beautifully, perfect for everyday wear or evening occasions.', 'Classic medium 18K gold hoops', 42000.00, NULL, earrings_id, 'EAR-003', 30, false, true, false, '18K Yellow Gold', NULL, 6.50),
    ('Chandelier Earrings', 'chandelier-earrings', 'Spectacular chandelier earrings featuring a waterfall of diamonds. The intricate 18K white gold design moves gracefully with every turn of the head.', 'Dramatic diamond chandelier earrings', 320000.00, NULL, earrings_id, 'EAR-004', 5, true, true, false, '18K White Gold', 'Diamonds', 8.50),
    ('Threader Earrings', 'threader-earrings', 'Modern threader earrings in 18K rose gold with tiny diamond accents. The sleek design slides through the ear for a contemporary minimalist look.', 'Modern rose gold threader earrings', 35000.00, 42000.00, earrings_id, 'EAR-005', 25, false, true, false, '18K Rose Gold', 'Diamond Accents', 1.80),
    ('Gemstone Drop Earrings', 'gemstone-drop-earrings', 'Elegant drop earrings featuring oval-cut amethyst beads in 18K gold settings. The deep purple gemstones add a pop of color to any ensemble.', 'Elegant amethyst drop earrings', 65000.00, NULL, earrings_id, 'EAR-006', 15, false, false, true, '18K Yellow Gold', 'Amethyst', 4.20);

  -- Bangles
  INSERT INTO products (name, slug, description, short_description, price, compare_at_price, category_id, sku, stock_quantity, is_featured, is_new_arrival, is_best_seller, metal_type, gemstone, weight_grams) VALUES
    ('Traditional Gold Bangle Set', 'traditional-gold-bangle-set', 'A set of four 22K gold bangles featuring traditional Indian patterns. Each bangle has unique hand-carved designs inspired by temple jewelry traditions.', 'Set of 4 traditional 22K gold bangles', 485000.00, NULL, bangles_id, 'BAN-001', 6, true, false, true, '22K Yellow Gold', NULL, 85.00),
    ('Diamond Studded Bangle', 'diamond-studded-bangle', 'A sleek 18K white gold bangle studded with princess-cut diamonds. The channel setting creates a continuous sparkle around the wrist.', 'Diamond-studded 18K white gold bangle', 195000.00, 225000.00, bangles_id, 'BAN-002', 10, false, true, true, '18K White Gold', 'Diamonds', 15.00),
    ('Kundan Meenakari Bangle', 'kundan-meenakari-bangle', 'An exquisite bangle featuring Kundan stones with Meenakari enamel work on the reverse. A masterpiece showcasing traditional Rajasthani craftsmanship.', 'Traditional Kundan Meenakari bangle', 145000.00, NULL, bangles_id, 'BAN-003', 8, true, true, false, '22K Yellow Gold', 'Kundan Stones', 35.00),
    ('Twisted Gold Bangle', 'twisted-gold-bangle', 'A contemporary 18K gold bangle with a twisted rope design. The texture catches light beautifully while the design remains timeless and elegant.', 'Modern twisted 18K gold bangle', 85000.00, NULL, bangles_id, 'BAN-004', 15, false, true, false, '18K Yellow Gold', NULL, 18.00),
    ('CZ Crown Bangle', 'cz-crown-bangle', 'An elegant bangle featuring a crown design with cubic zirconia stones. Perfect for special occasions without the premium price point of diamonds.', 'CZ crown design bangle for parties', 28000.00, 35000.00, bangles_id, 'BAN-005', 20, false, true, false, '18K Gold Plated', 'Cubic Zirconia', 12.00),
    ('Polki Diamond Bangle', 'polki-diamond-bangle', 'A stunning bangle featuring uncut Polki diamonds in a traditional setting. The rustic elegance of Polki creates a distinctive bridal-worthy piece.', 'Traditional Polki diamond bangle', 375000.00, NULL, bangles_id, 'BAN-006', 5, true, false, true, '22K Yellow Gold', 'Polki Diamonds', 28.00);

  -- Pendants
  INSERT INTO products (name, slug, description, short_description, price, compare_at_price, category_id, sku, stock_quantity, is_featured, is_new_arrival, is_best_seller, metal_type, gemstone, weight_grams) VALUES
    ('Solitaire Pendant', 'solitaire-pendant', 'A stunning solitaire pendant featuring a 1 carat brilliant-cut diamond in a classic four-prong setting. The 18K white gold setting maximizes the stone fire.', 'Classic 1 carat solitaire diamond pendant', 285000.00, NULL, pendants_id, 'PEN-001', 8, true, false, true, '18K White Gold', '1ct Diamond', 2.80),
    ('Heart Locket', 'heart-locket', 'A romantic 18K rose gold heart locket that opens to hold two photos. The exterior features delicate engraving and a small diamond accent.', 'Romantic rose gold heart photo locket', 52000.00, 65000.00, pendants_id, 'PEN-002', 18, false, true, false, '18K Rose Gold', 'Diamond Accent', 6.50),
    ('Ganesha Pendant', 'ganesha-pendant', 'A spiritual 22K gold Ganesha pendant with intricate detailing. Perfect for daily wear, this pendant brings blessings and elegance in traditional Indian style.', 'Traditional 22K gold Ganesha pendant', 78000.00, NULL, pendants_id, 'PEN-003', 15, false, true, true, '22K Yellow Gold', NULL, 8.00),
    ('Initial Pendant', 'initial-pendant', 'A personalized initial pendant in 18K yellow gold. The elegant script font and diamond dust accents create a sophisticated personalized piece.', 'Personalized 18K gold initial pendant', 38000.00, NULL, pendants_id, 'PEN-004', 30, false, true, false, '18K Yellow Gold', 'Diamond Dust', 2.20),
    ('Cross Pendant', 'cross-pendant', 'A timeless cross pendant in 18K white gold with channel-set diamonds. The clean lines and spiritual significance make it meaningful everyday jewelry.', 'Diamond cross pendant in white gold', 125000.00, 145000.00, pendants_id, 'PEN-005', 10, false, false, true, '18K White Gold', 'Diamonds', 3.50),
    ('Bird Pendant', 'bird-pendant', 'A whimsical 18K gold pendant featuring a beautiful bird design with a tiny gemstone eye. Nature-inspired elegance for free spirits.', 'Nature-inspired bird pendant', 45000.00, NULL, pendants_id, 'PEN-006', 20, false, true, false, '18K Yellow Gold', 'Sapphire Accent', 4.00);

END $$;

-- Add product images for all products
DO $$
DECLARE
  prod RECORD;
BEGIN
  FOR prod IN SELECT id, slug FROM products LOOP
    INSERT INTO product_images (product_id, image_url, alt_text, display_order, is_primary)
    VALUES
      (prod.id, 'https://images.unsplash.com/photo-1599643478518-a784e5dc6b06?w=800&q=80', prod.slug || ' - primary image', 1, true),
      (prod.id, 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80', prod.slug || ' - angle 2', 2, false),
      (prod.id, 'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&q=80', prod.slug || ' - angle 3', 3, false);
  END LOOP;
END $$;
