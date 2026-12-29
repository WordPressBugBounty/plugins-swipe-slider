import { __ } from '@wordpress/i18n';
import { Settings as AdminSettings } from '@pev-tools/Admin';

const Settings = () => {
	const groups = [
		{
			title: __('Design Library', 'swipe-slider'),
			description: __('Ready-made presets, patterns and demos for the block editor.', 'swipe-slider'),
			fields: [
				{
					name: 'libraryConnected',
					label: __('Connect to the Design Library', 'swipe-slider'),
					help: __('Lets the editor load designs from demo.pluginenvision.com when you use Import Preset / Pattern / Demo.', 'swipe-slider'),
					notes: {
						on: __('The editor can load designs from demo.pluginenvision.com.', 'swipe-slider'),
						off: __('The editor does not load anything from demo.pluginenvision.com.', 'swipe-slider')
					}
				}
			]
		},
		{
			title: __('Your data', 'swipe-slider'),
			description: __('What happens to your saved data if you delete the plugin. Your posts and pages are never deleted.', 'swipe-slider'),
			fields: [
				{
					name: 'deleteOnUninstall',
					label: __('Delete saved data with the plugin', 'swipe-slider'),
					help: __('Applies only when you delete Swipe Slider from the Plugins page. Deactivating it never deletes anything.', 'swipe-slider'),
					notes: {
						on: __('Deleting the plugin will erase this data for good. You will lose your saved settings and the records of imported images. The images stay in your Media Library. You can’t undo it.', 'swipe-slider'),
						off: __('Your saved settings and the records of imported images stay in the database, ready if you install Swipe Slider again.', 'swipe-slider')
					},
					isDanger: true
				}
			]
		}
	];

	return <AdminSettings
		title={__('Settings', 'swipe-slider')}
		description={__('Choose what Swipe Slider does on this site.', 'swipe-slider')}
		groups={groups}
		settings={window.evssAdminData?.settings}
		restPath='/swipe-slider/v1/settings'
		onSaved={settings => {
			window.evssAdminData = { ...window.evssAdminData, settings };
		}}
		texts={{
			save: __('Save settings', 'swipe-slider'),
			saving: __('Saving…', 'swipe-slider'),
			saved: __('Settings saved.', 'swipe-slider'),
			failed: __('The settings were not saved. Try again.', 'swipe-slider'),
			unsaved: __('You have unsaved changes.', 'swipe-slider'),
			discard: __('Discard', 'swipe-slider'),
			on: __('On', 'swipe-slider'),
			off: __('Off', 'swipe-slider')
		}}
	/>;
};
export default Settings;
