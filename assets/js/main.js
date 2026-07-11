// =============================================
// এইচ এম স্বাধীন জনি — Portfolio JS
// Lightbox + scroll reveal
// =============================================

(function() {
  'use strict';

  // ---- Lightbox ----
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbCaption = document.getElementById('lightboxCaption');
  var lbClose = document.getElementById('lightboxClose');
  var galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(function(item) {
    item.addEventListener('click', function() {
      var img = item.querySelector('img');
      var caption = item.getAttribute('data-caption') || '';
      lbImg.src = img.src.replace('loading=lazy', '');
      lbImg.alt = img.alt;
      lbCaption.textContent = caption;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });

  // ---- Scroll Reveal ----
  var revealElements = document.querySelectorAll('.section > .container > .section-header, .about-grid, .timeline, .awards-grid, .roles-grid, .gallery-grid, .family-grid, .origin-grid, .foundation-banner, .contact-info');

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

  revealElements.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .7s ease, transform .7s ease';
    observer.observe(el);
  });

  // ---- Smooth nav highlight (optional) ----
  var navLinks = document.querySelectorAll('.footer-links a');
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();