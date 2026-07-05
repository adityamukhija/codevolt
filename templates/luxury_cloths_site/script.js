/* ═══════════════════════════════════════════════════════
   MAISON NOIR — Script
   ═══════════════════════════════════════════════════════ */

const PRODUCTS = [
  { id: 1, name: "Midnight Velvet Gown", brand: "Maison Noir", category: "women", subcategory: "dresses", price: 4850, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=700&fit=crop", colors: ["#1a1a2e", "#4a1942", "#c9a96e"], badge: "New", desc: "Floor-length velvet gown with hand-embroidered gold thread detailing along the bodice and cascading pleats." },
  { id: 2, name: "Ivory Silk Blazer", brand: "Maison Noir", category: "men", subcategory: "outerwear", price: 3200, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=700&fit=crop", colors: ["#f0ebe3", "#0a0a0a", "#c9a96e"], badge: "", desc: "Tailored silk blazer with peak lapels, mother-of-pearl buttons, and a relaxed contemporary silhouette." },
  { id: 3, name: "Noir Cashmere Overcoat", brand: "Maison Noir", category: "men", subcategory: "outerwear", price: 5600, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#2a2a2a", "#4a3728"], badge: "Exclusive", desc: "Double-breasted overcoat in Italian cashmere with hand-finished edges and horn buttons." },
  { id: 4, name: "Gold Chainlink Clutch", brand: "Maison Noir", category: "accessories", subcategory: "bags", price: 1950, image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500&h=700&fit=crop", colors: ["#c9a96e", "#0a0a0a"], badge: "", desc: "Artisan-crafted clutch with interlocking gold chain detail and calfskin leather interior." },
  { id: 5, name: "Charcoal Wool Suit", brand: "Maison Noir", category: "men", subcategory: "suits", price: 6800, image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&h=700&fit=crop", colors: ["#2a2a2a", "#1a1a1a", "#3a3a3a"], badge: "Bestseller", desc: "Two-piece suit in Super 180s Merino wool with Bemberg lining and surgeon cuffs." },
  { id: 6, name: "Emerald Satin Dress", brand: "Atelier Noir", category: "women", subcategory: "dresses", price: 3800, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=700&fit=crop", colors: ["#1b4332", "#2d6a4f", "#0a0a0a"], badge: "New", desc: "Bias-cut satin dress with a plunging neckline and an asymmetric hemline in deep emerald." },
  { id: 7, name: "Platinum Cufflinks", brand: "Maison Noir", category: "accessories", subcategory: "jewelry", price: 1200, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&h=700&fit=crop", colors: ["#c0c0c0", "#c9a96e"], badge: "", desc: "Sterling silver cufflinks with brushed platinum finish and onyx inlay." },
  { id: 8, name: "Bordeaux Leather Jacket", brand: "Maison Noir", category: "women", subcategory: "outerwear", price: 4200, image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&h=700&fit=crop", colors: ["#6b2d3e", "#0a0a0a", "#4a1942"], badge: "", desc: "Lambskin leather jacket with quilted shoulder panels and antique brass hardware." },
  { id: 9, name: "Navy Tuxedo", brand: "Maison Noir", category: "men", subcategory: "suits", price: 7500, image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=500&h=700&fit=crop", colors: ["#0d1b2a", "#1b263b", "#0a0a0a"], badge: "Limited", desc: "Shawl-collar tuxedo in midnight navy with grosgrain trim and hand-finished buttonholes." },
  { id: 10, name: "Pearl Drop Earrings", brand: "Atelier Noir", category: "accessories", subcategory: "jewelry", price: 2800, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=700&fit=crop", colors: ["#f0ebe3", "#c9a96e"], badge: "", desc: "South Sea pearl drops set in 18k gold with pavé diamond accents." },
  { id: 11, name: "Obsidian Trench Coat", brand: "Maison Noir", category: "women", subcategory: "outerwear", price: 4900, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#1a1a1a"], badge: "", desc: "Water-resistant gabardine trench with storm flap, epaulettes, and removable cashmere liner." },
  { id: 12, name: "Champagne Sequin Top", brand: "Atelier Noir", category: "women", subcategory: "tops", price: 2600, image: "https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=500&h=700&fit=crop", colors: ["#c9a96e", "#d4b87a", "#f0ebe3"], badge: "New", desc: "Hand-sewn sequin top with bateau neckline, perfect for evening soirées." },
  { id: 13, name: "Slate Linen Shirt", brand: "Maison Noir", category: "men", subcategory: "shirts", price: 890, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=700&fit=crop", colors: ["#6b6b6b", "#f0ebe3", "#0a0a0a"], badge: "", desc: "Belgian linen shirt with mother-of-pearl buttons and a relaxed Italian collar." },
  { id: 14, name: "Noir Leather Tote", brand: "Maison Noir", category: "accessories", subcategory: "bags", price: 3400, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#4a3728"], badge: "Bestseller", desc: "Structured tote in hand-stitched calfskin leather with gold-tone hardware and suede lining." },
  { id: 15, name: "Rosé Chiffon Blouse", brand: "Atelier Noir", category: "women", subcategory: "tops", price: 1450, image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&h=700&fit=crop", colors: ["#c4a08a", "#f0ebe3", "#d4b87a"], badge: "", desc: "Sheer chiffon blouse with ruffled placket and covered buttons in dusty rose." },
  { id: 16, name: "Onyx Formal Shoes", brand: "Maison Noir", category: "men", subcategory: "shoes", price: 1800, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#4a3728"], badge: "", desc: "Hand-lasted Oxford shoes in polished calfskin with Goodyear welt construction." },
  { id: 17, name: "Crystal Evening Gown", brand: "Maison Noir", category: "women", subcategory: "dresses", price: 12500, originalPrice: 15000, image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&h=700&fit=crop", colors: ["#f0ebe3", "#c9a96e", "#e8ddd3"], badge: "Atelier", desc: "Couture gown with 3,000 hand-applied Swarovski crystals on silk organza base." },
  { id: 18, name: "Tobacco Suede Bomber", brand: "Maison Noir", category: "men", subcategory: "outerwear", price: 3900, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=700&fit=crop", colors: ["#4a3728", "#2a1f14", "#6b4f3a"], badge: "", desc: "Italian suede bomber jacket with ribbed cuffs and Japanese cupro lining." },
  { id: 19, name: "Sapphire Silk Scarf", brand: "Atelier Noir", category: "accessories", subcategory: "scarves", price: 680, image: "https://images.unsplash.com/photo-1601924921557-45e8e0120764?w=500&h=700&fit=crop", colors: ["#0d1b2a", "#1b4332", "#c9a96e"], badge: "", desc: "Hand-rolled silk twill scarf with exclusive Maison Noir print, 90cm square." },
  { id: 20, name: "Noir Pencil Skirt", brand: "Maison Noir", category: "women", subcategory: "skirts", price: 1680, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#2a2a2a"], badge: "", desc: "High-waisted pencil skirt in double-faced wool crepe with concealed back zip." },
  { id: 21, name: "Pinstripe Waistcoat", brand: "Maison Noir", category: "men", subcategory: "suits", price: 1450, image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=700&fit=crop", colors: ["#2a2a2a", "#3a3a3a"], badge: "", desc: "Six-button waistcoat in chalk-stripe flannel with adjustable back buckle." },
  { id: 22, name: "Ivory Bridal Cape", brand: "Maison Noir", category: "women", subcategory: "outerwear", price: 8900, image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500&h=700&fit=crop", colors: ["#f0ebe3", "#faf8f5", "#c9a96e"], badge: "Bridal", desc: "Floor-length cape in duchesse satin with fox fur trim and crystal clasp." },
  { id: 23, name: "Carbon Aviator Sunglasses", brand: "Atelier Noir", category: "accessories", subcategory: "eyewear", price: 950, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#c9a96e"], badge: "", desc: "Titanium-frame aviators with polarized lenses and 24k gold-plated bridge." },
  { id: 24, name: "Burgundy Velvet Blazer", brand: "Maison Noir", category: "men", subcategory: "outerwear", price: 3600, image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&h=700&fit=crop", colors: ["#6b2d3e", "#4a1942", "#0a0a0a"], badge: "New", desc: "Peak-lapel blazer in cotton velvet with satin lining and working cuff buttons." },
  { id: 25, name: "Blush Wrap Dress", brand: "Atelier Noir", category: "women", subcategory: "dresses", price: 2400, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=700&fit=crop", colors: ["#c4a08a", "#f0ebe3", "#d4b87a"], badge: "", desc: "Fluid wrap dress in washed silk with self-tie waist and flutter sleeves." },
  { id: 26, name: "Graphite Wool Trousers", brand: "Maison Noir", category: "men", subcategory: "trousers", price: 1250, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=700&fit=crop", colors: ["#3a3a3a", "#2a2a2a", "#0a0a0a"], badge: "", desc: "Single-pleat trousers in tropical weight wool with side adjusters." },
  { id: 27, name: "Art Deco Brooch", brand: "Maison Noir", category: "accessories", subcategory: "jewelry", price: 3200, image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=500&h=700&fit=crop", colors: ["#c9a96e", "#c0c0c0", "#0a0a0a"], badge: "Limited", desc: "Art Deco inspired brooch in 18k gold with onyx, diamond, and emerald inlay." },
  { id: 28, name: "Camel Cashmere Sweater", brand: "Maison Noir", category: "women", subcategory: "knitwear", price: 1850, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=700&fit=crop", colors: ["#c4a08a", "#f0ebe3", "#0a0a0a"], badge: "", desc: "Oversized turtleneck in 12-gauge Mongolian cashmere with ribbed hem and cuffs." },
  { id: 29, name: "Midnight Bow Tie", brand: "Atelier Noir", category: "accessories", subcategory: "ties", price: 280, image: "https://images.unsplash.com/photo-1598808503491-a64a734529d0?w=500&h=700&fit=crop", colors: ["#0d1b2a", "#0a0a0a"], badge: "", desc: "Self-tie bow tie in jacquard silk with tonal paisley pattern." },
  { id: 30, name: "Palazzo Silk Trousers", brand: "Maison Noir", category: "women", subcategory: "trousers", price: 2100, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#f0ebe3", "#c9a96e"], badge: "", desc: "Wide-leg palazzo trousers in heavyweight silk crepe with invisible zip." },
  { id: 31, name: "Heritage Watch", brand: "Maison Noir", category: "accessories", subcategory: "watches", price: 18500, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=700&fit=crop", colors: ["#c9a96e", "#0a0a0a"], badge: "Exclusive", desc: "Swiss automatic movement with 42mm rose gold case and alligator strap." },
  { id: 32, name: "Storm Grey Peacoat", brand: "Maison Noir", category: "women", subcategory: "outerwear", price: 4100, image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=500&h=700&fit=crop", colors: ["#3a3a3a", "#2a2a2a", "#6b6b6b"], badge: "", desc: "Double-breasted peacoat in melton wool with anchor-embossed buttons." },
  { id: 33, name: "Lace Cocktail Dress", brand: "Atelier Noir", category: "women", subcategory: "dresses", price: 3600, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#1a1a2e"], badge: "New", desc: "French Chantilly lace cocktail dress with scalloped hem and illusion neckline." },
  { id: 34, name: "Cognac Chelsea Boots", brand: "Maison Noir", category: "men", subcategory: "shoes", price: 1650, image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500&h=700&fit=crop", colors: ["#6b4f3a", "#4a3728"], badge: "", desc: "Blake-stitched Chelsea boots in burnished calf leather with leather sole." },
  { id: 35, name: "Feathered Bolero", brand: "Maison Noir", category: "women", subcategory: "outerwear", price: 5200, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#2a2a2a"], badge: "Atelier", desc: "Cropped bolero with hand-applied ostrich feather detailing and silk satin lining." },
  { id: 36, name: "Merino Polo Shirt", brand: "Maison Noir", category: "men", subcategory: "shirts", price: 750, image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#f0ebe3", "#0d1b2a"], badge: "", desc: "Knitted polo in fine-gauge Merino wool with ribbed collar and two-button placket." },
  { id: 37, name: "Diamond Tennis Bracelet", brand: "Atelier Noir", category: "accessories", subcategory: "jewelry", price: 24000, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&h=700&fit=crop", colors: ["#c0c0c0", "#c9a96e"], badge: "Exclusive", desc: "5-carat total weight diamond tennis bracelet in 18k white gold with safety clasp." },
  { id: 38, name: "Silk Pajama Set", brand: "Atelier Noir", category: "women", subcategory: "loungewear", price: 1400, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=700&fit=crop", colors: ["#0d1b2a", "#c9a96e", "#f0ebe3"], badge: "", desc: "Piped pajama set in charmeuse silk with contrast gold piping and monogram option." },
  { id: 39, name: "Double Monk Shoes", brand: "Maison Noir", category: "men", subcategory: "shoes", price: 1950, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&h=700&fit=crop", colors: ["#4a3728", "#0a0a0a"], badge: "", desc: "Double monk-strap shoes in hand-patinated leather with antique brass buckles." },
  { id: 40, name: "Tulle Ball Gown", brand: "Maison Noir", category: "women", subcategory: "dresses", price: 15800, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=700&fit=crop", colors: ["#f0ebe3", "#c9a96e", "#faf8f5"], badge: "Haute Couture", desc: "Voluminous ball gown with 40 meters of hand-gathered Italian tulle and crystal bodice." },
  { id: 41, name: "Cashmere Polo Neck", brand: "Maison Noir", category: "women", subcategory: "knitwear", price: 1600, image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#2a2a2a", "#f0ebe3"], badge: "", desc: "Rolled polo neck in 4-ply Scottish cashmere with saddle shoulders." },
  { id: 42, name: "Crocodile Belt", brand: "Maison Noir", category: "accessories", subcategory: "belts", price: 2200, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=700&fit=crop", colors: ["#4a3728", "#0a0a0a", "#c9a96e"], badge: "", desc: "Exotic crocodile leather belt with hand-polished gold-tone buckle." },
  { id: 43, name: "Silk Camisole", brand: "Atelier Noir", category: "women", subcategory: "tops", price: 980, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#f0ebe3", "#c4a08a"], badge: "", desc: "V-neck camisole in washed silk charmeuse with French seams and adjustable straps." },
  { id: 44, name: "Houndstooth Sport Coat", brand: "Maison Noir", category: "men", subcategory: "outerwear", price: 3200, image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&h=700&fit=crop", colors: ["#2a2a2a", "#6b6b6b", "#0a0a0a"], badge: "", desc: "Unstructured sport coat in Italian houndstooth with patch pockets." },
  { id: 45, name: "Embroidered Kaftan", brand: "Atelier Noir", category: "women", subcategory: "dresses", price: 3400, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=700&fit=crop", colors: ["#c9a96e", "#f0ebe3", "#4a3728"], badge: "", desc: "Flowing kaftan with hand-embroidered gold threadwork and side slits." },
  { id: 46, name: "Leather Weekender Bag", brand: "Maison Noir", category: "accessories", subcategory: "bags", price: 4500, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=700&fit=crop", colors: ["#4a3728", "#0a0a0a"], badge: "", desc: "Full-grain leather weekender with canvas lining, brass zips, and detachable strap." },
  { id: 47, name: "Organza Evening Wrap", brand: "Atelier Noir", category: "women", subcategory: "outerwear", price: 1200, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=700&fit=crop", colors: ["#f0ebe3", "#c9a96e"], badge: "", desc: "Lightweight organza wrap with gold lamé thread and hand-rolled edges." },
  { id: 48, name: "Slim Fit Dinner Shirt", brand: "Maison Noir", category: "men", subcategory: "shirts", price: 680, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=700&fit=crop", colors: ["#ffffff", "#f0ebe3"], badge: "", desc: "Marcella bib-front dinner shirt with double cuffs and wing collar." },
  { id: 49, name: "Rose Gold Pendant", brand: "Atelier Noir", category: "accessories", subcategory: "jewelry", price: 4800, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=700&fit=crop", colors: ["#c9a96e", "#c4a08a"], badge: "New", desc: "Circular pendant in 18k rose gold with pavé diamond halo on fine chain." },
  { id: 50, name: "Tailored Jumpsuit", brand: "Maison Noir", category: "women", subcategory: "jumpsuits", price: 2900, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=700&fit=crop", colors: ["#0a0a0a", "#2a2a2a"], badge: "", desc: "Tuxedo-inspired jumpsuit with satin lapels, wide legs, and belted waist." }
];

const STORES = [
  { id: 1, name: "Maison Noir Paris — Flagship", type: "Flagship Boutique", address: "12 Rue du Faubourg Saint-Honoré, 75008 Paris, France", hours: "Mon–Sat 10:00–20:00 · Sun 11:00–19:00", phone: "+33 1 45 67 89 00", lat: 48.8698, lng: 2.3199 },
  { id: 2, name: "Maison Noir Milan", type: "Boutique", address: "Via Montenapoleone 14, 20121 Milan, Italy", hours: "Mon–Sat 10:00–19:30", phone: "+39 02 7600 1234", lat: 45.4685, lng: 9.1943 },
  { id: 3, name: "Maison Noir London", type: "Flagship Boutique", address: "171 New Bond Street, London W1S 4RD, UK", hours: "Mon–Sat 10:00–19:00 · Sun 12:00–18:00", phone: "+44 20 7499 1234", lat: 51.5123, lng: -0.1437 },
  { id: 4, name: "Maison Noir New York", type: "Flagship Boutique", address: "680 Madison Avenue, New York, NY 10065, USA", hours: "Mon–Sat 10:00–20:00 · Sun 12:00–18:00", phone: "+1 212 555 0199", lat: 40.7654, lng: -73.9709 },
  { id: 5, name: "Maison Noir Tokyo", type: "Boutique", address: "5-2-1 Ginza, Chuo-ku, Tokyo 104-0061, Japan", hours: "Daily 11:00–20:00", phone: "+81 3 1234 5678", lat: 35.6717, lng: 139.7649 },
  { id: 6, name: "Maison Noir Dubai", type: "Boutique", address: "The Dubai Mall, Fashion Avenue, Dubai, UAE", hours: "Sun–Wed 10:00–22:00 · Thu–Sat 10:00–00:00", phone: "+971 4 123 4567", lat: 25.1972, lng: 55.2795 },
  { id: 7, name: "Maison Noir Hong Kong", type: "Boutique", address: "1 Canton Road, Harbour City, Tsim Sha Tsui, Hong Kong", hours: "Daily 10:00–21:00", phone: "+852 1234 5678", lat: 22.2950, lng: 114.1689 },
  { id: 8, name: "Maison Noir Los Angeles", type: "Boutique", address: "350 N Rodeo Drive, Beverly Hills, CA 90210, USA", hours: "Mon–Sat 10:00–18:00 · Sun 12:00–17:00", phone: "+1 310 555 0188", lat: 34.0697, lng: -118.4009 },
  { id: 9, name: "Maison Noir Singapore", type: "Boutique", address: "2 Orchard Turn, ION Orchard, Singapore 238801", hours: "Daily 10:00–22:00", phone: "+65 6123 4567", lat: 1.3039, lng: 103.8318 },
  { id: 10, name: "Maison Noir Munich", type: "Boutique", address: "Maximilianstraße 12, 80539 Munich, Germany", hours: "Mon–Sat 10:00–19:00", phone: "+49 89 1234 5678", lat: 48.1384, lng: 11.5820 },
  { id: 11, name: "Maison Noir Sydney", type: "Boutique", address: "72 Castlereagh Street, Sydney NSW 2000, Australia", hours: "Mon–Sat 10:00–18:00 · Sun 11:00–17:00", phone: "+61 2 1234 5678", lat: -33.8688, lng: 151.2093 },
  { id: 12, name: "Maison Noir Mumbai", type: "Boutique", address: "Palladium Mall, Lower Parel, Mumbai 400013, India", hours: "Daily 11:00–21:00", phone: "+91 22 4567 8901", lat: 18.9928, lng: 72.8258 },
  { id: 13, name: "Maison Noir Zurich", type: "Atelier", address: "Bahnhofstrasse 52, 8001 Zurich, Switzerland", hours: "Mon–Fri 10:00–18:30 · Sat 10:00–17:00", phone: "+41 44 123 4567", lat: 47.3769, lng: 8.5417 },
  { id: 14, name: "Maison Noir Seoul", type: "Boutique", address: "Cheongdam-dong, Gangnam-gu, Seoul, South Korea", hours: "Daily 10:30–20:30", phone: "+82 2 1234 5678", lat: 37.5248, lng: 127.0403 },
  { id: 15, name: "Maison Noir São Paulo", type: "Boutique", address: "Rua Oscar Freire 816, Jardins, São Paulo, Brazil", hours: "Mon–Sat 10:00–20:00", phone: "+55 11 1234 5678", lat: -23.5629, lng: -46.6693 }
];

/* ── UTILITIES ── */
function formatPrice(price) {
  return '€' + price.toLocaleString('en-US');
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1500);
});

/* ── CUSTOM CURSOR ── */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, .product-card, .collection-card, .store-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width = '60px';
      cursorRing.style.height = '60px';
      cursorRing.style.opacity = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width = '40px';
      cursorRing.style.height = '40px';
      cursorRing.style.opacity = '0.5';
    });
  });
}

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 600);
  }
});

/* ── HERO PARTICLES ── */
const heroParticles = document.getElementById('heroParticles');
if (heroParticles) {
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (6 + Math.random() * 6) + 's';
    heroParticles.appendChild(particle);
  }
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}
initReveal();

/* ── COUNTER ANIMATION ── */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            entry.target.textContent = target + '+';
            clearInterval(timer);
          } else {
            entry.target.textContent = Math.floor(current);
          }
        }, 30);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}
animateCounters();

/* ── TESTIMONIALS ── */
function initTestimonials() {
  const testimonials = document.querySelectorAll('.testimonial');
  const dotsContainer = document.getElementById('testimonialDots');
  if (!testimonials.length || !dotsContainer) return;

  let currentIndex = 0;

  testimonials.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonial-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    dotsContainer.appendChild(dot);
  });

  function goToTestimonial(index) {
    testimonials[currentIndex].classList.remove('active');
    dotsContainer.children[currentIndex].classList.remove('active');
    currentIndex = index;
    testimonials[currentIndex].classList.add('active');
    dotsContainer.children[currentIndex].classList.add('active');
  }

  setInterval(() => {
    goToTestimonial((currentIndex + 1) % testimonials.length);
  }, 5000);
}
initTestimonials();

/* ── FEATURED PRODUCTS (Homepage) ── */
function renderFeaturedProducts() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  const featured = PRODUCTS.filter(p => p.badge).slice(0, 8);
  grid.innerHTML = featured.map((p, i) => createProductCard(p, i * 0.1)).join('');
  initReveal();
}
renderFeaturedProducts();

/* ── ALL PRODUCTS (Products page) ── */
function renderAllProducts(filter = 'all') {
  const grid = document.getElementById('allProductsGrid');
  const countEl = document.getElementById('productsCount');
  if (!grid) return;

  let filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  if (countEl) countEl.textContent = `Showing ${filtered.length} pieces`;

  grid.innerHTML = filtered.map((p, i) => createProductCard(p, (i % 4) * 0.08)).join('');
  initReveal();
}

function createProductCard(product, delay = 0) {
  const priceHTML = product.originalPrice
    ? `${formatPrice(product.price)} <span class="original">${formatPrice(product.originalPrice)}</span>`
    : formatPrice(product.price);

  const badgeHTML = product.badge
    ? `<div class="product-badge">${product.badge}</div>`
    : '';

  const colorsHTML = product.colors.map(c =>
    `<div class="product-color-dot" style="background:${c}"></div>`
  ).join('');

  return `
    <div class="product-card reveal" style="transition-delay: ${delay}s" onclick="window.location.href='product-detail.html?id=${product.id}'">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${badgeHTML}
        <div class="product-actions">
          <button class="product-action-btn" title="Add to Wishlist"><i class="far fa-heart"></i></button>
          <button class="product-action-btn" title="Quick View"><i class="far fa-eye"></i></button>
          <button class="product-action-btn" title="Add to Bag"><i class="fas fa-shopping-bag"></i></button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">${priceHTML}</div>
        <div class="product-colors">${colorsHTML}</div>
      </div>
    </div>
  `;
}

/* ── FILTER BUTTONS ── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAllProducts(btn.dataset.filter);
  });
});

/* ── SORT ── */
const sortSelect = document.getElementById('sortSelect');
if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    const activeFilter = document.querySelector('.filter-btn.active');
    const filter = activeFilter ? activeFilter.dataset.filter : 'all';

    let filtered = filter === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.category === filter);

    switch (sortSelect.value) {
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'name-asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'newest': filtered.sort((a, b) => b.id - a.id); break;
    }

    const grid = document.getElementById('allProductsGrid');
    if (grid) {
      grid.innerHTML = filtered.map((p, i) => createProductCard(p, (i % 4) * 0.08)).join('');
      initReveal();
    }
  });
}

/* ── PRODUCT DETAIL ── */
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  if (!productId) return;

  const product = getProductById(productId);
  if (!product) return;

  document.title = `${product.name} — MAISON NOIR`;

  const mainImg = document.getElementById('mainProductImage');
  const nameEl = document.getElementById('productDetailName');
  const brandEl = document.getElementById('productDetailBrand');
  const priceEl = document.getElementById('productDetailPrice');
  const descEl = document.getElementById('productDetailDesc');

  if (mainImg) mainImg.src = product.image;
  if (nameEl) nameEl.textContent = product.name;
  if (brandEl) brandEl.textContent = product.brand;
  if (priceEl) priceEl.textContent = formatPrice(product.price);
  if (descEl) descEl.textContent = product.desc;

  const relatedGrid = document.getElementById('relatedProducts');
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map((p, i) => createProductCard(p, i * 0.1)).join('');
    initReveal();
  }
}
initProductDetail();

/* ── STORE LOCATOR ── */
function initStoreLocator() {
  const mapEl = document.getElementById('map');
  const storeList = document.getElementById('storeList');
  const storeSearch = document.getElementById('storeSearch');

  if (!mapEl || typeof L === 'undefined') return;

  const map = L.map('map', {
    zoomControl: false
  }).setView([30, 10], 2);

  L.control.zoom({ position: 'topright' }).addTo(map);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    maxZoom: 19
  }).addTo(map);

  const goldIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 14px; height: 14px;
      background: #c9a96e;
      border: 2px solid #0a0a0a;
      border-radius: 50%;
      box-shadow: 0 0 12px rgba(201,169,110,0.5);
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });

  const markers = {};

  STORES.forEach(store => {
    const marker = L.marker([store.lat, store.lng], { icon: goldIcon }).addTo(map);
    marker.bindPopup(`
      <span class="map-popup-type">${store.type}</span>
      <h4>${store.name}</h4>
      <p>${store.address}</p>
      <p style="margin-top: 4px; color: #c9a96e !important; font-size: 0.75rem !important;">${store.hours}</p>
    `);
    markers[store.id] = marker;
  });

  function renderStoreList(stores) {
    if (!storeList) return;
    storeList.innerHTML = stores.map(store => `
      <div class="store-item" data-id="${store.id}">
        <div class="store-item-type">${store.type}</div>
        <div class="store-item-name">${store.name}</div>
        <div class="store-item-address">${store.address}</div>
        <div class="store-item-hours">${store.hours}</div>
        <div class="store-item-distance">${store.phone}</div>
      </div>
    `).join('');

    document.querySelectorAll('.store-item').forEach(item => {
      item.addEventListener('click', () => {
        const storeId = parseInt(item.dataset.id);
        const store = STORES.find(s => s.id === storeId);
        if (!store) return;

        document.querySelectorAll('.store-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        map.flyTo([store.lat, store.lng], 14, { duration: 1.5 });
        markers[store.id].openPopup();
      });
    });
  }

  renderStoreList(STORES);

  if (storeSearch) {
    storeSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const filtered = STORES.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.address.toLowerCase().includes(query) ||
        s.type.toLowerCase().includes(query)
      );
      renderStoreList(filtered);
    });
  }
}
initStoreLocator();

/* ── SIZE SELECTOR ── */
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.position = 'fixed';
    navLinks.style.top = '60px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(10,10,10,0.98)';
    navLinks.style.flexDirection = 'column';
    navLinks.style.padding = '2rem';
    navLinks.style.gap = '1.5rem';
    navLinks.style.zIndex = '999';
  });
}

/* ── PARALLAX on scroll ── */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
  }
});

/* ── Initialize products page ── */
if (document.getElementById('allProductsGrid')) {
  renderAllProducts();
}
