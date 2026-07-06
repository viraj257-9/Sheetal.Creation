$(document).ready(function () {

  /* =============================================
     AOS – Animate On Scroll Init
  ============================================= */
  AOS.init({
    duration: 700,
    easing: 'ease-in-out',
    once: true,
    offset: 80,
  });

  /* =============================================
     NAVBAR – Scroll Effect
  ============================================= */
  const $navbar = $('#navbar');

  // Inner pages (no hero) start in scrolled/solid state
  if (!$('.hero').length) {
    $navbar.addClass('scrolled');
  }

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.removeClass('scrolled');
    }
  });

  /* =============================================
     NAVBAR – Hamburger Mobile Menu
  ============================================= */
  const $hamburger = $('#hamburger');
  const $navLinks  = $('#navLinks');

  // Create overlay element for mobile
  $('body').append('<div class="menu-overlay" id="menuOverlay"></div>');
  const $overlay = $('#menuOverlay');

  $hamburger.on('click', function () {
    $hamburger.toggleClass('open');
    $navLinks.toggleClass('open');
    $overlay.toggleClass('active');
    $('body').toggleClass('no-scroll');
  });

  $overlay.on('click', closeMenu);

  $navLinks.find('.nav-link').on('click', closeMenu);

  function closeMenu() {
    $hamburger.removeClass('open');
    $navLinks.removeClass('open');
    $overlay.removeClass('active');
    $('body').removeClass('no-scroll');
  }

  /* =============================================
     ACTIVE NAV LINK – highlight current page
  ============================================= */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-link').each(function () {
    const linkHref = $(this).attr('href');
    if (linkHref === currentPage) {
      $('.nav-link').removeClass('active');
      $(this).addClass('active');
    }
  });

  /* =============================================
     STATS COUNTER ANIMATION
  ============================================= */
  let counterStarted = false;

  function animateCounters() {
    if (counterStarted) return;
    if (!$('.stats-section').length) return;

    const statsTop = $('.stats-section').offset().top;
    const scrollBottom = $(window).scrollTop() + $(window).height();

    if (scrollBottom >= statsTop - 100) {
      counterStarted = true;

      $('.stat-number').each(function () {
        const $el     = $(this);
        const target  = parseInt($el.data('target'));
        const duration = 1800;
        const step    = target / (duration / 16);
        let current   = 0;

        const timer = setInterval(function () {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          $el.text(Math.floor(current).toLocaleString());
        }, 16);
      });
    }
  }

  $(window).on('scroll', animateCounters);
  animateCounters(); // run once on load in case section is visible

  /* =============================================
     OWL CAROUSEL – Testimonials
  ============================================= */
  $('.testimonial-carousel').owlCarousel({
    loop: true,
    margin: 0,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 4500,
    autoplayHoverPause: true,
    smartSpeed: 700,
    responsive: {
      0:   { items: 1 },
      600: { items: 1 },
      768: { items: 2 },
      1024:{ items: 3 },
    },
  });

  /* =============================================
     SMOOTH SCROLL – anchor links
  ============================================= */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate(
        { scrollTop: target.offset().top - 80 },
        600,
        'swing'
      );
    }
  });

  /* =============================================
     no-scroll utility for body when menu is open
  ============================================= */
  $('<style>.no-scroll { overflow: hidden; }</style>').appendTo('head');

});
