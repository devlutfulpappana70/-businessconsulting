<?php

// DEFINE CONSTANTS
define( 'VERTEXIFY_THEME_DIR', get_template_directory() );
define( 'VERTEXIFY_THEME_URI', get_template_directory_uri() );
define( 'VERTEXIFY_THEME_CSS_DIR', VERTEXIFY_THEME_URI . '/assets/css/' );
define( 'VERTEXIFY_THEME_JS_DIR', VERTEXIFY_THEME_URI . '/assets/js/' );
define( 'VERTEXIFY_THEME_INC', VERTEXIFY_THEME_DIR . '/inc/' );
define( 'VERTEXIFY_CORE_PLUG_DIR', plugins_url( 'vertexify-core/assets/' ) );
define( 'VERTEXIFY_CORE', in_array( 'vertexify-core/vertexify-core.php', apply_filters( 'active_plugins', get_option( 'active_plugins' ) ) ) );

// INCLUDE CS FRAMEWORK FILE
require VERTEXIFY_THEME_INC . 'csf-functions.php';

if ( !defined( 'VERTEXIFY_WOOCOMMERCE_ACTIVED' ) ) {
    define( 'VERTEXIFY_WOOCOMMERCE_ACTIVED', in_array( 'woocommerce/woocommerce.php', apply_filters( 'active_plugins', get_option( 'active_plugins' ) ) ) );
}

if ( home_url() == "https://themexriver.com/wp/vertexify" OR home_url() == 'http://localhost:10010' ) {
    define( 'VERSION', time() );
} else {
    define( 'VERSION', wp_get_theme()->get( 'Version' ) );
}

if ( VERTEXIFY_WOOCOMMERCE_ACTIVED ) {
    /**
     * Remove Action Hook
     */
    function vertexify_woo_theme_init(){
        $vertexify_exlude_hooks = require VERTEXIFY_THEME_INC . 'woocommerce/woo-actions.php';
        foreach( $vertexify_exlude_hooks as $k => $v )
        {
            foreach( $v as $value )
            remove_action( $k, $value[0], $value[1] );
        }

    }
    add_action( 'init', 'vertexify_woo_theme_init');
}

// INCLUDE VERTEXIFY AFTER SETUP
require VERTEXIFY_THEME_INC . 'vertexify-after-setup.php';

/**
 * Set the content width in pixels, based on the theme's design and stylesheet.
 *
 * Priority 0 to make it available to lower priority callbacks.
 *
 * @global int $content_width
 */
function vertexify_content_width() {
    // This variable is intended to be overruled from themes.
    // Open WPCS issue: {@link https://github.com/WordPress-Coding-Standards/WordPress-Coding-Standards/issues/1043}.
    // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound
    $GLOBALS['content_width'] = apply_filters( 'vertexify_content_width', 640 );
}
add_action( 'after_setup_theme', 'vertexify_content_width', 0 );

// INCLUDE VERTEXIFY REGISTER WIDGETS
require VERTEXIFY_THEME_INC . 'vertexify-register-widgets.php';

// INCLUDE VERTEXIFY ENQUEUE SCRIPTS
require VERTEXIFY_THEME_INC . 'vertexify-enqueue-scripts.php';

// INCLUDE CUSTOM HEADER
require VERTEXIFY_THEME_INC . 'custom-header.php';

// INCLUDE CUSTOM FUNCTIONS FILE
require VERTEXIFY_THEME_INC . 'vertexify-functions.php';

// INCLUDE CUSTOM CSS
require VERTEXIFY_THEME_INC . 'vertexify-custom-css.php';

// INCLUDE DEFAULT COMMENT
require VERTEXIFY_THEME_INC . 'vertexify-comment.php';

// INCLUDE LOGO FILE
require VERTEXIFY_THEME_INC . 'layouts/vertexify-logos.php';

// INCLUDE MENU FILE
require VERTEXIFY_THEME_INC . 'layouts/vertexify-menus.php';

// INCLUDE DEFAULT BREADCRUMB
require VERTEXIFY_THEME_INC . 'layouts/vertexify-breadcrumb.php';

// INCLUDE ALL ACTION FILE
require VERTEXIFY_THEME_INC . 'layouts/vertexify-actions.php';

// INCLUDE DEFAULT HEADER
require VERTEXIFY_THEME_INC . 'layouts/vertexify-default-header.php';

// INCLUDE FOOTER FILE
require VERTEXIFY_THEME_INC . 'layouts/vertexify-default-footer.php';

// INCLUDE SEARCH WIDGET FILE
require VERTEXIFY_THEME_INC . 'vertexify-search-widget.php';

// LOAD JETPACK COMPATIBILITY FILE
if ( defined( 'JETPACK__VERSION' ) ) {
    require VERTEXIFY_THEME_INC . 'jetpack.php';
}

// ALL CLASS FILE
include_once VERTEXIFY_THEME_INC . 'classes/class-vertexify-helper.php';
require_once VERTEXIFY_THEME_INC . 'classes/class-breadcrumb.php';
require_once VERTEXIFY_THEME_INC . 'classes/class-navwalker.php';
require_once VERTEXIFY_THEME_INC . 'classes/class-tgm-plugin-activation.php';
require_once VERTEXIFY_THEME_INC . 'required-plugin.php';