(function ($) {
    'use strict';
    $(document).ready(function () {
        // header query form show hide
        $('.notary_search_icon, .cross_popup').on('click', function() {
            $('.search_popup').toggleClass('active');
        });
        
        // hamburger menu js
        $('.hamburger_menu, .ps_close').on('click', function() {
            $('.page_sidebar, .hamburger_menu').toggleClass('open');
        });

        // mobile menu show hide js
        $('.menu_sh, .mm_close').on('click', function() {
            $('.notary_menu_wrapper, .menu_sh, body').toggleClass('open');
        });

        // Event listener for mobile menu item clicks
        $('.menu-item-has-children > a').on('click', function(e) {
            // Prevent default action if the link is a hash
            if ($(this).attr('href') === '#') {
                e.preventDefault();
            }

            // Add 'open' class to parent list item
            $(this).parent().addClass('open');

            // Get text of the clicked element
            let elementText = $(this).text();

            // Create a new list item element with back button
            var newElement = $('<li class="navigator_item"><div class="back_navigator"><i class="fa-solid fa-angle-left"></i>' + elementText + '</div></li>');

            // Prepend the new element to the sub-menu
            $(this).parent().children('ul').prepend(newElement);

            // Attach click event to the back button
            newElement.find('.back_navigator').on('click', function() {
                // Remove 'open' class from parent list item
                $(this).parent().parent().parent().removeClass('open');

                // Remove the back button element
                $(this).parent().remove();
            });
        });

        // Event listener for window scroll
        $(window).on('scroll', function() {
            // Check the scroll position
            if ($(window).scrollTop() > 200) {
                // Add the 'trp_bg' class to '.notary_navigation' if scrolled past 200px
                $('.notary_navigation').addClass("trp_bg");
            } else {
                // Remove the 'trp_bg' class from '.notary_navigation' if scrolled back up
                $('.notary_navigation').removeClass("trp_bg");
            }
        });

        // One page nav js
        $('#one_page').onePageNav ({
            currentClass : 'current-menu-item',
            changeHash : false,
            scrollSpeed : 1000,
        });
        $('.notary_menu #one_page li:first-child').addClass('current-menu-item');
        
        // venobox js
        let venobox = $('.venobox');
        if(venobox.length>0) {
            $('.venobox').venobox();
        }
        

        // Back to top js
        let progressPath = $('.back-to-top-wrap path').get(0);
        if (!progressPath) return;

        let pathLength = progressPath.getTotalLength();
        progressPath.style.transition = 'none';
        progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = 'stroke-dashoffset 10ms linear';

        let updateProgress = function () {
            let scroll = $(window).scrollTop();
            let height = $(document).height() - $(window).height();
            let progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        };

        $(window).on('scroll', function() {
            window.requestAnimationFrame(updateProgress);
        });

        let offset = 50;
        $(window).on('scroll', function() {
            if ($(this).scrollTop() > offset) {
                $('.back-to-top-wrap').addClass('active');
            } else {
                $('.back-to-top-wrap').removeClass('active');
            }
        });

        let duration = 550;
        $('.back-to-top-wrap').on('click', function(event) {
            event.preventDefault();
            $('html, body').animate({ scrollTop: 0 }, duration);
            return false;
        });

        updateProgress();

    });

    // preloader js
    $(window).on('load', function() {
        $('#preloader').css('visibility', 'hidden').fadeOut(300);
    });    

})(jQuery);