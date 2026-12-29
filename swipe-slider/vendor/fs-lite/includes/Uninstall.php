<?php
namespace PEVFSLite;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! trait_exists( __NAMESPACE__ . '\\Uninstall' ) ) {
	trait Uninstall {
		public function init_uninstall() {
			\add_action( 'wp_ajax_fs_uninstall_reason_' . $this->id, array( $this, 'ajax_uninstall_reason' ) );
			\add_action( 'admin_footer', array( $this, 'render_deactivation_survey' ) );
			\add_action( 'deactivated_plugin', array( $this, 'handle_deactivation' ) );

			if ( $this->is_plugin() ) {
				\add_filter( 'plugin_action_links_' . $this->plugin_basename, array( $this, 'filter_action_links' ), 50 );
				// WordPress loads the plugin's main file, and so this SDK, before it runs this action.
				\add_action( 'uninstall_' . $this->plugin_basename, array( $this, 'handle_uninstall' ) );
			}
		}

		/**
		 * Keep the survey's answer. As in the Freemius SDK, it is sent when the plugin is deleted.
		 */
		public function ajax_uninstall_reason() {
			$this->check_ajax_request( 'fs_uninstall_reason' );

			// The nonce is verified in check_ajax_request().
			// phpcs:disable WordPress.Security.NonceVerification.Missing
			$reason_id     = isset( $_POST['reason_id'] ) ? \sanitize_text_field( \wp_unslash( $_POST['reason_id'] ) ) : '';
			$reason_info   = isset( $_POST['reason_info'] ) ? \sanitize_textarea_field( \wp_unslash( $_POST['reason_info'] ) ) : '';
			$snooze_period = isset( $_POST['snooze_period'] ) ? \absint( $_POST['snooze_period'] ) : 0;
			// phpcs:enable

			if ( ! \ctype_digit( $reason_id ) ) {
				\wp_send_json_error( \__( 'Invalid feedback reason.', 'pev-fs-lite' ) );
			}

			$this->set_plugin_data( 'uninstall_reason', array(
				'reason_id'   => $reason_id,
				'reason_info' => \mb_substr( $reason_info, 0, 128 ),
			) );

			if ( '15' === $reason_id && $snooze_period ) {
				// Shared with the Freemius SDK, so one snooze covers every plugin.
				\is_multisite() && ! \is_network_admin() ? \set_site_transient( 'fs_snooze_period', 'true', $snooze_period ) : \set_transient( 'fs_snooze_period', 'true', $snooze_period );
			}

			\wp_send_json_success();
		}

		private function is_survey_snoozed() {
			return 'true' === ( \is_multisite() && ! \is_network_admin() ? \get_site_transient( 'fs_snooze_period' ) : \get_transient( 'fs_snooze_period' ) );
		}

		public function render_deactivation_survey() {
			if ( ! $this->is_plugins_screen() || $this->is_survey_snoozed() ) {
				return;
			}
			$this->render_root( 'survey', array(
				'reasons'     => $this->get_uninstall_reasons(),
				'contact_url' => $this->params['contact_url'] ?? 'https://pluginenvision.com/support/',
				'nonces'      => array(
					'uninstall' => \wp_create_nonce( 'fs_uninstall_reason_' . $this->id ),
					'dismiss'   => \wp_create_nonce( 'fs_dismiss_' . $this->id ),
				),
			) );
		}

		/**
		 * The same reasons, groups and order as in the Freemius SDK.
		 */
		private function get_uninstall_reasons() {
			$type   = $this->type;
			$reason = function( $id, $label, $input_type = '', $placeholder = '', $message = '' ) {
				return \compact( 'id', 'label', 'input_type', 'placeholder', 'message' );
			};

			/* translators: %s: "plugin" or "theme". */
			$better = $reason( '2', \sprintf( \__( 'I found a better %s', 'pev-fs-lite' ), $type ), 'textfield', \sprintf( \__( "What's the %s's name?", 'pev-fs-lite' ), $type ) );

			if ( \time() - (int) $this->get_plugin_data( 'activation_timestamp', 0 ) >= 2 * DAY_IN_SECONDS ) {
				$reasons = array(
					/* translators: %s: "plugin" or "theme". */
					$reason( '1', \sprintf( \__( 'I no longer need the %s', 'pev-fs-lite' ), $type ) ),
					$better,
					/* translators: %s: "plugin" or "theme". */
					$reason( '3', \sprintf( \__( 'I only needed the %s for a short period', 'pev-fs-lite' ), $type ) ),
					/* translators: %s: "plugin" or "theme". */
					$reason( '4', \sprintf( \__( 'The %s broke my site', 'pev-fs-lite' ), $type ), '', '', 'support' ),
					/* translators: %s: "plugin" or "theme". */
					$reason( '5', \sprintf( \__( 'The %s suddenly stopped working', 'pev-fs-lite' ), $type ), '', '', 'support' ),
				);
			} elseif ( ! $this->is_connected() && ! $this->is_anonymous() ) {
				$reasons = array(
					/* translators: %s: "plugin" or "theme". */
					$reason( '8', \sprintf( \__( "The %s didn't work", 'pev-fs-lite' ), $type ) ),
					$reason( '9', \__( "I don't like to share my information with you", 'pev-fs-lite' ), '', '', $this->is_pending_activation() ? '' : 'skip' ),
					$better,
				);
			} else {
				$reasons = array(
					$reason( '10', \__( "I couldn't understand how to make it work", 'pev-fs-lite' ), '', '', 'support' ),
					$better,
					/* translators: %s: "plugin" or "theme". */
					$reason( '11', \sprintf( \__( "The %s is great, but I need specific feature that you don't support", 'pev-fs-lite' ), $type ), 'textarea', \__( 'What feature?', 'pev-fs-lite' ) ),
					/* translators: %s: "plugin" or "theme". */
					$reason( '12', \sprintf( \__( 'The %s is not working', 'pev-fs-lite' ), $type ), 'textarea', \__( "Kindly share what didn't work so we can fix it for future users...", 'pev-fs-lite' ) ),
					$reason( '13', \__( "It's not what I was looking for", 'pev-fs-lite' ), 'textarea', \__( "What you've been looking for?", 'pev-fs-lite' ) ),
					/* translators: %s: "plugin" or "theme". */
					$reason( '14', \sprintf( \__( "The %s didn't work as expected", 'pev-fs-lite' ), $type ), 'textarea', \__( 'What did you expect?', 'pev-fs-lite' ) ),
				);
			}

			\shuffle( $reasons );
			$reasons[] = $reason( '15', \__( "It's a temporary deactivation - I'm troubleshooting an issue", 'pev-fs-lite' ) );
			$reasons[] = $reason( '7', \__( 'Other', 'pev-fs-lite' ), 'textfield' );
			return $reasons;
		}

		public function handle_deactivation( $plugin ) {
			if ( ! $this->is_plugin() || $plugin !== $this->plugin_basename ) {
				return;
			}
			$this->update_install_status( array( 'is_active' => false ) );

			// WordPress runs the uninstall action only for plugins with an uninstall hook. Keep the plugin's own, if any.
			if ( ! isset( ( (array) \get_option( 'uninstall_plugins', array() ) )[ $this->plugin_basename ] ) ) {
				\register_uninstall_hook( $this->plugin_file, '__return_null' );
			}
		}

		/**
		 * The plugin is being deleted: report it with the survey's answer.
		 */
		public function handle_uninstall() {
			if ( ! \current_user_can( 'activate_plugins' ) ) {
				return;
			}

			$reason = $this->get_plugin_data( 'uninstall_reason', array() );
			if ( $this->is_tracking_allowed() ) {
				$this->update_install_status( \array_merge( $reason, array( 'is_active' => false, 'is_uninstalled' => true ) ) );
			} elseif ( $reason ) {
				// Without an opt-in, the answer is sent anonymously.
				$this->call_api( "/plugins/{$this->id}/uninstall.json", 'PUT', \array_merge( $reason, array( 'uid' => $this->get_anonymous_id() ) ) );
			}
			$this->delete_plugin_data( 'uninstall_reason' );
		}
	}
}
