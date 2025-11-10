<?php
/**
 * The header for our theme
 *
 * This is the template that displays all of the <head> section and everything up until <div id="content">
 *
 * @link https://developer.wordpress.org/themes/basics/template-files/#template-layouts
 *
 * @package vertexify
 */

$preloader_enable = cs_get_option( 'preloader_enable', true );
$enable_scroll_up = cs_get_option( 'enable_scroll_up', true );
$preloader_image = cs_get_option( 'preloader_image', get_template_directory_uri() . '/assets/img/logo/logo_shape.svg');

if(isset($preloader_image['url'])) {
    $preloader_image = $preloader_image['url'];
} else {
    $preloader_image = get_template_directory_uri() . '/assets/img/logo/logo_shape.svg';
}
?>

<!doctype html>
<html <?php if(function_exists('language_attributes')) {language_attributes();} ?> <?php if(function_exists('vertexify_enable_rtl')) { print vertexify_enable_rtl();} ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' );?>">
    <?php if ( is_singular() && pings_open( get_queried_object() ) ): ?>
    <?php endif;?>
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head();?>
</head>

<body <?php body_class();?>>
<?php wp_body_open();?>

<div class="page-wrapper">

    <div class="offcanvas-overlay"></div>

    <!-- preloader start -->
    <?php if( $preloader_enable == true ) : ?>
    <div id="preloader">
  		<div class="preloader-logo">
            <img class="logo" src="<?php echo esc_url($preloader_image) ?>" alt="<?php if(function_exists('vertexify_img_alt_text')) { echo vertexify_img_alt_text( $preloader_image ); } ?>">
  		</div>
  	</div>
    <?php endif; ?>
    <!-- preloader end -->

    <!-- back to top start -->
    <?php if( $enable_scroll_up == true ) : ?>

    <?php endif; ?>
    <!-- back to top end -->

    <!-- header start -->
    <?php do_action( 'vertexify_header_style' ); ?>
    <!-- header end -->

    <!-- wrapper-box start -->
    <?php do_action( 'vertexify_before_main_content' ); ?>