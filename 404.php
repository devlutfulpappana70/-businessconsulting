<?php
/**
 * The template for displaying 404 pages (not found)
 *
 * @link https://codex.wordpress.org/Creating_an_Error_404_Page
 *
 * @package vertexify
 */

get_header();

$vertexify_error_image = cs_get_option( 'tx_error_image', get_template_directory_uri() . '/assets/img/error.webp' );
if(isset($vertexify_site_logo['url'])) {
	$image_url = $vertexify_error_image['url'];
} else {
	$image_url = get_template_directory_uri() . '/assets/img/error.webp';
}
$vertexify_error_title = cs_get_option('tx_error_title', __('Oops! Page Not found.', 'vertexify'));
$vertexify_error_desc = cs_get_option('vertexify_error_desc', __('We can\'t find the page that you\'re looking for. Can\'t find what you need? Take a moment and search below!', 'vertexify'));
$vertexify_error_link_text = cs_get_option('tx_error_link_text', __('Back To Home Page', 'vertexify'));
$enbale_shape = cs_get_option('tx_error_shape', true);

?>

<section class="vt-breadcrumb-section position-relative" data-background="<?php echo esc_url($image_url) ? esc_url($image_url) : ''; ?>">
	<?php if( $enbale_shape == true ) : ?>
	<div class="vt-vertical-shape-2 txt_item_active">
		<span></span>
		<span></span>
		<span></span>
	</div>
	<?php endif; ?>
	<div class="container">
		<div class="vt-breadcrumb-content headline pera-content ul-li">
			<?php if(!empty( $vertexify_error_title )) : ?>
			<h2 class="breadcrumb_title"><?php print vertexify_kses_intermediate($vertexify_error_title);?></h2>
			<?php endif; ?>

			<?php if(!empty( $vertexify_error_desc )) : ?>
			<p><?php print esc_html($vertexify_error_desc);?></p>
			<?php endif; ?>

			<?php if(!empty( $vertexify_error_link_text )) : ?>
			<div class="vt-btn mt-30 btn-spin">
				<a href="<?php echo esc_url(home_url()); ?>"><?php print esc_html($vertexify_error_link_text);?></a>
			</div>
			<?php endif; ?>
		</div>
	</div>
</section>

<?php
get_footer();
