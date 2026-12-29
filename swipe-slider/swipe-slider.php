<?php

/*
 * Plugin Name:			Swipe Slider
 * Plugin URI:			https://pluginenvision.com/plugins/swipe-slider
 * Description:			Make dynamic slider with solid, gradient, or image background.
 * Version:				0.25
 * Requires at least:	6.6
 * Requires PHP:		7.4
 * Author:				Plugin Envision
 * Author URI:			https://pluginenvision.com
 * License:				GPLv3 or later
 * License URI:			https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:			swipe-slider
 * Domain Path:			/languages
 */
if ( !defined( 'ABSPATH' ) ) {
    exit;
}
if ( function_exists( 'evss_fs' ) ) {
    evss_fs()->set_basename( false, __FILE__ );
} else {
    define( 'EVSS_VERSION', ( defined( 'WP_DEBUG' ) && WP_DEBUG ? time() : '0.25' ) );
    define( 'EVSS_DIR_URL', plugin_dir_url( __FILE__ ) );
    define( 'EVSS_DIR_PATH', plugin_dir_path( __FILE__ ) );
    define( 'EVSS_HAS_FS', file_exists( EVSS_DIR_PATH . 'vendor/freemius/start.php' ) );
    define( 'EVSS_IS_FR', !EVSS_HAS_FS );
    if ( EVSS_HAS_FS ) {
        require_once EVSS_DIR_PATH . 'includes/fs-config.php';
    } else {
        require_once EVSS_DIR_PATH . 'includes/fs-lite-config.php';
    }
    function evssWusul() {
        if ( EVSS_HAS_FS && function_exists( 'evss_fs' ) && method_exists( evss_fs(), 'is__premium_only' ) ) {
        }
        return false;
    }

    include_once 'includes/Admin/Submenu.php';
    require_once 'includes/class-options.php';
    require_once 'includes/DesignLibrary/DesignLibrary.php';
    if ( !class_exists( 'EVSSPlugin' ) ) {
        class EVSSPlugin {
            public function __construct() {
                add_action( 'init', [$this, 'onInit'] );
                add_filter(
                    'block_type_metadata_settings',
                    [$this, 'setDefaultSlideImages'],
                    10,
                    2
                );
                add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), [$this, 'pluginActionLinks'] );
                add_action( 'enqueue_block_editor_assets', [$this, 'enqueueBlockEditorAssets'] );
                add_action( 'rest_api_init', [$this, 'registerRestRoutes'] );
                if ( EVSS_HAS_FS && function_exists( 'evss_fs' ) ) {
                    evss_fs()->add_action( 'after_uninstall', ['\\EVSS\\Options', 'on_uninstall'] );
                } else {
                    register_uninstall_hook( __FILE__, ['\\EVSS\\Options', 'on_uninstall'] );
                }
            }

            public function registerRestRoutes() {
                register_rest_route( 'swipe-slider/v1', '/settings', [[
                    'methods'             => 'GET',
                    'callback'            => ['\\EVSS\\Options', 'get_settings'],
                    'permission_callback' => function () {
                        return current_user_can( 'manage_options' );
                    },
                ], [
                    'methods'             => 'POST',
                    'callback'            => [$this, 'saveSettings'],
                    'permission_callback' => function () {
                        return current_user_can( 'manage_options' );
                    },
                ]] );
            }

            public function saveSettings( $request ) {
                $params = $request->get_json_params();
                $payload = ( is_array( $params ) ? $params : $request->get_params() );
                $settings = \EVSS\Options::save_settings( ( is_array( $payload ) ? $payload : [] ) );
                return rest_ensure_response( [
                    'success'  => true,
                    'settings' => $settings,
                ] );
            }

            // The default slides in block.json use {slidesUrl}, because the plugin URL is different on every site.
            public function setDefaultSlideImages( $settings, $metadata ) {
                if ( 'evb/slider' !== ($metadata['name'] ?? '') || empty( $settings['attributes']['slides']['default'] ) ) {
                    return $settings;
                }
                foreach ( $settings['attributes']['slides']['default'] as $index => $slide ) {
                    $settings['attributes']['slides']['default'][$index]['background'] = str_replace( '{slidesUrl}', esc_url_raw( EVSS_DIR_URL . 'src/assets/slides' ), $slide['background'] );
                }
                return $settings;
            }

            function onInit() {
                register_block_type( __DIR__ . '/build' );
            }

            function pluginActionLinks( $links ) {
                $dashboard_link = '<a href="' . esc_url( admin_url( 'tools.php?page=swipe-slider' ) ) . '">' . esc_html__( 'Dashboard', 'swipe-slider' ) . '</a>';
                array_unshift( $links, $dashboard_link );
                if ( !evssWusul() ) {
                    $links[] = '<a href="' . esc_url( admin_url( 'tools.php?page=swipe-slider#/pricing' ) ) . '" style="font-weight: bold; color: #1d0bbd;">' . esc_html__( 'Get Pro', 'swipe-slider' ) . '</a>';
                }
                return $links;
            }

            function enqueueBlockEditorAssets() {
                $library_connected = class_exists( '\\EVSS\\DesignLibrary\\DesignLibrary' ) && \EVSS\DesignLibrary\DesignLibrary::isConnected();
                $inline = "const evssIsFr = " . wp_json_encode( EVSS_IS_FR ) . "; const evssWusul = " . wp_json_encode( evssWusul() ) . "; const evssPricingUrl = '" . esc_url_raw( admin_url( 'tools.php?page=swipe-slider#/pricing' ) ) . "'; const evssLibraryConnected = " . wp_json_encode( $library_connected ) . "; const evssCanConnectLibrary = " . wp_json_encode( current_user_can( 'manage_options' ) ) . ";";
                wp_add_inline_script( 'evb-slider-editor-script', $inline, 'before' );
                wp_set_script_translations( 'evb-slider-editor-script', 'swipe-slider', EVSS_DIR_PATH . 'languages' );
            }

        }

        new EVSSPlugin();
    }
}