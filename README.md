# DEMEL DETAILING SERVICES — Website

A minimal, corporate website in flat black and gold: 8 pages, responsive, no build step.
Hosted on Vercel; any static host (Netlify, Cloudflare Pages, GitHub Pages or shared hosting) also works.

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
The site is designed to look complete without photos. The **Our Work** page shows placeholder tiles
(the logo on a dark panel) until real photos are added:

- Put images in `assets/img/gallery/` (about 1600px wide, under 300 KB each) and list them in `config.js`
  (examples are in the file). Single photos and before/after pairs are both supported.
- Use real photos of the business's own work only.

## Logo & sharing
- `assets/img/logo.png`: flat gold logo on a transparent background (used in the header, menu, footer and gallery tiles).
- `assets/img/og.png`: the 1200×630 image shown when the link is shared on WhatsApp, iMessage, Facebook, X or LinkedIn.
- If the site moves to its own domain, update `SITE_URL` in the `og:` and `twitter:` tags of each page.

## 3. Prices
Edit `pricing.html`. Each package price currently says "Price on request" (prices also appear on the home page, `index.html`); replace it with e.g. `From $60` (in the right currency).
Remove any package or add-on the business does not offer.

## 4. Before going live (from the brief)
- [ ] Remove services the business does not actually offer (`services.html`, `pricing.html`, booking form in `book.html`)
- [ ] Fill in every value in `config.js`
- [ ] Replace the placeholder review cards in `testimonials.html` with **genuine** reviews (with permission)
- [ ] Edit the About copy to reflect the real story/experience
- [ ] Add real photos + logo (the current logo is a text wordmark)
- [ ] Update the email domain if `demeldetailing.com` is not the real domain
- [ ] Test: click-to-call, WhatsApp, email and the booking form on a phone
- [ ] Confirm who owns the domain, hosting and admin logins

## How the booking & contact forms work
No server needed. The visitor fills in the form, then sends a pre-written message by **WhatsApp** or **email**.
For a classic inbox submission instead, connect the form to Netlify Forms or Formspree (a small change to `main.js`).
