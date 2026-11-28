/* =========================================================
   DEMEL DETAILING SERVICES — SITE SETTINGS
   ---------------------------------------------------------
   Edit the values below to update contact details, opening
   hours, social links and gallery photos across EVERY page.
   Leave a value as "" to hide it.
   ========================================================= */
window.DEMEL = {
  // Phone number as it should appear on screen
  phoneDisplay: "+00 000 000 0000",
  // Same number in international format, digits only with leading + (used for click-to-call)
  phoneLink: "+000000000000",

  // WhatsApp number: international format, DIGITS ONLY, no +, spaces or leading zeros
  // e.g. 447700900123
  whatsapp: "",

  email: "hello@demeldetailing.com",

  // Shown in the footer and on the Contact page
  location: "Service area to be confirmed",

  // "visit"  = customers bring the vehicle to you
  // "mobile" = you go to the customer
  // "both"   = both options offered (shows a choice on the booking form)
  serviceArrangement: "both",

  // Google Maps: paste the "Embed a map" iframe src here, or leave "" to hide the map
  mapEmbedUrl: "",
  // Optional "Get directions" link (Google Maps share link)
  directionsUrl: "",

  hours: [
    ["Monday – Friday", "8:00 – 18:00"],
    ["Saturday", "8:00 – 16:00"],
    ["Sunday", "By appointment"]
  ],

  socials: {
    instagram: "",
    facebook: "",
    tiktok: ""
  },

  /* GALLERY
     Put photos in assets/img/gallery/ then list them here.
     Single photo:     { src: "assets/img/gallery/bmw-polish.jpg", caption: "Machine polish – BMW 3 Series", category: "exterior" }
     Before & after:   { before: "assets/img/gallery/seat-before.jpg", after: "assets/img/gallery/seat-after.jpg", caption: "Seat stain removal", category: "interior" }
     Categories: exterior, interior, paint, engine, wheels
     While this list is empty, the gallery shows placeholder tiles. */
  gallery: []
};
