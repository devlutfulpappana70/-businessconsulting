<?php

// product content function
function vertexify_woocommerce_template_loop_content() {
    print '<div class="tx-content shop-block_one-overlay_inner">';
        print '<div class="shop-block_one-overlay_inner">';
            print function_exists('vertexify_add_cart_button') ? vertexify_add_cart_button() : '';
        print '</div>';

        print '<div class="shop-block_one-content">';
        print function_exists('vertexify_product_title') ? vertexify_product_title() : '';
        print '<div class="tx-productPrice price shop-block_one-price">';
            print function_exists('vertexify_get_price') ? vertexify_get_price() : '';
        print '</div>';
        print '</div>';

    print '</div>';

}
