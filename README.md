# Rayogold Accessories

A modern, mobile-first boutique site for fine **gold accessories**, plus a
password-protected **admin** to manage the collection. No prices are shown —
customers browse and reach out (WhatsApp / Telegram / Email / Instagram / Call)
to enquire, and prices are agreed personally because gold rates change daily.

- **Public site** — hero with a light CSS 3D gold ring, category filter, image
  gallery with a lightbox (multiple photos per piece), and one-tap enquiry links.
- **Admin** (`/admin`) — create / edit / delete products, manage categories,
  upload multiple images per product (direct to Cloudinary).
- **Stack** — Next.js 16 (App Router) · Tailwind CSS v4 · MongoDB (Mongoose) ·
  Cloudinary · deploys free on Vercel.

The site runs in **sample mode** out of the box (demo pieces, read-only) until
you add your database + image keys.

---

## 1. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (public site) and http://localhost:3000/admin (admin).

Your environment lives in `.env.local` (already created). A strong admin
password was generated for you there:

```
ADMIN_PASSWORD=Luxe-dc380fa0-82
```

Change it anytime — just edit `.env.local` and restart `npm run dev`.

---

## 2. Connect the database (MongoDB Atlas — free)

1. Create a free account at https://www.mongodb.com/cloud/atlas and add a free
   **M0** cluster.
2. **Database Access** → add a user with a password.
3. **Network Access** → allow your IP (or `0.0.0.0/0` for anywhere).
4. **Connect → Drivers** → copy the connection string and paste it into
   `.env.local`:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

Restart the dev server. The "sample mode" banner disappears and the admin can
save.

Optional — load the starter categories + sample pieces:

```bash
npm run seed
```

---

## 3. Connect image hosting (Cloudinary — free)

1. Create a free account at https://cloudinary.com.
2. On the **Dashboard**, copy your **Cloud name**, **API Key**, and
   **API Secret** into `.env.local`:

```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Restart. You can now upload photos from the admin. Uploads go straight from the
browser to Cloudinary using a short-lived signature, and deleting a product (or
removing a photo) also removes it from Cloudinary.

---

## 4. Contact channels

These power the enquiry buttons and are safe to expose (they're public links).
Fill in whichever you use in `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=2348012345678     # digits only, international
NEXT_PUBLIC_TELEGRAM_USERNAME=rayogold         # without @
NEXT_PUBLIC_CONTACT_EMAIL=hello@rayogold.com
NEXT_PUBLIC_PHONE_NUMBER=+2348012345678

# Socials — handle only, without @ (any left blank are hidden)
NEXT_PUBLIC_INSTAGRAM_USERNAME=rayogold
NEXT_PUBLIC_FACEBOOK_USERNAME=rayogold          # the part after facebook.com/
NEXT_PUBLIC_TIKTOK_USERNAME=rayogold
NEXT_PUBLIC_SNAPCHAT_USERNAME=rayogold          # the part after snapchat.com/add/
```

Any channel you leave blank is simply hidden. WhatsApp/Telegram/Email enquiries
open pre-filled with the product name; socials open the profile. The site also
supports **light & dark mode** — visitors can toggle it in the header, and it
follows their device preference by default.

---

## 5. Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Import it at https://vercel.com/new.
3. In the project's **Settings → Environment Variables**, add every variable
   from `.env.local` (Vercel does not read that file).
4. Deploy. Add your custom domain under **Settings → Domains** when ready.

> Keep `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` secret. Never commit
> `.env.local` (it's already git-ignored).

---

## Project structure

```
src/
  app/
    page.js                 # public landing page
    layout.js               # fonts, SEO metadata, favicon
    icon.svg                # brand favicon (gold gem)
    admin/
      login/page.js         # admin login
      page.js               # admin dashboard (products + categories)
    api/
      products/...          # public GET, admin POST/PUT/DELETE
      categories/...        # public GET, admin POST/PUT/DELETE
      auth/login|logout/... # session cookie
      upload/sign|delete/.. # Cloudinary signature + delete
  components/               # Navbar, Hero, Catalog, ProductCard/Modal, ...
    admin/                  # ProductForm, ImageUploader, CategoryManager
  lib/                      # mongodb, cloudinary, auth, site config, data
  models/                  # Product, Category (Mongoose)
  proxy.js                  # gates /admin behind the session cookie
scripts/seed.mjs            # optional starter data
```

## Notes

- **Name, image and category are required** on a product; **description is
  optional**. Every product needs at least one image; you can add several.
- Renaming a category updates all its products automatically. A category can
  only be deleted once it has no products.
- Fully responsive (public site and admin) and respects `prefers-reduced-motion`.
