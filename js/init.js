/*-----------------------------------------------------------------------------------
/*
/* Init JS
/*
-----------------------------------------------------------------------------------*/

(function () {
   'use strict';

   var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
   var navWrap = document.getElementById('nav-wrap');
   var navLinks = document.querySelectorAll('ul#nav a');
   var sections = document.querySelectorAll('section[id]');

   document.documentElement.classList.add('js');


/*----------------------------------------------------*/
/* Smooth scrolling
/*----------------------------------------------------*/

   function scrollToHash(hash) {
      var target = hash && hash.length > 1 ? document.querySelector(hash) : null;

      if (!target) {
         return false;
      }

      target.scrollIntoView({
         behavior: reduceMotion.matches ? 'auto' : 'smooth',
         block: 'start'
      });

      if (window.history && window.history.pushState) {
         window.history.pushState(null, '', hash);
      }

      return true;
   }

   var smoothLinks = document.querySelectorAll('.smoothscroll');

   for (var i = 0; i < smoothLinks.length; i++) {
      smoothLinks[i].addEventListener('click', function (event) {
         if (event.defaultPrevented || event.button !== 0 ||
             event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
         }

         if (scrollToHash(this.getAttribute('href'))) {
            event.preventDefault();
         }
      });
   }


/*----------------------------------------------------*/
/* Highlight the current section in the navigation bar
/*----------------------------------------------------*/

   function setActiveSection(id) {
      for (var i = 0; i < navLinks.length; i++) {
         var link = navLinks[i];
         var item = link.parentNode;

         if (link.getAttribute('href') === '#' + id) {
            item.classList.add('current');
            link.setAttribute('aria-current', 'page');
         }
         else {
            item.classList.remove('current');
            link.removeAttribute('aria-current');
         }
      }
   }

   function updateActiveSection() {
      var marker = window.pageYOffset + window.innerHeight * 0.35;
      var active = null;

      for (var i = 0; i < sections.length; i++) {
         var section = sections[i];
         var top = section.getBoundingClientRect().top + window.pageYOffset;

         if (top <= marker) {
            active = section;
         }
      }

      setActiveSection(active ? active.id : 'home');
   }

   window.addEventListener('scroll', updateActiveSection, { passive: true });
   window.addEventListener('resize', updateActiveSection);
   updateActiveSection();


/*----------------------------------------------------*/
/* Keep the navigation readable over the hero
/*----------------------------------------------------*/

   function updateNavBackground() {
      if (!navWrap) {
         return;
      }

      var threshold = window.innerHeight * 0.2;
      navWrap.classList.toggle('nav-opaque', window.scrollY > threshold);
   }

   window.addEventListener('scroll', updateNavBackground, { passive: true });
   window.addEventListener('resize', updateNavBackground);
   updateNavBackground();


/*----------------------------------------------------*/
/* Project dialogs
/*----------------------------------------------------*/

   var dialogs = document.querySelectorAll('dialog.popup-modal');

   for (var d = 0; d < dialogs.length; d++) {
      // A click on the backdrop targets the dialog itself
      dialogs[d].addEventListener('click', function (event) {
         if (event.target === this) {
            this.close();
         }
      });
   }

   var projectLinks = document.querySelectorAll('.item-wrap a');

   for (var p = 0; p < projectLinks.length; p++) {
      projectLinks[p].addEventListener('click', function (event) {
         var dialog = document.querySelector(this.getAttribute('href'));

         if (!dialog || typeof dialog.showModal !== 'function') {
            return;
         }

         event.preventDefault();

         if (!dialog.open) {
            dialog.showModal();
         }
      });
   }

   var dismissButtons = document.querySelectorAll('.popup-modal-dismiss');

   for (var b = 0; b < dismissButtons.length; b++) {
      dismissButtons[b].addEventListener('click', function () {
         var dialog = this.closest('dialog');

         if (dialog) {
            dialog.close();
         }
      });
   }


/*----------------------------------------------------*/
/* Mobile navigation
/*----------------------------------------------------*/

   var navToggle = navWrap ? navWrap.querySelector('.nav-open-btn') : null;
   var navClose = navWrap ? navWrap.querySelector('.nav-close-btn') : null;

   function getVisibleNavFocusables() {
      var candidates = navWrap.querySelectorAll('a[href], button:not([disabled])');
      var focusables = [];

      for (var i = 0; i < candidates.length; i++) {
         if (candidates[i].getClientRects().length > 0) {
            focusables.push(candidates[i]);
         }
      }

      return focusables;
   }

   function setMobileNav(open, focusTarget) {
      if (!navWrap) {
         return;
      }

      navWrap.classList.toggle('nav-open', open);

      if (navToggle) {
         navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      if (!open && window.location.hash === '#nav-wrap') {
         window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      if (!focusTarget) {
         return;
      }

      if (open) {
         var firstLink = navWrap.querySelector('ul#nav a');

         if (firstLink) {
            firstLink.focus();
         }
      }
      else if (navToggle) {
         navToggle.focus();
      }
   }

   if (navToggle) {
      navToggle.addEventListener('click', function (event) {
         event.preventDefault();
         setMobileNav(!navWrap.classList.contains('nav-open'), true);
      });
   }

   if (navClose) {
      navClose.addEventListener('click', function (event) {
         event.preventDefault();
         setMobileNav(false, true);
      });
   }

   for (var n = 0; n < navLinks.length; n++) {
      navLinks[n].addEventListener('click', function () {
         setMobileNav(false, false);
      });
   }

   document.addEventListener('keydown', function (event) {
      if (!navWrap || !navWrap.classList.contains('nav-open')) {
         return;
      }

      if (event.key === 'Escape') {
         event.preventDefault();
         setMobileNav(false, true);
         return;
      }

      if (event.key !== 'Tab') {
         return;
      }

      var focusables = getVisibleNavFocusables();

      if (!focusables.length) {
         return;
      }

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
         event.preventDefault();
         last.focus();
      }
      else if (!event.shiftKey && document.activeElement === last) {
         event.preventDefault();
         first.focus();
      }
   });

   if (window.location.hash === '#nav-wrap') {
      setMobileNav(true, false);
   }

})();
