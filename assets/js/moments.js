/* Photo carousel for the Moments / 记录 page. No dependencies. */
(function () {
  'use strict';

  function initGallery(gallery) {
    var slides = Array.prototype.slice.call(gallery.querySelectorAll('.moment__slide'));
    if (!slides.length) return;

    var current = 0;
    var prev = gallery.querySelector('.moment__nav--prev');
    var next = gallery.querySelector('.moment__nav--next');
    var dots = Array.prototype.slice.call(gallery.querySelectorAll('.moment__dot'));
    var counter = gallery.querySelector('.moment__counter-current');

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
