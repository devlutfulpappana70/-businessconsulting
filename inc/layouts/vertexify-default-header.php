<?php

/**
 * Default Header Style
 */
function vertexify_default_header() {
    if ( has_nav_menu( 'main-menu' ) ) {
        $no_menu_class = '';
    } else {
        $no_menu_class = 'no-menu ';
    }

    ?>
	<header class="vt-header-section header_style_one txa_sticky_header tx-header tx-DefaultHeader <?php echo esc_attr($no_menu_class); ?>">
		<div class="vt-header-navigation-content">
			<div class="container">
				<div class="vt-header-navigation d-flex align-items-center justify-content-between">
					<div class="brand-logo">
						<?php function_exists( 'vertexify_header_logo' ) ? vertexify_header_logo() : '';?>
					</div>
					<?php if ( has_nav_menu( 'main-menu' ) ) : ?>
					<div class="main-navigation-cta d-flex align-items-center ">
						<nav class="main-navigation clearfix ul-li">
							<?php function_exists( 'vertexify_header_menu' ) ? vertexify_header_menu( 'main-menu' ) : null;?>
						</nav>
						<button class="mobile-menu-btn mobile_menu_button open_mobile_menu">
							<span></span>
							<span></span>
							<span></span>
						</button>
					</div>
					<?php endif;?>
				</div>
			</div>
		</div>
	</header>

	<?php if ( has_nav_menu( 'main-menu' ) ) : ?>
	<div class="mobile_menu lenis lenis-smooth position-relative">
		<div class="mobile_menu_wrap">
			<div class="mobile_menu_overlay open_mobile_menu"></div>
			<div class="mobile_menu_content">
				<div class="mobile_menu_close open_mobile_menu">
					<i class="fa fa-times"></i>
				</div>
				<div class="m-brand-logo">
					<?php function_exists( 'vertexify_side_info_logo' ) ? vertexify_side_info_logo() : '';?>
				</div>
				<nav class="mobile-main-navigation  clearfix ul-li">
					<?php function_exists( 'vertexify_header_menu' ) ? vertexify_header_menu( 'main-menu' ) : null;?>
				</nav>
			</div>
		</div>
		<!-- /Mobile-Menu -->
	</div>
	<?php endif;
}
