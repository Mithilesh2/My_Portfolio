// Initialize EmailJS
emailjs.init({
  publicKey: "2TziNIpw-2IyQUeTP",
});

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending...</span><i class="ri-loader-4-line ri-spin"></i>';
    submitBtn.disabled = true;

    emailjs.sendForm('service_dvg8r3f', 'template_hizmirl', '#contact-form')
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        alert('Message sent successfully!');
        contactForm.reset();
      }, (error) => {
        console.error('FAILED...', error);
        alert('Oops! Something went wrong. Please try again.');
      })
      .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
  });
}

// Dark/Light Theme Switching (Dark Mode is Default)
const themeButton = document.getElementById('theme-button');
const lightTheme = 'light-theme';
const iconTheme = 'ri-moon-line'; // Moon icon shown in light theme (to switch to dark)

const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

if (themeButton) {
  if (selectedTheme) {
    document.body.classList[selectedTheme === 'light' ? 'add' : 'remove'](lightTheme);
    themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme);
  } else {
    // Default: Sun icon is shown to let user switch to light mode
    themeButton.classList.remove(iconTheme);
    themeButton.classList.add('ri-sun-line');
  }

  themeButton.addEventListener('click', () => {
    document.body.classList.toggle(lightTheme);

    if (document.body.classList.contains(lightTheme)) {
      themeButton.classList.remove('ri-sun-line');
      themeButton.classList.add('ri-moon-line');
      localStorage.setItem('selected-theme', 'light');
      localStorage.setItem('selected-icon', 'ri-moon-line');
    } else {
      themeButton.classList.remove('ri-moon-line');
      themeButton.classList.add('ri-sun-line');
      localStorage.setItem('selected-theme', 'dark');
      localStorage.setItem('selected-icon', 'ri-sun-line');
    }
  });
}

// Responsive Mobile Menu
const navMenu = document.getElementById('nav-menu'),
  navToggle = document.getElementById('nav-toggle'),
  navClose = document.getElementById('nav-close');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose && navMenu) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

const navLink = document.querySelectorAll('.nav__link');
function linkAction() {
  const navMenu = document.getElementById('nav-menu');
  if (navMenu) navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

// Scroll Header Background
function scrollHeader() {
  const header = document.getElementById('header');
  if (header) {
    if (window.scrollY >= 80) header.classList.add('scroll-header');
    else header.classList.remove('scroll-header');
  }
}
window.addEventListener('scroll', scrollHeader);

// Scroll Up Button Visibility
const scrollUp = document.getElementById('scroll-up');
window.addEventListener('scroll', () => {
  if (scrollUp) {
    if (window.scrollY >= 560) scrollUp.classList.add('show-scroll');
    else scrollUp.classList.remove('show-scroll');
  }
});

// Dynamic Typing Subtitle Effect with Typed.js
document.addEventListener('DOMContentLoaded', () => {
  const typingText = document.querySelector('.typing-text');
  if (typingText) {
    // Empty the initial content so Typed.js can write into it
    typingText.textContent = '';

    new Typed('.typing-text', {
      strings: ["Computer Science Graduate", "Aspiring Software Engineer", "Python & Data Science Enthusiast"],
      typeSpeed: 80,
      backSpeed: 40,
      backDelay: 3000,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });
  }

  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }
});

// Projects Data & Modal Handler
const projectData = {
  1: {
    title: "Liquid-Cooled Raspberry Pi Cluster",
    subtitle: "High-Performance Computing & Hardware Design",
    desc: "Designed and built an 8-node high-performance computing (HPC) Raspberry Pi cluster configured for parallel compute workloads. Solved extreme thermal load issues by engineering a custom water cooling block loop, ensuring stable overclocked processor states without thermal throttling under heavy benchmark stress tests.",
    highlights: [
      "Configured Linux-based MPICH and Slurm scheduler across 8 physical processing nodes.",
      "Designed a custom loop liquid manifold with pump and radiator to cool nodes.",
      "Audited CPU temperatures under stress tests, achieving 30%+ temperature reduction."
    ],
    tech: ["Raspberry Pi", "Linux", "HPC", "Slurm / MPI", "Hardware Engineering"]
  },
  2: {
    title: "FiveM GTA V Server Development",
    subtitle: "Custom Lua Scripting & Asset Customization",
    desc: "Implemented and configured a high-performance custom multiplayer game server environment. Wrote server-side and client-side scripts in Lua to govern handling systems, car debadging, custom damage variables, and backend database syncs. Utilized Blender and CodeWalker to alter and optimize 3D map files and models, reducing server latency.",
    highlights: [
      "Optimized asset streaming size to improve client-side rendering frame rates.",
      "Built vehicle handling physics models to align with realistic traction equations.",
      "Implemented server-side Lua event handlers communicating with SQL databases."
    ],
    tech: ["Lua", "MySQL", "Blender", "CodeWalker", "OpenIV", "Photoshop"]
  },
  3: {
    title: "Personal Portfolio Website",
    subtitle: "Front-End Web Application with Three.js Graphics",
    desc: "Developed a professional, visually stunning 3D developer portfolio showcasing tech credentials, projects, and skills. Integrates a custom interactive starfield background, a mouse-responsive holographic globe, and dynamically projected DOM badges.",
    highlights: [
      "Structured with semantic HTML5 and styled with glassmorphism CSS designs.",
      "Interactive Three.js WebGL rendering with inertia calculations and cursor tracking.",
      "Form submit automation integrated with EmailJS."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Three.js", "EmailJS"]
  },
  4: {
    title: "Clap Control Home Automation",
    subtitle: "IoT & Embedded System Development",
    desc: "An automated switch architecture that enables hands-free device management through clap patterns. The system relies on sound frequency threshold verification to filter ambient noise, ensuring robust switching states.",
    highlights: [
      "Real-time analog sound sensor threshold validation.",
      "Custom debounce time window filter to prevent false triggers.",
      "High-load electrical safety implementation using optocoupler-isolated relays."
    ],
    tech: ["Arduino Uno", "Embedded C", "Relay Drivers", "Sound Sensors"]
  },
  5: {
    title: "Duplicate Identification in Storage System",
    subtitle: "NLP & Semantic Deduplication Engine",
    desc: "A storage optimization backend utility that processes files to locate duplicate and near-duplicate elements. By combining token cleaning with fuzzy string distance algorithms, the utility optimizes filesystem space without indexing overhead.",
    highlights: [
      "Fuzzy matching algorithms based on Levenshtein distance computations.",
      "Cosine similarity logic over TF-IDF matrices to detect paraphrased content.",
      "Integrated storage reporting scripts demonstrating disk space recovery metrics."
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn", "FuzzyWuzzy"]
  },
  6: {
    title: "Job Hunting App",
    subtitle: "Android Mobile Portal",
    desc: "A responsive Android application built for candidates seeking employment and companies managing candidate pipelines. Features complete vacancy categorization, candidate profiles, and notification updates.",
    highlights: [
      "Modular client-employer dashboard interface with persistent sign-in.",
      "Embedded local SQL database caching for offline search indexes.",
      "Broadcast receiver configuration for real-time notification alerts."
    ],
    tech: ["Java", "Android SDK", "SQLite Database", "XML Layouts"]
  }
};

const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const modalDesc = document.getElementById('modal-description');
const modalHighlights = document.getElementById('modal-highlights');
const modalTech = document.getElementById('modal-tech');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.project__button').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-id');
    const data = projectData[id];
    if (data) {
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
      if (modalDesc) modalDesc.textContent = data.desc;

      if (modalHighlights) modalHighlights.innerHTML = data.highlights.map(h => `<li><i class="ri-checkbox-circle-line"></i> <span>${h}</span></li>`).join('');
      if (modalTech) modalTech.innerHTML = data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

      if (modal) modal.classList.add('active-modal');
      document.body.style.overflow = 'hidden';
    }
  });
});

if (modalClose) {
  modalClose.addEventListener('click', () => {
    if (modal) modal.classList.remove('active-modal');
    document.body.style.overflow = '';
  });
}

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    if (modal) modal.classList.remove('active-modal');
    document.body.style.overflow = '';
  }
});

// --- 3D Card Tilt Effect ---
document.addEventListener("DOMContentLoaded", () => {
  const tiltCards = document.querySelectorAll(".card, .project__card, .cert__card, .about__stats-card");

  tiltCards.forEach((card) => {
    // Exclude cards on mobile screens to preserve standard scrolling behavior
    if (window.innerWidth <= 768) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // mouse X relative to card
      const y = e.clientY - rect.top;  // mouse Y relative to card

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate rotation angles (max tilt angle: 10 degrees)
      const rotateX = ((centerY - y) / centerY) * 10;
      const rotateY = ((x - centerX) / centerX) * 10;

      // Apply fast tracking transform
      card.style.transition = "transform 0.1s ease-out, box-shadow 0.1s ease-out, border-color 0.3s ease";
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      // Return card to its flat default layout smoothly
      card.style.transition = "transform 0.5s ease, box-shadow 0.5s ease, border-color 0.5s ease";
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
});

// --- Custom Interactive Cursor Follower ---
document.addEventListener("DOMContentLoaded", () => {
  const cursorGlow = document.getElementById("cursor-glow");
  const cursorDot = document.getElementById("cursor-glow-dot");

  if (!cursorGlow || !cursorDot) return;

  // Check if it's a touch device or mobile width
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice || window.innerWidth <= 768) {
    cursorGlow.style.display = "none";
    cursorDot.style.display = "none";
    return;
  }

  // Position coordinates initialized off-screen
  let mouseX = -100;
  let mouseY = -100;
  let currentXGlow = -100;
  let currentYGlow = -100;
  let currentXDot = -100;
  let currentYDot = -100;

  // Easing coefficients
  const glowEase = 0.12; // smooth trailing ease
  const dotEase = 0.35;  // snappy center dot ease

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (window.getComputedStyle(cursorGlow).opacity === "0") {
      cursorGlow.style.opacity = "1";
      cursorDot.style.opacity = "1";
    }
  });

  window.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
    cursorDot.style.opacity = "0";
  });

  window.addEventListener("mouseenter", () => {
    cursorGlow.style.opacity = "1";
    cursorDot.style.opacity = "1";
  });

  // Animation Loop
  const tickCursor = () => {
    currentXGlow += (mouseX - currentXGlow) * glowEase;
    currentYGlow += (mouseY - currentYGlow) * glowEase;

    currentXDot += (mouseX - currentXDot) * dotEase;
    currentYDot += (mouseY - currentYDot) * dotEase;

    cursorGlow.style.transform = `translate3d(${currentXGlow}px, ${currentYGlow}px, 0) translate(-50%, -50%)`;
    cursorDot.style.transform = `translate3d(${currentXDot}px, ${currentYDot}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(tickCursor);
  };
  tickCursor();

  // Highlight elements list
  const addHoverEffects = () => {
    const hoverTargets = document.querySelectorAll("a, button, .card, .project__card, .cert__card, .project__button, .nav__logo, .stats__icon");
    hoverTargets.forEach((target) => {
      target.addEventListener("mouseenter", () => {
        cursorGlow.classList.add("cursor-hover");
        cursorDot.classList.add("cursor-hover");
      });
      target.addEventListener("mouseleave", () => {
        cursorGlow.classList.remove("cursor-hover");
        cursorDot.classList.remove("cursor-hover");
      });
    });
  };
  addHoverEffects();

  // Re-run hook after dynamic modal updates
  const originalOpen = document.querySelectorAll('.project__button');
  originalOpen.forEach(btn => {
    btn.addEventListener('click', () => {
      setTimeout(() => {
        const modalCloseBtn = document.getElementById('modal-close');
        if (modalCloseBtn) {
          modalCloseBtn.addEventListener('mouseenter', () => {
            cursorGlow.classList.add("cursor-hover");
            cursorDot.classList.add("cursor-hover");
          });
          modalCloseBtn.addEventListener('mouseleave', () => {
            cursorGlow.classList.remove("cursor-hover");
            cursorDot.classList.remove("cursor-hover");
          });
        }
      }, 100);
    });
  });
});
