/* Photo carousels and lightbox for the Moments / 记录 page. No dependencies. */
(function () {
  'use strict';

  var suppressClickUntil = 0;
  var lightbox = null;
  var lightboxClose = null;
  var lightboxPrev = null;
  var lightboxNext = null;
  var lightboxPicture = null;
  var lightboxCaption = null;
  var lightboxCounter = null;
  var lightboxSlides = [];
  var lightboxIndex = 0;
  var lastFocused = null;

  function label(name, fallback) {
    var root = document.querySelector('.moments');
    return (root && root.getAttribute('data-label-' + name)) || fallback;
  }

  function makeButton(className, text, ariaLabel) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = text;
    button.setAttribute('aria-label', ariaLabel);
    return button;
  }

  function ensureLightbox() {
    if (lightbox) return;

    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', label('view', 'View larger photo'));

    lightboxClose = makeButton('lightbox__close', '×', label('close', 'Close'));
    lightboxPrev = makeButton('lightbox__nav lightbox__nav--prev', '‹', label('prev', 'Previous photo'));
    lightboxNext = makeButton('lightbox__nav lightbox__nav--next', '›', label('next', 'Next photo'));

    var figure = document.createElement('figure');
    figure.className = 'lightbox__figure';

    lightboxPicture = document.createElement('div');
    lightboxPicture.className = 'lightbox__picture';

    var meta = document.createElement('figcaption');
    meta.className = 'lightbox__meta';

    lightboxCaption = document.createElement('span');
    lightboxCaption.className = 'lightbox__caption';
    lightboxCounter = document.createElement('span');
    lightboxCounter.className = 'lightbox__counter';
    lightboxCounter.setAttribute('aria-live', 'polite');

    meta.appendChild(lightboxCaption);
    meta.appendChild(lightboxCounter);
    figure.appendChild(lightboxPicture);
    figure.appendChild(meta);

    lightbox.appendChild(lightboxClose);
    lightbox.appendChild(lightboxPrev);
    lightbox.appendChild(figure);
    lightbox.appendChild(lightboxNext);
    document.body.appendChild(lightbox);

    lightboxClose.addEventListener('click', function (event) {
      event.stopPropagation();
      closeLightbox();
    });
    lightboxPrev.addEventListener('click', function (event) {
      event.stopPropagation();
      changeLightbox(-1);
    });
    lightboxNext.addEventListener('click', function (event) {
      event.stopPropagation();
      changeLightbox(1);
    });
    lightbox.addEventListener('click', function () {
      if (Date.now() < suppressClickUntil) return;
      closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        changeLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        changeLightbox(1);
      }
    });

    var startX = null;
    var startY = null;
    lightbox.addEventListener('touchstart', function (event) {
      if (event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (event) {
      if (startX === null) return;
      var touch = event.changedTouches[0];
      var dx = touch.clientX - startX;
      var dy = touch.clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressClickUntil = Date.now() + 500;
        changeLightbox(dx < 0 ? 1 : -1);
      }
      startX = null;
      startY = null;
    }, { passive: true });
  }

  function updateLightbox() {
    var slide = lightboxSlides[lightboxIndex];
    if (!slide) return;

    var originalPicture = slide.querySelector('picture');
    if (originalPicture) {
      var picture = originalPicture.cloneNode(true);
      var img = picture.querySelector('img');
      var source = picture.querySelector('source');
      if (img) {
        img.loading = 'eager';
        img.decoding = 'async';
        img.sizes = '92vw';
        img.removeAttribute('fetchpriority');
        lightboxCaption.textContent = img.alt || '';
      }
      if (source) source.sizes = '92vw';
      lightboxPicture.textContent = '';
      lightboxPicture.appendChild(picture);
    }

    lightboxCounter.textContent = (lightboxIndex + 1) + ' / ' + lightboxSlides.length;
    var hasMany = lightboxSlides.length > 1;
    lightboxPrev.hidden = !hasMany;
    lightboxNext.hidden = !hasMany;
  }

  function openLightbox(slides, index) {
    ensureLightbox();
    lightboxSlides = slides;
    lightboxIndex = index || 0;
    lastFocused = document.activeElement;
    updateLightbox();
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    lightboxClose.focus();
  }

  function changeLightbox(delta) {
    if (!lightboxSlides.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxSlides.length) % lightboxSlides.length;
    updateLightbox();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function initGallery(gallery) {
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('.moment__slide'));
    if (!slides.length) return;

    var current = 0;
    var prev = gallery.querySelector('.moment__nav--prev');
    var next = gallery.querySelector('.moment__nav--next');
    var dots = Array.prototype.slice.call(gallery.querySelectorAll('.moment__dot'));
    var counter = gallery.querySelector('.moment__counter-current');
    var zoomButtons = Array.prototype.slice.call(gallery.querySelectorAll('.moment__zoom'));

    function show(index) {
      current = (index + slides.length) % slides.length;

      slides.forEach(function (slide, i) {
        var isActive = i === current;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      dots.forEach(function (dot, i) {
        var isActive = i === current;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      if (counter) counter.textContent = String(current + 1);
    }

    if (prev) {
      prev.addEventListener('click', function () { show(current - 1); });
    }
    if (next) {
      next.addEventListener('click', function () { show(current + 1); });
    }
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        show(Number(dot.getAttribute('data-index')));
      });
    });
    zoomButtons.forEach(function (button, i) {
      button.addEventListener('click', function () {
        if (Date.now() < suppressClickUntil) return;
        openLightbox(slides, i);
      });
    });

    gallery.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        show(current - 1);
      } else if (event.key === 'ArrowRight') {
        show(current + 1);
      }
    });

    var startX = null;
    var startY = null;

    gallery.addEventListener('touchstart', function (event) {
      if (event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }, { passive: true });

    gallery.addEventListener('touchend', function (event) {
      if (startX === null) return;
      var touch = event.changedTouches[0];
      var dx = touch.clientX - startX;
      var dy = touch.clientY - startY;

      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressClickUntil = Date.now() + 500;
        show(current + (dx < 0 ? 1 : -1));
      }

      startX = null;
      startY = null;
    }, { passive: true });

    show(0);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.moment__gallery'), initGallery);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
