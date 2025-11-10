<?php
/**
 * The template for displaying the footer
 *
 * Contains the closing of the #content div and all content after.
 *
 * @link https://developer.wordpress.org/themes/basics/template-files/#template-layouts
 *
 * @package vertexify
 */

?>

        </div>
        <?php
            if (!is_404()){
                do_action( 'vertexify_footer_style' );
            }
            wp_footer();
        ?>
    </body>
</html>
