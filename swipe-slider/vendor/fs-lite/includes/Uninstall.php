<?php
namespace PEVFSLite;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! trait_exists( __NAMESPACE__ . '\\Uninstall' ) ) {
	trait Uninstall {
		public function init_uninstall() {
			\add_action( 'wp_ajax_fs_uninstall_reason_' . $this->id, array( $this, 'ajax_uninstall_reason' ) );
			\add_action( 'admin_footer', array( $this, 'render_deactivation_modal' ) );
			\add_action( 'deactivated_plugin', array( $this, 'handle_deactivation' ) );
			
			if ( $this->is_plugin() ) {
				\add_filter( 'plugin_action_links_' . $this->plugin_basename, array( $this, 'filter_action_links' ), 50 );
			}
		}

		public function ajax_uninstall_reason() {
			\check_ajax_referer( 'fs_uninstall_reason_' . $this->id, 'security' );
			
			if ( ! \current_user_can( 'manage_options' ) ) {
				\wp_send_json_error( 'Permission denied.' );
			}

			$reason_id		= isset( $_POST['reason_id'] ) ? \sanitize_text_field( $_POST['reason_id'] ) : '';
			$reason_info	= isset( $_POST['details'] ) ? \sanitize_textarea_field( $_POST['details'] ) : '';
			$is_anonymous	= isset( $_POST['is_anonymous'] ) && '1' === \sanitize_text_field( $_POST['is_anonymous'] );

			if ( ! \ctype_digit( $reason_id ) ) {
				\wp_send_json_error( 'Invalid feedback reason.' );
			}

			if ( ! empty( $reason_info ) ) {
				$reason_info = \substr( $reason_info, 0, 128 );
			}

			$params = array(
				'reason_id'   => $reason_id,
				'reason_info' => $reason_info,
			);

			$install_id = ( $this->is_connected() && ! $is_anonymous ) ? $this->get_install_id() : null;
			$is_pending = ( $install_id && \strpos( $install_id, 'pending_' ) === 0 );

			if ( $install_id && ! $is_pending ) {
				// Registered Freemius installs receive the reason with their uninstall status.
				$params['is_active']      = false;
				$params['is_uninstalled'] = true;
				$response = $this->call_api( "/plugins/{$this->id}/installs/{$install_id}.json", 'PUT', $params );
			} else {
				// Unregistered installs can only send an anonymous reason, as in the Freemius SDK.
				$params['uid'] = $this->get_anonymous_id();
				$response = $this->call_api( "/plugins/{$this->id}/uninstall.json", 'PUT', $params );
			}

			if ( \is_wp_error( $response ) ) {
				\wp_send_json_error( $response->get_error_message() );
			}

			\wp_send_json_success();
		}

		public function render_deactivation_modal() {
			if ( ! \current_user_can( 'manage_options' ) ) {
				return;
			}
			
			$screen = \get_current_screen();
			if ( ! $screen || 'plugins' !== $screen->base ) {
				return;
			}

			$reasons = array(
				array(
					'id'				=> '2',
					'label'				=> \__( 'I found a better plugin', 'pev-fs-lite' ),
					'input_type'		=> 'textfield',
					'input_placeholder'	=> \__( "What's the plugin's name?", 'pev-fs-lite' ),
				),
				array(
					'id'				=> '10',
					'label'				=> \__( "I couldn't understand how to make it work", 'pev-fs-lite' ),
					'input_type'		=> '',
					'input_placeholder'	=> '',
					'internal_message'	=> 'support',
				),
				array(
					'id'				=> '13',
					'label'				=> \__( "It's not what I was looking for", 'pev-fs-lite' ),
					'input_type'		=> 'textarea',
					'input_placeholder'	=> \__( "What you've been looking for?", 'pev-fs-lite' ),
				),
				array(
					'id'				=> '12',
					'label'				=> \sprintf( \__( 'The %s is not working', 'pev-fs-lite' ), $this->type ),
					'input_type'		=> 'textarea',
					'input_placeholder'	=> \__( "Kindly share what didn't work so we can fix it for future users...", 'pev-fs-lite' ),
				),
				array(
					'id'				=> '14',
					'label'				=> \sprintf( \__( "The %s didn't work as expected", 'pev-fs-lite' ), $this->type ),
					'input_type'		=> 'textarea',
					'input_placeholder'	=> \__( 'What did you expect?', 'pev-fs-lite' ),
				),
				array(
					'id'				=> '11',
					'label'				=> \sprintf( \__( "The %s is great, but I need specific feature that you don't support", 'pev-fs-lite' ), $this->type ),
					'input_type'		=> 'textarea',
					'input_placeholder'	=> \__( 'What feature?', 'pev-fs-lite' ),
				),
				array(
					'id'				=> '15',
					'label'				=> \__( "It's a temporary deactivation - I'm troubleshooting an issue", 'pev-fs-lite' ),
					'input_type'		=> '',
					'input_placeholder'	=> '',
				),
				array(
					'id'				=> '7',
					'label'				=> \__( 'Other', 'pev-fs-lite' ),
					'input_type'		=> 'textfield',
					'input_placeholder'	=> \__( 'Kindly tell us the reason so we can improve.', 'pev-fs-lite' ),
				),
			);

			$data = array(
				'id'			=> $this->id,
				'slug'			=> $this->slug,
				'name'			=> $this->name,
				'type'			=> $this->type,
				'is_connected' => $this->is_connected(),
				'ajax_url'		=> \admin_url( 'admin-ajax.php' ),
				'nonces'		=> array( 
					'uninstall'	=> \wp_create_nonce( 'fs_uninstall_reason_' . $this->id ) 
				),
				'reasons'		=> $reasons,
				'contact_url'	=> 'https://pluginenvision.com/support/',
			);
			?>
			<div id="pev-fs-lite-uninstall-root-<?php echo \esc_attr( $this->id ); ?>" class="pev-fs-lite-uninstall-root" data-info="<?php echo \esc_attr( \wp_json_encode( $data ) ) ?>"></div>
			<?php
		}

		public function handle_deactivation( $plugin ) {
			if ( $plugin === $this->plugin_basename || ( $this->is_theme() && \false !== \strpos( $plugin, $this->slug ) ) ) {
				if ( $this->is_connected() ) {
					$install_id = $this->get_install_id();
					if ( $install_id ) {
						$this->call_api( "/plugins/{$this->id}/installs/{$install_id}.json", 'PUT', array( 'is_active' => false ) );
					}
				}
			}
		}

		public function filter_action_links( $links ) {
			$links['fs_module_marker'] = \sprintf(
				'<span class="fs-module-id" data-module-id="%s" style="display:none"></span>',
				\esc_attr( $this->id )
			);
			return $links;
		}
	}
}
