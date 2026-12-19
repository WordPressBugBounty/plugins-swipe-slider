import { useState } from 'react';
import { __ } from '@wordpress/i18n';

const Settings = () => {
	const initialSettings = window.evssAdminData?.settings || {};
	const [libraryConnected, setLibraryConnected] = useState(Boolean(initialSettings.libraryConnected));
	const [deleteOnUninstall, setDeleteOnUninstall] = useState(Boolean(initialSettings.deleteOnUninstall));
	const [savedSettings, setSavedSettings] = useState({
		libraryConnected: Boolean(initialSettings.libraryConnected),
		deleteOnUninstall: Boolean(initialSettings.deleteOnUninstall)
	});
	const [isSaving, setIsSaving] = useState(false);
	const [feedback, setFeedback] = useState(null);

	const isDirty = libraryConnected !== savedSettings.libraryConnected || deleteOnUninstall !== savedSettings.deleteOnUninstall;

	const onLibraryToggle = (e) => {
		setLibraryConnected(e.target.checked);
		setFeedback(null);
	};

	const onUninstallToggle = (e) => {
		setDeleteOnUninstall(e.target.checked);
		setFeedback(null);
	};

	const onSave = async () => {
		if (isSaving) return;
		const restUrl = window.evssAdminData?.restUrl;
		const nonce = window.evssAdminData?.nonce;
		if (!restUrl) return;

		setIsSaving(true);
		setFeedback(null);

		try {
			const res = await fetch(`${restUrl}settings`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					...(nonce ? { 'X-WP-Nonce': nonce } : {}),
				},
				body: JSON.stringify({ libraryConnected, deleteOnUninstall }),
			});
			const data = await res.json();

			if (res.ok && data?.success) {
				const nextSettings = {
					libraryConnected: Boolean(data.settings?.libraryConnected),
					deleteOnUninstall: Boolean(data.settings?.deleteOnUninstall)
				};
				setLibraryConnected(nextSettings.libraryConnected);
				setDeleteOnUninstall(nextSettings.deleteOnUninstall);
				setSavedSettings(nextSettings);
				window.evssAdminData = {
					...(window.evssAdminData || {}),
					settings: data.settings,
				};
				setFeedback({
					type: 'success',
					text: __('Settings saved.', 'swipe-slider'),
				});
			} else {
				setFeedback({
					type: 'error',
					text: __('Failed to save settings.', 'swipe-slider'),
				});
			}
		} catch {
			setFeedback({
				type: 'error',
				text: __('Failed to save settings.', 'swipe-slider'),
			});
		} finally {
			setIsSaving(false);
		}
	};

	return <div className='evssSettingsPage'>
		<div className='pevDashboardHeading evssSettingsHeading'>
			<h2>{__('Plugin Settings', 'swipe-slider')}</h2>
			<p>{__('Manage Design Library connection and uninstall cleanup preferences.', 'swipe-slider')}</p>
		</div>

		<div className='pevDashboardCard evssSettingsCard'>
			<div className='evssSettingHeader'>
				<div>
					<h3>{__('Design Library', 'swipe-slider')}</h3>
					<p>{__('Control whether Swipe Slider can connect to demo.pluginenvision.com to load presets, patterns, and demos in the block editor.', 'swipe-slider')}</p>
				</div>
			</div>

			<label className='evssSettingRow' htmlFor='evssLibraryConnected'>
				<div className='evssSettingText'>
					<span className='evssSettingLabel'>
						{__('Connect to Design Library', 'swipe-slider')}
					</span>
					<span className='evssSettingDesc'>
						{__('Allow fetching template categories and listings from demo.pluginenvision.com when using Import Preset/Pattern/Demo.', 'swipe-slider')}
					</span>
				</div>

				<span className='evssSwitch'>
					<input
						id='evssLibraryConnected'
						type='checkbox'
						role='switch'
						checked={libraryConnected}
						onChange={onLibraryToggle}
					/>
					<span className='evssSwitchTrack' aria-hidden='true' />
				</span>
			</label>

			<div className='evssSettingHeader evssSettingSection'>
				<div>
					<h3>{__('Uninstall Data Cleanup', 'swipe-slider')}</h3>
					<p>{__('Control what happens to your stored plugin options and imported template image metadata when Swipe Slider is deleted from WordPress.', 'swipe-slider')}</p>
				</div>
			</div>

			<label className='evssSettingRow' htmlFor='evssDeleteOnUninstall'>
				<div className='evssSettingText'>
					<span className='evssSettingLabel'>
						{__('Delete All Plugin Data on Uninstall', 'swipe-slider')}
					</span>
					<span className='evssSettingDesc'>
						{__('When enabled, uninstalling this plugin permanently deletes evssOptions and imported template image metadata from your WordPress database.', 'swipe-slider')}
					</span>
				</div>

				<span className='evssSwitch'>
					<input
						id='evssDeleteOnUninstall'
						type='checkbox'
						role='switch'
						checked={deleteOnUninstall}
						onChange={onUninstallToggle}
					/>
					<span className='evssSwitchTrack' aria-hidden='true' />
				</span>
			</label>

			<div className={`evssWarningBox ${deleteOnUninstall ? 'isDanger' : 'isInfo'}`} role='alert'>
				<svg className='evssWarningIcon' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
					<path
						d='M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z'
						stroke='currentColor'
						strokeWidth='2'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>
				</svg>
				<div className='evssWarningContent'>
					<strong>
						{deleteOnUninstall
							? __('Warning: Permanent Data Deletion Enabled', 'swipe-slider')
							: __('Data Preservation Notice', 'swipe-slider')}
					</strong>
					<p>
						{deleteOnUninstall
							? __('Deleting this plugin from Plugins → Installed Plugins will permanently erase evssOptions and _pev_templates_img post metadata from your database. This action cannot be undone.', 'swipe-slider')
							: __('While disabled, evssOptions stay safely in your database if you deactivate or uninstall the plugin, preserving your preferences when reinstalling.', 'swipe-slider')}
					</p>
				</div>
			</div>

			<div className='evssSettingsFooter'>
				<button
					type='button'
					className='pevBtn primaryVariant fillStyle evssSettingsSaveBtn'
					disabled={!isDirty || isSaving}
					onClick={onSave}
				>
					{isSaving ? __('Saving...', 'swipe-slider') : __('Save Settings', 'swipe-slider')}
				</button>

				{feedback && <span className={`evssSettingsFeedback ${feedback.type}`}>
					{feedback.text}
				</span>}
			</div>
		</div>
	</div>;
};

export default Settings;
