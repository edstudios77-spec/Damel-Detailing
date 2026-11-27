# DAMEL DETAILING SERVICES — Website

A minimal, type-led website in the black-and-gold direction from the brief: 8 pages, responsive, no build step.
Upload this whole folder to any static host (Netlify, Cloudflare Pages, GitHub Pages or shared hosting) and it works.

| Page | File |
|---|---|
| Home | `index.html` |
| About Us | `about.html` |
| Our Services | `services.html` |
| Packages & Pricing | `pricing.html` |
| Gallery | `gallery.html` |
| Testimonials | `testimonials.html` |
| Contact Us | `contact.html` |
| Book an Appointment | `book.html` |

## 1. Update details in ONE place — `assets/js/config.js`
Phone, **WhatsApp number**, email, location/service area, opening hours, social links, the Google Maps embed,
the service arrangement (`visit` / `mobile` / `both`), and gallery photos are all set here and appear on every page.

- WhatsApp: digits only in international format (e.g. `447700900123`). Until it is set, the WhatsApp buttons go to the Contact page.
- Empty social links are hidden automatically.

## 2. Photos
Until real photos are added, image areas show a dark "gloss" surface (light moving across black paint).
To use a photo, add an `<img>` inside that block and add the class `has-img`:

```html
<div class="gloss hero-visual has-img"><img src="assets/img/hero.jpg" alt="Freshly detailed black car"></div>
```

- **Home hero:** the wide block under the headline in `index.html` (use about 2400px wide, under 400 KB).
- **Paint care / About:** the tall blocks in `index.html` and `about.html` (4:5 portrait).
- **Work / gallery:** put images in `assets/img/gallery/` and list them in `config.js` (examples in the file). Before/after pairs are supported.
- Use real photos of the business's own work only.

## 3. Prices
Edit `pricing.html`. Each package price currently says "Price on request" (prices also appear on the home page, `index.html`); replace it with e.g. `From $60` (in the right currency).
Remove any package or add-on the business does not offer.

## 4. Before going live (from the brief)
- [ ] Remove services the business does not actually offer (`services.html`, `pricing.html`, booking form in `book.html`)
- [ ] Fill in every value in `config.js`
- [ ] Replace the placeholder review cards in `testimonials.html` with **genuine** reviews (with permission)
- [ ] Edit the About copy to reflect the real story/experience
- [ ] Add real photos + logo (the current logo is a text wordmark)
- [ ] Update the email domain if `dameldetailing.com` is not the real domain
- [ ] Test: click-to-call, WhatsApp, email and the booking form on a phone
- [ ] Confirm who owns the domain, hosting and admin logins

## How the booking & contact forms work
No server needed. The visitor fills in the form, then sends a pre-written message by **WhatsApp** or **email**.
For a classic inbox submission instead, connect the form to Netlify Forms or Formspree (a small change to `main.js`).
