// Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle")
const body = document.body

// Check for saved dark mode preference
const savedDarkMode = localStorage.getItem("darkMode")
if (savedDarkMode === "enabled") {
  body.classList.add("dark-mode")
}

darkModeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode")

  // Save preference
  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled")
  } else {
    localStorage.setItem("darkMode", "disabled")
  }
})

// Zoom Controls
const zoomInBtn = document.getElementById("zoomIn")
const zoomOutBtn = document.getElementById("zoomOut")
let currentZoom = 1

// Check for saved zoom level
const savedZoom = localStorage.getItem("zoomLevel")
if (savedZoom) {
  currentZoom = Number.parseFloat(savedZoom)
  document.body.style.zoom = currentZoom
}

zoomInBtn.addEventListener("click", () => {
  if (currentZoom < 1.5) {
    currentZoom += 0.1
    document.body.style.zoom = currentZoom
    localStorage.setItem("zoomLevel", currentZoom)
  }
})

zoomOutBtn.addEventListener("click", () => {
  if (currentZoom > 0.7) {
    currentZoom -= 0.1
    document.body.style.zoom = currentZoom
    localStorage.setItem("zoomLevel", currentZoom)
  }
})

// Accordion Functionality (for Segurança Digital page)
const accordionQuestions = document.querySelectorAll(".accordion-question")

accordionQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling
    const isActive = question.classList.contains("active")

    // Close all other accordions in the same section
    const allQuestions = question.closest(".accordion-content").querySelectorAll(".accordion-question")
    const allAnswers = question.closest(".accordion-content").querySelectorAll(".accordion-answer")

    allQuestions.forEach((q) => q.classList.remove("active"))
    allAnswers.forEach((a) => a.classList.remove("active"))

    // Toggle current accordion
    if (!isActive) {
      question.classList.add("active")
      answer.classList.add("active")
    }
  })
})

// Filter Functionality (for Rede de Apoio page)
const filterButtons = document.querySelectorAll(".filter-btn")
const institutionCards = document.querySelectorAll(".institution-card")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"))

    // Add active class to clicked button
    button.classList.add("active")

    // Get filter value
    const filterValue = button.getAttribute("data-filter")

    // Filter cards
    institutionCards.forEach((card) => {
      if (filterValue === "all") {
        card.classList.remove("hidden")
      } else {
        const category = card.getAttribute("data-category")
        if (category === filterValue) {
          card.classList.remove("hidden")
        } else {
          card.classList.add("hidden")
        }
      }
    })
  })
})

// Search Functionality (for Rede de Apoio page)
const searchInput = document.querySelector(".search-bar input")

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase()

    institutionCards.forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase()
      const description = card.querySelector("p").textContent.toLowerCase()

      if (title.includes(searchTerm) || description.includes(searchTerm)) {
        card.classList.remove("hidden")
      } else {
        card.classList.add("hidden")
      }
    })

    // Reset filter buttons when searching
    if (searchTerm) {
      filterButtons.forEach((btn) => btn.classList.remove("active"))
    }
  })
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
const animateElements = document.querySelectorAll(
  ".feature-card, .quote-card, .contact-card, .institution-card, .community-card, .about-card",
)

animateElements.forEach((element) => {
  element.style.opacity = "0"
  element.style.transform = "translateY(20px)"
  element.style.transition = "opacity 0.5s ease, transform 0.5s ease"
  observer.observe(element)
})

// Mobile Menu Toggle (for future implementation)
const createMobileMenu = () => {
  const nav = document.querySelector("nav")
  const header = document.querySelector("header .container")

  if (window.innerWidth <= 768 && nav) {
    // Create hamburger button if it doesn't exist
    let hamburger = document.querySelector(".hamburger")
    if (!hamburger) {
      hamburger = document.createElement("button")
      hamburger.className = "hamburger"
      hamburger.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      `
      header.appendChild(hamburger)

      // Add mobile menu styles
      const style = document.createElement("style")
      style.textContent = `
        .hamburger {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 8px;
        }
        
        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }
          
          nav {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: var(--bg-secondary);
            border-bottom: 1px solid var(--border-color);
            flex-direction: column;
            padding: 16px 24px;
            gap: 16px;
          }
          
          nav.active {
            display: flex;
          }
        }
      `
      document.head.appendChild(style)

      // Toggle menu
      hamburger.addEventListener("click", () => {
        nav.classList.toggle("active")
      })
    }
  }
}

// Initialize mobile menu
createMobileMenu()
window.addEventListener("resize", createMobileMenu)

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  const nav = document.querySelector("nav")
  const hamburger = document.querySelector(".hamburger")

  if (nav && hamburger && nav.classList.contains("active")) {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      nav.classList.remove("active")
    }
  }
})

// Close mobile menu when clicking a link
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.querySelector("nav")
    if (nav && nav.classList.contains("active")) {
      nav.classList.remove("active")
    }
  })
})

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.3s ease"
    document.body.style.opacity = "1"
  }, 100)
})

// Prevent zoom on double tap (iOS)
let lastTouchEnd = 0
document.addEventListener(
  "touchend",
  (e) => {
    const now = Date.now()
    if (now - lastTouchEnd <= 300) {
      e.preventDefault()
    }
    lastTouchEnd = now
  },
  false,
)

// Add keyboard navigation for accessibility
document.addEventListener("keydown", (e) => {
  // Escape key closes mobile menu
  if (e.key === "Escape") {
    const nav = document.querySelector("nav")
    if (nav && nav.classList.contains("active")) {
      nav.classList.remove("active")
    }
  }

  // Tab navigation for accordions
  if (e.key === "Enter" || e.key === " ") {
    if (e.target.classList.contains("accordion-question")) {
      e.preventDefault()
      e.target.click()
    }
  }
})

// Print styles
window.addEventListener("beforeprint", () => {
  // Expand all accordions for printing
  document.querySelectorAll(".accordion-answer").forEach((answer) => {
    answer.style.maxHeight = "none"
  })
})

window.addEventListener("afterprint", () => {
  // Collapse accordions after printing
  document.querySelectorAll(".accordion-answer:not(.active)").forEach((answer) => {
    answer.style.maxHeight = "0"
  })
})

// Console message
console.log(
  "%c🌟 Conectadas por Elas",
  "font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #ec4899, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent;",
)
console.log("%cEmpoderamento, apoio e sororidade para todas as mulheres.", "font-size: 14px; color: #a855f7;")
