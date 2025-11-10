(function ($) {
	"use strict";

	gsap.config({
		nullTargetWarn: false,
	});

	// qty activation
	if ($("input.product-count").length) {
		$("input.product-count").TouchSpin({
			min: 1,
			max: 1000,
			step: 1,
			buttondown_class: "btn btn-link",
			buttonup_class: "btn btn-link",
		});
	}

	jQuery(window).on("load", function () {

		jQuery("#preloader").fadeOut("slow", function () {
			jQuery(this).remove();
		});

		Splitting();

		if ($(".txaa-split-text-3").length) {
			var txasplit2 = $(".txaa-split-text-3");

			if (txasplit2.length == 0);
			gsap.registerPlugin(SplitText);
			txasplit2.each(function (index, el) {
				el.split = new SplitText(el, {
					type: "lines",
					linesClass: "split-line",
				});

				if ($(el).hasClass("txaa-split-text-3-ani")) {
					gsap.set(el.split.lines, {
						color: "#3533ff",
						yPercent: -100,
					});
				}

				el.anim = gsap.to(el.split.lines, {
					scrollTrigger: {
						trigger: el,
						start: "top 90%",
						end: "top 70%",
						markers: false,
						scrub: 1,
					},

					xPercent: 0,
					yPercent: 0,
					color: "inherit",
					opacity: 1,
					duration: 0.7,
					stagger: 0.2,
				});
			});
		}

		if ($(".txaa-split-text-4").length) {
			var txasplit2 = $(".txaa-split-text-4");

			if (txasplit2.length == 0);
			gsap.registerPlugin(SplitText);
			txasplit2.each(function (index, el) {
				el.split = new SplitText(el, {
					type: "lines,words,chars",
					linesClass: "split-line",
				});

				if ($(el).hasClass("txaa-split-text-4-ani")) {
					gsap.set(el.split.chars, {
						opacity: 0,
					});
				}

				el.anim = gsap.to(el.split.chars, {
					scrollTrigger: {
						trigger: el,
						start: "top 90%",
						end: "top 60%",
						markers: false,
						scrub: 2,
					},

					xPercent: 0,
					yPercent: 0,
					color: "inherit",
					opacity: 1,
					duration: 0.7,
					stagger: 0.2,
				});
			});
		}
		gsap.from(".vy-hero-2-img-single img", { xPercent: 100, duration: 1 });

		if ($(".vy-h3-blog-active").length) {
			let slider = new Swiper(".vy-h3-blog-active", {
				loop: true,
				spaceBetween: 0,
				speed: 500,

				navigation: {
					nextEl: ".vy-h3-blog-right",
					prevEl: ".vy-h3-blog-left",
				},
			});
		}

		const boxes = gsap.utils.toArray(".txt_item_active");
		boxes.forEach((svg) => {
			gsap.to(svg, {
				scrollTrigger: {
					trigger: svg,
					start: "top 100%",
					end: "bottom bottom",
					toggleClass: "active",
					duration: 3,
					delay: 1,
					toggleActions: "play play play reverse",
					once: true,
				},
			});
		});
	});

	// title-animation
	if ($("[txaa-split-text-1]").length) {
		var txasplit1 = $("[txaa-split-text-1]");
		if (txasplit1.length == 0) gsap.registerPlugin(SplitText);
		txasplit1.each(function (index, el) {
			el.split = new SplitText(el, {
				type: "lines",
				linesClass: "split-line",
			});
		});
	}


	// cta
	var vycta1 = gsap.timeline({
		scrollTrigger: {
			animation: vycta1,
			trigger: ".vy-get-touch-1-area",
			start: "top 90%",
			end: "top 0%",
			scrub: 0.5,
			toggleActions: "play reverse play reverse",
			markers: false,
		},
	});

	vycta1.from(".vy-get-touch-1-bg-img", { yPercent: -50, duration: 1 });

	// img-parallax
	gsap.utils.toArray(".wa-img-parallax").forEach(function (container) {
		let image = container.querySelector("img");

		let tl = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				scrub: 0.5,
			},
		});
		tl.from(image, {
			yPercent: -30,
			ease: "none",
		}).to(image, {
			yPercent: 30,
			ease: "none",
		});
	});

	// line-scale
	const txaascale0 = gsap.utils.toArray(".txaascale0");
	txaascale0.forEach((box, i) => {
		const anim = gsap.fromTo(
			box,

			{ scaleX: 0, duration: 2 },
			{ scaleX: 1, duration: 2 }
		);

		ScrollTrigger.create({
			trigger: box,
			start: "top 90%",
			animation: anim,
			toggleActions: "play none none reverse",
			once: false,
			markers: false,
		});
	});

	// scale
	const wascale0 = gsap.utils.toArray(".wascale0");
	wascale0.forEach((box, i) => {
		const anim = gsap.fromTo(
			box,

			{ scale: 0.9, duration: 0.3 },
			{ scale: 1, duration: 0.3 }
		);

		ScrollTrigger.create({
			trigger: box,
			start: "top 95%",
			animation: anim,
			toggleActions: "play none none reverse",
			markers: false,
		});
	});

	// translate
	const wastranslate = gsap.utils.toArray(".watranslate");
	wastranslate.forEach((box, i) => {
		const anim = gsap.fromTo(
			box,

			{ xPercent: 100, yPercent: 100, duration: 0.5 },
			{ xPercent: 0, yPercent: 0, duration: 0.5 }
		);

		ScrollTrigger.create({
			trigger: box,
			start: "top 95%",
			animation: anim,
			toggleActions: "play none none reverse",
			markers: false,
		});
	});

	if ($(".vt-service-section-2").length) {
		const fxnoscrollcontent = document.querySelector(
			".vt-service-section-2"
		);
		const fxh5 = document.body;

		fxnoscrollcontent.addEventListener("mouseenter", function () {
			fxh5.classList.add("lenis");
		});
		fxnoscrollcontent.addEventListener("mouseleave", function () {
			fxh5.classList.remove("lenis");
		});
	}

	// footer
	var vyf1 = gsap.timeline({
		scrollTrigger: {
			animation: vyf1,
			trigger: ".vy-footer-1-bg-shape",
			start: "top 100%",
			end: "top 0%",
			toggleActions: "play reverse play reverse",
			markers: false,
		},
	});
	vyf1.from(".vy-footer-1-bg-shape img", {
		yPercent: 50,
		xPercent: 50,
		duration: 1,
	});
	vyf1.from(".vy-footer-1-bg-shape", { opacity: 1, duration: 1 }, "<=.5");

	// video-1
	var vyvideo1 = gsap.timeline({
		scrollTrigger: {
			animation: vyvideo1,
			trigger: ".has-video-ani",
			start: "top 70%",
			end: "top 0%",
			toggleActions: "play none none reverse",
			markers: false,
		},
	});
	vyvideo1.fromTo(
		".has-video-ani",
		{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", duration: 1 },
		{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)", duration: 1 }
	);
	vyvideo1.from(".has-video-ani-elm", { top: "-100%", duration: 1 }, "<=.2");

	// testimonial-1
	var vytesti1 = gsap.timeline({
		scrollTrigger: {
			animation: vytesti1,
			trigger: ".vy-testimonial-2-pattern",
			start: "top 90%",
			end: "top 0%",
			toggleActions: "play none none reverse",
			markers: false,
		},
	});
	vytesti1.fromTo(
		".vy-testimonial-2-pattern",
		{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", duration: 4 },
		{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)", duration: 4 }
	);

	// mouse-drag
	if ($(".vy-cursor").length) {
		const cursor = document.querySelector(".vy-cursor");
		gsap.set(cursor, {
			xPercent: -50,
			yPercent: -50,
		});
		document.addEventListener("pointermove", movecursor);
		function movecursor(e) {
			gsap.to(cursor, {
				duration: 0.2,
				x: e.clientX,
				y: e.clientY,
			});
		}
	}

	gsap.utils.toArray(".txxaslideup").forEach(function (container) {
		let image = container.querySelector(".txxaslideup-item");

		let tl = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				start: "top 90%",
				toggleActions: "play none none reverse",
				markers: false,
				stagger: 0.3,
			},
		});

		tl.from(image, {
			yPercent: 100,
			duration: 0.5,
			stagger: 0.3,
		}).to(image, {
			yPercent: 0,
			duration: 0.5,
			stagger: 0.3,
		});
	});

	const waascale0 = gsap.utils.toArray(".txaascale0");
	txaascale0.forEach((box, i) => {
		const anim = gsap.fromTo(
			box,

			{ scaleX: 0, duration: 1 },
			{ scaleX: 1, duration: 1 }
		);

		ScrollTrigger.create({
			trigger: box,
			start: "top 90%",
			animation: anim,
			toggleActions: "play none none reverse",
			once: false,
			markers: false,
		});
	});

	document.querySelectorAll(".vy-cover-trigger").forEach((trigger) => {
		const vyct = gsap.timeline({
			scrollTrigger: {
				trigger: trigger,
				start: "top 85%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		vyct.to(
			trigger.querySelectorAll(".vy-cover-slice"),
			1,
			{
				height: 0,
				ease: "power4.InOut",
				stagger: { amount: 0.33 },
			},
			"start"
		)
		.from(
			trigger.querySelector(".vy-cover-slice-img"),
			1.2,
			{
				scale: 1.3,
				ease: "power4.InOut",
			},
			"start"
		);
	});

	var tooltipTriggerList = [].slice.call(
		document.querySelectorAll('[data-bs-toggle="tooltip"]')
	);
	var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
		return new bootstrap.Tooltip(tooltipTriggerEl);
	});

	const lenis = new Lenis({
		duration: 0.5,
		easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
		direction: "vertical",
		smooth: true,
		smoothTouch: false,
	});

	function raf(time) {
		lenis.raf(time);
		requestAnimationFrame(raf);
	}

	requestAnimationFrame(raf);

	// Smooth scrolling for anchor links
	$('a[href^="#"]').on("click", function (e) {
		e.preventDefault();

		const target = $(this.getAttribute("href"));

		if (target.length) {
			lenis.scrollTo(target[0], {
				duration: 1.2,
				easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			});
		}
	});
	const target = document.querySelector(".vt-service-section-2");
	if (target) {
		const observer = new IntersectionObserver(
			function (entries) {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						lenis.scrollTo(entry.target, {
							duration: 1,
							easing: (t) =>
								Math.min(1, 1.001 - Math.pow(2, -10 * t)),
						});
					}
				});
			},
			{ threshold: 0.1 }
		);

		observer.observe(target);
	}

	setTimeout(() => {
		var a = document.querySelectorAll(".btn-spin a");
		a.forEach(function (a) {
			a.addEventListener("mouseover", function () {
				var c, b, d;
				!a.classList.contains("animating") &&
					!a.classList.contains("mouseover") &&
					(a.classList.add("animating", "mouseover"),
					(c = a.innerText.split("")),
					setTimeout(function () {
						a.classList.remove("animating");
					}, (c.length + 1) * 50),
					(b = a.dataset.animation),
					b || (b = "vt-spin"),
					(a.innerText = ""),
					c.forEach(function (b) {
						b == " " && (b = "&nbsp;"),
							(a.innerHTML +=
								'<span class="letter">' + b + "</span>");
					}),
					(d = a.querySelectorAll(".letter")),
					d.forEach(function (a, c) {
						setTimeout(function () {
							a.classList.add(b);
						}, 50 * c);
					}));
			}),
				a.addEventListener("mouseout", function () {
					a.classList.remove("mouseover");
				});
		});
	}, 100);

	$(".scrollup").on("click", function () {
		$("html, body").animate(
			{
				scrollTop: 0,
			},
			800
		);
		return false;
	});

	if ($(".wow").length) {
		var wow = new WOW({
			boxClass: "wow",
			animateClass: "animated",
			offset: 0,
			mobile: true,
			live: true,
		});
		wow.init();
	}
	jQuery(".video_box").magnificPopup({
		disableOn: 200,
		type: "iframe",
		mainClass: "mfp-fade",
		removalDelay: 160,
		preloader: false,
		fixedContentPos: false,
	});
	/*
Background Image
====start====
*/
	$("[data-background]").each(function () {
		$(this).css(
			"background-image",
			"url(" + $(this).attr("data-background") + ")"
		);
	});
	/*
Header Area
====start====
*/
	function TXTheaderSticky() {
		var $window = $(window);
		var lastScrollTop = 0;
		var $header = $(".txa_sticky_header");
		var headerHeight = $header.outerHeight() + 30;

		$window.scroll(function () {
			var windowTop = $window.scrollTop();

			if (windowTop >= headerHeight) {
				$header.addClass("txa_sticky");
			} else {
				$header.removeClass("txa_sticky");
				$header.removeClass("txa_sticky_show");
			}

			if ($header.hasClass("txa_sticky")) {
				if (windowTop < lastScrollTop) {
					$header.addClass("txa_sticky_show");
				} else {
					$header.removeClass("txa_sticky_show");
				}
			}

			lastScrollTop = windowTop;
		});
	}

	TXTheaderSticky();
	$(".open_mobile_menu").on("click", function () {
		$(".mobile_menu_wrap").toggleClass("mobile_menu_on");
	});
	$(".open_mobile_menu").on("click", function () {
		$("body").toggleClass("mobile_menu_overlay_on");
	});
	jQuery(".mobile-main-navigation li.dropdown").append(
		'<span class="dropdown-btn"><i class="fa fa-angle-down"></i></span>'
	),
		jQuery(".mobile-main-navigation li .dropdown-btn").on(
			"click",
			function () {
				jQuery(this).hasClass("active")
					? (jQuery(this)
							.closest("ul")
							.find(".dropdown-btn.active")
							.toggleClass("active"),
					  jQuery(this)
							.closest("ul")
							.find(".dropdown-menu.active")
							.toggleClass("active")
							.slideToggle())
					: (jQuery(this)
							.closest("ul")
							.find(".dropdown-btn.active")
							.toggleClass("active"),
					  jQuery(this)
							.closest("ul")
							.find(".dropdown-menu.active")
							.toggleClass("active")
							.slideToggle(),
					  jQuery(this).toggleClass("active"),
					  jQuery(this)
							.parent()
							.find("> .dropdown-menu")
							.toggleClass("active"),
					  jQuery(this)
							.parent()
							.find("> .dropdown-menu")
							.slideToggle());
			}
		);
	jQuery(window).on("scroll", function () {
		if (jQuery(window).scrollTop() > 250) {
			jQuery(".log-header-section").addClass("sticky-on");
		} else {
			jQuery(".log-header-section").removeClass("sticky-on");
		}

		if ($(this).scrollTop() > 200) {
			$(".scrollup").fadeIn();
		} else {
			$(".scrollup").fadeOut();
		}
	});
	$(function (o) {
		0 < o(".navSidebar-button").length &&
			o(".navSidebar-button").on("click", function (e) {
				e.preventDefault(),
					e.stopPropagation(),
					o(".info-group").addClass("isActive");
			}),
			0 < o(".close-side-widget").length &&
				o(".close-side-widget").on("click", function (e) {
					e.preventDefault(),
						o(".info-group").removeClass("isActive");
				}),
			o(".xs-sidebar-widget").on("click", function (e) {
				e.stopPropagation();
			});
	});
	// offcanvas-start
	$(".offcanvas_toggle").on("click", function () {
		$(".overlay, .offcanvas_box_active").addClass("active");
	});

	$(".overlay, .offcanvas_box_close").on("click", function () {
		$(".offcanvas_box_active").removeClass("active");
		$(".overlay").removeClass("active");
	});

	$(document).on("keydown", function (event) {
		if (event.key === "Escape") {
			$(".offcanvas_box_active").removeClass("active");
			$(".overlay").removeClass("active");
		}
	});
	// search-popup-start
	$(".search_btn_toggle").on("click", function () {
		$(".overlay, .search_box_active").addClass("active");
	});

	$(".overlay, .search_box_close").on("click", function () {
		$(".search_box_active").removeClass("active");
		$(".overlay").removeClass("active");
	});
	$(".vartcal_toggle").on("click", function () {
		$(".vt-vertical-menu").toggleClass("active");
	});
	$(document).on("keydown", function (event) {
		if (event.key === "Escape") {
			$(".search_box_active").removeClass("active");
			$(".overlay").removeClass("active");
		}
	});


	$(document).on("click", ".vt-faq-item-area .accordion-item", function () {
		$(this).addClass("faq_active").siblings().removeClass("faq_active");
	});
	$(".counter").counterUp({
		delay: 15,
		time: 1500,
	});

	if ($(".vt-blog-dec-slide").length > 0) {
		var swiper2 = new Swiper(".vt-blog-dec-slide", {
			loop: true,
			speed: 1000,
			slidesPerView: 1,
			spaceBetween: 1,
			roundLengths: true,
			autoplay: {
				delay: 2500,
				disableOnInteraction: false,
			},
			navigation: {
				nextEl: ".vt-video-prev",
				prevEl: ".vt-video-next",
			},
		});
	}

	$(".countdown_timer").each(function () {
		$("[data-countdown]").each(function () {
			var $this = $(this),
				finalDate = $(this).data("countdown");
			$this.countdown(finalDate, function (event) {
				var $this = $(this).html(
					event.strftime(
						"" +
							'<li class="days_count"><strong>%D</strong><span>Days</span></li>' +
							'<li class="hours_count"><strong>%H</strong><span>Hours</span></li>' +
							'<li class="minutes_count"><strong>%M</strong><span>Mins</span></li>' +
							'<li class="seconds_count"><strong>%S</strong><span>Secs</span></li>'
					)
				);
			});
		});
	});


	jQuery(document).ready(function ($) {
		$('#pills-tab[data-mouse="hover"] a').hover(function () {
			$(this).tab("show");
		});
		$('a[data-toggle="pill"]').on("shown.bs.tab", function (e) {
			var target = $(e.relatedTarget).attr("href");
			$(target).removeClass("active");
		});
	});

	gsap.registerPlugin(ScrollTrigger);
	var st = jQuery(".tx-split-text");
	if (st.length == 0) return;
	gsap.registerPlugin(SplitText);
	st.each(function (index, el) {
		el.split = new SplitText(el, {
			type: "lines,words,chars",
			linesClass: "split-line",
		});
		gsap.set(el, { perspective: 1000 });
		if (jQuery(el).hasClass("banner_title_line")) {
			gsap.set(el.split.words, {
				opacity: 0,
				y: 100,
				ease: "circ.out",
			});
		}
		el.anim = gsap.to(el.split.words, {
			scrollTrigger: {
				trigger: el,
				start: "top 90%",
			},
			y: "0",
			scale: 1,
			opacity: 1,
			delay: 1,
			duration: 1,
			stagger: 0.25,
		});
	});
	gsap.utils.toArray(".vt-text p").forEach((e) => {
		let i = gsap.timeline({
				scrollTrigger: {
					trigger: e,
					start: "top 90%",
					duration: 2,
					end: "bottom 60%",
					scrub: !1,
					markers: !1,
					toggleActions: "play none none none",
				},
			}),
			t = new SplitText(e, {
				type: "lines",
			});
		gsap.set(e, {
			perspective: 400,
		}),
			t.split({
				type: "lines",
			}),
			i.from(t.lines, {
				duration: 1,
				delay: 0.5,
				opacity: 0,
				rotationX: -80,
				force3D: !0,
				transformOrigin: "top center -50",
				stagger: 0.1,
			});
	});
	// Title Animation
	var st = $(".vt-title");
	if (st.length == 0) return;
	gsap.registerPlugin(SplitText);
	st.each(function (index, el) {
		el.split = new SplitText(el, {
			type: "lines,words,chars",
			linesClass: "split-line",
		});
		gsap.set(el, { perspective: 1000 });

		if ($(el).hasClass("vt-title-ani")) {
			gsap.set(el.split.lines, {
				opacity: 0,
				rotationX: 90,
				ease: "power2.out",
			});
		}
		el.anim = gsap.to(el.split.lines, {
			scrollTrigger: {
				trigger: el,
				start: "top 90%",
			},
			x: "0",
			y: "0",
			rotationX: 0,
			scale: 1,
			opacity: 1,
			duration: 1,
			stagger: 0.2,
		});
	});
	let imageappear = document.querySelectorAll(".log-image-appear1");
	imageappear.forEach((container) => {
		let image = container.querySelector(".log-img-rvl_1");
		let ptx = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				toggleActions: "play none none none",
				start: "top 90%",
				end: "top 0%",
			},
		});
		ptx.set(container, { autoAlpha: 1 });
		ptx.from(container, 1.5, {
			xPercent: 100,
			ease: Power2.out,
		});
		ptx.from(image, 1.5, {
			xPercent: -100,
			scale: 1.3,
			delay: -1.5,
			ease: Power2.out,
		});
	});
	gsap.utils.toArray(".appear_top").forEach((el, index) => {
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 90%",
				end: "top 70%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tlcta
			.set(el, { transformOrigin: "center center" })
			.from(
				el,
				{ opacity: 1, y: "+=150" },
				{ opacity: 1, y: 0, duration: 1, immediateRender: false }
			);
	});
	gsap.utils.toArray(" .anim_left").forEach((el, index) => {
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 70%",
				end: "top 90%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tlcta
			.set(el, { transformOrigin: "center center" })
			.from(
				el,
				{ opacity: 1, x: "+=985" },
				{
					opacity: 1,
					x: 0,
					duration: 2,
					stagger: 0.2,
					immediateRender: false,
				}
			);
	});
	gsap.utils.toArray(" .anim_right").forEach((el, index) => {
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 90%",
				end: "top 90%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tlcta
			.set(el, { transformOrigin: "center center" })
			.from(
				el,
				{ opacity: 1, x: "-=985" },
				{
					opacity: 1,
					x: 0,
					duration: 2,
					stagger: 0.2,
					immediateRender: false,
				}
			);
	});
	gsap.utils.toArray(" .top_view").forEach((el, index) => {
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 90%",
				end: "top 90%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tlcta
			.set(el, { transformOrigin: "center center" })
			.from(
				el,
				{ opacity: 0, y: "+=30" },
				{ opacity: 1, y: 0, duration: 1, immediateRender: false }
			);
	});
	gsap.utils.toArray(" .appear_left").forEach((el, index) => {
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 90%",
				end: "top 70%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tlcta
			.set(el, { transformOrigin: "center center" })
			.from(
				el,
				{ opacity: 1, x: "-=250" },
				{ opacity: 1, x: 0, duration: 1, immediateRender: false }
			);
	});
	gsap.utils.toArray(" .vt-about-video").forEach((el, index) => {
		let tlcta = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 2,
				start: "top 50%",
				end: "top 70%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tlcta
			.set(el, { transformOrigin: "center center" })
			.from(
				el,
				{ opacity: 1, width: "500", borderRadius: 400 },
				{
					opacity: 1,
					width: 1920,
					borderRadius: 0,
					duration: 2,
					stagger: 1,
					immediateRender: false,
				}
			);
	});
	gsap.utils.toArray(".img-parallax").forEach(function (container) {
		let image = container.querySelector("img");

		let tl = gsap.timeline({
			scrollTrigger: {
				trigger: container,
				scrub: true,
				pin: false,
			},
		});
		tl.from(image, {
			yPercent: -30,
			ease: "none",
		}).to(image, {
			yPercent: 30,
			ease: "none",
		});
	});


})(jQuery);