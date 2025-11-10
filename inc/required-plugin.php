<?php

add_action( 'tgmpa_register', 'vertexify_register_required_plugins' );

function vertexify_register_required_plugins() {

    $plugins = [
        [
            'name'               => esc_html__( 'Vertexify Core', 'vertexify' ),
            'slug'               => 'vertexify-core',
            'source'             => esc_url( 'https://themexriver.com/wp/vertexify/vertexify-plug/vertexify-core.zip' ),
            'external_url'       => esc_url( 'https://themexriver.com/wp/vertexify/vertexify-plug/vertexify-core.zip' ),
            'required'           => true,
            'force_activation'   => false,
            'force_deactivation' => false,
        ],
        [
            'name'     => esc_html__( 'Elementor Page Builder', 'vertexify' ),
            'slug'     => 'elementor',
            'required' => true,
        ],
        [
            'name'     => esc_html__( 'WP Classic Editor', 'vertexify' ),
            'slug'     => 'classic-editor',
            'required' => false,
        ],
        [
            'name'     => esc_html__( 'Contact Form 7', 'vertexify' ),
            'slug'     => 'contact-form-7',
            'required' => true,
        ],
        [
            'name'     => esc_html__( 'WooCommerce', 'vertexify' ),
            'slug'     => 'woocommerce',
            'required' => true,
        ],
        [
            'name'     => esc_html__( 'One Click Demo Import', 'vertexify' ),
            'slug'     => 'one-click-demo-import',
            'required' => false,
        ],
        [
            'name'     => esc_html__( 'SVG Support', 'vertexify' ),
            'slug'     => 'svg-support',
            'required' => false,
        ],

    ];

    $config = [
        'id'           => 'vertexify',
        'parent_slug'  => 'vertexify',
        'menu'         => 'tgmpa-install-plugins',
        'dismissable'  => true,
        'dismiss_msg'  => '',
        'is_automatic' => false,
        'message'      => '',
        'default_path' => '',
    ];

    tgmpa( $plugins, $config );
}
