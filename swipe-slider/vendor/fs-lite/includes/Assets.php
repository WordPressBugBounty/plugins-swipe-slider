<?php
namespace PEVFSLite;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! trait_exists( __NAMESPACE__ . '\\Assets' ) ) {
	trait Assets {
		public function init_assets() {
			\add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_assets' ) );
		}

		public function enqueue_assets( $hook ) {
			$assets_path = $this->plugin_path . '/build/index.asset.php';
			if ( ( 'plugins.php' !== $hook && ! $this->is_opt_in_page() ) || ! \file_exists( $assets_path ) ) {
				return;
			}

			$assets = require $assets_path;

			\wp_enqueue_style( 'fs-lite-style', $this->plugin_url . '/build/index.css', array( 'dashicons' ), $assets['version'] );
			\wp_enqueue_script( 'fs-lite-script', $this->plugin_url . '/build/index.js', $assets['dependencies'], $assets['version'], true );
		}
	}
}
