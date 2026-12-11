/**
 * ============================================================================
 * CENTRAL BUSINESS CONFIGURATION (EDIT HERE)
 * Update shop details, phone/WhatsApp, email, hours, service rates,
 * editable parts list, counters, or customer reviews in this single object.
 * ============================================================================
 */
const SHOP_CONFIG = {
  businessName: "Shri Krishan Auto Mobiles",
  phone: "9929375299",
  whatsappNumber: "919929375299", // Country code (91) + 10-digit mobile number
  email: "Singhpreet75299@gmail.com",
  address: "Main Road, Padampur, near Dahlia Motors",
  owner: "Harpreet Singh",
  partner: "Daljeet Singh",
  workingHours: "Mon – Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM",

  // Highlighted service packages (numeric values power the Price Calculator)
  services: {
    general: { label: "General Service", price: 699 },
    half: { label: "Half Engine Work", price: 3499 },
    full: { label: "Full Engine Work", price: 10000 },
    none: { label: "Parts Only", price: 0 },
  },

  // Common parts for Step 3 of the Price Calculator
  // Set `price: 0` for free items, `minPrice`/`maxPrice` for ranges, `null` for quote, or a numeric ₹ value.
  parts: [
    { id: "brake-shoe", name: "Brake Shoe", price: 150 },
    { id: "brake-pads", name: "Brake Pads (Front Disc)", price: 350 },
    { id: "clutch-plate", name: "Clutch Plate Set", price: 780 },
    { id: "chain-set", name: "Chain & Sprocket Set", price: 650 },
    { id: "race-wire", name: "Race Wire (Accelerator)", price: 120 },
    { id: "meter-wire", name: "Meter Wire", price: 110 },
    { id: "clutch-wire", name: "Clutch Wire", price: 110 },
    { id: "battery", name: "Battery (4Ah / 5Ah)", price: 1250 },
    { id: "seat-cover", name: "Seat Cover", price: 350 },
    { id: "engine-oil", name: "Engine Oil (1L)", price: 400 },
    { id: "washing", name: "Bike Washing", price: 50 },
    { id: "bs6-scan", name: "BS6 Scan", price: 0 },
    { id: "spark-plug", name: "Spark Plug", price: 120 },
    { id: "side-mirror", name: "Side Mirror", price: 140 },
    { id: "air-filter-splendor", name: "Air Filter (Hero Splendor)", price: 150 },
    { id: "air-filter-splendor-bs6", name: "Air Filter (Hero Splendor BS6)", price: 235 },
    { id: "air-filter-platina", name: "Air Filter (Bajaj Platina)", price: 80 },
    { id: "air-filter-platina-bs6", name: "Air Filter (Bajaj Platina BS6)", price: 120 },
    { id: "headlight", name: "Headlight Bulb / Assembly", price: 280 },
    { id: "headlight-tube", name: "Headlight Tube", price: 100 },
    { id: "led-tube", name: "LED Headlight Tube", minPrice: 250, maxPrice: 800 },
    { id: "handle-t-repair", name: "Handle T Repair (Labour)", price: 250 },
    { id: "front-shocker", name: "Front Shocker", price: 600 },
  ],

  // Why Choose Us animated counters (easy to edit)
  stats: {
    happyCustomers: 2500,
    bikesRepaired: 5000,
    yearsExperience: 18,
  },

  // Sample reviews (replace with real customer reviews anytime)
  reviews: [
    {
      name: "Amit Sharma",
      vehicle: "Hero Honda Splendor",
      rating: 5,
      text: "Got my Hero Honda Splendor general service done for ₹699. Harpreet Singh explained everything honestly and my bike pickup and mileage feel brand new.",
    },
    {
      name: "Gurpreet Singh",
      vehicle: "Bajaj Pulsar 150",
      rating: 5,
      text: "My Pulsar had white smoke and low pickup. Daljeet Singh and Harpreet Singh completed the half engine work cleanly within budget. Best bike repair shop in Padampur!",
    },
    {
      name: "Neha Verma",
      vehicle: "Honda Activa / Scooty",
      rating: 5,
      text: "Super convenient workshop on Main Road near Dahlia Motors. Dropped my Scooty in the morning for brake pads and battery work, and picked it up smooth by afternoon.",
    },
    {
      name: "Rajinder Kumar",
      vehicle: "Bajaj Platina",
      rating: 5,
      text: "Genuine spare parts and transparent rates. They always show the old replaced parts and never overcharge. Highly recommended in Padampur.",
    },
  ],
};

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("has-js");

  const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  /* ==========================================================================
     1. HYDRATE CENTRAL CONFIG ACROSS PAGE
     ========================================================================== */
  function hydrateConfig() {
    document.querySelectorAll("[data-config-name]").forEach((el) => {
      el.textContent = SHOP_CONFIG.businessName;
    });
    document.querySelectorAll("[data-config-address]").forEach((el) => {
      el.textContent = SHOP_CONFIG.address;
    });
    document.querySelectorAll("[data-config-owner]").forEach((el) => {
      el.textContent = SHOP_CONFIG.owner;
    });
    document.querySelectorAll("[data-config-partner]").forEach((el) => {
      el.textContent = SHOP_CONFIG.partner;
    });
    document.querySelectorAll("[data-config-hours]").forEach((el) => {
      el.textContent = SHOP_CONFIG.workingHours;
    });
    document.querySelectorAll("[data-config-phone-text]").forEach((el) => {
      el.textContent = SHOP_CONFIG.phone;
    });
    document.querySelectorAll("[data-config-tel]").forEach((el) => {
      el.setAttribute("href", `tel:${SHOP_CONFIG.phone}`);
    });
    document.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = SHOP_CONFIG.email;
      el.setAttribute("href", `mailto:${SHOP_CONFIG.email}`);
    });
    document.querySelectorAll("[data-config-email-icon]").forEach((el) => {
      el.setAttribute("href", `mailto:${SHOP_CONFIG.email}`);
      el.setAttribute("aria-label", `Email ${SHOP_CONFIG.email}`);
    });
    document.querySelectorAll("[data-config-wa]").forEach((el) => {
      const msg = encodeURIComponent(
        `Hello ${SHOP_CONFIG.businessName}, I would like to book a bike service.`
      );
      el.setAttribute("href", `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${msg}`);
    });
    document.querySelectorAll("[data-config-service-price]").forEach((el) => {
      const key = el.getAttribute("data-config-service-price");
      if (key && SHOP_CONFIG.services[key]) {
        el.textContent = formatINR(SHOP_CONFIG.services[key].price);
      }
    });
    document.querySelectorAll("[data-stat-key]").forEach((el) => {
      const key = el.getAttribute("data-stat-key");
      if (key && typeof SHOP_CONFIG.stats[key] === "number") {
        el.setAttribute("data-target", String(SHOP_CONFIG.stats[key]));
        el.textContent = `${SHOP_CONFIG.stats[key].toLocaleString("en-IN")}${el.dataset.suffix || ""}`;
      }
    });
  }

  /* ==========================================================================
     2. LOADING SCREEN
     ========================================================================== */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    const hide = () => preloader.classList.add("is-hidden");
    if (prefersReducedMotion) {
      hide();
      return;
    }

    if (document.readyState === "complete") {
      setTimeout(hide, 240);
    } else {
      window.addEventListener("load", () => setTimeout(hide, 240), { once: true });
      setTimeout(hide, 900);
    }
  }

  /* ==========================================================================
     3. STICKY HEADER, NATIVE <dialog> MOBILE DRAWER & SCROLLSPY
     ========================================================================== */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("drawer-open");
    const closeBtn = document.getElementById("drawer-close");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    // Sticky scroll state
    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Native <dialog> navigation drawer with swipe + light-dismiss
    if (drawer && openBtn && closeBtn) {
      const scroller = drawer.querySelector(".Drawer-scroller");
      const sheet = drawer.querySelector(".Drawer-sheet");
      const drawerLinks = drawer.querySelectorAll("a");

      const openDrawer = async () => {
        drawer.showModal();
        if (!CSS.supports("scroll-initial-target", "nearest")) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }
        scroller.scrollTo({ left: 0, behavior: "auto" });
      };

      const closeDrawer = () => {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
      };

      const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
      const drawerObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries.at(-1);
          if (!entry) return;
          if (entry.intersectionRatio < visibleThreshold && drawer.open) {
            drawer.close();
            openBtn.setAttribute("aria-expanded", "false");
          } else if (entry.intersectionRatio >= 0.99 && drawer.open) {
            openBtn.setAttribute("aria-expanded", "true");
          }
        },
        { root: drawer, threshold: [visibleThreshold, 1] }
      );
      drawerObserver.observe(sheet);

      openBtn.addEventListener("click", openDrawer);
      closeBtn.addEventListener("click", closeDrawer);

      drawer.addEventListener("click", (event) => {
        if (!sheet.contains(event.target)) closeDrawer();
      });

      drawer.addEventListener("cancel", (event) => {
        if (event.cancelable) {
          event.preventDefault();
          closeDrawer();
        }
      });

      drawerLinks.forEach((link) => {
        link.addEventListener("click", closeDrawer);
      });
    }

    // Scrollspy: native CSS scroll-target-group + IntersectionObserver fallback
    const supportsScrollTargetGroup = CSS.supports("scroll-target-group: auto");
    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector(".nav-links a:target-current");
        navLinks.forEach((link) => {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
    } else if ("IntersectionObserver" in window && navLinks.length) {
      const targetSections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const targetHash = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const active = link.getAttribute("href") === targetHash;
              link.classList.toggle("target-current", active);
              link.setAttribute("aria-current", active ? "true" : "false");
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );
      targetSections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ==========================================================================
     4. INTERACTIVE PRICE CALCULATOR (3 STEPS + LIVE ANIMATED TOTAL + WA)
     ========================================================================== */
  function initCalculator() {
    const partsContainer = document.getElementById("parts-list");
    const summaryBike = document.getElementById("summary-bike");
    const summaryService = document.getElementById("summary-service");
    const summaryParts = document.getElementById("summary-parts");
    const summaryTotalEl = document.getElementById("summary-total-value");
    const summaryQuoteBadge = document.getElementById("summary-quote-badge");
    const whatsappBtn = document.getElementById("calc-whatsapp-btn");
    const resetBtn = document.getElementById("calc-reset-btn");

    if (!partsContainer || !summaryTotalEl) return;

    const hasRange = (item) =>
      typeof item.minPrice === "number" && typeof item.maxPrice === "number";

    const getTagLabel = (item) => {
      if (item.price === 0) return "Complimentary";
      if (hasRange(item)) return "Price range";
      if (typeof item.price === "number") return "Starting price";
      return "Price on request";
    };

    // Track per-part state cleanly
    const partState = new Map(
      SHOP_CONFIG.parts.map((part) => [
        part.id,
        {
          id: part.id,
          name: part.name,
          checked: false,
          price: typeof part.price === "number" ? part.price : null,
          minPrice: typeof part.minPrice === "number" ? part.minPrice : null,
          maxPrice: typeof part.maxPrice === "number" ? part.maxPrice : null,
        },
      ])
    );

    // Render Step 3 multi-select parts with editable price fields
    partsContainer.innerHTML = "";
    SHOP_CONFIG.parts.forEach((part) => {
      const row = document.createElement("div");
      row.className = "part-row";
      row.dataset.partId = part.id;

      const checkId = `part-check-${part.id}`;
      const priceId = `part-price-${part.id}`;

      const checkLabel = document.createElement("label");
      checkLabel.className = "part-check-label";
      checkLabel.setAttribute("for", checkId);

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = checkId;
      checkbox.className = "part-checkbox";
      checkbox.name = "calcParts";
      checkbox.value = part.id;

      const nameSpan = document.createElement("span");
      nameSpan.textContent = part.name;

      checkLabel.append(checkbox, nameSpan);

      const editWrap = document.createElement("div");
      editWrap.className = "part-editable-wrap";

      const tag = document.createElement("span");
      tag.className = `part-status-tag${part.price === 0 ? " is-free" : ""}`;
      tag.textContent = getTagLabel(part);

      const inputGroup = document.createElement("div");
      inputGroup.className = "part-price-input-group";

      const currencySpan = document.createElement("span");
      currencySpan.className = "part-currency";
      currencySpan.setAttribute("aria-hidden", "true");
      currencySpan.textContent = part.price === 0 ? "" : "₹";

      const priceInput = document.createElement("input");
      priceInput.type = part.price === 0 || hasRange(part) ? "text" : "number";
      priceInput.id = priceId;
      priceInput.className = `part-price-input${part.price === 0 ? " is-free" : ""}`;
      if (part.price !== 0 && !hasRange(part)) {
        priceInput.min = "0";
        priceInput.step = "10";
        priceInput.inputMode = "numeric";
      }
      priceInput.readOnly = true;
      priceInput.placeholder = "On request";
      priceInput.setAttribute(
        "aria-label",
        part.price === 0
          ? `${part.name} free service`
          : hasRange(part)
            ? `${part.name} price range ${part.minPrice} to ${part.maxPrice} rupees`
            : `${part.name} starting price in rupees`
      );
      if (part.price === 0) {
        priceInput.value = "FREE";
      } else if (hasRange(part)) {
        priceInput.value = `${part.minPrice}–${part.maxPrice}`;
      } else if (typeof part.price === "number") {
        priceInput.value = String(part.price);
      }

      inputGroup.append(currencySpan, priceInput);
      editWrap.append(tag, inputGroup);
      row.append(checkLabel, editWrap);
      partsContainer.appendChild(row);

      checkbox.addEventListener("change", () => {
        const entry = partState.get(part.id);
        entry.checked = checkbox.checked;
        row.classList.toggle("is-selected", checkbox.checked);
        updateSummary();
      });

      priceInput.addEventListener("input", () => {
        const entry = partState.get(part.id);
        const raw = priceInput.value.trim();
        const parsed = raw === "" ? null : Math.max(0, Number(raw));
        entry.price = Number.isFinite(parsed) ? parsed : null;

        // Auto-select part if user types a custom price
        if (entry.price !== null && entry.price > 0 && !checkbox.checked) {
          checkbox.checked = true;
          entry.checked = true;
          row.classList.add("is-selected");
        }

        tag.textContent =
          entry.price !== null && entry.price > 0
            ? `Custom (${formatINR(entry.price)})`
            : "Price on request / editable";
        updateSummary();
      });
    });

    // Smooth animated rupee counter
    let currentDisplayedTotal = SHOP_CONFIG.services.general.price;
    let totalAnimFrame = null;

    function animateTotal(targetTotal) {
      if (totalAnimFrame) cancelAnimationFrame(totalAnimFrame);

      if (prefersReducedMotion) {
        currentDisplayedTotal = targetTotal;
        summaryTotalEl.textContent = formatINR(targetTotal);
        return;
      }

      const startValue = currentDisplayedTotal;
      const diff = targetTotal - startValue;
      if (diff === 0) {
        summaryTotalEl.textContent = formatINR(targetTotal);
        return;
      }

      const duration = 320;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(startValue + diff * eased);
        currentDisplayedTotal = value;
        summaryTotalEl.textContent = formatINR(value);
        if (progress < 1) {
          totalAnimFrame = requestAnimationFrame(step);
        }
      };
      totalAnimFrame = requestAnimationFrame(step);
    }

    function getSelectedBike() {
      const checked = document.querySelector('input[name="calcBike"]:checked');
      return checked ? checked.value : "Hero Honda";
    }

    function getSelectedServiceKey() {
      const checked = document.querySelector('input[name="calcService"]:checked');
      return checked ? checked.value : "general";
    }

    function updateSummary() {
      const bike = getSelectedBike();
      const serviceKey = getSelectedServiceKey();
      const service = SHOP_CONFIG.services[serviceKey] || SHOP_CONFIG.services.general;

      const selectedParts = Array.from(partState.values()).filter((p) => p.checked);
      let minPartsSum = 0;
      let maxPartsSum = 0;
      let hasUnpricedPart = false;

      selectedParts.forEach((p) => {
        if (hasRange(p)) {
          minPartsSum += p.minPrice;
          maxPartsSum += p.maxPrice;
        } else if (p.price !== null && p.price >= 0) {
          minPartsSum += p.price;
          maxPartsSum += p.price;
        } else {
          hasUnpricedPart = true;
        }
      });

      const minTotal = service.price + minPartsSum;
      const maxTotal = service.price + maxPartsSum;

      summaryBike.textContent = bike;
      summaryService.textContent = `${service.label} (${formatINR(service.price)})`;

      const formatPartLabel = (p) => {
        if (p.price === 0) return `${p.name} (Free)`;
        if (hasRange(p)) return `${p.name} (${formatINR(p.minPrice)}–${formatINR(p.maxPrice)})`;
        if (p.price !== null && p.price > 0) return `${p.name} (${formatINR(p.price)})`;
        return `${p.name} (Price on request)`;
      };

      if (selectedParts.length === 0) {
        summaryParts.textContent = "None selected";
      } else {
        summaryParts.textContent = selectedParts.map(formatPartLabel).join(", ");
      }

      summaryQuoteBadge.hidden = !hasUnpricedPart;
      if (minTotal === maxTotal) {
        animateTotal(minTotal);
      } else {
        if (totalAnimFrame) cancelAnimationFrame(totalAnimFrame);
        currentDisplayedTotal = minTotal;
        summaryTotalEl.textContent = `${formatINR(minTotal)} – ${formatINR(maxTotal)}`;
      }

      // Build WhatsApp message link
      const partLines =
        selectedParts.length === 0
          ? "None"
          : selectedParts.map(formatPartLabel).join(", ");

      const baseTotalText =
        minTotal === maxTotal
          ? formatINR(minTotal)
          : `${formatINR(minTotal)} – ${formatINR(maxTotal)}`;

      const totalLabel = hasUnpricedPart
        ? `${baseTotalText} + quoted part(s)`
        : baseTotalText;

      const message = [
        `Hello ${SHOP_CONFIG.businessName},`,
        `I would like to book a bike service:`,
        `• Bike Model: ${bike}`,
        `• Service: ${service.label} (${formatINR(service.price)})`,
        `• Extra Parts: ${partLines}`,
        `• Estimated Total: ${totalLabel}`,
      ].join("\n");

      whatsappBtn.setAttribute(
        "href",
        `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
      );
    }

    document.querySelectorAll('input[name="calcBike"], input[name="calcService"]').forEach((radio) => {
      radio.addEventListener("change", updateSummary);
    });

    // Quick buttons from Pricing cards & Bike Models cards
    document.querySelectorAll("[data-select-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const svcKey = btn.getAttribute("data-select-service");
        const targetRadio = document.querySelector(`input[name="calcService"][value="${svcKey}"]`);
        if (targetRadio) {
          targetRadio.checked = true;
          updateSummary();
        }
        // Also pre-fill contact form dropdown
        const formService = document.getElementById("booking-service");
        const serviceMap = {
          general: "General Service (₹699)",
          half: "Half Engine Work (₹3,499)",
          full: "Full Engine Work (₹10,000)",
        };
        if (formService && serviceMap[svcKey]) {
          formService.value = serviceMap[svcKey];
        }
        document.getElementById("calculator")?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
    });

    document.querySelectorAll("[data-select-bike]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bikeVal = btn.getAttribute("data-select-bike");
        const targetRadio = document.querySelector(`input[name="calcBike"][value="${bikeVal}"]`);
        if (targetRadio) {
          targetRadio.checked = true;
          updateSummary();
        }
        const formBike = document.getElementById("booking-bike");
        if (formBike) formBike.value = bikeVal;
        document.getElementById("calculator")?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const defaultBike = document.getElementById("calc-bike-hero");
        const defaultService = document.getElementById("calc-svc-general");
        if (defaultBike) defaultBike.checked = true;
        if (defaultService) defaultService.checked = true;

        SHOP_CONFIG.parts.forEach((part) => {
          const entry = partState.get(part.id);
          entry.checked = false;
          entry.price = typeof part.price === "number" ? part.price : null;

          const row = partsContainer.querySelector(`[data-part-id="${part.id}"]`);
          const cb = document.getElementById(`part-check-${part.id}`);
          const inp = document.getElementById(`part-price-${part.id}`);
          const tag = row?.querySelector(".part-status-tag");

          if (cb) cb.checked = false;
          if (inp) {
            inp.value =
              part.price === 0
                ? "FREE"
                : hasRange(part)
                  ? `${part.minPrice}–${part.maxPrice}`
                  : typeof part.price === "number"
                    ? String(part.price)
                    : "";
          }
          if (row) row.classList.remove("is-selected");
          if (tag) {
            tag.textContent = getTagLabel(part);
          }
        });
        updateSummary();
      });
    }

    updateSummary();
  }

  /* ==========================================================================
     5. SCROLL REVEAL & ANIMATED STAT COUNTERS
     ========================================================================== */
  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll(".reveal");
    const counters = document.querySelectorAll(".counter-value[data-target]");

    const animateCounter = (el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";

      if (prefersReducedMotion || !target) {
        el.textContent = `${target.toLocaleString("en-IN")}${suffix}`;
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = `${value.toLocaleString("en-IN")}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        el.textContent = `${target.toLocaleString("en-IN")}${el.dataset.suffix || ""}`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cardCounters = entry.target.querySelectorAll(".counter-value[data-target]");
          cardCounters.forEach(animateCounter);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );
    const countersGrid = document.querySelector(".counters-grid");
    if (countersGrid) counterObserver.observe(countersGrid);
  }

  /* ==========================================================================
     6. CUSTOMER REVIEWS CAROUSEL (WITH ACCESSIBLE PAUSE CONTROL)
     ========================================================================== */
  function initReviewsCarousel() {
    const track = document.getElementById("reviews-track");
    const dotsWrap = document.getElementById("reviews-dots");
    const prevBtn = document.getElementById("rev-prev");
    const nextBtn = document.getElementById("rev-next");
    const pauseBtn = document.getElementById("rev-pause");

    if (!track || !dotsWrap || !SHOP_CONFIG.reviews.length) return;

    track.innerHTML = "";
    dotsWrap.innerHTML = "";

    SHOP_CONFIG.reviews.forEach((review, idx) => {
      const slide = document.createElement("article");
      slide.className = "review-slide";
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", `Review ${idx + 1} of ${SHOP_CONFIG.reviews.length}`);

      const top = document.createElement("div");
      top.className = "review-top";

      const stars = document.createElement("div");
      stars.className = "review-stars";
      stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
      stars.textContent = "★".repeat(review.rating) + "☆".repeat(Math.max(0, 5 - review.rating));

      const tag = document.createElement("span");
      tag.className = "review-tag";
      tag.textContent = "Sample Review (Editable)";

      top.append(stars, tag);

      const quote = document.createElement("blockquote");
      quote.textContent = `"${review.text}"`;

      const footer = document.createElement("footer");
      footer.className = "review-author";

      const authorName = document.createElement("strong");
      authorName.textContent = review.name;

      const vehicle = document.createElement("span");
      vehicle.textContent = review.vehicle;

      footer.append(authorName, vehicle);
      slide.append(top, quote, footer);
      track.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot${idx === 0 ? " is-active" : ""}`;
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      dot.setAttribute("aria-label", `Show review ${idx + 1}`);
      dot.dataset.slide = String(idx);
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));
    const total = SHOP_CONFIG.reviews.length;
    let index = 0;
    let isPaused = prefersReducedMotion;
    let timer = null;

    const goTo = (nextIdx) => {
      index = (nextIdx + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    };

    const startAuto = () => {
      stopAuto();
      if (isPaused) return;
      timer = setInterval(() => goTo(index + 1), 5500);
    };

    const stopAuto = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goTo(index - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goTo(index + 1);
        startAuto();
      });
    }
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.slide || 0));
        startAuto();
      });
    });

    if (pauseBtn) {
      pauseBtn.textContent = isPaused ? "Play" : "Pause";
      pauseBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        pauseBtn.textContent = isPaused ? "Play" : "Pause";
        if (isPaused) {
          stopAuto();
        } else {
          startAuto();
        }
      });
    }

    startAuto();
  }

  /* ==========================================================================
     7. ACCESSIBLE CONTACT / BOOKING FORM (WHATSAPP + MAILTO)
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const mailtoBtn = document.getElementById("contact-mailto-btn");
    const statusBox = document.getElementById("contact-status");
    const statusActionLink = document.getElementById("status-action-link");
    const statusResetBtn = document.getElementById("status-reset-btn");

    if (!form) return;

    const fields = {
      name: document.getElementById("booking-name"),
      phone: document.getElementById("booking-phone"),
      bike: document.getElementById("booking-bike"),
      service: document.getElementById("booking-service"),
      message: document.getElementById("booking-message"),
    };

    const errors = {
      name: document.getElementById("error-name"),
      phone: document.getElementById("error-phone"),
      bike: document.getElementById("error-bike"),
      service: document.getElementById("error-service"),
      message: document.getElementById("error-message"),
    };

    const validators = {
      name: (val) => val.trim().length >= 2,
      phone: (val) => /^[6-9]\d{9}$/.test(val.replace(/[\s\-+()]/g, "").slice(-10)),
      bike: (val) => val.trim() !== "",
      service: (val) => val.trim() !== "",
      message: (val) => val.trim().length >= 3,
    };

    const setFieldError = (key, hasError) => {
      const input = fields[key];
      const errEl = errors[key];
      if (!input || !errEl) return;
      input.setAttribute("aria-invalid", String(hasError));
      errEl.hidden = !hasError;
    };

    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;
      let touched = false;

      // Validate on blur after user interaction; clear on input once valid
      input.addEventListener("blur", () => {
        touched = true;
        setFieldError(key, !validators[key](input.value));
      });

      input.addEventListener("input", () => {
        if (!touched && input.getAttribute("aria-invalid") !== "true") return;
        if (validators[key](input.value)) {
          setFieldError(key, false);
        }
      });

      input.addEventListener("change", () => {
        if (validators[key](input.value)) {
          setFieldError(key, false);
        }
      });
    });

    function validateAll() {
      let firstInvalid = null;
      Object.keys(fields).forEach((key) => {
        const ok = validators[key](fields[key].value);
        setFieldError(key, !ok);
        if (!ok && !firstInvalid) firstInvalid = fields[key];
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return false;
      }
      return true;
    }

    function buildPayloadText() {
      return [
        `Hello ${SHOP_CONFIG.businessName},`,
        `New Bike Service Enquiry:`,
        `• Name: ${fields.name.value.trim()}`,
        `• Phone: ${fields.phone.value.trim()}`,
        `• Bike Model: ${fields.bike.value}`,
        `• Service Type: ${fields.service.value}`,
        `• Message: ${fields.message.value.trim()}`,
      ].join("\n");
    }

    function showStatus(url, label) {
      form.hidden = true;
      if (statusBox) statusBox.hidden = false;
      if (statusActionLink) {
        statusActionLink.setAttribute("href", url);
        statusActionLink.textContent = label;
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateAll()) return;

      const waUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        buildPayloadText()
      )}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showStatus(waUrl, "Open WhatsApp Chat");
    });

    if (mailtoBtn) {
      mailtoBtn.addEventListener("click", () => {
        if (!validateAll()) return;

        const subject = `Bike Service Enquiry — ${fields.bike.value} (${fields.name.value.trim()})`;
        const mailUrl = `mailto:${SHOP_CONFIG.email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(buildPayloadText())}`;
        window.location.href = mailUrl;
        showStatus(mailUrl, "Open Email App");
      });
    }

    if (statusResetBtn) {
      statusResetBtn.addEventListener("click", () => {
        form.reset();
        Object.keys(fields).forEach((key) => setFieldError(key, false));
        if (statusBox) statusBox.hidden = true;
        form.hidden = false;
        fields.name?.focus();
      });
    }
  }

  /* ==========================================================================
     INIT
     ========================================================================== */
  hydrateConfig();
  initPreloader();
  initNavigation();
  initCalculator();
  initRevealsAndCounters();
  initReviewsCarousel();
  initContactForm();
})();
