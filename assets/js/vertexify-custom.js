(function ($) {
	"use strict";

	// image background
	function bgImageActive($scope, $) {
		$("[data-background]").each(function () {
			$(this).css(
				"background-image",
				"url(" + $(this).attr("data-background") + ") "
			);
		});
	}

	// data-bg-color
	function bgColorActive($scope, $) {
		$("[data-bg-color]").each(function () {
			$(this).css("background-color", $(this).attr("data-bg-color"));
		});
	}

	// tx_tabs
	function tx_tabs($scope, $) {
		var vt_service_thumb = new Swiper(".vt-service-thumb", {
			spaceBetween: 0,
			slidesPerView: 6,
			freeMode: true,
			direction: "vertical",
			mousewheel: true,
			speed: 1000,
			pagination: {
				el: ".vt-service-pagination",
				clickable: true,
			},
		});
		var vt_service_slider = new Swiper(".vt-service-slider", {
			slidesPerView: 1,
			spaceBetween: 10,
			mousewheel: {
				releaseOnEdges: true,
			},
			effect: "fade",
			speed: 1000,
			navigation: {
				nextEl: ".swiper-button-next",
				prevEl: ".swiper-button-prev",
			},
			thumbs: {
				swiper: vt_service_thumb,
			},
			pagination: {
				el: ".vt-service-pagination",
				clickable: true,
			},
			on: {
				slideChange: function () {
					if (this.isEnd) {
						console.log("Reached the last slide");
					}
				},
				reachEnd: function () {
					console.log("End reached");
				},
				reachBeginning: function () {
					console.log("Beginning reached");
				},
			},
		});
	}

	// tx_tabs
	function tx_testimonial($scope, $) {
		if ($('.vt-testimonial-slider').length > 0 ) {
			var vt_testimonial_slider = new Swiper(".vt-testimonial-slider", {
				slidesPerView: 3,
				loop: true,
				spaceBetween: 32,
				roundLengths: true,
				centeredSlides: true,
				speed: 1000,
				navigation: {
					nextEl: ".vt-testi-next",
					prevEl: ".vt-testi-prev",
				},
				pagination: {
					el: ".vt-testi-pagination",
					clickable: true,
				},
				breakpoints: {
					'1400': {
						slidesPerView: 3,
					},
					'1300': {
						slidesPerView: 3,
					},
					'1200': {
						slidesPerView: 3,
					},
					'992': {
						slidesPerView: 2,
					},
					'768': {
						slidesPerView: 2,
					},
					'767': {
						slidesPerView: 2 ,
					},
					'576': {
						slidesPerView: 1,
					},
					'480': {
						slidesPerView: 1,
					},
					'0': {
						slidesPerView: 1,
					},
				},
			});
		};

		if ($('.vt-testimonial-slider-2').length > 0 ) {
			var vt_testimonial_slider_2 = new Swiper(".vt-testimonial-slider-2", {
				slidesPerView: 1,
				loop: true,
				spaceBetween: 0,
				speed: 1000,
				navigation: {
					nextEl: ".vt-testi-next-2",
					prevEl: ".vt-testi-prev-2",
				},
				pagination: {
					el: ".vt-testi-pagination-2",
					type: 'fraction',
					formatFractionCurrent: function (number) {
						if (number < 10) {
							return '0' + number;
						} else {
							return number;
						}
					}

				},
			});
		};

		if($('.vy-t1-active').length) {
			let vy_t1_active = new Swiper('.vy-t1-active', {
				loop: true,
				spaceBetween: 32,
				speed: 500,
				autoplay: {
					delay: 5000,
				},

				pagination: {
					el: ".vy-t1-pagination",
					clickable: true,
				},

				navigation: {
					nextEl: ".vy-t1-slider-btn-right",
					prevEl: ".vy-t1-slider-btn-left",
				},


				breakpoints: {
					0: {
						slidesPerView: 1,
					},
					576: {
						slidesPerView: 1,
					},
					768: {
						slidesPerView: 2,
					},
					992: {
						slidesPerView: 2,
					},
					1200: {
						slidesPerView: 3,
					},
					1400: {
						slidesPerView: 3,
					},
					1600: {
						slidesPerView: 4,
					},
				},

			});
		}

		if ($(".vy-testimonial-2-active").length) {
			let vy_testimonial_2_active = new Swiper(".vy-testimonial-2-active", {
				loop: true,
				spaceBetween: 0,
				speed: 1000,
				autoplay: {
					delay: 5000,
				},
				navigation: {
					nextEl: ".vy-t2-btn-right",
					prevEl: ".vy-t2-btn-left",
				},
				pagination: {
					el: ".vy-t2-pagination",
					type: "fraction",
					formatFractionCurrent: function (number) {
						if (number < 10) {
							return "0" + number;
						} else {
							return number;
						}
					},
				},
			});
		}
	}

	// tx_tabs
	function tx_cta($scope, $) {
		if ($('.vt-contact-logo-slide').length > 0 ) {
			var vt_contact_logo_slide = new Swiper(".vt-contact-logo-slide", {
				loop: true,
				speed: 1000,
				slidesPerView: 3,
				spaceBetween: 50,
				roundLengths: true,
				autoplay: {
					delay: 2500,
					disableOnInteraction: false,
				},
				breakpoints: {
					'1400': {
						slidesPerView: 3,
					},
					'1300': {
						slidesPerView: 3,
					},
					'1200': {
						slidesPerView: 3,
					},
					'992': {
						slidesPerView: 3,
					},
					'768': {
						slidesPerView: 3,
					},
					'767': {
						slidesPerView: 3 ,
					},
					'576': {
						slidesPerView: 3,
					},
					'480': {
						slidesPerView: 2,
					},
					'0': {
						slidesPerView: 2,
					},
				},
			});
		};


		if ($(".vy-c2-patner-active").length) {
			let vy_c2_patner_active = new Swiper(".vy-c2-patner-active", {
				loop: true,
				spaceBetween: 40,
				speed: 1000,

				autoplay: {
					delay: 5000,
				},

				breakpoints: {
					0: {
						slidesPerView: 1,
					},
					576: {
						slidesPerView: 2,
					},
					768: {
						slidesPerView: 2,
					},
					992: {
						slidesPerView: 3,
					},
					1200: {
						slidesPerView: 3,
					},
				},
			});
		}
	}

	// tx_service_lists
	function tx_service_lists($scope, $) {
		gsap.utils.toArray('.vt-service-content-6').forEach((el, index) => {
			let Vertex = gsap.timeline({
				scrollTrigger: {
					trigger: ".vt-service-section-6",
					scrub: 6,
					start: "top 20%",
					end: "bottom 20%",
					toggleActions: "play none none reverse",
					markers: false
				}
			})

			Vertex
			.set(el, {transformOrigin: 'top bottom'})
			.fromTo(el, { x: 0  }, { x: -1200 , duration: 30, immediateRender: false})
		});

		if($('.vy-s1-active').length) {
			let vy_s1_active = new Swiper('.vy-s1-active', {
				loop: true,
				spaceBetween: 32,
				speed: 500,
				autoplay: {
					delay: 5000,
				},
				breakpoints: {
					0: {
						slidesPerView: 1,
					},
					576: {
						slidesPerView: 2,
					},
					768: {
						slidesPerView: 2,
					},
					992: {
						slidesPerView: 3,
					},
					1200: {
						slidesPerView: 3,
					},
					1400: {
						slidesPerView: 4,
					},
					1600: {
						slidesPerView: 5,
					},
				},

			});
		}

		if ($(".vy-property-2-active").length) {
			let vy_property_2_active = new Swiper(".vy-property-2-active", {
				loop: true,
				spaceBetween: 0,
				speed: 1000,
				grabCursor: true,
				effect: "creative",
				creativeEffect: {
					prev: {
						shadow: false,
						translate: ["-20%", 0, -1],
					},
					next: {
						translate: ["100%", 0, 0],
					},
				},

				autoplay: {
					delay: 5000,
				},

				pagination: {
					el: ".vy-h1-pagination",
					clickable: true,
				},

				navigation: {
					nextEl: ".vy-pro1-btn-right",
					prevEl: ".vy-pro1-btn-left",
				},
			});
		}
	}

	// tx_service_lists
	function tx_hero_slider($scope, $) {
		if($('.vy-h1-active').length) {
			let vy_h1_active = new Swiper('.vy-h1-active', {
				loop: true,
				spaceBetween: 0,
				speed: 1000,
				effect: "fade",
				fadeEffect: {
					crossFade: true
				},
				autoplay: {
					delay: 5000,
				},

				pagination: {
					el: ".vy-h1-pagination",
					clickable: true,
				},
			});
		}

		if ($(".vy-h2-img-active").length) {
			var vy_h2_img_active_2 = new Swiper(".vy-h2-img-active-2", {
				speed: 1000,
				loop: true,
				allowTouchMove: false,
				effect: "fade",
				fadeEffect: {
					crossFade: true,
				},
			});
			var vy_h2_img_active = new Swiper(".vy-h2-img-active", {
				speed: 1000,
				loop: true,
				grabCursor: true,
				autoplay: {
					delay: 5000,
				},

				effect: "creative",
				creativeEffect: {
					prev: {
						shadow: true,
						translate: ["-20%", 0, -1],
					},
					next: {
						translate: ["100%", 0, 0],
					},
				},

				pagination: {
					el: ".vy-h2-pagination",
					clickable: true,
				},

				thumbs: {
					swiper: vy_h2_img_active_2,
				},
			});
		}

		if ($(".vy-h3-active").length) {
			var vy_h3_active = new Swiper(".vy-h3-active", {
				speed: 1000,
				loop: true,

				watchSlidesProgress: true,
				slideToClickedSlide: true,

				autoplay: {
					delay: 5000000,
				},

				breakpoints: {
					0: {
						slidesPerView: 1,
					},
					576: {
						slidesPerView: 2,
					},
					768: {
						slidesPerView: 3,
					},
					992: {
						slidesPerView: 3,
					},
					1200: {
						slidesPerView: 4,
					},
					1400: {
						slidesPerView: 4,
					},
					1600: {
						slidesPerView: 5,
					},
				},
			});

			var vy_h3_active_2 = new Swiper(".vy-h3-active-2", {
				speed: 1000,
				loop: true,
				effect: "fade",
				fadeEffect: {
					crossFade: true,
				},

				thumbs: {
					swiper: vy_h3_active,
				},
			});
		}
		gsap.from(".vy-hero-3-content-slider .swiper-slide", {
			xPercent: 50,
			opacity: 0,
			duration: 1.5,
			stagger: 0.2,
			ease: "power2.out",
			delay: 0.5,
		});
	}

	// tx_service_lists
	function tx_video($scope, $) {
		if ($(".vy-video-2-active").length) {
			let vy_video_2_active = new Swiper(".vy-video-2-active", {
				loop: true,
				spaceBetween: 0,
				speed: 2000,
				effect: "creative",
				creativeEffect: {
					prev: {
						shadow: true,
						translate: ["-20%", 0, -1],
					},
					next: {
						translate: ["100%", 0, 0],
					},
				},
				autoplay: {
					delay: 5000,
				},
				pagination: {
					el: ".vy-vi2-pagi",
					clickable: true,
				},
			});
		}
	}

	// tx_about
	function tx_about($scope, $) {
		if ($(".vy-choose-2-img-active").length) {
			let vy_choose_2_img_active = new Swiper(".vy-choose-2-img-active", {
				loop: true,
				spaceBetween: 0,
				speed: 1000,
				grabCursor: true,
				effect: "creative",
				creativeEffect: {
					prev: {
						shadow: true,
						translate: ["-20%", 0, -1],
					},
					next: {
						translate: ["100%", 0, 0],
					},
				},
				autoplay: {
					delay: 5000,
				},

				navigation: {
					nextEl: ".vy-ch2-btn-right",
					prevEl: ".vy-ch2-btn-left",
				},
			});
		}
	}

	// tx_service_section
	function tx_service_section($scope, $) {

		if ($('.vt-service-slider-2').length > 0 ) {
			var vt_service_slider_2 = new Swiper(".vt-service-slider-2", {
				slidesPerView: 3,
				loop: true,
				spaceBetween: 32,
				roundLengths: true,
				speed: 1000,
				navigation: {
					nextEl: ".vt-ser-next",
					prevEl: ".vt-ser-prev",
				},
				breakpoints: {
					'1400': {
						slidesPerView: 3,
					},
					'1300': {
						slidesPerView: 3,
					},
					'1200': {
						slidesPerView: 3,
					},
					'992': {
						slidesPerView: 3,
					},
					'768': {
						slidesPerView: 2,
					},
					'767': {
						slidesPerView: 2 ,
					},
					'576': {
						slidesPerView: 1,
					},
					'480': {
						slidesPerView: 1,
					},
					'0': {
						slidesPerView: 1,
					},
				},
			});
		};

		if ($(".vy-s3-active").length) {
			let vy_s3_active = new Swiper(".vy-s3-active", {
				loop: true,
				spaceBetween: 32,
				speed: 500,

				navigation: {
					nextEl: ".vy-s3-right",
					prevEl: ".vy-s3-left",
				},

				breakpoints: {
					0: {
						slidesPerView: 1,
					},
					576: {
						slidesPerView: 2,
					},
					768: {
						slidesPerView: 2,
					},
					992: {
						slidesPerView: 3,
					},
					1200: {
						slidesPerView: 3,
					},
					1400: {
						slidesPerView: 3,
					},
					1600: {
						slidesPerView: 4,
					},
				},
			});
		}
	}

	// tx_gallery
	function tx_gallery($scope, $) {
		if ($('.vt_gallery_slider').length > 0 ) {
			var vt_gallery_slider = new Swiper(".vt_gallery_slider", {
				slidesPerView: 3,
				loop: true,
				spaceBetween: 32,
				roundLengths: true,
				centeredSlides: true,
				speed: 1000,
				navigation: {
					nextEl: ".vt-testi-next",
					prevEl: ".vt-testi-prev",
				},
				pagination: {
					el: ".vt-testi-pagination",
					clickable: true,
				},
				breakpoints: {
					'1400': {
						slidesPerView: 3,
					},
					'1300': {
						slidesPerView: 3,
					},
					'1200': {
						slidesPerView: 3,
					},
					'992': {
						slidesPerView: 2,
					},
					'768': {
						slidesPerView: 2,
					},
					'767': {
						slidesPerView: 2 ,
					},
					'576': {
						slidesPerView: 1,
					},
					'480': {
						slidesPerView: 1,
					},
					'0': {
						slidesPerView: 1,
					},
				},
			});
		};
	}

	$(window).on("elementor/frontend/init", function () {
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_tabs.default",
			function ($scope, $) {
				tx_tabs($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_testimonial.default",
			function ($scope, $) {
				tx_testimonial($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_cta.default",
			function ($scope, $) {
				tx_cta($scope, $);
				bgImageActive($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_service_lists.default",
			function ($scope, $) {
				tx_service_lists($scope, $);
				bgColorActive($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_hero_slider.default",
			function ($scope, $) {
				tx_hero_slider($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_video.default",
			function ($scope, $) {
				tx_video($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_about.default",
			function ($scope, $) {
				tx_about($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_service_section.default",
			function ($scope, $) {
				tx_service_section($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_gallery.default",
			function ($scope, $) {
				tx_gallery($scope, $);
			}
		);
		elementorFrontend.hooks.addAction(
			"frontend/element_ready/tx_newsletter.default",
			function ($scope, $) {
				bgImageActive($scope, $);
			}
		);
	});
})(jQuery);
