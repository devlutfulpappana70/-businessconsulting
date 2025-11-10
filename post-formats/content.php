<?php
/**
 * Template part for displaying posts
 *
 * @link https://developer.wordpress.org/themes/basics/template-hierarchy/
 *
 * @package vertexify
 */
    $author_bio_avatar_size = 64;
    $tx_enable_social_share = cs_get_option( 'tx_enable_social_share' );

    // enable_blog_button
    $enable_blog_button = cs_get_option( 'enable_blog_button', true );
    $enable_author_meta = cs_get_option( 'enable_author_meta', true );
    $enable_default_date = cs_get_option( 'enable_default_date', true );
    $enable_comment_meta = cs_get_option( 'enable_comment_meta', true );
    $blog_button_text = cs_get_option( 'blog_button_text', __('Read More', 'vertexify') );
    $excerpt_length = cs_get_option( 'excerpt_length', 180 );

    // post read time
    $post_read_time = vertexify_post_read_time();

    $has_thumb = '';
    if(has_post_thumbnail()) {
        $has_thumb = 'has-thumbnail';
    } else {
        $has_thumb = 'has-nOthumbnail';
    }
    $id = get_the_ID();

    $post_author_name = get_the_author_meta('display_name');

    // use placeholder image if author has no image
    $post_author_image = get_the_author_meta('user_profile_image');
    if ( empty( $post_author_image ) ) {
        $post_author_image = get_template_directory_uri() . '/assets/img/author.webp';
    }



    if ( is_single() ):
?>

    <article id="post-<?php the_ID(); ?>"  <?php post_class( 'tx-blog-box tx-blogDetails-box'); ?>>
        <div class="blog-details-page-content">
            <div class="vt-blog-details-thumb-content headline text-center">
				<div class="blog-thumb-meta ul-li">
					<ul>
                        <li><?php echo vertexify_get_category(); ?></li>
                        <?php if( $enable_default_date == true ) : ?>
                        <li><a href="<?php the_permalink(); ?>"><?php echo esc_html( get_the_date( get_option( 'date_format' ), $id ) ); ?></a></li>
                        <?php endif; ?>
						<li><a href="<?php the_permalink(); ?>"><?php echo esc_html($post_read_time); ?></a></li>
					</ul>
				</div>
				<h3><?php the_title(); ?></h3>

				<div class="vt-post-author text-center">
                    <?php if(!empty( $post_author_image )) : ?>
					<div class="item-img">
						<img src="<?php echo esc_url($post_author_image); ?>" alt="<?php if(function_exists('vertexify_img_alt_text')) { echo vertexify_img_alt_text( $post_author_image ); } ?>">
					</div>
                    <?php endif; ?>
					<div class="item-text headline">
                        <?php if(!empty( $post_author_name )) : ?>
						<h4>
                            <?php echo esc_html($post_author_name); ?>
                        </h4>
                        <?php endif; ?>
					</div>
				</div>
			</div>

            <div class="blog-details-item <?php echo esc_attr($has_thumb); ?>">

                <?php if ( has_post_thumbnail() ): ?>
                <div class="item-img mt-40">
                    <?php the_post_thumbnail( 'full', ['class' => 'img-responsive w-100'] ); ?>
                </div>
                <?php endif; ?>

                <div class="tx-blogDetails-box__wrapper mt-30 <?php echo esc_attr($has_thumb); ?>">
                    <div class="post-details-content fix log-blog-details-text">
                        <?php the_content(); ?>
                    </div>

                    <div class="post-page-wrapper">
                        <?php
                            wp_link_pages( [
                                'before'      => '<div class="page-links mt-40 mb-55">' . esc_html__( 'Pages:', 'vertexify' ),
                                'after'       => '</div>',
                                'link_before' => '<span class="page-number">',
                                'link_after'  => '</span>',
                            ] );
                        ?>
                    </div>
                </div>
            </div>
        </div>
    </article>

    <?php else: ?>

    <article id="post-<?php the_ID(); ?>" <?php post_class( 'tx-blog-box mt-30'); ?>>
        <div class="vt-blog-list-item <?php echo esc_attr($has_thumb); ?>">
            <?php if ( has_post_thumbnail() ): ?>
            <div class="item-img">
                <?php the_post_thumbnail( 'full', ['class' => 'img-responsive w-100'] ); ?>
            </div>
            <?php endif; ?>
            <div class="item-text headline pera-content">
                <div class="meta-tag ul-li-block">
                    <ul class="p-0">
                        <li><?php echo vertexify_get_category(); ?></li>
                        <?php if( $enable_default_date == true ) : ?>
                        <li><a href="<?php the_permalink(); ?>"><?php echo esc_html( get_the_date( get_option( 'date_format' ), $id ) ); ?></a></li>
                        <?php endif; ?>
                    </ul>
                </div>
                <h3 class="blog_title href-underline"><a href="<?php the_permalink(); ?>" aria-label="<?php the_title(); ?>"><?php the_title(); ?></a></h3>

                <?php if(!empty( get_the_excerpt() )) : ?>
                <p class="tx-excerpt">
                    <?php
                        $excerpt = get_the_excerpt();
                        $excerpt = substr($excerpt, 0, $excerpt_length);
                        if (strlen(get_the_excerpt()) > $excerpt_length) {
                            $excerpt .= '...';
                        }
                        echo esc_html($excerpt);
                    ?>
                </p>
                <?php endif; ?>
            </div>

            <?php if( $enable_blog_button == true ) : ?>
            <div class="vt-btn mt-30 btn-spin wow fadeInUp" data-wow-delay="500ms" data-wow-duration="1000ms">
                <a href="<?php the_permalink(); ?>"><?php echo esc_html($blog_button_text); ?></a>
            </div>
            <?php endif; ?>
        </div>
    </article>
    <?php endif; ?>
