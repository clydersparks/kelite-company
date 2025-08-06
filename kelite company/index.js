
document.addEventListener("DOMContentLoaded", function() {
        const menuToggle = document.querySelector(".menu-toggle");
        const mobileMenu = document.querySelector(".mobile-menu");
        const closeBtn = document.querySelector(".close-btn i");

        // Open menu
        menuToggle.addEventListener("click", () => {
            mobileMenu.classList.add("active");
        });

        // Close menu
        closeBtn.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });

        // Optional: close menu when clicking a link
        document.querySelectorAll(".mobile-menu a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
            });
        });
});


    document.addEventListener("DOMContentLoaded", function() {
    const backToTop = document.getElementById("backToTop");

    // Show/hide with slide & fade
    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    // Smooth scroll to top
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Smooth scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
});

// section animations
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            section.classList.add("active");
        }
    });
});

// testimonials
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".testimonial-track");
  const cards = document.querySelectorAll(".testimonial-card");
  const cardWidth = cards[0].offsetWidth + 30; // width + gap
  let index = 0;

  function slideTestimonials() {
    index++;
    if (index >= cards.length) {
      index = 0;
    }
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  setInterval(slideTestimonials, 4000); // auto-slide every 4s
});

