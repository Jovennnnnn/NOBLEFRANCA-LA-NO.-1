const AOS = window.AOS

document.addEventListener("DOMContentLoaded", () => {

  AOS.init({
    duration: 1000,
    easing: "ease-in-out",
    once: true,
    mirror: false,
  })

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .scroll-down")

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const navbar = document.querySelector(".navbar")
        const navbarHeight = navbar.offsetHeight
        const offsetTop = targetSection.offsetTop - navbarHeight - 20

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })

  window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section")
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link")
    const navbar = document.querySelector(".navbar")

    let current = ""
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150
      const sectionHeight = section.clientHeight

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active")
      }
    })

    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })

  const skillsSection = document.querySelector("#skills")
const skillProgressBars = document.querySelectorAll(".skill-progress")

function animateSkills() {
  skillProgressBars.forEach((bar, index) => {
    const width = bar.getAttribute("data-width")
    setTimeout(() => {
      bar.style.width = width
    }, index * 200)
  })
}

if (skillsSection) {

  if (window.innerWidth <= 768) {
    animateSkills()
  } else {
    const skillsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkills()
            skillsObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )
    skillsObserver.observe(skillsSection)
  }
}

  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const name = document.getElementById("name").value.trim()
      const email = document.getElementById("email").value.trim()
      const subject = document.getElementById("subject").value.trim()
      const message = document.getElementById("message").value.trim()

      if (!name || !email || !subject || !message) {
        showNotification("Please fill in all fields.", "error")
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        showNotification("Please enter a valid email address.", "error")
        return
      }

      if (message.length < 10) {
        showNotification("Please enter a message with at least 10 characters.", "error")
        return
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML
      submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...'
      submitBtn.disabled = true

      setTimeout(() => {
        showNotification("Thank you for your message! I will get back to you soon.", "success")
        contactForm.reset()
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
      }, 2000)
    })
  }

  function showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `alert alert-${type === "error" ? "danger" : type === "success" ? "success" : "info"} alert-dismissible fade show position-fixed`
    notification.style.cssText = `
      top: 20px;
      right: 20px;
      z-index: 9999;
      min-width: 300px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      border: none;
      border-radius: 12px;
    `

    const icon = type === "error" ? "exclamation-triangle" : type === "success" ? "check-circle" : "info-circle"
    notification.innerHTML = `
      <i class="bi bi-${icon} me-2"></i>${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `

    document.body.appendChild(notification)

    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove()
      }
    }, 5000)
  }

  const projectCards = document.querySelectorAll(".project-card")

  const projectObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }, index * 200)
          projectObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )

  projectCards.forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(50px)"
    card.style.transition = "opacity 0.8s ease, transform 0.8s ease"
    projectObserver.observe(card)
  })

  const heroTitle = document.querySelector(".hero-title")
  if (heroTitle) {
    const beforeName = "Hi, I'm "
    const name = "Joven Noblefranca"
    const gradientText = `<span class="text-gradient">${name}</span>`

    heroTitle.innerHTML = ""
    let i = 0

    const typeWriter = () => {
      if (i < beforeName.length) {
        heroTitle.innerHTML += beforeName.charAt(i)
        i++
        setTimeout(typeWriter, 100)
      } else if (!heroTitle.innerHTML.includes("text-gradient")) {
  
        heroTitle.innerHTML += gradientText
      }
    }

    setTimeout(typeWriter, 1500)
  }

  const backToTopBtn = document.getElementById("backToTop")

  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("show")
      } else {
        backToTopBtn.classList.remove("show")
      }
    })

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  const socialLinks = document.querySelectorAll(".social-link-contact, .footer-social-link")

  socialLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.1)"
    })

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })
  })

  document.addEventListener("click", (e) => {
    if (
      e.target.closest(".project-link") ||
      (e.target.closest(".btn") &&
        (e.target.textContent.includes("Live Demo") ||
          e.target.textContent.includes("GitHub") ||
          e.target.textContent.includes("View More Projects")))
    ) {
      e.preventDefault()
      showNotification("This is a demo portfolio. In a real portfolio, these would link to actual projects!", "info")
    }
  })

  const heroSection = document.querySelector(".hero-section")
  const heroContent = document.querySelector(".hero-content")
  const heroImage = document.querySelector(".hero-image-container")

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * -0.5

    if (heroSection && scrolled < heroSection.offsetHeight) {
      heroContent.style.transform = `translateY(${rate * 0.5}px)`
      heroImage.style.transform = `translateY(${rate * 0.3}px)`
    }
  })

  function animatePercentage(el, target) {
    let current = 0
    const timer = setInterval(() => {
      current++
      if (current >= target) {
        el.textContent = target + "%"
        clearInterval(timer)
      } else {
        el.textContent = current + "%"
      }
    }, 20)
  }

  function animate24_7(el) {
    let current = 0
    const target = 24
    const timer = setInterval(() => {
      current++
      if (current >= target) {
        el.textContent = target + "/7"
        clearInterval(timer)
      } else {
        el.textContent = current + "/7"
      }
    }, 50)
  }

  document.querySelectorAll(".stat-number").forEach((el) => {
    const value = el.textContent.trim()

    if (value.includes("%")) {
      const target = Number.parseInt(value)
      el.textContent = "0%"
      animatePercentage(el, target)
    } else if (value.includes("/7")) {
      el.textContent = "0/7"
      animate24_7(el)
    } else if (value.includes("∞")) {
      el.textContent = "∞"
    } else {
      el.textContent = value
    }
  })

  const formControls = document.querySelectorAll(".form-control")

  formControls.forEach((control) => {
    control.addEventListener("focus", function () {
      this.parentElement.classList.add("focused")
    })

    control.addEventListener("blur", function () {
      if (!this.value) {
        this.parentElement.classList.remove("focused")
      }
    })
  })

  const loadingScreen = document.createElement("div")
  loadingScreen.id = "loading-screen"
  loadingScreen.innerHTML = `
    <div class="loading-content">
      <div class="loading-spinner"></div>
      <h3>Loading WEBFOLIO...</h3>
    </div>
  `
  loadingScreen.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    color: white;
    text-align: center;
  `

  const loadingSpinnerStyle = document.createElement("style")
  loadingSpinnerStyle.textContent = `
    .loading-spinner {
      width: 50px;
      height: 50px;
      border: 3px solid rgba(255,255,255,0.3);
      border-top: 3px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 20px;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `
  document.head.appendChild(loadingSpinnerStyle)
  document.body.appendChild(loadingScreen)

  window.addEventListener("load", () => {
    setTimeout(() => {
      loadingScreen.style.opacity = "0"
      setTimeout(() => {
        loadingScreen.remove()
      }, 500)
    }, 1000)
  })

  window.showNotification = showNotification

  let currentSlideIndex = 0
  const slides = document.querySelectorAll(".slide")
  const indicators = document.querySelectorAll(".indicator")
  const totalSlides = slides.length

  function showSlide(index) {

    slides.forEach((slide) => slide.classList.remove("active"))
    indicators.forEach((indicator) => indicator.classList.remove("active"))

    if (slides[index]) {
      slides[index].classList.add("active")
    }
    if (indicators[index]) {
      indicators[index].classList.add("active")
    }
  }

  function changeSlide(direction) {
    currentSlideIndex += direction

    if (currentSlideIndex >= totalSlides) {
      currentSlideIndex = 0
    } else if (currentSlideIndex < 0) {
      currentSlideIndex = totalSlides - 1
    }

    showSlide(currentSlideIndex)
  }

  function currentSlide(index) {
    currentSlideIndex = index - 1
    showSlide(currentSlideIndex)
  }

  function autoSlideshow() {
    changeSlide(1)
  }

  if (slides.length > 0) {
    setInterval(autoSlideshow, 4000)
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const alerts = document.querySelectorAll(".alert")
    alerts.forEach((alert) => alert.remove())
  }
})

const revealSections = document.querySelectorAll("section")

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed")
      }
    })
  },
  { threshold: 0.1 },
)

revealSections.forEach((section) => {
  section.style.opacity = "0"
  section.style.transform = "translateY(30px)"
  section.style.transition = "opacity 0.8s ease, transform 0.8s ease"
  sectionObserver.observe(section)
})

const revealStyle = document.createElement("style")
revealStyle.textContent = `
  section.revealed {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`
document.head.appendChild(revealStyle)

showSlides(slideIndex);

        function plusSlides(n) {
          showSlides(slideIndex += n);
        }

        function currentSlide(n) {
          showSlides(slideIndex = n);
        }

        function showSlides(n) {
          let slides = document.getElementsByClassName("slide");
          let indicators = document.getElementsByClassName("indicator");
          if (n > slides.length) {slideIndex = 1}    
          if (n < 1) {slideIndex = slides.length}
          for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
          }
          for (let i = 0; i < indicators.length; i++) {
            indicators[i].className = indicators[i].className.replace(" active", "");
          }
          slides[slideIndex-1].style.display = "block";  
          indicators[slideIndex-1].className += " active";
        }