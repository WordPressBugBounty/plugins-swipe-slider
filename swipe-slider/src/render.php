<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

require_once EVSS_DIR_PATH . 'includes/class-render.php';

// Every value is escaped where it is printed in the Render class.
echo \EVSS\Render::slider( $attributes ?? [] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
