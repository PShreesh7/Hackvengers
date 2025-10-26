// ---------------------
// HACKVENGERS WEBSITE JS
// ---------------------

// 1. Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");
  });
  // Close menu on link click
  navMenu.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    })
  );
}

// 2. Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 3. Fixed Navbar: transparent → solid on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 4. Countdown Timer to Hackathon Start
const eventDate = new Date("2025-11-15T09:00:00"); // Change time as needed
function updateCountdown() {
  const now = new Date();
  const diff = eventDate - now;
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));
  const seconds = Math.max(0, Math.floor((diff / 1000) % 60));
  document.getElementById("days").textContent = days.toString().padStart(2,"0");
  document.getElementById("hours").textContent = hours.toString().padStart(2,"0");
  document.getElementById("minutes").textContent = minutes.toString().padStart(2,"0");
  document.getElementById("seconds").textContent = seconds.toString().padStart(2,"0");
}
setInterval(updateCountdown, 1000);
updateCountdown();

// 5. Sponsors Carousel (auto-scroll, infinite loop)
const sponsorsTrack = document.getElementById("sponsorsTrack");
if (sponsorsTrack) {
  let scrollAmount = 0;
  function autoScrollSponsors() {
    scrollAmount += 1;
    if (scrollAmount >= sponsorsTrack.scrollWidth / 2) {
      scrollAmount = 0;
    }
    sponsorsTrack.scrollLeft = scrollAmount;
    window.requestAnimationFrame(autoScrollSponsors);
  }
  sponsorsTrack.addEventListener("mouseenter", () => cancelAnimationFrame(autoScrollSponsors));
  sponsorsTrack.addEventListener("mouseleave", () => autoScrollSponsors());
  autoScrollSponsors();
}

// 6. Flip Card Animation (if using JS for accessibility)
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('keypress', e => {
    if (e.key === "Enter" || e.key === " ") {
      card.classList.toggle('flipped');
    }
  });
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-pressed", "false");
});

// 7. Particle Background (basic implementation)
const canvas = document.getElementById("particlesCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let width, height, particles;
  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  function createParticles(n) {
    particles = Array.from({ length: n }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 1,
      dy: (Math.random() - 0.5) * 1
    }));
  }
  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "#00D9FF";
      ctx.shadowColor = "#00D9FF";
      ctx.shadowBlur = 10;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > width) p.dx *= -1;
      if (p.y < 0 || p.y > height) p.dy *= -1;
    });
    requestAnimationFrame(animateParticles);
  }
  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles(60);
  });
  resizeCanvas();
  createParticles(60);
  animateParticles();
}

// 8. Accessibility: Reduce motion if user prefers
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("reduce-motion");
}
