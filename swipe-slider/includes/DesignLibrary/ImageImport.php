<?php
namespace EVSS\DesignLibrary;

if ( !defined( 'ABSPATH' ) ) { exit; }

if( !class_exists( __NAMESPACE__ . '\ImageImport' ) ) {
	class ImageImport {
		private $alreadyImportedIDs = [];

		public function maybeImportImages( $content ) {
			if ( ! is_string( $content ) || strlen( $content ) > 1048576 ) {
				return is_string( $content ) ? $content : '';
			}

			// Links can follow an encoded quote like \u0022, so they do not always start at a word boundary.
			preg_match_all( '#https?://[^\s"\'\\\\<>(),]+?\.(?:jpe?g|png|gif|webp)(?![\w.-])#i', $content, $match );

			$link_mapping = [];
			foreach ( array_slice( array_unique( $match[0] ), 0, 20 ) as $image_url ) {
				if ( wp_parse_url( $image_url, PHP_URL_HOST ) === wp_parse_url( home_url(), PHP_URL_HOST ) ) {
					continue;
				}

				$image = $this->import( [ 'url' => $image_url, 'id' => 0 ] );
				$link_mapping[ $image_url ] = $image['url'];
			}

			// Replaces all links in one pass, longest first, so a link inside another one is safe.
			return strtr( $content, $link_mapping );
		}

		private function getSavedImage( $attachment ) {
			global $wpdb;
	
			// Is it already imported?
			$post_id = $wpdb->get_var( $wpdb->prepare( 'SELECT `post_id` FROM `' . $wpdb->postmeta . '` WHERE `meta_key` = \'_pev_templates_img\' AND `meta_value` = %s LIMIT 1;', $this->getHashImage( $attachment['url'] ) ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
	
			$saved_url = $post_id ? wp_get_attachment_url( $post_id ) : false;

			if ( $saved_url ) {
				$new_attachment = [
					'id' => $post_id,
					'url' => $saved_url,
				];
				$this->alreadyImportedIDs[] = $post_id;
	
				return [
					'status' => true,
					'attachment' => $new_attachment
				];
			}
	
			return [
				'status' => false,
				'attachment' => $attachment
			];
		}

		public function import( $attachment ) {
			$saved_image = $this->getSavedImage( $attachment );
	
			if ( $saved_image['status'] ) {
				return $saved_image['attachment'];
			}
	
			// Extract the file name and extension from the URL.
			$filename = basename( $attachment['url'] );
	
			if ( isset( $attachment['engine'] ) && 'unsplash' === $attachment['engine'] ) {
				$filename = 'unsplash-photo-' . $attachment['id'] . '.jpg';
			}
	
			$args = [ 'timeout' => 15, 'limit_response_size' => 5242880 ];
			$response = wp_safe_remote_get( $attachment['url'], $args );
			if ( is_wp_error( $response ) || wp_remote_retrieve_response_code( $response ) >= 500 ) {
				// Try once more, because a short network problem is common.
				$response = wp_safe_remote_get( $attachment['url'], $args );
			}
			if ( is_wp_error( $response ) ) {
				return $attachment;
			}
			$status_code = wp_remote_retrieve_response_code( $response );
			if ( $status_code < 200 || $status_code >= 300 ) {
				return $attachment;
			}
			$file_content = wp_remote_retrieve_body( $response );

			// Empty file content?
			if ( empty( $file_content ) ) {
				return $attachment;
			}

			$image_info = getimagesizefromstring( $file_content );
			$allowed_image_types = [ 'image/jpeg', 'image/png', 'image/gif', 'image/webp' ];
			if ( ! $image_info || empty( $image_info['mime'] ) || ! in_array( $image_info['mime'], $allowed_image_types, true ) || empty( $image_info[0] ) || empty( $image_info[1] ) || $image_info[0] * $image_info[1] > 40000000 ) {
				return $attachment;
			}

			$upload = wp_upload_bits( $filename, null, $file_content );
			if ( ! empty( $upload['error'] ) ) {
				return $attachment;
			}

			$post = [
				'post_title' => $filename,
				'guid' => $upload['url'],
			];

			$info = wp_check_filetype( $filename );
			if ( ! empty( $info['type'] ) && $info['type'] === $image_info['mime'] ) {
				$post['post_mime_type'] = $info['type'];
			} else {
				wp_delete_file( $upload['file'] );
				return $attachment;
			}

			if ( ! function_exists( 'wp_generate_attachment_metadata' ) ) {
				include ABSPATH . 'wp-admin/includes/image.php';
			}

			$post_id = wp_insert_attachment( $post, $upload['file'] );
			if ( is_wp_error( $post_id ) || ! $post_id ) {
				wp_delete_file( $upload['file'] );
				return $attachment;
			}
			wp_update_attachment_metadata(
				$post_id,
				wp_generate_attachment_metadata( $post_id, $upload['file'] )
			);
			update_post_meta( $post_id, '_pev_templates_img', $this->getHashImage( $attachment['url'] ) );
	
			$new_attachment = [
				'id' => $post_id,
				'url' => $upload['url'],
			];
	
			$this->alreadyImportedIDs[] = $post_id;
	
			return $new_attachment;
		}

		public function getHashImage( $attachment_url ) {
			return sha1( $attachment_url );
		}
	}
}
