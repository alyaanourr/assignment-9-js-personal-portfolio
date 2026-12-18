document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;

  /* =========================================================
     1️⃣ Active Link in Navbar based on Scroll Position (Scroll Spy)
     ========================================================= */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const navLinksContainer = document.getElementById("navLinks");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink);
  updateActiveNavLink();

  // Mobile Menu Toggle
  mobileMenuBtn.addEventListener("click", () => {
    navLinksContainer.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
    });
  });

  /* =========================================================
     2️⃣ Dark & Light Theme Switch (class="dark" on <html>)
     ========================================================= */
  const themeToggle = document.getElementById("themeToggle");

  // Load saved theme
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme === "light") {
    htmlEl.classList.remove("dark");
  } else {
    htmlEl.classList.add("dark");
  }

  themeToggle.addEventListener("click", () => {
    htmlEl.classList.toggle("dark");
    const currentTheme = htmlEl.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("site-theme", currentTheme);
  });

  /* =========================================================
     3️⃣ Portfolio Navs & Tabs (Vanilla JS, NO Bootstrap)
     ========================================================= */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const projectCards = document.querySelectorAll(".project-card");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active tab button
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const categories = card.dataset.category.split(" ");
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  /* =========================================================
     4️⃣ Testimonials Carousel (Vanilla JS)
     ========================================================= */
  const track = document.getElementById("carouselTrack");
  const slides = document.querySelectorAll(".testimonial-slide");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const dotsContainer = document.getElementById("carouselDots");

  let currentIndex = 0;

  function getVisibleSlides() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getVisibleSlides());
  }

  function renderDots() {
    dotsContainer.innerHTML = "";
    const count = getMaxIndex() + 1;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("button");
      dot.className = "carousel-dot" + (i === currentIndex ? " active" : "");
      dot.setAttribute("aria-label", `شريحة ${i + 1}`);
      dot.addEventListener("click", () => {
        currentIndex = i;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    const visible = getVisibleSlides();
    const maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    // Positive translateX moves slides correctly in RTL layout
    const shiftPercent = (100 / visible) * currentIndex;
    track.style.transform = `translateX(${shiftPercent}%)`;

    renderDots();
  }

  nextBtn.addEventListener("click", () => {
    currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = currentIndex <= 0 ? getMaxIndex() : currentIndex - 1;
    updateCarousel();
  });

  window.addEventListener("resize", updateCarousel);
  updateCarousel();

  /* =========================================================
     5️⃣ Customization Sidebar (Gear Icon: Colors & Fonts)
     ========================================================= */
  const settingsToggle = document.getElementById("settingsToggle");
  const customizerSidebar = document.getElementById("customizerSidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const closeSidebar = document.getElementById("closeSidebar");
  const swatches = document.querySelectorAll(".swatch");
  const fontButtons = document.querySelectorAll(".font-btn");
  const resetBtn = document.getElementById("resetCustomization");

  function openSidebar() {
    customizerSidebar.classList.add("open");
    sidebarOverlay.classList.add("open");
    customizerSidebar.setAttribute("aria-hidden", "false");
  }

  function closeSidebarFn() {
    customizerSidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
    customizerSidebar.setAttribute("aria-hidden", "true");
  }

  settingsToggle.addEventListener("click", openSidebar);
  closeSidebar.addEventListener("click", closeSidebarFn);
  sidebarOverlay.addEventListener("click", closeSidebarFn);

  // Change Colors
  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");

      const primary = swatch.dataset.primary;
      const secondary = swatch.dataset.secondary;
      htmlEl.style.setProperty("--primary", primary);
      htmlEl.style.setProperty("--secondary", secondary);

      localStorage.setItem("site-primary", primary);
      localStorage.setItem("site-secondary", secondary);
    });
  });

  // Change Fonts
  fontButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      fontButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const font = btn.dataset.font;
      htmlEl.style.setProperty("--font-main", font);
      localStorage.setItem("site-font", font);
    });
  });

  // Load saved colors & font
  const savedPrimary = localStorage.getItem("site-primary");
  const savedSecondary = localStorage.getItem("site-secondary");
  const savedFont = localStorage.getItem("site-font");

  if (savedPrimary && savedSecondary) {
    htmlEl.style.setProperty("--primary", savedPrimary);
    htmlEl.style.setProperty("--secondary", savedSecondary);
    swatches.forEach((s) => {
      s.classList.toggle("active", s.dataset.primary === savedPrimary);
    });
  }

  if (savedFont) {
    htmlEl.style.setProperty("--font-main", savedFont);
    fontButtons.forEach((b) => {
      b.classList.toggle("active", b.dataset.font === savedFont);
    });
  }

  // Reset Customization
  resetBtn.addEventListener("click", () => {
    localStorage.removeItem("site-primary");
    localStorage.removeItem("site-secondary");
    localStorage.removeItem("site-font");

    htmlEl.style.setProperty("--primary", "#3b82f6");
    htmlEl.style.setProperty("--secondary", "#6366f1");
    htmlEl.style.setProperty("--font-main", "'Cairo', sans-serif");

    swatches.forEach((s, i) => s.classList.toggle("active", i === 0));
    fontButtons.forEach((b, i) => b.classList.toggle("active", i === 0));
  });

  /* =========================================================
     6️⃣ Scroll To Top Button
     ========================================================= */
  const scrollToTopBtn = document.getElementById("scrollToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      scrollToTopBtn.classList.add("show");
    } else {
      scrollToTopBtn.classList.remove("show");
    }
  });

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* =========================================================
     Contact Form Feedback
     ========================================================= */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "تم إرسال رسالتك بنجاح! هتواصل معاك قريباً.";
    contactForm.reset();
    setTimeout(() => {
      formStatus.textContent = "";
    }, 4000);
  });
});