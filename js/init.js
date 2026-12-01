/*-----------------------------------------------------------------------------------
/*
/* Init JS
/*
-----------------------------------------------------------------------------------*/

 jQuery(document).ready(function($) {

/*----------------------------------------------------*/
/* Smooth Scrolling
------------------------------------------------------ */

   $('.smoothscroll').on('click',function (e) {
	    e.preventDefault();

	    var target = this.hash,
	    $target = $(target);

	    $('html, body').stop().animate({
	        'scrollTop': $target.offset().top
	    }, 800, 'swing', function () {
	        window.location.hash = target;
	    });
	});


/*----------------------------------------------------*/
/* Highlight the current section in the navigation bar
------------------------------------------------------*/

   var navSections = document.querySelectorAll("section[id]");
   var navLinks = document.querySelectorAll("#nav a");

   function setActiveSection(id) {
      for (var i = 0; i < navLinks.length; i++) {
         var link = navLinks[i];
         var item = link.parentNode;

         if (link.getAttribute("href") === "#" + id) {
            item.classList.add("current");
         }
         else {
            item.classList.remove("current");
         }
      }
   }

   function updateActiveSection() {
      var marker = window.pageYOffset + window.innerHeight * 0.35;
      var active = null;

      for (var i = 0; i < navSections.length; i++) {
         var section = navSections[i];
         var top = section.getBoundingClientRect().top + window.pageYOffset;

         if (top <= marker) {
            active = section;
         }
      }

      setActiveSection(active ? active.id : "home");
   }

   window.addEventListener("scroll", updateActiveSection, { passive: true });
   window.addEventListener("resize", updateActiveSection);
   updateActiveSection();


/*----------------------------------------------------*/
/*	Keep the navigation readable over the hero
/*----------------------------------------------------*/

   var navWrapElement = document.getElementById("nav-wrap");

   function updateNavBackground() {
      if (!navWrapElement) {
         return;
      }

      var threshold = window.innerHeight * 0.2;
      navWrapElement.classList.toggle("nav-opaque", window.scrollY > threshold);
   }

   window.addEventListener("scroll", updateNavBackground, { passive: true });
   window.addEventListener("resize", updateNavBackground);
   updateNavBackground();


/*----------------------------------------------------*/
/*	Modal Popup
------------------------------------------------------*/

    $('.item-wrap a').magnificPopup({

       type:'inline',
       fixedContentPos: false,
       removalDelay: 200,
       showCloseBtn: false,
       mainClass: 'mfp-fade'

    });

    $(document).on('click', '.popup-modal-dismiss', function (e) {
    		e.preventDefault();
    		$.magnificPopup.close();
    });


/*----------------------------------------------------*/
/*	Mobile navigation
/*----------------------------------------------------*/

   var $navWrap = $('#nav-wrap');
   var $navOpen = $navWrap.find('.nav-open-btn');

   function setMobileNav(open, focusTarget) {
      $navWrap.toggleClass('nav-open', open);
      $navOpen.attr('aria-expanded', open ? 'true' : 'false');

      if (!open && window.location.hash === '#nav-wrap') {
         history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      if (!focusTarget) {
         return;
      }

      if (open) {
         $navWrap.find('ul#nav a').first().focus();
      }
      else {
         $navOpen.focus();
      }
   }

   $navWrap.on('click', '.mobile-btn', function (e) {
      e.preventDefault();
      setMobileNav(!$navWrap.hasClass('nav-open'), true);
   });

   $navWrap.on('click', 'ul#nav a', function () {
      setMobileNav(false, false);
   });

   $(document).on('keyup', function (e) {
      if (e.keyCode === 27 && $navWrap.hasClass('nav-open')) {
         setMobileNav(false, true);
      }
   });

   if (window.location.hash === '#nav-wrap') {
      setMobileNav(true, false);
   }

   document.documentElement.classList.add('js');

});








