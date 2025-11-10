<?php
// header logos
function vertexify_header_logo() {
    ?>
    <?php
        $vertexify_site_logo = cs_get_option( 'tx_logo', get_template_directory_uri() . '/assets/img/logo/logo-1.svg');
        if(isset($vertexify_site_logo['url'])) {
            $logo_url = $vertexify_site_logo['url'];
        } else {
            $logo_url = get_template_directory_uri() . '/assets/img/logo/logo-1.svg';
        }
            if ( has_custom_logo() ) {
                the_custom_logo();
            } else {
                ?>
                <a class="tx-logo" href="<?php print esc_url( home_url( '/' ) );?>">
                    <img src="<?php echo esc_url($logo_url); ?>" alt="<?php if(function_exists('vertexify_img_alt_text')) { echo vertexify_img_alt_text($logo_url); } ?>" />
                </a>
                <?php
            }
        ?>
    <?php
}


// side info logo
function vertexify_side_info_logo() {
    $tx_sideInfo_logo = cs_get_option( 'tx_sideInfo_logo', get_template_directory_uri() . '/assets/img/logo/logo-2.svg');
    if(isset($tx_sideInfo_logo['url'])) {
        $logo_url = $tx_sideInfo_logo['url'];
    } else {
        $logo_url = get_template_directory_uri() . '/assets/img/logo/logo-2.svg';
    }

    ?>
    <a class="mobile-menu-logo tx-logo" aria-label="logo" href="<?php print esc_url( home_url( '/' ) );?>">
        <img src="<?php print esc_url( $logo_url );?>" alt="<?php if(function_exists('logo_url')) { echo vertexify_img_alt_text($logo_url); } ?>" />
    </a>


<?php }