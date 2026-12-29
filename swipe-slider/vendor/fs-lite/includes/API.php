<?php
namespace PEVFSLite;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! trait_exists( __NAMESPACE__ . '\\API' ) ) {
	trait API {
		/**
		 * Call the signed Freemius API.
		 *
		 * @param array|null $auth Scope 'id', 'public_key' and 'secret_key'. Defaults to the plugin's own public scope.
		 */
		private function call_api( $path, $method = 'GET', $params = array(), $auth = null ) {
			$auth	= $auth ?? array(
				'id'			=> $this->id,
				'public_key'	=> $this->public_key,
				'secret_key'	=> $this->secret_key,
			);
			$path	= '/v1' . $path;
			$url	= 'https://api.freemius.com' . $path;
			$method	= \strtoupper( $method );
			$date	= \gmdate( 'r' );
			$content_md5 = '';
			$content_type = '';

			if ( \in_array( $method, array( 'POST', 'PUT' ) ) ) {
				$content_type = 'application/json';
				if ( ! empty( $params ) ) {
					// wp_json_encode returns false on encoding errors; guard to keep signature valid.
					$json        = \wp_json_encode( $params );
					$content_md5 = $json ? \md5( $json ) : '';
				}
			}

			$string_to_sign	= \implode( "\n", array( $method, $content_md5, $content_type, $date, \strtok( $path, '?' ) ) ); // The query string isn't signed.
			$signature		= $this->base64_url_encode( \hash_hmac( 'sha256', $string_to_sign, $auth['secret_key'] ) );
			$auth_type		= ( $auth['secret_key'] !== $auth['public_key'] ) ? 'FS' : 'FSP';
			$authorization	= $auth_type . ' ' . $auth['id'] . ':' . $auth['public_key'] . ':' . $signature;

			$args = array(
				'method'	=> $method,
				'headers'	=> array( 
					'Content-Type'	=> $content_type, 
					'Content-MD5'	=> $content_md5, 
					'Date'			=> $date, 
					'Authorization'	=> $authorization 
				),
				'timeout'	=> 15,
			);
			if ( ! empty( $params ) ) {
				// Guard: wp_json_encode returns false on encoding error; don't send a false body.
				$encoded_body = \wp_json_encode( $params );
				if ( $encoded_body ) {
					$args['body'] = $encoded_body;
				}
			}

			$response = \wp_remote_request( $url, $args );
			if ( \is_wp_error( $response ) ) {
				return $response;
			}

			$status_code = \wp_remote_retrieve_response_code( $response );
			if ( $status_code < 200 || $status_code >= 300 ) {
				return new \WP_Error( 'fs_lite_api_error', \sprintf( 'Freemius API returned HTTP %d.', $status_code ) );
			}

			return $this->decode_response( $response );
		}

		/**
		 * Update this site's install, signed with the install's own keys.
		 *
		 * @return array|\WP_Error|null Null when there is no confirmed install to update.
		 */
		private function call_install_api( $path, $params ) {
			if ( ! $this->is_connected() ) {
				return null;
			}
			$install = $this->get_install();
			return $this->call_api( "/installs/{$install['id']}{$path}.json", 'PUT', $params, $install );
		}

		/**
		 * Site and version details, limited the same way as in the Freemius SDK.
		 */
		private function get_environment() {
			\preg_match( '/^[0-9]+(\.[0-9]+){0,2}(\-(alpha|beta|RC)([0-9]+)?)?/i', \get_bloginfo( 'version' ), $wp_version );
			\preg_match( '/^[0-9]+(\.[0-9]+){0,2}/', \PHP_VERSION, $php_version );

			return array(
				'version'                      => \substr( $this->get_version(), 0, 16 ),
				'sdk_version'                  => $this->sdk_version,
				'platform_version'             => \substr( $wp_version[0] ?? '', 0, 16 ),
				'programming_language_version' => \substr( $php_version[0] ?? '', 0, 16 ),
				'language'                     => \substr( \get_bloginfo( 'language' ), 0, 8 ),
			);
		}

		/**
		 * Report the install's status and any version changes, only while the user allows tracking.
		 *
		 * @return array|\WP_Error|null Null when nothing was sent.
		 */
		private function update_install_status( $params = array() ) {
			if ( ! $this->is_tracking_allowed() ) {
				return null;
			}

			$environment = $this->get_environment();
			$params      = \array_merge( \array_diff_assoc( $environment, (array) $this->get_plugin_data( 'synced_environment', array() ) ), $params );
			if ( ! $params ) {
				return null;
			}

			$response = $this->call_install_api( '', $params );
			if ( ! \is_wp_error( $response ) ) {
				$this->set_plugin_data( 'synced_environment', $environment );
			}
			return $response;
		}

		/**
		 * After an update of the plugin, WordPress or PHP, send the new versions once.
		 */
		public function maybe_sync_environment() {
			if ( \wp_doing_ajax() || ! \current_user_can( 'manage_options' ) || ! $this->is_tracking_allowed() || $this->get_environment() === $this->get_plugin_data( 'synced_environment' ) ) {
				return;
			}
			// If Freemius can't be reached, wait a day before the next try.
			if ( \time() - (int) $this->get_plugin_data( 'environment_sync_time', 0 ) < DAY_IN_SECONDS ) {
				return;
			}
			$this->set_plugin_data( 'environment_sync_time', \time() );
			$this->update_install_status();
		}

		private function call_service_api( $params = array() ) {
			$environment = $this->get_environment();
			$user        = \wp_get_current_user();

			$body = \array_merge( array(
				'plugin_slug'                    => $this->slug,
				'plugin_id'                      => $this->id,
				'plugin_public_key'              => $this->public_key,
				'plugin_version'                 => $environment['version'],
				'sdk_version'                    => $environment['sdk_version'],
				'platform_version'               => $environment['platform_version'],
				'programming_language_version'   => $environment['programming_language_version'],
				'language'                       => $environment['language'],
				'account_url'                    => $this->get_page_url(),
				'is_premium'                     => '0',
				'is_active'                      => '1',
				'is_uninstalled'                 => '0',
				'is_localhost'                   => \preg_match( '/localhost|127\.0\.0\.1/', \home_url() ) ? '1' : '0',
				'user_firstname'                 => $user->first_name,
				'user_lastname'                  => $user->last_name,
				'user_email'                     => $user->user_email,
				'site_name'                      => \wp_specialchars_decode( \get_bloginfo( 'name' ), ENT_QUOTES ),
				'site_uid'                       => $this->get_anonymous_id(),
				'site_url'                       => \home_url(),
				'is_diagnostic_tracking_allowed' => '1',
				'is_extensions_tracking_allowed' => '0',
				'format'                         => 'json',
			), $params );

			return $this->decode_response( \wp_remote_post( 'https://wp.freemius.com/action/service/user/install/', array(
				'body'    => $body,
				'timeout' => 30,
			) ) );
		}

		private function decode_response( $response ) {
			if ( \is_wp_error( $response ) ) {
				return $response;
			}
			$body    = \wp_remote_retrieve_body( $response );
			$decoded = \json_decode( $body, true );
			// Return empty array on null/malformed JSON so callers can safely use array functions.
			return \is_array( $decoded ) ? $decoded : array();
		}

		private function base64_url_encode( $data ) {
			return \str_replace( array( '+', '/', '=' ), array( '-', '_', '' ), \base64_encode( $data ) );
		}

		public function add_action( $tag, $callback, $priority = 10, $accepted_args = 1 ) {
			return \add_action( "fs_{$tag}_{$this->slug}", $callback, $priority, $accepted_args );
		}

		public function add_filter( $tag, $callback, $priority = 10, $accepted_args = 1 ) {
			return \add_filter( "fs_{$tag}_{$this->slug}", $callback, $priority, $accepted_args );
		}
	}
}
