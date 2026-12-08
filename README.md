# Zero Excuse Fitness Online Store

- **Author:** Christopher Cruz
- **Course:** SDC260 Web Development I
- **Started:** November 13, 2026

## Purpose

Zero Excuse Fitness is a gym apparel brand built around one message: no excuses, just work. This website is the brand's online store. Customers can shop a men's line (tees, dry-fit shirts, hoodies, sweats, shorts, hats) and a women's line (leggings, sports bras, fitted and crop tees, hoodies, joggers, hats), pick a size and color, add items to a cart, and check out.

The site is built by hand with HTML, CSS and JavaScript. It is designed to be accessible, with readable color contrast (at least 4.5:1), clear navigation and alt text on every product image.

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Hero, Shop Men and Shop Women photo tiles, category buttons, Oversized tile, best sellers, email signup |
| Shop All | `shop.html` | Every product, built from the JavaScript products array |
| Men | `men.html` | Men's line: category tiles, color and fit filters |
| Women | `women.html` | Women's line: category tiles, color and fit filters |
| Women's Leggings | `women-leggings.html` | Category view with working color filter and price sort |
| Oversized | `oversized.html` | Collection of every oversized item |
| Product | `product.html` | Photos, size and color choices, stock label, Add to Cart |
| Cart | `cart.html` | Items, quantities and totals (updates as quantities change) |
| Checkout | `checkout.html` | Shipping form, purchase form with coupon codes, validation, order confirmation |
| Contact | `contact.html` | Contact form with validation |
| About | `about.html` | The Zero Excuse story and mission |

## Brand Colors

| Color | Hex | Use |
| --- | --- | --- |
| Gym Black | `#0D0D0D` | Page background |
| Charcoal | `#1E1E1E` | Header, footer, product cards |
| Chalk White | `#FFFFFF` | Body and button text |
| Excuse Orange | `#F5A623` | Headings, prices, links |
| Zero Red | `#B71C1C` | Primary buttons |
| Bone Cream | `#EDE6D6` | Light section backgrounds |
| Steel Grey | `#A3A3A3` | Secondary text |

## Feature Roadmap

About 53 hours over five weeks: HTML first (the frame), then CSS (the finish), then JavaScript (the wiring).

### Week 1: Planning and setup (due Nov 15, 2026)
- [x] Write the proposal, data model and site map (4 hrs)
- [x] Build the palette in Coolors and test it in WebAIM (1 hr)
- [x] Create this repository with `index.html` and `README.md` (1 hr)

### Week 2: Page structure (HTML) and brand styling (CSS) (due Nov 22, 2026)
> Roadmap update: the course's Week 2 project asks for HTML **and** an external stylesheet with a responsive layout, so the core of Week 3 (brand styling) and part of Week 4 (Flexbox layout and media queries) moved into Week 2.

- [x] Build the shared header, nav, promo bar and footer (2 hrs)
- [x] Build the Homepage with Shop Men and Shop Women photo tiles, category buttons, the Oversized tile and best sellers (2 hrs)
- [x] Build the Men and Women pages, one category view (Women's Leggings) and the Oversized collection page (3 hrs)
- [x] Build the Product, Cart, Checkout and About pages (3 hrs)
- [x] Add product images with alt text; labeled placeholders where photos are still coming (1 hr)
- [x] Create `css/styles.css` with the brand palette, fonts, header, tiles, product cards, buttons and forms (moved up from Week 3)
- [x] Lay out tiles and product grids with Flexbox, and add media queries for tablet and phone (moved up from Week 4)

### Week 3: Brand styling, CSS (due Nov 29, 2026)
- [x] Set palette colors and fonts as CSS variables (2 hrs) - done in the 3.6 milestone
- [x] Style the header, tiles, product cards and buttons (4 hrs) - done early in Week 2
- [ ] Polish the forms; visible focus states are already in place (2 hrs)
- [x] Real product photos for all 14 products (made in Higgsfield in the 4.7 milestone)
- [ ] Add lifestyle photos to the Shop Men and Shop Women tiles

### Week 4: Responsive layout and visual effects, CSS (due Dec 6, 2026)
- [x] Lay out tiles and product grids with Flexbox (3 hrs) - done early in Week 2
- [x] Add media queries for tablet and phone (3 hrs) - done early in Week 2
- [ ] Build a mobile menu toggle (2 hrs)
- [ ] Add the hero image with a slow zoom, off for prefers-reduced-motion (1 hr)
- [ ] Add the front/back photo flip on hover or tap (2 hrs)

### Week 3 course milestone: 3.6 Make It Click (Dec 2026)
> Roadmap update: the course's 3.6 project asks for JavaScript product display, form validation and a coupon discount, so most of my Week 5 JavaScript work moved up into this milestone.

- [x] Store 14 products in a JavaScript array and build the Shop All, Men, Women, Leggings, Oversized and Best Sellers grids from it with loops
- [x] Show Sold Out and Low Stock labels from stock counts
- [x] Leggings color filter and price sort
- [x] Cart built from a cart array: change quantity (0 removes), subtotal, discount, shipping and total; cart count in the menu
- [x] Contact page with a validated contact form (email and message required)
- [x] Checkout shipping form and purchase form with JavaScript validation (regular expressions) and an order confirmation
- [x] Coupon codes: ZEROEXCUSE10 (10% off), NOEXCUSES20 (20% off), HOODIE15 (15% off hoodies only); invalid codes are rejected and prices update across the site
- [x] Email signup validation on the homepage

### Week 4 course milestone: 4.7 Smart Cart (Dec 2026)
Built the full shopping cart and inventory system.

- [x] Add to Cart button on every product card; adding the same item again raises the quantity
- [x] Cart page: item names, prices and quantities, plus and minus buttons, Remove buttons, Clear Cart and a Checkout button
- [x] Cart and stock counts saved in localStorage so they stay after a refresh
- [x] Visual feedback when an item is added: an "added to your cart" message slides up and the Cart link in the menu pops and glows
- [x] Inventory: adding lowers stock, removing raises it; at zero the card grays out, the button turns off and an Out of Stock tooltip follows the cursor
- [x] Checkout clears the cart and shows an order confirmation with an order number, the items bought and the total

### Week 5: Interactivity and launch, JavaScript (due Dec 13, 2026)
- [x] Store products in a JavaScript array and build the Men, Women, category and Oversized pages from it (5 hrs) - done early in 3.6
- [ ] Add the gender and fit filters, and swap the product photo when a garment color is picked (3 hrs) - color filter done on Leggings
- [x] Show Sold Out and Low Stock labels from stock counts (1 hr) - done early in 3.6
- [x] Build the cart: add to cart buttons and remove buttons (4 hrs) - finished in the 4.7 milestone
- [x] Validate the checkout and email signup forms; show an order confirmation (2 hrs) - done early in 3.6
- [ ] Test links and accessibility; publish with GitHub Pages (2 hrs)

### Phase 2 (after the course)
- Looping hero video with a pause button
- Full 360° drag-to-spin product viewer
- Connect real orders to a print-on-demand partner
- Customer reviews
- Real payment processing
