<?php
/**
 * Plugin options and uninstall cleanup.
 *
 * @package Swipe_Slider
 */

namespace EVSS;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Options {

	const OPTION_NAME    = 'evssOptions';
	const IMAGE_META_KEY = '_pev_templates_img';

	/**
	 * Retrieve all stored plugin options.
	 *
	 * @return array
	 */
	public static function get_all() {
		$options = get_option( self::OPTION_NAME, [] );
		return is_array( $options ) ? $options : [];
	}

	/**
	 * Retrieve a single option value by key.
	 *
	 * @param string $key     Option key.
	 * @param mixed  $default Default value when key is absent.
	 * @return mixed
	 */
	public static function get( $key, $default = null ) {
		$options = self::get_all();
		return array_key_exists( $key, $options ) ? $options[ $key ] : $default;
	}

	/**
	 * Update a single option key inside the plugin options array.
	 *
	 * @param string $key   Option key.
	 * @param mixed  $value Option value.
	 * @return array
	 */
	public static function update( $key, $value ) {
		$options         = self::get_all();
		$options[ $key ] = $value;
		update_option( self::OPTION_NAME, $options );
		return $options;
	}

	/**
	 * Return sanitized settings for the REST endpoint.
	 *
	 * @return array
	 */
	public static function get_settings() {
		return [
			'libraryConnected'  => (bool) self::get( 'libraryConnected', false ),
			'deleteOnUninstall' => (bool) self::get( 'deleteOnUninstall', false ),
		];
	}

	/**
	 * Persist sanitized settings from the REST endpoint.
	 *
	 * @param array $raw Raw settings payload.
	 * @return array
	 */
	public static function save_settings( array $raw ) {
		$settings = [
			'libraryConnected'  => ! empty( $raw['libraryConnected'] ),
			'deleteOnUninstall' => ! empty( $raw['deleteOnUninstall'] ),
		];

		$options                      = self::get_all();
		$options['libraryConnected']  = $settings['libraryConnected'];
		$options['deleteOnUninstall'] = $settings['deleteOnUninstall'];
		update_option( self::OPTION_NAME, $options );

		return $settings;
	}

	/**
	 * Clean up plugin data on uninstall when opted in.
	 */
	public static function on_uninstall() {
		if ( ! current_user_can( 'activate_plugins' ) ) {
			return;
		}

		if ( ! self::get( 'deleteOnUninstall', false ) ) {
			return;
		}

		delete_post_meta_by_key( self::IMAGE_META_KEY );
		delete_option( self::OPTION_NAME );
	}
}
