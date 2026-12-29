import { __ } from '@wordpress/i18n';

export const getPermissions = () => ({
	profile: {
		icon: 'admin-users',
		label: __('View Basic Profile Info', 'pev-fs-lite'),
		desc: __("Your WordPress user's: first & last name, and email address", 'pev-fs-lite'),
		tooltip: __('Never miss important updates, get security warnings before they become public knowledge, and receive notifications about special offers and awesome new features.', 'pev-fs-lite')
	},
	site: {
		icon: 'admin-links',
		label: __('View Basic Website Info', 'pev-fs-lite'),
		desc: __('Homepage URL & title, WP & PHP versions, and site language', 'pev-fs-lite'),
		tooltip: __("To provide additional functionality that's relevant to your website, avoid WordPress or PHP version incompatibilities that can break your website, and recognize which languages & regions the plugin should be translated and tailored to.", 'pev-fs-lite')
	},
	events: {
		icon: 'admin-plugins',
		label: __('View Basic Plugin Info', 'pev-fs-lite'),
		desc: __('Current plugin & SDK versions, and if active or uninstalled', 'pev-fs-lite')
	}
});

const Permission = ({ icon, label, desc, tooltip, isDisabled = false }) => (
	<li className={`fs-permission ${isDisabled ? 'fs-disabled' : ''}`}>
		<i className={`dashicons dashicons-${icon}`}></i>
		<div className="fs-permission-description">
			<span className={tooltip ? 'fs-tooltip-trigger' : undefined}>
				{label}
				{tooltip && <i className="dashicons dashicons-editor-help"><span className="fs-tooltip" style={{ width: '200px' }}>{tooltip}</span></i>}
			</span>
			<p>{desc}</p>
		</div>
	</li>
);

export default Permission;
