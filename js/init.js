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

	var sections = $("section");
	var navigation_links = $("#nav-wrap a");

	sections.waypoint({

      handler: function(event, direction) {

		   var active_section;

			active_section = $(this);
			if (direction === "up") active_section = active_section.prev();

			var active_link = $('#nav-wrap a[href="#' + active_section.attr("id") + '"]');

         navigation_links.parent().removeClass("current");
			active_link.parent().addClass("current");

		},
		offset: '35%'

	});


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








