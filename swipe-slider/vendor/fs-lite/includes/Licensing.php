<?php
namespace PEVFSLite;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! trait_exists( __NAMESPACE__ . '\\Licensing' ) ) {
	trait Licensing {
		private $headers = null;

		/**
		 * True when the user opted in and Freemius confirmed it. Stays true after an opt-out, so the user can opt back in.
		 */
		public function is_connected() {
			$install = $this->get_install();
			return ! empty( $install['id'] ) && ! empty( $install['public_key'] ) && ! empty( $install['secret_key'] );
		}

		/**
		 * True when the user skipped the opt-in.
		 */
		public function is_anonymous() {
			// Versions before 1.2.0 saved unconfirmed opt-ins as installs without keys. Don't ask those users again.
			if ( ! $this->is_connected() && $this->get_install_id() ) {
				return true;
			}
			$anonymous = $this->get_plugin_data( 'is_anonymous', false );
			return (bool) ( \is_array( $anonymous ) ? $anonymous['is'] : $anonymous );
		}

		/**
		 * True while Freemius waits for the user to confirm the opt-in by email.
		 */
		public function is_pending_activation() {
			return ! $this->is_connected() && (bool) $this->get_plugin_data( 'pending_activation' );
		}

		public function is_plugin() { 
			return 'plugin' === $this->type; 
		}
		
		public function is_theme() { 
			return 'theme' === $this->type; 
		}
		
		public function is_premium() { 
			return ! empty( $this->params['is_premium'] ); 
		}
		
		public function is_free() { 
			return ! $this->is_premium(); 
		}
		
		public function is_pro() { 
			return $this->is_premium(); 
		}
		
		public function is_trial() { 
			return false; 
		}
		
		public function is_plan( $plan_slug ) { 
			return false; 
		}
		
		public function can_use_premium_code() { 
			return $this->is_connected() && $this->is_premium(); 
		}
		
		public function has_paid_plan() { 
			return $this->params['has_paid_plans'] ?? false; 
		}
		
		public function get_id() { 
			return $this->id; 
		}
		
		public function get_slug() { 
			return $this->slug; 
		}
		
		public function get_version() {
			// The 'version' setting is often a timestamp while WP_DEBUG is on, so prefer the plugin's header.
			$version = $this->get_header( 'Version' );
			return (string) ( $version ? $version : $this->version );
		}

		/**
		 * The name shown to users: the 'page_title' setting, or else the plugin's own name.
		 */
		public function get_name() {
			$name = $this->params['menu']['page_title'] ?? $this->get_header( 'Name' );
			return (string) ( $name ? $name : $this->slug );
		}

		/**
		 * Read 'Name' or 'Version' from the header of the plugin's main file, or of the theme.
		 */
		private function get_header( $field ) {
			if ( null === $this->headers ) {
				$theme         = $this->is_theme() ? \wp_get_theme( $this->slug ) : null;
				$this->headers = array( 'Name' => '', 'Version' => '' );
				if ( $theme ) {
					$this->headers = array( 'Name' => $theme->get( 'Name' ), 'Version' => $theme->get( 'Version' ) );
				} elseif ( \is_readable( $this->plugin_file ) ) {
					$this->headers = \get_file_data( $this->plugin_file, array( 'Name' => 'Plugin Name', 'Version' => 'Version' ) );
				}
			}
			return $this->headers[ $field ];
		}

		public function get_upgrade_url() { 
			return 'https://freemius.com'; 
		}

		public function get_anonymous_id() {
			$accounts = $this->get_accounts();
			$id = $accounts['unique_id'] ?? null;
			
			if ( ! $id ) {
				// Use wp_generate_uuid4() for a cryptographically unpredictable unique ID.
				// Avoids the predictable md5(url+secret) pattern when SECURE_AUTH_KEY is absent.
				$id = \function_exists( 'wp_generate_uuid4' ) ? \wp_generate_uuid4() : \wp_hash( \home_url() . \microtime() . \mt_rand() );
				$accounts['unique_id'] = $id;
				$this->save_accounts( $accounts );
			}
			return $id;
		}

		private function get_install() {
			$accounts = $this->get_accounts();
			$key = ( 'plugin' === $this->type ) ? 'plugins' : 'themes';
			return $accounts[ $key ][ $this->slug ] ?? array();
		}

		public function get_install_id() {
			return $this->get_install()['id'] ?? null;
		}

		/**
		 * True when the user shares the permission group: 'communication' or 'diagnostic'.
		 */
		private function is_group_allowed( $group ) {
			return $this->is_connected() && (bool) $this->get_plugin_data( 'diagnostic' === $group ? 'is_tracking_allowed' : 'is_communication_allowed', true );
		}

		public function is_tracking_allowed() {
			return $this->is_group_allowed( 'communication' ) && $this->is_group_allowed( 'diagnostic' );
		}
	}
}
