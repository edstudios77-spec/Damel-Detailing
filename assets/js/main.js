/* DEMEL DETAILING SERVICES — site behaviour. Settings live in config.js */
(function () {
  "use strict";
  var C = window.DEMEL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  function waUrl(msg) {
    if (!C.whatsapp) return "";
    return "https://wa.me/" + C.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  function mailUrl(subject, body) {
    return "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  /* ---------- Menu ---------- */
  var openBtn = $(".hdr .menu-btn");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
  $$(".menu-close, .menu nav a").forEach(function (el) { el.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Header border on scroll ---------- */
  var hdr = $(".hdr");
  function onScroll() { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Contact details everywhere ---------- */
  $$(".js-phone").forEach(function (el) {
    if (!C.phoneDisplay) { (el.closest("li") || el).remove(); return; }
    el.href = "tel:" + C.phoneLink;
    el.textContent = C.phoneDisplay;
  });
  $$(".js-email").forEach(function (el) {
    if (!C.email) { (el.closest("li") || el).remove(); return; }
    el.href = "mailto:" + C.email;
    el.textContent = C.email;
  });
  $$(".js-wa").forEach(function (el) {
    var url = waUrl(el.getAttribute("data-msg") || "Hi DEMEL, I'd like to ask about a detail.");
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
    else { el.href = "contact.html"; }
  });
  $$(".js-location").forEach(function (el) { el.textContent = C.location || ""; });
  $$(".js-hours").forEach(function (tb) {
    tb.innerHTML = (C.hours || []).map(function (h) { return "<tr><td>" + esc(h[0]) + "</td><td>" + esc(h[1]) + "</td></tr>"; }).join("");
  });

  var socialNames = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" };
  $$(".js-socials-inline").forEach(function (box) {
    var links = [];
    Object.keys(C.socials || {}).forEach(function (k) {
      if (C.socials[k]) links.push('<a href="' + esc(C.socials[k]) + '" target="_blank" rel="noopener">' + (socialNames[k] || k) + "</a>");
    });
    box.innerHTML = links.join(" &nbsp;&middot;&nbsp; ");
  });
  $$(".js-socials").forEach(function (box) {
    var html = "";
    Object.keys(C.socials || {}).forEach(function (k) {
      if (C.socials[k]) html += '<li><a href="' + esc(C.socials[k]) + '" target="_blank" rel="noopener">' + (socialNames[k] || k) + "</a></li>";
    });
    if (html) box.innerHTML = html; else (box.parentElement.tagName === "DIV" ? box.parentElement : box).remove();
  });

  $$(".js-map").forEach(function (box) {
    if (C.mapEmbedUrl) {
      box.innerHTML = '<iframe src="' + esc(C.mapEmbedUrl) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe>';
    } else {
      (box.closest(".map-sec") || box).remove();
    }
  });
  $$(".js-directions").forEach(function (a) {
    if (C.directionsUrl) { a.href = C.directionsUrl; a.target = "_blank"; a.rel = "noopener"; } else a.remove();
  });

  /* ---------- Service arrangement on booking form ---------- */
  var arr = C.serviceArrangement || "both";
  $$("[data-arrangement]").forEach(function (el) {
    if (el.getAttribute("data-arrangement").split(" ").indexOf(arr) === -1) el.remove();
  });

  /* ---------- Gallery ---------- */
  var catNames = { exterior: "Exterior", interior: "Interior", paint: "Paint", engine: "Engine", wheels: "Wheels" };
  function surface(src, alt, tag) {
    var t = tag ? '<span class="tag' + (tag === "After" ? " after" : "") + '">' + tag + "</span>" : "";
    if (src) return '<div class="ph">' + t + '<img class="photo" src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy"></div>';
    return '<div class="ph">' + t + '<img class="mark" src="assets/img/logo.png" alt="" loading="lazy"></div>';
  }
  function renderGallery(box, limit) {
    var items = (C.gallery || []).slice();
    if (!items.length) {
      items = [
        { caption: "Full detail", category: "exterior" },
        { caption: "Seat and carpet clean", category: "interior", pair: true },
        { caption: "Machine polish", category: "paint" },
        { caption: "Wheels and arches", category: "wheels" },
        { caption: "Engine bay", category: "engine", pair: true },
        { caption: "Interior reset", category: "interior" }
      ];
    }
    if (limit) items = items.slice(0, limit);
    box.innerHTML = items.map(function (it, i) {
      var inner;
      if (it.before && it.after) {
        inner = '<div class="pair">' + surface(it.before, it.caption + " before", "Before") + surface(it.after, it.caption + " after", "After") + "</div>";
      } else if (it.pair) {
        inner = '<div class="pair">' + surface("", "", "Before") + surface("", "", "After") + "</div>";
      } else if (it.src) {
        inner = '<button class="ph" type="button" data-full="' + esc(it.src) + '"><img class="photo" src="' + esc(it.src) + '" alt="' + esc(it.caption || "Detailing work") + '" loading="lazy"></button>';
      } else {
        inner = surface("", "", "");
      }
      return '<figure data-cat="' + esc(it.category || "") + '">' + inner +
        "<figcaption><span>" + esc(it.caption || "") + '</span><span class="mono">' + (catNames[it.category] || "") + "</span></figcaption></figure>";
    }).join("");
  }
  var gal = $("#gallery");
  if (gal) renderGallery(gal);
  var galPrev = $("#gallery-preview");
  if (galPrev) renderGallery(galPrev, 3);

  var filterBtns = $$("#gallery-filters button");
  filterBtns.forEach(function (b) {
    var cat = b.getAttribute("data-filter");
    var n = cat === "all" ? $$("#gallery figure").length : $$('#gallery figure[data-cat="' + cat + '"]').length;
    if (!n && cat !== "all") { b.remove(); return; }
    b.insertAdjacentHTML("beforeend", "<sup>" + n + "</sup>");
    b.addEventListener("click", function () {
      filterBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$("#gallery figure").forEach(function (f) {
        f.style.display = cat === "all" || f.getAttribute("data-cat") === cat ? "" : "none";
      });
    });
  });

  var lb = $(".lightbox");
  if (lb) {
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-full]");
      if (t) { $("img", lb).src = t.getAttribute("data-full"); lb.classList.add("open"); }
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest("button")) lb.classList.remove("open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }

  /* ---------- Forms: compose the request, then send via WhatsApp or email ---------- */
  function val(form, name) {
    var els = form.querySelectorAll("[name='" + name + "']");
    if (!els.length) return "";
    if (els[0].type === "checkbox" || els[0].type === "radio") {
      return Array.prototype.filter.call(els, function (e) { return e.checked; }).map(function (e) { return e.value; }).join(", ");
    }
    return els[0].value.trim();
  }

  function wireForm(form, build, subject) {
    var box = document.getElementById(form.getAttribute("data-msg"));
    var group = form.querySelector("[data-require-one]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (group) {
        var first = group.querySelector("input");
        first.setCustomValidity(group.querySelector("input:checked") ? "" : "Please choose at least one service.");
      }
      if (!form.reportValidity()) return;
      var text = build(form);
      var wa = $(".js-send-wa", box), em = $(".js-send-email", box);
      if (C.whatsapp) { wa.href = waUrl(text); wa.hidden = false; } else wa.hidden = true;
      if (C.email) {
        em.href = mailUrl(subject, text); em.hidden = false;
        if (!C.whatsapp) em.className = "btn btn-gold js-send-email";
      } else em.hidden = true;
      $(".js-summary", box).textContent = text;
      form.hidden = true;
      box.hidden = false;
      box.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    if (group) $$("input", group).forEach(function (i) {
      i.addEventListener("change", function () { group.querySelector("input").setCustomValidity(""); });
    });
    $(".js-edit", box).addEventListener("click", function () { form.hidden = false; box.hidden = true; });
  }

  var booking = $("#booking-form");
  if (booking) {
    var d = $("input[type=date]", booking);
    if (d) {
      var t = new Date();
      d.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    }
    var pre = new URLSearchParams(location.search).get("service");
    if (pre) $$("input[name=services]", booking).forEach(function (i) { if (i.value === pre) i.checked = true; });

    var addr = $("#addr-field", booking);
    function syncAddr() {
      if (!addr) return;
      var mobile = arr === "mobile" || /^Mobile/.test(val(booking, "where"));
      addr.hidden = !mobile;
      $("input", addr).required = mobile;
    }
    $$("input[name=where]", booking).forEach(function (r) { r.addEventListener("change", syncAddr); });
    syncAddr();

    wireForm(booking, function (f) {
      return [
        "Appointment request: DEMEL DETAILING SERVICES",
        "",
        "Name: " + val(f, "name"),
        "Phone: " + val(f, "phone"),
        val(f, "email") && "Email: " + val(f, "email"),
        "Vehicle: " + val(f, "vehicle") + (val(f, "size") ? " (" + val(f, "size") + ")" : ""),
        "Services: " + val(f, "services"),
        val(f, "where") && "Where: " + val(f, "where"),
        val(f, "address") && "Address: " + val(f, "address"),
        "Preferred date: " + val(f, "date") + (val(f, "time") ? ", " + val(f, "time").toLowerCase() : ""),
        "Contact by: " + val(f, "contact"),
        val(f, "notes") && "Notes: " + val(f, "notes")
      ].filter(function (l) { return l !== false && l !== null; }).filter(function (l, i) { return l || i === 1; }).join("\n");
    }, "Appointment request: DEMEL DETAILING SERVICES");
  }

  var contact = $("#contact-form");
  if (contact) {
    wireForm(contact, function (f) {
      return ["Website enquiry: DEMEL DETAILING SERVICES", "",
        "Name: " + val(f, "name"), "Phone: " + val(f, "phone"),
        val(f, "email") ? "Email: " + val(f, "email") : null, "", val(f, "message")
      ].filter(function (l) { return l !== null; }).join("\n");
    }, "Website enquiry: DEMEL DETAILING SERVICES");
  }

  /* ---------- Hero background slideshow ---------- */
  var slides = $$(".hero-bg img");
  var dotsBox = $(".hero-dots");
  if (slides.length > 1 && dotsBox) {
    var idx = 0, timer = null;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Show image " + (i + 1));
      b.addEventListener("click", function () { show(i); restart(); });
      dotsBox.appendChild(b);
      return b;
    });
    function show(i) {
      slides[idx].classList.remove("on");
      dots[idx].removeAttribute("aria-current");
      idx = (i + slides.length) % slides.length;
      slides[idx].classList.add("on");
      dots[idx].setAttribute("aria-current", "true");
    }
    function restart() {
      if (timer) clearInterval(timer);
      if (!still) timer = setInterval(function () { show(idx + 1); }, 6000);
    }
    dots[0].setAttribute("aria-current", "true");
    slides.forEach(function (img) { img.removeAttribute("loading"); });
    restart();
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { clearInterval(timer); timer = null; } else restart();
    });
  } else if (dotsBox) {
    dotsBox.remove();
  }

  /* ---------- Year + reveal ---------- */
  $$(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else {
    $$(".rv").forEach(function (el) { el.classList.add("in"); });
  }
})();
