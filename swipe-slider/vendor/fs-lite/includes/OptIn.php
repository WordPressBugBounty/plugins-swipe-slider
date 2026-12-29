<?php
namespace PEVFSLite;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! trait_exists( __NAMESPACE__ . '\\OptIn' ) ) {
	trait OptIn {
		public function init_optin() {
			\add_action( 'wp_ajax_fs_connect_' . $this->id, array( $this, 'ajax_connect' ) );
			\add_action( 'wp_ajax_fs_dismiss_' . $this->id, array( $this, 'ajax_dismiss' ) );
			\add_action( 'wp_ajax_fs_toggle_permission_' . $this->id, array( $this, 'ajax_toggle_permission' ) );
			\add_action( 'admin_menu', array( $this, 'maybe_replace_plugin_page' ), PHP_INT_MAX );
			\add_action( 'admin_notices', array( $this, 'render_pending_notice' ) );
			\add_action( 'admin_footer', array( $this, 'render_opt_out_dialog' ) );
			\add_action( 'admin_init', array( $this, 'maybe_complete_pending_activation' ) );
			\add_action( 'admin_init', array( $this, 'maybe_redirect_after_activation' ) );
			\add_action( 'admin_init', array( $this, 'maybe_sync_environment' ) );
		}

		private function check_ajax_request( $action ) {
			\check_ajax_referer( $action . '_' . $this->id, 'security' );
			if ( ! \current_user_can( 'manage_options' ) ) {
				\wp_send_json_error( \__( 'Permission denied.', 'pev-fs-lite' ) );
			}
		}

		public function ajax_connect() {
			$this->check_ajax_request( 'fs_connect' );

			$token    = \wp_generate_password( 32, false );
			$response = $this->call_service_api( array(
				// Freemius sends the user back here from the confirmation email, if it needs one.
				'return_url' => \add_query_arg( array(
					'fs_action' => $this->slug . '_activate_new',
					'fs_token'  => $token,
				), $this->get_page_url() ),
			) );

			// Save nothing on failure, so the user can try again or skip.
			if ( \is_wp_error( $response ) ) {
				/* translators: %s: error details. */
				\wp_send_json_error( \sprintf( \__( 'Could not connect to Freemius. Please try again or skip for now. (%s)', 'pev-fs-lite' ), $response->get_error_message() ) );
			}

			// The email already has a Freemius account, so its owner must confirm the opt-in by email.
			if ( ! empty( $response['pending_activation'] ) ) {
				$email = isset( $response['email'] ) && \is_string( $response['email'] ) ? \sanitize_email( $response['email'] ) : '';
				$this->set_plugin_data( 'pending_activation', array(
					'email' => $email ? $email : \wp_get_current_user()->user_email,
					'token' => $token,
				) );
				\wp_send_json_success( array( 'redirect' => $this->get_page_url() ) );
			}

			if ( ! empty( $response['error'] ) || ! $this->save_install( $response ) ) {
				$message = $response['error']['message'] ?? '';
				\wp_send_json_error( \is_string( $message ) && '' !== $message ? $message : \__( 'Freemius returned an unexpected response. Please try again or skip for now.', 'pev-fs-lite' ) );
			}

			$this->set_plugin_data( 'synced_environment', $this->get_environment() );
			\wp_send_json_success( array( 'redirect' => $this->get_page_url() ) );
		}

		/**
		 * Save the user and install returned by Freemius after an opt-in.
		 *
		 * @return bool False when the ids or keys are missing or malformed.
		 */
		private function save_install( $data ) {
			$install = array();
			foreach ( array(
				'id'              => 'install_id',
				'public_key'      => 'install_public_key',
				'secret_key'      => 'install_secret_key',
				'user_id'         => 'user_id',
				'user_public_key' => 'user_public_key',
				'user_secret_key' => 'user_secret_key',
			) as $key => $field ) {
				$value = isset( $data[ $field ] ) && \is_scalar( $data[ $field ] ) ? (string) $data[ $field ] : '';
				if ( ! \preg_match( '_id' === \substr( $field, -3 ) ? '/^\d+$/D' : '/^[\x21-\x7E]+$/D', $value ) ) {
					return false;
				}
				$install[ $key ] = $value;
			}

			$accounts = $this->get_accounts();
			$accounts[ $this->is_theme() ? 'themes' : 'plugins' ][ $this->slug ] = \array_merge( $install, array(
				'slug'         => $this->slug,
				'version'      => $this->get_version(),
				'is_connected' => true,
				'connected_at' => \time(),
			) );
			$accounts['id_slug_type_path_map'][ $this->id ] = array(
				'slug' => $this->slug,
				'type' => $this->type,
				'path' => $this->plugin_basename,
			);

			$data = $accounts['plugin_data'][ $this->slug ] ?? array();
			unset( $data['pending_activation'] );
			$accounts['plugin_data'][ $this->slug ] = \array_merge( $data, array(
				'is_tracking_allowed'      => true,
				'is_communication_allowed' => true,
				'is_anonymous'             => false,
			) );

			$this->save_accounts( $accounts );
			return true;
		}

		/**
		 * The user clicked the button in the confirmation email: Freemius sends them back with the install's keys.
		 */
		public function maybe_complete_pending_activation() {
			// The one-time token, checked below, does the job of a nonce, which would expire before a late click.
			// phpcs:disable WordPress.Security.NonceVerification.Recommended
			$action = isset( $_REQUEST['fs_action'] ) && \is_string( $_REQUEST['fs_action'] ) ? \sanitize_text_field( \wp_unslash( $_REQUEST['fs_action'] ) ) : '';
			if ( $this->slug . '_activate_new' !== $action || \wp_doing_ajax() || ! \current_user_can( 'manage_options' ) || ! $this->is_pending_activation() ) {
				return;
			}
			$token = isset( $_REQUEST['fs_token'] ) && \is_string( $_REQUEST['fs_token'] ) ? \sanitize_text_field( \wp_unslash( $_REQUEST['fs_token'] ) ) : '';
			if ( ! \hash_equals( $this->get_plugin_data( 'pending_activation' )['token'], $token ) ) {
				return;
			}
			$this->save_install( \wp_unslash( $_REQUEST ) ); // Ids and keys are validated in save_install().
			// phpcs:enable

			// Always redirect, so the keys don't stay in the address bar.
			\wp_safe_redirect( $this->get_page_url() );
			exit;
		}

		public function ajax_dismiss() {
			$this->check_ajax_request( 'fs_dismiss' );
			$this->set_plugin_data( 'is_anonymous', array( 'is' => true, 'timestamp' => \time() ) );
			\wp_send_json_success( array( 'redirect' => $this->get_page_url() ) );
		}

		/**
		 * Opt out of, or back in to, one permission group.
		 */
		public function ajax_toggle_permission() {
			$this->check_ajax_request( 'fs_toggle_permission' );

			$group      = isset( $_POST['group'] ) ? \sanitize_key( $_POST['group'] ) : '';
			$is_enabled = isset( $_POST['is_enabled'] ) && 'true' === $_POST['is_enabled'];

			if ( ! $this->is_connected() || ! \in_array( $group, array( 'communication', 'diagnostic' ), true ) ) {
				\wp_send_json_error( \__( 'User never opted-in.', 'pev-fs-lite' ) );
			}

			$permissions = array( 'communication' === $group ? 'user' : 'site' );
			if ( ! $is_enabled ) {
				// fs-lite never tracks the plugins and themes list; the Freemius SDK also turns it off here.
				$permissions[] = 'extensions';
			}

			$response = $this->call_install_api( '/permissions', array(
				'permissions' => \implode( ',', $permissions ),
				'is_enabled'  => $is_enabled,
			) );
			if ( \is_wp_error( $response ) || ! empty( $response['error'] ) ) {
				\wp_send_json_error( \is_wp_error( $response ) ? $response->get_error_message() : \__( 'Freemius returned an unexpected response. Please try again.', 'pev-fs-lite' ) );
			}

			$this->set_plugin_data( 'communication' === $group ? 'is_communication_allowed' : 'is_tracking_allowed', $is_enabled );
			\wp_send_json_success();
		}

		/**
		 * The plugin's own admin page.
		 */
		private function get_page_url() {
			$menu = $this->params['menu'] ?? array();
			if ( empty( $menu['slug'] ) ) {
				return \admin_url( $this->is_theme() ? 'themes.php' : 'plugins.php' );
			}
			return \add_query_arg( 'page', $menu['slug'], \admin_url( $menu['parent']['slug'] ?? 'admin.php' ) );
		}

		/**
		 * The opt-in form, also after the user skipped it.
		 */
		public function get_opt_in_url() {
			return \add_query_arg( 'fs_connect', $this->id, $this->get_page_url() );
		}

		/**
		 * True on the plugin's page when it should show the opt-in form instead of the page itself.
		 */
		private function is_opt_in_page() {
			if ( ! $this->is_plugin_page() || $this->is_connected() || ! \current_user_can( 'manage_options' ) ) {
				return false;
			}
			$is_requested = isset( $_GET['fs_connect'] ) && (string) $this->id === \sanitize_key( $_GET['fs_connect'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return $is_requested || ( ! $this->is_anonymous() && ! $this->is_pending_activation() );
		}

		private function is_plugin_page() {
			$page = isset( $_GET['page'] ) ? \sanitize_text_field( \wp_unslash( $_GET['page'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return \is_admin() && '' !== $page && ( $this->params['menu']['slug'] ?? '' ) === $page;
		}

		public function maybe_replace_plugin_page() {
			if ( ! $this->is_opt_in_page() ) {
				return;
			}
			$hook = \get_plugin_page_hookname( $this->params['menu']['slug'], $this->params['menu']['parent']['slug'] ?? '' );
			\remove_all_actions( $hook );
			\add_action( $hook, array( $this, 'render_opt_in_page' ) );
		}

		public function render_opt_in_page() {
			$user = \wp_get_current_user();

			$this->render_root( 'opt-in', array(
				'version'       => $this->get_version(),
				'icon'          => $this->params['plugin_icon'] ?? '',
				'first_name'    => $user->first_name ? $user->first_name : $user->nickname,
				// The current address, where "Re-send activation email" sends to, even if it changed since the first email.
				'pending_email' => $this->is_pending_activation() ? $user->user_email : '',
				// The plugin was already active when an update added the opt-in.
				'is_update'     => ! $this->get_plugin_data( 'activation_timestamp' ),
				'nonces'        => array(
					'connect' => \wp_create_nonce( 'fs_connect_' . $this->id ),
					'dismiss' => \wp_create_nonce( 'fs_dismiss_' . $this->id ),
				),
			) );
		}

		public function render_opt_out_dialog() {
			if ( ! $this->is_connected() || ! $this->is_plugins_screen() ) {
				return;
			}
			$this->render_root( 'opt-out', array(
				'groups' => array(
					'communication' => $this->is_group_allowed( 'communication' ),
					'diagnostic'    => $this->is_group_allowed( 'diagnostic' ),
				),
				'nonces' => array( 'toggle' => \wp_create_nonce( 'fs_toggle_permission_' . $this->id ) ),
			) );
		}

		/**
		 * Print an element that src/index.js turns into the given view.
		 */
		private function render_root( $view, $data ) {
			$data = \array_merge( array(
				'id'       => $this->id,
				'slug'     => $this->slug,
				'type'     => $this->type,
				'name'     => $this->get_name(),
				'ajax_url' => \admin_url( 'admin-ajax.php' ),
			), $data );
			\printf( '<div class="pev-fs-lite-root pevFSLite" data-view="%s" data-info="%s"></div>', \esc_attr( $view ), \esc_attr( \wp_json_encode( $data ) ) );
		}

		private function is_plugins_screen() {
			$screen = \get_current_screen();
			return $screen && 'plugins' === $screen->base && \current_user_can( 'manage_options' );
		}

		public function render_pending_notice() {
			if ( ! $this->is_pending_activation() || $this->is_opt_in_page() || ! ( $this->is_plugins_screen() || ( $this->is_plugin_page() && \current_user_can( 'manage_options' ) ) ) ) {
				return;
			}
			$message = \sprintf(
				/* translators: 1: plugin name, 2: email address, 3: "complete the opt-in". */
				\esc_html__( 'You should receive a confirmation email for %1$s to your mailbox at %2$s. Please make sure you click the button in that email to %3$s.', 'pev-fs-lite' ),
				'<b>' . \esc_html( $this->get_name() ) . '</b>',
				'<b>' . \esc_html( $this->get_plugin_data( 'pending_activation' )['email'] ) . '</b>',
				\esc_html__( 'complete the opt-in', 'pev-fs-lite' )
			);
			// The class keeps the notice visible on dashboards that hide other plugins' notices.
			\printf( '<div class="pev-fs-lite-root"><div class="notice notice-success inline is-dismissible"><p><b>%s</b> %s</p></div></div>', \esc_html__( 'Thanks!', 'pev-fs-lite' ), \wp_kses( $message, array( 'b' => array() ) ) );
		}

		public function maybe_redirect_after_activation() {
			// admin_init also runs for AJAX and logged-out requests; those must not use up the redirect.
			if ( \wp_doing_ajax() || ! \current_user_can( 'manage_options' ) || ! \get_transient( 'fs_was_activated_' . $this->slug ) ) {
				return;
			}
			\delete_transient( 'fs_was_activated_' . $this->slug );

			if ( $this->is_connected() ) {
				$this->update_install_status( array( 'is_active' => true, 'is_uninstalled' => false ) );
				return;
			}
			if ( $this->is_anonymous() || $this->is_pending_activation() || $this->is_survey_snoozed() || isset( $_GET['activate-multi'] ) || empty( $this->params['menu']['slug'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				return;
			}
			\wp_safe_redirect( $this->get_page_url() );
			exit;
		}

		/**
		 * Add the "Opt In" or "Opt Out" link before "Deactivate", and mark the row for the deactivation survey.
		 */
		public function filter_action_links( $links ) {
			if ( ! \current_user_can( 'manage_options' ) ) {
				return $links;
			}

			$link = \sprintf(
				'<a href="%s" data-fs-opt-out="%s">%s</a>',
				\esc_url( $this->is_connected() ? '#' : $this->get_opt_in_url() ),
				\esc_attr( $this->is_connected() ? $this->id : '' ),
				$this->is_tracking_allowed() ? \esc_html__( 'Opt Out', 'pev-fs-lite' ) : \esc_html__( 'Opt In', 'pev-fs-lite' )
			);

			$sorted = array();
			foreach ( $links as $key => $value ) {
				if ( 'deactivate' === $key ) {
					$sorted[ 'opt-in-or-opt-out ' . $this->slug ] = $link;
					$value .= \sprintf( '<i class="fs-module-id" data-module-id="%s"></i>', \esc_attr( $this->id ) );
				}
				$sorted[ $key ] = $value;
			}
			return $sorted;
		}
	}
}
