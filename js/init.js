/*-----------------------------------------------------------------------------------
/*
/* Init JS
/*
-----------------------------------------------------------------------------------*/

 jQuery(document).ready(function($) {

/*----------------------------------------------------*/
/* FitText Settings
------------------------------------------------------ */

    setTimeout(function() {
	   $('h1.responsive-headline').fitText(1, { minFontSize: '40px', maxFontSize: '90px' });
	 }, 100);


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
/*	Make sure that #header-background-image height is
/* equal to the browser height.
------------------------------------------------------ */

   $('header').css({ 'height': $(window).height() });
   $(window).on('resize', function() {

        $('header').css({ 'height': $(window).height() });
        $('body').css({ 'width': $(window).width() })
   });


/*----------------------------------------------------*/
/*	Fade In/Out Primary Navigation
------------------------------------------------------*/

   $(window).on('scroll', function() {

		var h = $('header').height();
		var y = $(window).scrollTop();
      var nav = $('#nav-wrap');

	   if ( (y > h*.20) && (y < h) && ($(window).outerWidth() > 768 ) ) {
	      nav.fadeOut('fast');
	   }
      else {
         if (y < h*.20) {
            nav.removeClass('opaque').fadeIn('fast');
         }
         else {
            nav.addClass('opaque').fadeIn('fast');
         }
      }

	});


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








