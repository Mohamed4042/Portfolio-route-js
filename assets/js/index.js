// 1. SCROLL SPY - Active
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightNavigation() {
    const scrollPosition = window.scrollY + 100; 

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        // Remove active class from all links
        navLinks.forEach((link) => {
          link.classList.remove("active");
        });

        // Add active class
        const activeLink = document.querySelector(
          `.nav-links a[href="#${sectionId}"]`
        );
        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  }

  window.addEventListener("scroll", highlightNavigation);
  highlightNavigation(); // Run on page load
}

// 2. DARK/LIGHT THEME TOGGLE
function initThemeToggle() {
  const themeToggleBtn = document.getElementById("theme-toggle-button");
  const htmlElement = document.documentElement;

  if (!themeToggleBtn) return;

  themeToggleBtn.addEventListener("click", () => {
    // Toggle dark 
    htmlElement.classList.toggle("dark");

    const isDark = htmlElement.classList.contains("dark");
    themeToggleBtn.setAttribute("aria-pressed", isDark);


    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Load
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    htmlElement.classList.remove("dark");
    themeToggleBtn.setAttribute("aria-pressed", "false");
  } else if (savedTheme === "dark") {
    htmlElement.classList.add("dark");
    themeToggleBtn.setAttribute("aria-pressed", "true");
  }
}

// 3. PORTFOLIO TABS & FILTERS
function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filterValue = button.getAttribute("data-filter");

      // Update active button styles
      filterButtons.forEach((btn) => {
        btn.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white"
        );
        btn.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300"
        );
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
      button.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      button.setAttribute("aria-pressed", "true");

      // Filter portfolio items
      portfolioItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");

        if (filterValue === "all" || itemCategory === filterValue) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 10);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });

  
  portfolioItems.forEach((item) => {
    item.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  });
}

// 4. TESTIMONIALS CAROUSEL
function initTestimonialsCarousel() {
  const carousel = document.getElementById("testimonials-carousel");
  if (!carousel) return;

  const cards = carousel.querySelectorAll(".testimonial-card");
  let currentIndex = 0;
  let autoPlayInterval;

  // Create navigation buttons
  const prevButton = document.createElement("button");
  prevButton.innerHTML =
    '<i class="fa-solid fa-chevron-right text-xl" aria-hidden="true"></i>';
  prevButton.className =
    "absolute top-1/2 -translate-y-1/2 right-0 md:right-4 w-12 h-12 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-white hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 shadow-lg z-10";
  prevButton.setAttribute("aria-label", "الشهادة السابقة");
  prevButton.type = "button";

  const nextButton = document.createElement("button");
  nextButton.innerHTML =
    '<i class="fa-solid fa-chevron-left text-xl" aria-hidden="true"></i>';
  nextButton.className =
    "absolute top-1/2 -translate-y-1/2 left-0 md:left-4 w-12 h-12 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-white hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 shadow-lg z-10";
  nextButton.setAttribute("aria-label", "الشهادة التالية");
  nextButton.type = "button";

  carousel.parentElement.style.position = "relative";
  carousel.parentElement.appendChild(prevButton);
  carousel.parentElement.appendChild(nextButton);

  // Create dots
  const dotsContainer = document.createElement("div");
  dotsContainer.className = "flex justify-center gap-2 mt-8";
  dotsContainer.setAttribute("role", "tablist");
  dotsContainer.setAttribute("aria-label", "مؤشرات الشهادات");

  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement("button");
    dot.className = `w-3 h-3 rounded-full transition-all duration-300 ${
      i === 0 ? "bg-primary w-8" : "bg-slate-300 dark:bg-slate-700"
    }`;
    dot.setAttribute("aria-label", `الشهادة ${i + 1}`);
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
    dot.type = "button";
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  carousel.parentElement.parentElement.appendChild(dotsContainer);

  function updateCarousel() {
    const cardWidth = cards[0].offsetWidth;
    carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

    // Update dots
    const dots = dotsContainer.querySelectorAll("button");
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.className =
          "w-8 h-3 rounded-full bg-primary transition-all duration-300";
        dot.setAttribute("aria-selected", "true");
      } else {
        dot.className =
          "w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700 transition-all duration-300";
        dot.setAttribute("aria-selected", "false");
      }
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateCarousel();
  }

  function prevSlide() {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  }

  function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
    resetAutoPlay();
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  nextButton.addEventListener("click", () => {
    nextSlide();
    resetAutoPlay();
  });

  prevButton.addEventListener("click", () => {
    prevSlide();
    resetAutoPlay();
  });

  // Auto-play
  autoPlayInterval = setInterval(nextSlide, 5000);

  // Pause on hover
  carousel.parentElement.addEventListener("mouseenter", () => {
    clearInterval(autoPlayInterval);
  });

  carousel.parentElement.addEventListener("mouseleave", () => {
    resetAutoPlay();
  });

  // Update on window resize
  window.addEventListener("resize", updateCarousel);
}

// 5. SETTINGS SIDEBAR
function initSettingsSidebar() {
  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const resetSettings = document.getElementById("reset-settings");

  if (!settingsToggle || !settingsSidebar) return;

  // Toggle sidebar
  function toggleSidebar() {
    const isOpen = settingsSidebar.getAttribute("aria-hidden") === "false";

    if (isOpen) {
      settingsSidebar.classList.add("translate-x-full");
      settingsSidebar.setAttribute("aria-hidden", "true");
      settingsToggle.setAttribute("aria-expanded", "false");
    } else {
      settingsSidebar.classList.remove("translate-x-full");
      settingsSidebar.setAttribute("aria-hidden", "false");
      settingsToggle.setAttribute("aria-expanded", "true");
    }
  }

  settingsToggle.addEventListener("click", toggleSidebar);
  if (closeSettings) {
    closeSettings.addEventListener("click", toggleSidebar);
  }


  document.addEventListener("click", (e) => {
    if (
      !settingsSidebar.contains(e.target) &&
      !settingsToggle.contains(e.target)
    ) {
      if (settingsSidebar.getAttribute("aria-hidden") === "false") {
        toggleSidebar();
      }
    }
  });

  // Font Switcher
  const fontOptions = document.querySelectorAll(".font-option");
  fontOptions.forEach((option) => {
    option.addEventListener("click", function () {
      const selectedFont = this.getAttribute("data-font");

      // Update active state
      fontOptions.forEach((opt) => {
        opt.classList.remove("active");
        opt.setAttribute("aria-checked", "false");
      });
      this.classList.add("active");
      this.setAttribute("aria-checked", "true");

      document.body.classList.remove(
        "font-alexandria",
        "font-tajawal",
        "font-cairo"
      );
      document.body.classList.add(`font-${selectedFont}`);

      localStorage.setItem("selectedFont", selectedFont);
    });
  });

  
  const savedFont = localStorage.getItem("selectedFont");
  if (savedFont) {
    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo"
    );
    document.body.classList.add(`font-${savedFont}`);
    fontOptions.forEach((opt) => {
      if (opt.getAttribute("data-font") === savedFont) {
        opt.classList.add("active");
        opt.setAttribute("aria-checked", "true");
      }
    });
  } else {
    // Set default
    fontOptions.forEach((opt) => {
      if (opt.getAttribute("data-font") === "tajawal") {
        opt.classList.add("active");
      }
    });
  }

  // Theme Colors
  const colorsGrid = document.getElementById("theme-colors-grid");
  if (colorsGrid) {
    const colors = [
      {
        name: "Indigo",
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#a855f7",
      },
      {
        name: "Blue",
        primary: "#3b82f6",
        secondary: "#06b6d4",
        accent: "#0ea5e9",
      },
      {
        name: "Purple",
        primary: "#a855f7",
        secondary: "#d946ef",
        accent: "#c026d3",
      },
      {
        name: "Pink",
        primary: "#ec4899",
        secondary: "#f43f5e",
        accent: "#f472b6",
      },
      {
        name: "Green",
        primary: "#10b981",
        secondary: "#14b8a6",
        accent: "#22c55e",
      },
      {
        name: "Orange",
        primary: "#f97316",
        secondary: "#fb923c",
        accent: "#ea580c",
      },
      {
        name: "Red",
        primary: "#ef4444",
        secondary: "#f87171",
        accent: "#dc2626",
      },
      {
        name: "Teal",
        primary: "#14b8a6",
        secondary: "#06b6d4",
        accent: "#0891b2",
      },
    ];

    colors.forEach((color, index) => {
      const colorBtn = document.createElement("button");
      colorBtn.className =
        "w-14 h-14 rounded-full border-2 border-transparent hover:border-slate-400 dark:hover:border-slate-600 transition-all relative group hover:scale-110";
      colorBtn.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
      colorBtn.setAttribute("aria-label", `تطبيق لون ${color.name}`);
      colorBtn.setAttribute("data-primary", color.primary);
      colorBtn.setAttribute("data-secondary", color.secondary);
      colorBtn.setAttribute("data-accent", color.accent);
      colorBtn.type = "button";

      // Add check icon for active color
      const checkIcon = document.createElement("div");
      checkIcon.className =
        "absolute inset-0 flex items-center justify-center opacity-0 group-[.active]:opacity-100 transition-opacity";
      checkIcon.innerHTML =
        '<i class="fa-solid fa-check text-white text-xl drop-shadow-lg"></i>';
      colorBtn.appendChild(checkIcon);

      colorBtn.addEventListener("click", function () {
        // Update active state
        colorsGrid.querySelectorAll("button").forEach((btn) => {
          btn.classList.remove(
            "active",
            "ring-2",
            "ring-offset-2",
            "ring-primary"
          );
        });
        this.classList.add("active", "ring-2", "ring-offset-2", "ring-primary");

        // Apply colors
        const root = document.documentElement;
        root.style.setProperty(
          "--color-primary",
          this.getAttribute("data-primary")
        );
        root.style.setProperty(
          "--color-secondary",
          this.getAttribute("data-secondary")
        );
        root.style.setProperty(
          "--color-accent",
          this.getAttribute("data-accent")
        );

        localStorage.setItem(
          "themeColors",
          JSON.stringify({
            primary: this.getAttribute("data-primary"),
            secondary: this.getAttribute("data-secondary"),
            accent: this.getAttribute("data-accent"),
          })
        );
      });

      colorsGrid.appendChild(colorBtn);

      // Set first color as default active
      if (index === 0) {
        colorBtn.classList.add(
          "active",
          "ring-2",
          "ring-offset-2",
          "ring-primary"
        );
      }
    });

    // Load saved colors
    const savedColors = localStorage.getItem("themeColors");
    if (savedColors) {
      const colors = JSON.parse(savedColors);
      const root = document.documentElement;
      root.style.setProperty("--color-primary", colors.primary);
      root.style.setProperty("--color-secondary", colors.secondary);
      root.style.setProperty("--color-accent", colors.accent);

      // Update active button
      colorsGrid.querySelectorAll("button").forEach((btn) => {
        btn.classList.remove(
          "active",
          "ring-2",
          "ring-offset-2",
          "ring-primary"
        );
        if (btn.getAttribute("data-primary") === colors.primary) {
          btn.classList.add(
            "active",
            "ring-2",
            "ring-offset-2",
            "ring-primary"
          );
        }
      });
    }
  }

  // Reset Settings
  if (resetSettings) {
    resetSettings.addEventListener("click", () => {
      // Reset theme
      document.documentElement.classList.add("dark");
      localStorage.removeItem("theme");

      // Reset font
      document.body.classList.remove(
        "font-alexandria",
        "font-tajawal",
        "font-cairo"
      );
      document.body.classList.add("font-tajawal");
      localStorage.removeItem("selectedFont");
      fontOptions.forEach((opt) => {
        opt.classList.remove("active");
        opt.setAttribute("aria-checked", "false");
        if (opt.getAttribute("data-font") === "tajawal") {
          opt.classList.add("active");
          opt.setAttribute("aria-checked", "true");
        }
      });

      // Reset colors
      const root = document.documentElement;
      root.style.setProperty("--color-primary", "#6366f1");
      root.style.setProperty("--color-secondary", "#8b5cf6");
      root.style.setProperty("--color-accent", "#a855f7");
      localStorage.removeItem("themeColors");

      if (colorsGrid) {
        colorsGrid.querySelectorAll("button").forEach((btn, index) => {
          btn.classList.remove(
            "active",
            "ring-2",
            "ring-offset-2",
            "ring-primary"
          );
          if (index === 0)
            btn.classList.add(
              "active",
              "ring-2",
              "ring-offset-2",
              "ring-primary"
            );
        });
      }

      // Show feedback
      const originalText = resetSettings.innerHTML;
      resetSettings.innerHTML =
        '<i class="fa-solid fa-check"></i> تم إعادة الضبط';
      resetSettings.classList.add("bg-green-500", "text-white");
      setTimeout(() => {
        resetSettings.innerHTML = originalText;
        resetSettings.classList.remove("bg-green-500", "text-white");
      }, 2000);
    });
  }
}

// 6. SCROLL TO TOP BUTTON
function initScrollToTop() {
  const scrollToTopBtn = document.getElementById("scroll-to-top");
  if (!scrollToTopBtn) return;

  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.remove("opacity-0", "invisible");
      scrollToTopBtn.classList.add("opacity-100", "visible");
    } else {
      scrollToTopBtn.classList.remove("opacity-100", "visible");
      scrollToTopBtn.classList.add("opacity-0", "invisible");
    }
  });

  // Scroll to top on click
  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// MOBILE MENU
function initMobileMenu() {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuBtn.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("active")
      );
    });

    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll("a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
}

// INITIALIZE ALL FUNCTIONS
document.addEventListener("DOMContentLoaded", () => {
  initScrollSpy();
  initThemeToggle();
  initPortfolioFilters();
  initTestimonialsCarousel();
  initSettingsSidebar();
  initScrollToTop();
  initMobileMenu();

});
