<?php

// File Security Check
if ( !defined( 'ABSPATH' ) ) {
    exit;
}

function vertexify_primary_color() {

    wp_enqueue_style( 'vertexify-primary-color', VERTEXIFY_THEME_CSS_DIR . 'vertexify-custom.css', [] );

    $theme_color_1 = cs_get_option( 'theme_color_1', '#C9F7CA' );
    $theme_color_2 = cs_get_option( 'theme_color_2', '#DBF0FF' );
    $theme_color_3 = cs_get_option( 'theme_color_3', '#DFE2FF' );
    $theme_color_4 = cs_get_option( 'theme_color_4', '#F6DFFF' );
    $theme_color_5 = cs_get_option( 'theme_color_5', '#3533FF' );
    $theme_color_6 = cs_get_option( 'theme_color_6', '#A505D8' );
    $theme_color_7 = cs_get_option( 'theme_color_7', '#D8FFFF' );

    $theme_gd_color_1 = cs_get_option( 'theme_gd_color_1', [
        'color_1' => '#3533FF',
        'color_2' => '#A505D8',
    ] );

    if (
        $theme_color_1 ||
        $theme_color_2 ||
        $theme_color_3 ||
        $theme_color_4 ||
        $theme_color_5 ||
        $theme_color_6 ||
        $theme_color_7
    ) {
        $custom_css = '';
        $custom_css .= '
            :root {
                --vt-base-color-1: ' . esc_attr( $theme_color_1 ) . ';
                --vt-grandient-1: ' . esc_attr( $theme_color_2 ) . ';
                --vt-grandient-2: ' . esc_attr( $theme_color_3 ) . ';
                --vt-grandient-3: ' . esc_attr( $theme_color_4 ) . ';
                --vy-clr-pr-1: ' . esc_attr( $theme_color_5 ) . ';
                --vy-clr-pr-3: ' . esc_attr( $theme_color_6 ) . ';
                --vy-clr-sd-1: ' . esc_attr( $theme_color_7 ) . ';
            }
        ';

        wp_add_inline_style( 'vertexify-primary-color', $custom_css );
    }

    if ( isset( $theme_gd_color_1['color_1'] ) || isset( $theme_gd_color_1['color_2'] ) ) {
        $custom_css = '';
        $custom_css .= '
            :root {
              --vy-clr-gd-1: linear-gradient(90deg, ' . esc_attr( $theme_gd_color_1['color_1'] ) . ', ' . esc_attr( $theme_gd_color_1['color_2'] ) . ') ;
            }
        ';
        wp_add_inline_style( 'vertexify-primary-color', $custom_css );
    }

}
add_action( 'wp_enqueue_scripts', 'vertexify_primary_color' );