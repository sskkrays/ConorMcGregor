document.addEventListener('DOMContentLoaded', () => {
  
    // ==========================================
    // 1. Бургер-меню
    // ==========================================
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
  
    if (burger && nav) {
      burger.addEventListener('click', () => {
        nav.classList.toggle('is-open');
        burger.classList.toggle('is-open');
      });
  
      nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          burger.classList.remove('is-open');
        });
      });
    }
  
    // ==========================================
    // 2. Переключатель тем (Тёмная / Светлая)
    // ==========================================
    const themeBtn = document.getElementById('theme-toggle');
    const iconMoon = document.getElementById('icon-moon');
    const iconSun = document.getElementById('icon-sun');
    
    if (themeBtn && iconMoon && iconSun) {
      themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        
        if (isLight) {
          iconMoon.style.display = 'none';
          iconSun.style.display = 'block';
        } else {
          iconMoon.style.display = 'block';
          iconSun.style.display = 'none';
        }
      });
    }
  
    // ==========================================
    // 3. Валидация и отправка формы
    // ==========================================
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
  
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const message = form.querySelector('#message').value.trim();
  
        if (!name || !email || !message) {
          status.textContent = 'Пожалуйста, заполните все поля.';
          status.style.color = '#e74c3c';
          return;
        }
  
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          status.textContent = 'Введите корректный Email.';
          status.style.color = '#e74c3c';
          return;
        }
  
        status.textContent = 'Отправка...';
        status.style.color = 'var(--text-muted)';
  
        try {
          const res = await fetch(form.action, {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(form)
          });
  
          if (res.ok) {
            status.textContent = 'Сообщение отправлено!';
            status.style.color = 'var(--gold)';
            form.reset();
          } else {
            throw new Error('Ошибка сервера');
          }
        } catch (err) {
          status.textContent = 'Ошибка отправки. Проверьте интернет или ID формы.';
          status.style.color = '#e74c3c';
        }
      });
    }
  
    // ==========================================
    // 4. Кнопка "Наверх" (ссылка в подвале)
    // ==========================================
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  
    // ==========================================
    // 5. Анимация появления блоков при скролле
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
  
    if (revealElements.length > 0) {
      const revealOptions = {
        threshold: 0.15, 
        rootMargin: "0px 0px -50px 0px"
      };
  
      const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
          if (!entry.isIntersecting) {
            return;
          } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
          }
        });
      }, revealOptions);
  
      revealElements.forEach(el => {
        revealOnScroll.observe(el);
      });
    }
  
    // ==========================================
    // 6. Лайтбокс (Раздельная логика для шапки и галереи)
    // ==========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
  
    const heroImg = document.getElementById('heroClickImg');
    const galleryImgs = Array.from(document.querySelectorAll('.gallery__img'));
  
    let currentImageIndex = 0;
  
    const openLightbox = (src) => {
      lightboxImg.src = src;
      lightbox.classList.add('active');
    };
  
    const hideArrows = () => {
      lightboxPrev.classList.add('hidden');
      lightboxNext.classList.add('hidden');
    };
  
    const showArrows = () => {
      lightboxPrev.classList.remove('hidden');
      lightboxNext.classList.remove('hidden');
    };
  
    if (heroImg) {
      heroImg.addEventListener('click', () => {
        openLightbox(heroImg.src);
        hideArrows();
      });
    }
  
    if (galleryImgs.length > 0) {
      galleryImgs.forEach((img, index) => {
        img.addEventListener('click', () => {
          currentImageIndex = index;
          openLightbox(img.src);
          showArrows();
        });
      });
    }
  
    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
      });
    }
  
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
          lightbox.classList.remove('active');
        }
      });
    }
  
    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % galleryImgs.length;
        lightboxImg.src = galleryImgs[currentImageIndex].src;
      });
    }
  
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + galleryImgs.length) % galleryImgs.length;
        lightboxImg.src = galleryImgs[currentImageIndex].src;
      });
    }
  
    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') lightbox.classList.remove('active');
        
        if (!lightboxNext.classList.contains('hidden')) {
          if (e.key === 'ArrowRight') lightboxNext.click();
          if (e.key === 'ArrowLeft') lightboxPrev.click();
        }
      }
    });
  
    // ==========================================
    // 7. Карусель Цитат
    // ==========================================
    const quotes = document.querySelectorAll('.big-quote');
    const dots = document.querySelectorAll('.dot');
    let quoteIndex = 0;
    let quoteInterval;
  
    if (quotes.length > 0 && dots.length > 0) {
      const showQuote = (index) => {
        quotes.forEach(q => {
          q.style.display = 'none';
          q.classList.remove('active');
        });
        dots.forEach(d => d.classList.remove('active'));
  
        quotes[index].style.display = 'block';
        setTimeout(() => {
          quotes[index].classList.add('active');
        }, 50);
        
        dots[index].classList.add('active');
        quoteIndex = index;
      };
  
      const nextQuote = () => {
        let nextIndex = (quoteIndex + 1) % quotes.length;
        showQuote(nextIndex);
      };
  
      quoteInterval = setInterval(nextQuote, 4000);
  
      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          clearInterval(quoteInterval); 
          showQuote(index);
          quoteInterval = setInterval(nextQuote, 4000); 
        });
      });
    }
  
  });