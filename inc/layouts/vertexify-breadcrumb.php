<?php

/**
 * [vertexify_breadcrumb description]
 * @return [type] [description]
 */
function vertexify_breadcrumb() {

    $wpbreadcrumb_class = '';
    $breadcrumb_show = 1;

    $id = get_the_ID();

    if ( is_front_page() && is_home() ) {
        $title = get_the_title();
        $wpbreadcrumb_class = 'tx-front-page';
    } elseif ( is_front_page() ) {
        $title = get_the_title();
        $breadcrumb_show = 0;

    } elseif ( is_home() ) {
        if ( get_option( 'page_for_posts' ) ) {
            $id = get_option( 'page_for_posts' );
            $title = get_the_title( get_option( 'page_for_posts' ) );
        }
    } elseif ( is_single() && 'post' == get_post_type() ) {
        $title = get_the_title();
    } elseif ( is_search() ) {
        $title = esc_html__( 'Search Results for : ', 'vertexify' ) . get_search_query();
    } elseif ( is_404() ) {
        $title = esc_html__( 'Page not Found', 'vertexify' );
    } elseif ( function_exists( 'is_woocommerce' ) && is_shop() ) {
        $title = get_the_title( get_option( 'woocommerce_shop_page_id' ) );
    } elseif ( function_exists( 'is_woocommerce' ) && is_product() ) {
        $title = __( 'Product Details', 'vertexify' );
    } elseif ( function_exists( 'is_woocommerce' ) && is_product_tag() ) {
        $title = get_the_archive_title();
    } elseif ( function_exists( 'is_woocommerce' ) && is_product_category() ) {
        $title = get_the_archive_title();
    } elseif ( is_archive() ) {
        $title = get_the_archive_title();
    } else {
        $title = get_the_title();
    }

    // from page meta
    if ( get_option( 'page_for_posts' ) ) {
        $page_for_posts = get_queried_object_id();
        $page_for_posts_meta = get_post_meta( $page_for_posts, 'tx_page_meta', true ) ? get_post_meta( $page_for_posts, 'tx_page_meta', true ) : [];
    } else {
        $page_meta = get_post_meta( $id, 'tx_page_meta', true ) ? get_post_meta( $id, 'tx_page_meta', true ) : [];
    }

    if ( get_option( 'page_for_posts' ) ) {
        $enable_page_preadcrumb = array_key_exists( 'enable_page_preadcrumb', $page_for_posts_meta ) ? $page_for_posts_meta['enable_page_preadcrumb'] : true;
    } else {
        $enable_page_preadcrumb = array_key_exists( 'enable_page_preadcrumb', $page_meta ) ? $page_meta['enable_page_preadcrumb'] : true;
    }

    if ( get_option( 'page_for_posts' ) ) {
        $enable_bg_image = array_key_exists( 'enable_bg_image', $page_for_posts_meta ) ? $page_for_posts_meta['enable_bg_image'] : true;
    } else {
        $enable_bg_image = array_key_exists( 'enable_bg_image', $page_meta ) ? $page_meta['enable_bg_image'] : true;
    }

    if ( $enable_page_preadcrumb == true && $breadcrumb_show == 1 ) {

        // from page meta
        if ( get_option( 'page_for_posts' ) ) {
            $bg_img_from_page = array_key_exists( 'bg_img_from_page', $page_for_posts_meta ) ? $page_for_posts_meta['bg_img_from_page'] : '';
            $enable_custom_title = array_key_exists( 'enable_custom_title', $page_for_posts_meta ) ? $page_for_posts_meta['enable_custom_title'] : false;
            $page_custom_title = array_key_exists( 'page_custom_title', $page_for_posts_meta ) ? $page_for_posts_meta['page_custom_title'] : '';
            $enable_breadcrumb_short_description = array_key_exists( 'enable_breadcrumb_short_description', $page_for_posts_meta ) ? $page_for_posts_meta['enable_breadcrumb_short_description'] : true;
            $breadcrumb_short_description = array_key_exists( 'breadcrumb_short_description', $page_for_posts_meta ) ? $page_for_posts_meta['breadcrumb_short_description'] : '';
            $enable_breadcrumb_button = array_key_exists( 'enable_breadcrumb_button', $page_for_posts_meta ) ? $page_for_posts_meta['enable_breadcrumb_button'] : true;
            $breadcrumb_button_text = array_key_exists( 'breadcrumb_button_text', $page_for_posts_meta ) ? $page_for_posts_meta['breadcrumb_button_text'] : '';
            $breadcrumb_button_link = array_key_exists( 'breadcrumb_button_link', $page_for_posts_meta ) ? $page_for_posts_meta['breadcrumb_button_link'] : '';
            $enable_breadcrumb_shape = array_key_exists( 'enable_breadcrumb_shape', $page_for_posts_meta ) ? $page_for_posts_meta['enable_breadcrumb_shape'] : true;
        } else {
            $bg_img_from_page = array_key_exists( 'bg_img_from_page', $page_meta ) ? $page_meta['bg_img_from_page'] : '';
            $enable_custom_title = array_key_exists( 'enable_custom_title', $page_meta ) ? $page_meta['enable_custom_title'] : false;
            $page_custom_title = array_key_exists( 'page_custom_title', $page_meta ) ? $page_meta['page_custom_title'] : '';
            $enable_breadcrumb_short_description = array_key_exists( 'enable_breadcrumb_short_description', $page_meta ) ? $page_meta['enable_breadcrumb_short_description'] : true;
            $breadcrumb_short_description = array_key_exists( 'breadcrumb_short_description', $page_meta ) ? $page_meta['breadcrumb_short_description'] : '';
            $enable_breadcrumb_button = array_key_exists( 'enable_breadcrumb_button', $page_meta ) ? $page_meta['enable_breadcrumb_button'] : true;
            $breadcrumb_button_text = array_key_exists( 'breadcrumb_button_text', $page_meta ) ? $page_meta['breadcrumb_button_text'] : '';
            $breadcrumb_button_link = array_key_exists( 'breadcrumb_button_link', $page_meta ) ? $page_meta['breadcrumb_button_link'] : '';
            $enable_breadcrumb_shape = array_key_exists( 'enable_breadcrumb_shape', $page_meta ) ? $page_meta['enable_breadcrumb_shape'] : true;
        }

        // from theme option
        $breadcrumb_bg = cs_get_option( 'breadcrumb_bg_img' );
        $enable_breadcrumb_short_description_customizer = cs_get_option( 'enable_breadcrumb_short_description', true );
        $breadcrumb_short_description_customizer = cs_get_option( 'breadcrumb_short_description', __( 'Our company has been honored with awards for excellence, innovation, and outstanding business achievements.', 'vertexify' ) );
        $bg_img = !empty( $breadcrumb_bg ) ? $breadcrumb_bg['url'] : '';

        if ( $enable_bg_image == false ) {
            $bg_img = $bg_img;
        } else {
            $bg_img = !empty( $bg_img_from_page['url'] ) ? $bg_img_from_page['url'] : $bg_img;
        }

        $shop_details_breadcrumb = is_single() && 'product' == get_post_type() ? ' no-breadcrumb-ttile' : '';
        $bg_url = !empty( $bg_img ) ? $bg_img : "";

        $title = $enable_custom_title == true ? $page_custom_title : $title;
        $breadcrumb_short_description = $enable_breadcrumb_short_description == true ? $breadcrumb_short_description : $breadcrumb_short_description_customizer;

        // check if front page
        if ( is_front_page() ) {
            $title = __('Blog', 'vertexify');
        }

        $enable_breadcrumb = cs_get_option( 'enable_breadcrumb', true );
        $enable_breadcrumb_list = cs_get_option( 'enable_breadcrumb_list', true );

        $enable_breadcrumb_button = cs_get_option( 'enable_breadcrumb_button', true );
        $breadcrumb_button_text = cs_get_option( 'breadcrumb_button_text', __( 'Discover More', 'vertexify' ) );
        $breadcrumb_button_link = cs_get_option( 'breadcrumb_button_link', '#' );
        $enable_breadcrumb_shape = cs_get_option( 'enable_breadcrumb_shape', true );
        if( $enable_breadcrumb == true && !is_404() && !is_single() ) :
        ?>
         <div class="vt-breadcrumb-section position-relative tx-breadcrumb <?php echo esc_attr( $wpbreadcrumb_class . $shop_details_breadcrumb ); ?>" data-background="<?php echo esc_url($bg_url) ? esc_url($bg_url) : ''; ?>">

            <?php if( $enable_breadcrumb_shape == true ) : ?>
            <div class="vt-vertical-shape-2 txt_item_active">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <?php endif; ?>

            <div class="container">
                <div class="vt-breadcrumb-content headline pera-content ul-li">
                    <?php if( $enable_breadcrumb_list == true ) {
                            vertexify_breadcrumb_callback();
                        }
                    ?>
                    <h1 class="breadcrumb_title"><?php echo wp_kses_post($title); ?></h1>

                    <?php if( $enable_breadcrumb_short_description == true ) : ?>
                    <p class="m-0">
                        <?php echo esc_html($breadcrumb_short_description); ?>
                    </p>
                    <?php endif; ?>

                    <?php if( $enable_breadcrumb_button == true ) : ?>
                    <div class="vt-btn mt-30 btn-spin">
                        <a href="<?php echo esc_url($breadcrumb_button_link); ?>">
                            <?php echo esc_html($breadcrumb_button_text); ?>
                        </a>
                    </div>
                    <?php endif; ?>
                </div>
            </div>
        </div>
        <?php
        endif;

        if( $enable_breadcrumb == true && is_single() ) : ?>
        <div class="vt-go-back ver_2">
            <div class="container">
                <div class="go-back-btn">
                    <a href="<?php echo esc_url(home_url()); ?>">
                        <i class="fa fa-chevron-left"></i> <?php echo esc_html__('Back to Home', 'vertexify'); ?>
                    </a>
                </div>
            </div>
        </div>
        <?php
        endif;
    }
}
add_action( 'vertexify_before_main_content', 'vertexify_breadcrumb' );

function vertexify_breadcrumb_callback() {
    $args = [
        'show_browse'   => false,
        'post_taxonomy' => ['product' => 'product_cat'],
    ];
    $breadcrumb = new VertexifyBreadcrumbClass( $args );

    return $breadcrumb->trail();
}
