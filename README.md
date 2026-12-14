# Zero Excuse Fitness Online Store

- **Author:** Christopher Cruz
- **Course:** SDC260 Web Development I
- **Started:** November 13, 2026
- **Current milestone:** 5.5 Grand Opening (December 13, 2026)
- **Live site:** https://pktwolf.github.io/zero-excuse-fitness/

## Purpose

Zero Excuse Fitness is a gym apparel brand built around one message: no excuses, just work. This website is the brand's online store. Shoppers can browse a men's line and a women's line, filter by line, fit, color and price, open any product to pick a color, size and quantity, manage a cart that remembers them, and check out with a coupon code.

The site is built by hand with HTML, CSS and JavaScript, with no frameworks. It is designed to be accessible, with readable color contrast (at least 4.5:1), a skip link, visible focus outlines, keyboard-friendly controls, a reduced-motion mode and alt text on every product image.

## How to Run It

Visit the live site, or run it locally:

1. Clone or download this repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Show Preview** (Live Preview extension). The site opens at `http://127.0.0.1:3000`.
4. Open **Network Test** in the footer to confirm the site is running on the local server.

Opening the files straight from the folder (`file://`) also works for shopping, but cookies need a server, so the Network Test page will report **No Network Detected** and won't save the launch time.

## Features

### Shopping
- **14 products** stored in one JavaScript array. Every grid on the site (Shop All, Men, Women, Leggings, Oversized, Best Sellers) is built from it with loops.
- **Shop All filters** for line (men or women), fit (regular or oversized) and price sort. Unisex items show for both lines.
- **Leggings filters** for color and price sort.
- **Product page** built from the product in the address (`product.html?id=pocket-leggings`). It shows the photos, price, stock, description, material, and color and size choices, and validates the quantity before adding to the cart.
- **Front/back photo flip** on product cards that have a back photo (hover or keyboard focus).
- **Stock labels:** In stock, Low Stock (5 or fewer) and Out of Stock. Sold-out cards gray out and show a tooltip that follows the cursor.

### Cart and checkout
- Add to Cart on every card and on the product page. The same item with the same color and size raises the quantity.
- Cart page with plus and minus buttons, Remove, Clear Cart, subtotal, discount, shipping and total.
- Cart, stock and coupon saved in **localStorage** so they survive a refresh.
- "Added to your cart" message and a pop on the Cart link when something is added.
- Coupon codes: `ZEROEXCUSE10` (10% off), `NOEXCUSES20` (20% off), `HOODIE15` (15% off hoodies only).
- Checkout shipping and purchase forms validated with regular expressions, then an order confirmation with an order number.

### Network Connection Test (`network.html`)
- Reads the page address with `location` and shows the **Local Host Name**, **Current Communication Port** and **Current Transmission Protocol**.
- Shows the **Last Time Launched** from a cookie named `zefLastLaunch`, then saves the current time for next visit (kept for 30 days). The first visit shows "(first launch)".
- A status banner turns green with a pulsing light for a local server or live host, and red when the page is opened as a file.
- **Run Test Again** reloads the page and runs the test fresh.

### Layout and accessibility
- One shared stylesheet with the brand colors stored as CSS variables.
- Responsive Flexbox and Grid layouts for desktop, tablet and phone.
- **Mobile menu:** under 700px the links fold into a Menu button (`aria-expanded` updates when it opens).
- **Hero photo** with a slow zoom. Shoppers with reduced motion turned on get no zoom, pulse or fades.
- Lifestyle photos on the Shop Men and Shop Women tiles.
- Skip link, focus outlines, labeled forms, error messages read by screen readers (`aria-live`), and red borders on invalid fields.

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Hero with slow zoom, Shop Men and Shop Women photo tiles, category buttons, best sellers, email signup |
| Shop All | `shop.html` | Every product with line, fit and price filters |
| Men | `men.html` | Men's and unisex products, one grid per category |
| Women | `women.html` | Women's and unisex products, one grid per category |
| Women's Leggings | `women-leggings.html` | Leggings with color filter and price sort |
| Oversized | `oversized.html` | Every oversized item |
| Product | `product.html` | Any product by `?id=`, with color, size, quantity and Add to Cart |
| Cart | `cart.html` | Items, quantity controls, Remove, Clear Cart and totals |
| Checkout | `checkout.html` | Shipping and purchase forms, coupon codes, order confirmation |
| Contact | `contact.html` | Contact form with validation |
| About | `about.html` | The Zero Excuse story and mission |
| Network Test | `network.html` | Host name, port, protocol and last launch time |

## Project Structure

```
zero-excuse-fitness/
├── index.html            Home
├── shop.html             Shop All
├── men.html              Men
├── women.html            Women
├── women-leggings.html   Women's Leggings
├── oversized.html        Oversized collection
├── product.html          Product details
├── cart.html             Cart
├── checkout.html         Checkout
├── contact.html          Contact
├── about.html            About
├── network.html          Network Connection Test
├── css/
│   └── styles.css        Shared stylesheet for every page
├── js/
│   └── script.js         Products, cart, filters, forms, menu and network test
├── images/               Logo, favicon and product photos
└── README.md
```

## Saved Data

| Name | Type | What it holds |
| --- | --- | --- |
| `zefCart` | localStorage | Items in the cart (id, quantity, color and size) |
| `zefStock` | localStorage | Stock left for each product |
| `zefCoupon` | localStorage | The coupon that is applied |
| `zefLastOrder` | localStorage | The last order, for the confirmation |
| `zefLastLaunch` | Cookie (30 days) | The last time the site was launched on a server |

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

About 53 hours planned over five weeks: HTML first (the frame), then CSS (the finish), then JavaScript (the wiring).

### Week 1: Planning and setup
- [x] Write the proposal, data model and site map (4 hrs)
- [x] Build the palette in Coolors and test it in WebAIM (1 hr)
- [x] Create this repository with `index.html` and `README.md` (1 hr)

### Week 2: Page structure (HTML) and brand styling (CSS)
- [x] Build the shared header, nav, promo bar and footer (2 hrs)
- [x] Build the Homepage, Men, Women, Leggings, Oversized, Product, Cart, Checkout and About pages (8 hrs)
- [x] Add product images with alt text (1 hr)
- [x] Create `css/styles.css` with the brand theme, and Flexbox layouts with tablet and phone media queries (moved up from Weeks 3 and 4)

### Week 3: Brand styling and the 3.6 Make It Click milestone
- [x] Palette colors and fonts as CSS variables (2 hrs)
- [x] Style the header, tiles, product cards and buttons (4 hrs)
- [x] Products array and loop-built grids, stock labels, Leggings filter, cart array, coupon codes, validated contact, checkout and signup forms
- [x] Polish the forms: focus states, `aria-live` errors and red borders on invalid fields (2 hrs) - finished in 5.5
- [x] Real product photos for all 14 products (made in Higgsfield in 4.7)
- [x] Lifestyle photos on the Shop Men and Shop Women tiles - finished in 5.5

### Week 4: Responsive layout, visual effects and the 4.7 Smart Cart milestone
- [x] Flexbox grids and media queries (6 hrs)
- [x] Full cart with localStorage, inventory, sold-out tooltip and checkout confirmation
- [x] Mobile menu toggle (2 hrs) - finished in 5.5
- [x] Hero image with a slow zoom, off for prefers-reduced-motion (1 hr) - finished in 5.5
- [x] Front/back photo flip on hover or focus (2 hrs) - finished in 5.5

### Week 5: 5.5 Grand Opening
- [x] Network Connection Test page with host name, port, protocol and a last-launch cookie
- [x] Gender (line) and fit filters on Shop All (3 hrs)
- [x] Product page built from the products array for all 14 products, with color, size and quantity
- [x] Test every link and image alt text; test on a local server and from the file (2 hrs)
- [x] Publish with GitHub Pages (live at https://pktwolf.github.io/zero-excuse-fitness/)

### Phase 2 (after the course)
- Swap the product photo when a garment color is picked (needs a photo for each color)
- Looping hero video with a pause button
- Full 360° drag-to-spin product viewer
- Connect real orders to a print-on-demand partner
- Customer reviews
- Real payment processing
