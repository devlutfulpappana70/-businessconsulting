<?php

/**
 * vertexify_scripts description
 * @return [type] [description]
 */
function vertexify_scripts() {

    wp_enqueue_style( 'vertexify-fonts', vertexify_fonts_url(), [], null );
    wp_enqueue_style( 'bootstrap-min', VERTEXIFY_THEME_CSS_DIR . 'bootstrap.min.css', [] );
    wp_enqueue_style( 'fontawesome-min', VERTEXIFY_THEME_CSS_DIR . 'fontawesome-min.css', [] );
    wp_enqueue_style( 'animate-min', VERTEXIFY_THEME_CSS_DIR . 'animate-min.css', [], VERSION );
    wp_enqueue_style( 'swiper-min', VERTEXIFY_THEME_CSS_DIR . 'swiper.min.css', [], VERSION );
    wp_enqueue_style( 'jquery-ui', VERTEXIFY_THEME_CSS_DIR . 'jquery-ui.css', [], VERSION );
    wp_enqueue_style( 'magnific-popup', VERTEXIFY_THEME_CSS_DIR . 'magnific-popup.css', [], VERSION );

    // THEME REQUIRED CSS
    wp_enqueue_style( 'vertexify-core', VERTEXIFY_THEME_CSS_DIR . 'vertexify-core.css', [], VERSION );
    wp_enqueue_style( 'vertexify-companion', VERTEXIFY_THEME_CSS_DIR . 'vertexify-companion.css', [] );
    wp_enqueue_style( 'vertexify-extra', VERTEXIFY_THEME_CSS_DIR . 'vertexify-extra.css', [] );
    wp_enqueue_style( 'vertexify-custom', VERTEXIFY_THEME_CSS_DIR . 'vertexify-custom.css', [] );
    wp_enqueue_style( 'vertexify-woocommerce', VERTEXIFY_THEME_CSS_DIR . 'vertexify-woocommerce.css', [] );
    wp_enqueue_style( 'vertexify-style', get_stylesheet_uri() );

    if ( class_exists('WooCommerce') ) {
		wp_enqueue_style( 'woocommerce-style', get_template_directory_uri() . '/woocommerce/woocommerce.css' );
	}

    $my_current_lang = apply_filters( 'wpml_current_language', NULL );

    $enable_rtl = cs_get_option( 'enable_rtl', false );
    if ( $my_current_lang != 'en' && $enable_rtl || is_rtl() ) {
        wp_enqueue_style( 'vertexify-rtl', VERTEXIFY_THEME_CSS_DIR . 'vertexify-rtl.css', [] );
    }

    // all js files
    wp_enqueue_script( 'bootstrap-min', VERTEXIFY_THEME_JS_DIR . 'bootstrap-min.js', ['jquery'], false, true );
    wp_enqueue_script( 'swiper-min', VERTEXIFY_THEME_JS_DIR . 'swiper.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'wow-min', VERTEXIFY_THEME_JS_DIR . 'wow-min.js', ['jquery'], false, true );
    wp_enqueue_script( 'appear', VERTEXIFY_THEME_JS_DIR . 'appear.js', ['jquery'], false, true );
    wp_enqueue_script( 'gsap-min', VERTEXIFY_THEME_JS_DIR . 'gsap.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'knob', VERTEXIFY_THEME_JS_DIR . 'knob.js', ['jquery'], false, true );
    wp_enqueue_script( 'jquery-ui-core' );
    wp_enqueue_script( 'magnific-popup-min', VERTEXIFY_THEME_JS_DIR . 'magnific-popup.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'jquery-marquee-min', VERTEXIFY_THEME_JS_DIR . 'jquery.marquee.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'jquery-inputarrow', VERTEXIFY_THEME_JS_DIR . 'jquery.inputarrow.js', ['jquery'], false, true );
    wp_enqueue_script( 'isotope-pkgd-min', VERTEXIFY_THEME_JS_DIR . 'isotope.pkgd.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'imagesloaded' );
    wp_enqueue_script( 'masonry' );
    wp_enqueue_script( 'counterup-min', VERTEXIFY_THEME_JS_DIR . 'counterup.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'waypoints-min', VERTEXIFY_THEME_JS_DIR . 'waypoints.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'lenis-min', VERTEXIFY_THEME_JS_DIR . 'lenis.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'split-type-min', VERTEXIFY_THEME_JS_DIR . 'split-type.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'scrollTrigger-min', VERTEXIFY_THEME_JS_DIR . 'scrollTrigger.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'SplitText-min', VERTEXIFY_THEME_JS_DIR . 'SplitText.min.js', ['jquery'], false, true );
    wp_enqueue_script( 'touchspin', VERTEXIFY_THEME_JS_DIR . 'touchspin.js', ['jquery'], false, true );
    wp_enqueue_script( 'vertexify-custom', VERTEXIFY_THEME_JS_DIR . 'vertexify-custom.js', ['jquery'], false, true );

    if ( $my_current_lang != 'en' && $enable_rtl || is_rtl() ) {
        wp_enqueue_script( 'vertexify-core-rtl', VERTEXIFY_THEME_JS_DIR . 'vertexify-core-rtl.js', ['jquery'], VERSION, true );
    } else {
        wp_enqueue_script( 'vertexify-core', VERTEXIFY_THEME_JS_DIR . 'vertexify-core.js', ['jquery'], VERSION, true );
    }

    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }

}
add_action( 'wp_enqueue_scripts', 'vertexify_scripts' );
