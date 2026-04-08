document.addEventListener("DOMContentLoaded", function () {
  const mainContent = document.getElementById("main-content");
  const mainProjectsPage = document.getElementById("main-projects-page");

  // Ensure projects data is available
  const projectsData = window.projects || {};

  function getFeaturedProjects(limit) {
    const featured = [];
    for (const category in projectsData) {
      if (Array.isArray(projectsData[category])) {
        projectsData[category].forEach((project) => {
          if (project.isFeatured) {
            featured.push(project);
          }
        });
      }
    }
    return typeof limit === "number" ? featured.slice(0, limit) : featured;
  }

  function createProjectCard(project) {
    const liveLinkHTML =
      project.liveLink && project.liveLink !== "#" && !project.liveLink.includes("seu-projeto")
        ? `<a href="${project.liveLink}" target="_blank" title="Ver demonstração ao vivo" class="text-slate-300 hover:text-accent transition-colors">
                        <i data-lucide="external-link" class="w-6 h-6"></i>
                    </a>`
        : "";

    return `
                    <div class="bg-slate-800 rounded-lg overflow-hidden flex flex-col group hover:-translate-y-2 transition-transform duration-300 border border-slate-700/50 shadow-lg">
                        <div class="relative overflow-hidden">
                          <img src="${project.imageUrl}" alt="Imagem do projeto ${project.title}" class="project-card-image w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110">
                          <div class="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <div class="p-6 flex flex-col flex-grow">
                            <h3 class="text-xl font-bold text-slate-100 mb-2 group-hover:text-accent transition-colors">${project.title}</h3>
                            <p class="text-slate-400 mb-4 flex-grow text-sm leading-relaxed">${project.description}</p>
                            <div class="mt-auto flex justify-end space-x-4">
                                <a href="${project.repoLink}" target="_blank" title="Ver código no GitHub" class="text-slate-300 hover:text-accent transition-colors">
                                    <i data-lucide="github" class="w-6 h-6"></i>
                                </a>
                                ${liveLinkHTML}
                            </div>
                        </div>
                    </div>
                `;
  }

  function populateAllProjects() {
    const categories = ['fundamentos', 'frontend', 'backend', 'python'];
    categories.forEach(category => {
      const container = document.getElementById(`${category}-container`);
      if (container && projectsData[category]) {
        container.innerHTML = projectsData[category]
          .map(createProjectCard)
          .join("");
      }
    });
  }

  function populateMainProjects() {
    const container = document.getElementById("main-projects-container");
    if (!container) return;
    const featuredProjects = getFeaturedProjects();
    container.innerHTML = featuredProjects
      .map(createProjectCard)
      .join("");
  }

  function renderFeaturedCarousel() {
    const track = document.getElementById("carousel-track");
    const carouselSection = document.getElementById("featured-carousel");
    const indicatorsContainer = document.getElementById("carousel-indicators");
    if (!track || !carouselSection || !indicatorsContainer) return;

    const featured = getFeaturedProjects(6);
    if (!featured.length) {
      carouselSection.classList.add("hidden");
      return;
    }

    track.innerHTML = featured
      .map(
        (project) => `
          <div class="carousel-slide flex-shrink-0 w-full">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div class="relative rounded-xl overflow-hidden group h-48 md:h-64">
                <img src="${project.imageUrl}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors"></div>
              </div>
              <div class="space-y-4">
                <h4 class="text-2xl font-bold text-slate-100">${project.title}</h4>
                <p class="text-slate-400 line-clamp-3">${project.description}</p>
                <div class="actions flex gap-4 mt-2">
                  <a href="${project.repoLink}" target="_blank" class="flex items-center gap-2 border border-accent text-accent px-4 py-2 rounded-md hover:bg-accent hover:text-slate-900 transition-all duration-300">
                    <i data-lucide="github" class="w-4 h-4"></i> Código
                  </a>
                  ${
                    project.liveLink && project.liveLink !== "#" && !project.liveLink.includes("seu-projeto")
                      ? `<a href="${project.liveLink}" target="_blank" class="flex items-center gap-2 bg-accent text-slate-900 px-4 py-2 rounded-md hover:bg-opacity-80 transition-all duration-300">
                          <i data-lucide="external-link" class="w-4 h-4"></i> Demo
                        </a>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    indicatorsContainer.innerHTML = featured
      .map(
        (_, idx) =>
          `<button class="carousel-indicator ${
            idx === 0 ? "active" : ""
          }" aria-label="Ir para o projeto ${idx + 1}" data-index="${idx}"></button>`
      )
      .join("");

    const indicators = Array.from(
      indicatorsContainer.querySelectorAll(".carousel-indicator")
    );

    let currentIndex = 0;
    let autoplayId = null;
    const AUTOPLAY_INTERVAL = 5000;

    const updateCarousel = () => {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      indicators.forEach((indicator, idx) => {
        indicator.classList.toggle("active", idx === currentIndex);
      });
    };

    const goToSlide = (index) => {
      currentIndex = (index + featured.length) % featured.length;
      updateCarousel();
    };

    const startAutoplay = () => {
      if (autoplayId) return;
      autoplayId = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, AUTOPLAY_INTERVAL);
    };

    const pauseAutoplay = () => {
      clearInterval(autoplayId);
      autoplayId = null;
    };

    indicators.forEach((indicator) => {
      indicator.addEventListener("click", () => {
        const idx = Number(indicator.getAttribute("data-index"));
        goToSlide(idx);
        pauseAutoplay();
        startAutoplay();
      });
    });

    const attachNav = (buttonId, direction) => {
      const button = document.getElementById(buttonId);
      if (button) {
        button.addEventListener("click", () => {
          goToSlide(currentIndex + direction);
          pauseAutoplay();
          startAutoplay();
        });
      }
    };

    attachNav("carousel-prev", -1);
    attachNav("carousel-next", 1);
    attachNav("carousel-prev-mobile", -1);
    attachNav("carousel-next-mobile", 1);

    carouselSection.addEventListener("mouseenter", pauseAutoplay);
    carouselSection.addEventListener("mouseleave", startAutoplay);
    
    updateCarousel();
    startAutoplay();
  }

  function showMainContent() {
    mainContent.classList.remove("hidden");
    mainProjectsPage.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showMainProjects() {
    mainContent.classList.add("hidden");
    mainProjectsPage.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: 'smooth' });
    populateMainProjects();
    lucide.createIcons();
  }

  // --- Initialize ---
  populateAllProjects();
  renderFeaturedCarousel();
  lucide.createIcons();

  // Navigation
  const mainProjectsLink = document.getElementById("main-projects-link");
  const mainProjectsLinkMobile = document.getElementById("main-projects-link-mobile");
  const homeLink = document.getElementById("home-link");

  if (mainProjectsLink) mainProjectsLink.addEventListener("click", (e) => { e.preventDefault(); showMainProjects(); });
  if (mainProjectsLinkMobile) mainProjectsLinkMobile.addEventListener("click", (e) => { e.preventDefault(); showMainProjects(); });
  if (homeLink) homeLink.addEventListener("click", (e) => { e.preventDefault(); showMainContent(); });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId.startsWith("#")) {
        e.preventDefault();
        showMainContent();
        setTimeout(() => {
          const element = document.querySelector(targetId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    });
  });

  // Mobile menu
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      const icon = mobileMenuButton.querySelector("i");
      if (icon) {
        icon.setAttribute(
          "data-lucide",
          mobileMenu.classList.contains("hidden") ? "menu" : "x"
        );
        lucide.createIcons();
      }
    });
  }

  // Typing effect
  const typingText = document.getElementById("typing-text");
  if (typingText) {
    const words = ["Inovação.", "Eficiência.", "Experiência.", "Sua Ideia."];
    let wordIndex = 0, charIndex = 0, isDeleting = false;
    
    function type() {
      const currentWord = words[wordIndex];
      const typeSpeed = isDeleting ? 75 : 150;
      
      typingText.textContent = currentWord.substring(0, charIndex);
      
      if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
      } else if (isDeleting && charIndex > 0) {
        charIndex--;
      } else {
        isDeleting = !isDeleting;
        if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 1000); // Pause at end of word
        return;
      }
      
      setTimeout(type, typeSpeed);
    }
    type();
  }

  // Scroll animations
  const faders = document.querySelectorAll(".fade-in-section");
  const reachObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.1 });
  
  faders.forEach(fader => reachObserver.observe(fader));

  // Skills progress animation
  const skillCards = document.querySelectorAll(".skill-card");
  const circumference = 2 * Math.PI * 45;

  function animateSkillProgress(card) {
    const skillValue = parseInt(card.getAttribute("data-skill")) || 0;
    const progressRing = card.querySelector(".progress-ring");
    const percentageText = card.querySelector(".skill-percentage");
    
    if (progressRing) {
      const offset = circumference - (skillValue / 100) * circumference;
      progressRing.style.strokeDashoffset = offset;
    }
    
    if (percentageText) {
      let current = 0;
      const duration = 1500;
      const startTime = performance.now();
      
      function updatePercentage(timestamp) {
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = Math.floor(progress * skillValue);
        percentageText.textContent = currentValue + "%";
        
        if (progress < 1) {
          requestAnimationFrame(updatePercentage);
        }
      }
      requestAnimationFrame(updatePercentage);
    }
  }

  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        skillCards.forEach((card, index) => {
          setTimeout(() => animateSkillProgress(card), index * 100);
        });
        skillsObserver.unobserve(skillsSection);
      }
    }, { threshold: 0.1 });
    skillsObserver.observe(skillsSection);
  }

  // Header scroll effect
  let lastScrollTop = 0;
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      header.style.top = scrollTop > lastScrollTop && scrollTop > 100 ? "-100px" : "0";
      header.classList.toggle("shadow-2xl", scrollTop > 50);
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }, { passive: true });
});
