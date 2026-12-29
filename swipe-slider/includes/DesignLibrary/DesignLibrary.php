<?php
namespace EVSS\DesignLibrary;

use EVSS\Options;

if ( !defined( 'ABSPATH' ) ) { exit; }

require_once EVSS_DIR_PATH . 'includes/DesignLibrary/ImageImport.php';

if( !class_exists( 'DesignLibrary' ) ) {
	class DesignLibrary {
		private $url = 'https://demo.pluginenvision.com';

		public static function isConnected() {
			return (bool) Options::get( 'libraryConnected', false );
		}

		public function __construct() {
			add_action( 'wp_ajax_evssDesignLibraryConnect', [$this, 'evssDesignLibraryConnect'] );
			add_action( 'wp_ajax_evssDesignLibraryTaxonomies', [$this, 'evssDesignLibraryTaxonomies'] );
			add_action( 'wp_ajax_evssDesignLibraryTemplates', [$this, 'evssDesignLibraryTemplates'] );
			add_action( 'wp_ajax_evssDesignLibraryTemplateImport', [$this, 'evssDesignLibraryTemplateImport'] );
		}

		function evssDesignLibraryConnect() {
			$nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';

			if ( ! wp_verify_nonce( $nonce, 'wp_rest' ) ) {
				wp_send_json_error( __( 'Invalid Request', 'swipe-slider' ), 403 );
			}

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( __( 'Only an administrator can change the Design Library connection.', 'swipe-slider' ), 403 );
			}

			$connected = isset( $_POST['connected'] ) ? filter_var( wp_unslash( $_POST['connected'] ), FILTER_VALIDATE_BOOLEAN ) : true;
			Options::update( 'libraryConnected', (bool) $connected );

			wp_send_json_success( [ 'connected' => self::isConnected() ] );
		}

		function evssDesignLibraryTaxonomies() {
			$nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';

			if( !wp_verify_nonce( $nonce, 'wp_rest' ) ) {
				wp_send_json_error( __( 'Invalid Request', 'swipe-slider' ), 403 );
			}

			if( !current_user_can( 'edit_posts' ) ) {
				wp_send_json_error( __( 'Unauthorized permission', 'swipe-slider' ), 403 );
			}

			if ( ! self::isConnected() ) {
				wp_send_json_error( __( 'Not connected to Design Library.', 'swipe-slider' ), 403 );
			}

			$url = add_query_arg(
				[ 'plugin' => 'swipe-slider' ],
				$this->url . '/wp-json/wp/v1/templates/blocks/taxonomies/templates-plugin,block-name,block-category'
			);
			$response = wp_safe_remote_get( $url );
			if ( is_wp_error( $response ) ) {
				wp_send_json_error( $response->get_error_message() );
			}
			$data = json_decode( wp_remote_retrieve_body( $response ) );
			wp_send_json_success( $data );
		}

		function evssDesignLibraryTemplates() {
			$nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';

			if( !wp_verify_nonce( $nonce, 'wp_rest' ) ) {
				wp_send_json_error( __( 'Invalid Request', 'swipe-slider' ), 403 );
			}

			if( !current_user_can( 'edit_posts' ) ) {
				wp_send_json_error( __( 'Unauthorized permission', 'swipe-slider' ), 403 );
			}

			if ( ! self::isConnected() ) {
				wp_send_json_error( __( 'Not connected to Design Library.', 'swipe-slider' ), 403 );
			}

			$category = isset( $_POST['category'] ) ? sanitize_text_field( wp_unslash( $_POST['category'] ) ) : '';
			$pageNumber = isset( $_POST['pageNumber'] ) ? absint( wp_unslash( $_POST['pageNumber'] ) ) : 1;
			$start = max( 0, $pageNumber - 1 );
			$search = isset( $_POST['search'] ) ? sanitize_text_field( wp_unslash( $_POST['search'] ) ) : '';

			try {
				$url = add_query_arg(
					[
						'plugin'   => 'swipe-slider',
						'block'    => 'swipe-slider',
						'category' => $category,
						'start'    => $start,
						'end'      => $pageNumber,
						'search'   => $search,
					],
					$this->url . '/wp-json/wp/v1/templates/blocks/'
				);

				$response = wp_safe_remote_get( $url );
				if ( is_wp_error( $response ) ) {
					wp_send_json_error( $response->get_error_message() );
				}

				$data = json_decode( wp_remote_retrieve_body( $response ) );
				wp_send_json_success( $data );
			} catch ( \Throwable $th ) {
				wp_send_json_error( $th->getMessage() );
			}
		}

		function evssDesignLibraryTemplateImport() {
			$nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';

			if( !wp_verify_nonce( $nonce, 'wp_rest' ) ) {
				wp_send_json_error( __( 'Invalid Request', 'swipe-slider' ), 403 );
			}

			if( !current_user_can( 'edit_posts' ) || !current_user_can( 'upload_files' ) ) {
				wp_send_json_error( __( 'Unauthorized permission', 'swipe-slider' ), 403 );
			}

			if ( ! self::isConnected() ) {
				wp_send_json_error( __( 'Not connected to Design Library.', 'swipe-slider' ), 403 );
			}

			try {
				// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Block markup with HTML comments, which sanitizing would break. It is only sent back to the same user's editor, and WordPress filters it when the post is saved.
				$content = isset( $_POST['original_content'] ) && is_string( $_POST['original_content'] ) ? wp_check_invalid_utf8( wp_unslash( $_POST['original_content'] ) ) : '';
				if ( strlen( $content ) > 1048576 ) {
					wp_send_json_error( __( 'Template content is too large.', 'swipe-slider' ), 413 );
				}
				$data = ( new \EVSS\DesignLibrary\ImageImport() )->maybeImportImages( $content );
				wp_send_json_success( $data );
			} catch ( \Throwable $th ) {
				wp_send_json_error( $th->getMessage() );
			}
		}
	}
	new DesignLibrary();
}
