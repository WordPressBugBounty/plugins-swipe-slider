<?php
namespace EVSS\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Submenu' ) ) {
	class Submenu {
		public function __construct() {
			add_action( 'admin_menu', [ $this, 'adminMenu' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		}

		function adminMenu() {
			add_submenu_page(
				'tools.php',
				__( 'Swipe Slider - Plugin Envision', 'swipe-slider' ),
				__( 'Swipe Slider', 'swipe-slider' ),
				'manage_options',
				'swipe-slider',
				function() {
					$evssFreemiusInfo = EVSS_HAS_FS && function_exists( 'evss_fs' ) ? [
						'plan'   => [
							'name'  => 'PLAN_NAME' === evss_fs()->get_plan_name() ? 'free' : evss_fs()->get_plan_name(),
							'title' => 'PLAN_TITLE' === evss_fs()->get_plan_title() ? '' : evss_fs()->get_plan_title(),
						],
						'miftah' => is_object( evss_fs()->_get_license() ) ? evss_fs()->_get_license()->secret_key : '',
					] : [];
					?>
					<div id='evssDashboard' data-info='<?php echo esc_attr( wp_json_encode( array_merge( [ 'version' => EVSS_VERSION, 'wpVersion' => get_bloginfo( 'version' ), 'phpVersion' => PHP_VERSION, 'plan' => [ 'name' => 'free' ], 'isFr' => EVSS_IS_FR ], $evssFreemiusInfo ) ) ); ?>'></div>
					<?php
				}
			);
		}

		function adminEnqueueScripts( $path ) {
			if ( strpos( $path, 'swipe-slider' ) !== false ) {
				if ( file_exists( EVSS_DIR_PATH . 'build/admin/dashboard.css' ) ) {
					wp_enqueue_style( 'evss-admin-dashboard', EVSS_DIR_URL . 'build/admin/dashboard.css', [], EVSS_VERSION );
				}

				// "View details" window of the plugins in the dashboard
				if ( current_user_can( 'install_plugins' ) ) {
					add_thickbox();
					wp_enqueue_script( 'plugin-install' );
				}

				$dependencies = [ 'react', 'react-dom', 'wp-i18n', 'wp-data', 'wp-core-data', 'wp-util' ];

				$asset_file = EVSS_DIR_PATH . 'build/admin/dashboard.asset.php';
				if ( file_exists( $asset_file ) ) {
					$asset        = require_once $asset_file;
					$dependencies = array_merge( $asset['dependencies'], [ 'wp-core-data', 'wp-util' ] );
				}

				if ( file_exists( EVSS_DIR_PATH . 'build/admin/dashboard.js' ) ) {
					wp_enqueue_script( 'evss-admin-dashboard', EVSS_DIR_URL . 'build/admin/dashboard.js', $dependencies, EVSS_VERSION, true );
					wp_set_script_translations( 'evss-admin-dashboard', 'swipe-slider', EVSS_DIR_PATH . 'languages' );
					wp_add_inline_script(
						'evss-admin-dashboard',
						'window.evssAdminData = ' . wp_json_encode( [
							'restUrl'  => esc_url_raw( rest_url( 'swipe-slider/v1/' ) ),
							'nonce'    => wp_create_nonce( 'wp_rest' ),
							'settings' => \EVSS\Options::get_settings(),
						] ) . ';',
						'before'
					);
				}
			}
		}
	}
	new Submenu();
}
