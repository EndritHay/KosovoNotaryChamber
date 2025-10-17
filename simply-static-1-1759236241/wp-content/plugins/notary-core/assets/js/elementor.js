;(function ($) {
    'use strict';
        
    // Slick Slider js
    const slickCarousel = function($scope, $) {
        const $_this = $scope.find('.carousel_active');
        const $currentId = '#' + $_this.attr('id');
        const $settings = {
            arrows: $_this.data('arrows') || false,
            dots: $_this.data('dots') || false,
            autoplay: $_this.data('cap') || false,
            infinite: $_this.data('cin') || false,
            slidesToShow: $_this.data('csts') || 3,
            slidesToScroll: $_this.data('cstsc') || 1,
            autoplaySpeed: $_this.data('caps') || 3000,
            speed: $_this.data('csp') || 400,
            fade: $_this.data('cfd') || false,
            // centerMode: true,
            // centerPadding: 0,
            touchThreshold: 100,
            vertical: $_this.data('vertical') || false,
            adaptiveHeight: $_this.data('adh') || false,
            // variableWidth: true,
            responsive: [
                {
                    breakpoint: $_this.data('bmm') || 1200,
                    settings: {
                        slidesToShow: $_this.data('mdm_sts') || 3,
                        slidesToScroll: $_this.data('mdm_stsc') || 1,
                    }
                },
                {
                    breakpoint: $_this.data('tmr') || 992,
                    settings: {
                        slidesToShow: $_this.data('tm_sts') || 2,
                        slidesToScroll: $_this.data('tm_stsc') || 1,
                    }
                },
                {
                    breakpoint: $_this.data('btm') || 768,
                    settings: {
                        slidesToShow: $_this.data('mm_sts') || 1,
                        slidesToScroll: $_this.data('mm_stsc') || 1,
                    }
                }
            ]
        };

        const slick = $($currentId);
        slick.slick($settings);
    }

    /* Animated Heading JS */
    let animateHeading = function( $scope, $) {
        let $_this = $scope.find( '.animate_heading' );
        let $currentId = '#'+$_this.attr('id');
        let $animationType = $_this.data('ah-type') || 'clip';
        let $typeLettersDelay = $_this.data('ah-tld') || 1000;
        let $animationDelay = $_this.data('ah-delay') || 100;
        $($currentId).animatedHeadline({
            animationType: $animationType,
            animationDelay: $animationDelay,
            typeLettersDelay: $typeLettersDelay,
        });
    }

    /* Counter Up JS */
    let mkpCounterUp = function( $scope, $) {
        let $counter = $scope.find( '.counter' );
        $($counter).counterUp({
            delay: 10,
            time: 1000,
        });

    }

    let mkpAccordion = function($scope, $) {
        let $accordion = $scope.find('.accordion');
    
        $accordion.find('.accordion-header').click(function() {
            let $accordionItem = $(this).closest('.accordion-item');
            let isActive = $accordionItem.hasClass('active');
    
            $accordion.find('.accordion-item').removeClass('active');
            if (!isActive) {
                $accordionItem.addClass('active');
            }
            
            checkShowHide();
        });
    
        function checkShowHide() {
            $accordion.find('.accordion-item .accordion-body').slideUp();
            $accordion.find('.accordion-item.active .accordion-body').slideDown();
            $accordion.find('.accordion-button').addClass('collapsed');
            $accordion.find('.accordion-item.active .accordion-button').removeClass('collapsed');
        }
    };

    let swiperCarousel = function( $scope, $) {

        let $_this = $scope.find('.mkp_swiper');
        let currentId = '#' + $_this.attr('id');
        let getOptions = $_this.attr('data-swiper');
        let swiperOptions = JSON.parse(getOptions);
        new Swiper( currentId, swiperOptions );

    }


    $(window).on('elementor/frontend/init', function() {
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_image_carousel.default', slickCarousel);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_testimonials.default', slickCarousel);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_team.default', slickCarousel);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_banner_slider.default', slickCarousel);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_post_carousel.default', slickCarousel);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_portfolio.default', slickCarousel);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_animate_heading.default', animateHeading);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_counter_up.default', mkpCounterUp);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_accordion.default', mkpAccordion);
        elementorFrontend.hooks.addAction('frontend/element_ready/mkp_swiper_slider.default', swiperCarousel);
        elementorFrontend.hooks.addAction( 'frontend/element_ready/widget', () => { new WOW().init(); });

    });
})(jQuery);
