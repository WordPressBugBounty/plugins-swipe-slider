import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import useFetch from '../../Hooks/useFetch';
import Permission, { getPermissions } from '../Common/Permissions';

/**
 * The opt-in form, shown in place of the plugin's page until the user decides.
 *
 * @param {Object} props
 * @param {Object} props.data - Data from OptIn::render_opt_in_page().
 */
const OptInForm = ({ data }) => {
	const { id, slug, name, version, icon, first_name, pending_email, is_update, nonces, ajax_url } = data;
	const [isPermissionsOpen, setIsPermissionsOpen] = useState(false);
	const [isLeaving, setIsLeaving] = useState(false);
	const { request, isLoading, error } = useFetch(ajax_url);
	const isBusy = isLoading || isLeaving;

	const submit = async (e, action) => {
		e.preventDefault();
		if (isBusy) return;

		const result = await request(`fs_${action}_${id}`, nonces[action]);

		if (result.success) {
			setIsLeaving(true);
			window.location.href = result.data.redirect;
		}
	};

	const [beforeName, afterName] = __('This will allow %s to', 'pev-fs-lite').split('%s');
	const permissions = getPermissions();
	const termsUrl = `https://freemius.com/product/opt-in/${id}/${slug}/`;

	return (
		<div id="pev_fs_connect" className={`wrap ${pending_email ? 'fs-anonymous-disabled' : ''}`}>
			<div className="fs-header">
				<div className="fs-plugin-icon">
					<img
						src={icon || `https://ps.w.org/${slug}/assets/icon-256x256.png`}
						width="50"
						height="50"
						alt=""
					/>
				</div>
			</div>
			<div className="fs-box-container">
				<div className="fs-content">
					{error && <div className="fs-error" role="alert">{error}</div>}
					{pending_email
						? <PendingMessage firstName={first_name} name={name} email={pending_email} />
						: <OptInMessage name={name} version={version} isUpdate={is_update} />}
				</div>
				<div className="fs-actions">
					{!pending_email && (
						<a href="#" role="button" className="button button-secondary" onClick={(e) => submit(e, 'dismiss')} disabled={isBusy}>
							{__('Skip', 'pev-fs-lite')}
						</a>
					)}
					<button type="button" className="button button-primary" onClick={(e) => submit(e, 'connect')} disabled={isBusy}>
						{pending_email ? __('Re-send activation email', 'pev-fs-lite') : __('Allow & Continue', 'pev-fs-lite')}
					</button>
				</div>
				<div className={`fs-permissions ${isPermissionsOpen ? 'fs-open' : ''}`}>
					<a
						className="fs-trigger wp-core-ui"
						href="#"
						role="button"
						aria-expanded={isPermissionsOpen}
						style={{ color: 'inherit' }}
						onClick={(e) => { e.preventDefault(); setIsPermissionsOpen(!isPermissionsOpen); }}
					>
						{beforeName}<span className="button-link" style={{ color: 'inherit', whiteSpace: 'nowrap' }}>{name}</span>{afterName}<b className="fs-arrow"></b>
					</a>
					<ul>
						<Permission {...permissions.profile} />
						<Permission {...permissions.site} />
						<Permission {...permissions.events} />
					</ul>
				</div>
			</div>
			<div className="fs-terms">
				<a href={termsUrl} target="_blank" rel="noopener noreferrer">Powered by Freemius</a>
				{' '}&nbsp;&nbsp;-&nbsp;&nbsp;{' '}
				<a href="https://freemius.com/privacy/" target="_blank" rel="noopener noreferrer">{__('Privacy Policy', 'pev-fs-lite')}</a>
				{' '}&nbsp;&nbsp;-&nbsp;&nbsp;{' '}
				<a href={termsUrl} target="_blank" rel="noopener noreferrer">{__('Terms of Service', 'pev-fs-lite')}</a>
			</div>
		</div>
	);
};

const OptInMessage = ({ name, version, isUpdate }) => {
	if (!isUpdate) {
		return (
			<>
				<h2 style={{ textAlign: 'center' }}>{__('Never miss an important update', 'pev-fs-lite')}</h2>
				<p>{__('Opt in to get email notifications for security & feature updates, educational content, and occasional offers, and to share some basic WordPress environment info. This will help us make the plugin more compatible with your site and better at doing what you need it to.', 'pev-fs-lite')}</p>
			</>
		);
	}

	const [beforeName, afterName] = __("If you skip this, that's okay! %s will still work just fine.", 'pev-fs-lite').split('%s');

	return (
		<>
			{/* translators: 1: plugin name, 2: version. */}
			<h2>{sprintf(__('Thank you for updating to %1$s v%2$s!', 'pev-fs-lite'), name, version)}</h2>
			<p>
				{__('We have introduced this opt-in so you never miss an important update and help us make the plugin more compatible with your site and better at doing what you need it to.', 'pev-fs-lite')}
				<br /><br />
				{`${__('Opt in to get email notifications for security & feature updates, educational content, and occasional offers, and to share some basic WordPress environment info.', 'pev-fs-lite')} ${beforeName}`}
				<b>{name}</b>{afterName}
			</p>
		</>
	);
};

const PendingMessage = ({ firstName, name, email }) => {
	// Split on the placeholders to make the name and email bold without parsing HTML.
	const parts = __('You should receive a confirmation email for %1$s to your mailbox at %2$s. Please make sure you click the button in that email to complete the opt-in.', 'pev-fs-lite').split(/(%1\$s|%2\$s)/);
	const values = { '%1$s': name, '%2$s': email };

	return (
		<p>
			{/* translators: %s: the user's first name. */}
			{sprintf(__('Thanks %s!', 'pev-fs-lite'), firstName)}
			<br />
			{parts.map((part, i) => values[part] ? <b key={i}>{values[part]}</b> : part)}
		</p>
	);
};

export default OptInForm;
