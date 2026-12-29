import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import useFetch from '../../Hooks/useFetch';
import useModal from '../../Hooks/useModal';
import Permission, { getPermissions } from '../Common/Permissions';

const getGroups = () => {
	const permissions = getPermissions();

	return [
		{
			id: 'communication',
			title: __('Communication', 'pev-fs-lite'),
			permissions: [permissions.profile],
			prompt: [
				__('Sharing your name and email allows us to keep you in the loop about new features and important updates, warn you about security issues before they become public knowledge, and send you special offers.', 'pev-fs-lite'),
				__('By clicking "Opt Out", %s will no longer be able to view your name and email.', 'pev-fs-lite')
			],
			cancelLabel: __('Stay Connected', 'pev-fs-lite')
		},
		{
			id: 'diagnostic',
			title: __('Diagnostic Info', 'pev-fs-lite'),
			permissions: [permissions.site, permissions.events],
			prompt: [
				__("Sharing diagnostic data helps to provide additional functionality that's relevant to your website, avoid WordPress or PHP version incompatibilities that can break the website, and recognize which languages & regions the plugin should be translated and tailored to.", 'pev-fs-lite'),
				__('By clicking "Opt Out", diagnostic data will no longer be sent to %s.', 'pev-fs-lite')
			],
			cancelLabel: __('Keep Sharing', 'pev-fs-lite')
		}
	];
};

/**
 * The dialog behind the "Opt Out" / "Opt In" link on the Plugins page.
 *
 * @param {Object} props
 * @param {Object} props.data - Data from OptIn::render_opt_out_dialog().
 */
const OptOutDialog = ({ data }) => {
	const { id, name, nonces, ajax_url } = data;
	const [isOpen, setIsOpen] = useState(false);
	const [enabled, setEnabled] = useState(data.groups);
	const [promptId, setPromptId] = useState('');
	const [busyId, setBusyId] = useState('');
	const { request, error, setError } = useFetch(ajax_url);

	useModal(isOpen);

	useEffect(() => {
		const link = document.querySelector(`a[data-fs-opt-out="${id}"]`);
		const open = (e) => {
			e.preventDefault();
			setError(null);
			setPromptId('');
			setIsOpen(true);
		};

		link?.addEventListener('click', open);
		return () => link?.removeEventListener('click', open);
	}, [id, setError]);

	const toggleGroup = async (groupId, isEnabled) => {
		setBusyId(groupId);
		const result = await request(`fs_toggle_permission_${id}`, nonces.toggle, { group: groupId, is_enabled: isEnabled });

		if (!result.success) {
			setBusyId('');
			return;
		}
		// As in the Freemius SDK, only this group changes what else the page shows.
		if ('communication' === groupId) {
			window.location.reload();
			return;
		}

		const groups = { ...enabled, [groupId]: isEnabled };
		setEnabled(groups);
		setBusyId('');
		setPromptId('');

		const link = document.querySelector(`a[data-fs-opt-out="${id}"]`);
		if (link) {
			link.textContent = Object.values(groups).every(Boolean) ? __('Opt Out', 'pev-fs-lite') : __('Opt In', 'pev-fs-lite');
		}
	};

	const clickGroup = (e, groupId) => {
		e.preventDefault();
		if (busyId) return;

		setError(null);
		if (enabled[groupId]) {
			setPromptId(groupId);
		} else {
			toggleGroup(groupId, true);
		}
	};

	const getLinkLabel = (groupId) => {
		if (busyId === groupId) {
			return enabled[groupId] ? __('Opting out', 'pev-fs-lite') + '...' : __('Opting in', 'pev-fs-lite') + '...';
		}
		return enabled[groupId] ? __('Opt Out', 'pev-fs-lite') : __('Opt In', 'pev-fs-lite');
	};

	const groups = getGroups();
	const prompt = groups.find((group) => group.id === promptId);
	const errorNotice = error && <div className="notice notice-error inline opt-out-error-message"><p>{error}</p></div>;

	return (
		<div className={`fs-modal fs-modal-opt-out ${isOpen ? 'active' : ''}`} role="dialog" aria-modal="true" aria-label={__('Opt Out', 'pev-fs-lite')}>
			<div className="fs-modal-dialog">
				<div className="fs-modal-header">
					<h4>{__('Opt Out', 'pev-fs-lite')}</h4>
					<a href="#" className="fs-close" onClick={(e) => { e.preventDefault(); setIsOpen(false); }}>
						<i className="dashicons dashicons-no" title={__('Dismiss', 'pev-fs-lite')}></i>
					</a>
				</div>
				{prompt ? (
					<div className="fs-opt-out-disclaimer">
						<div className="fs-modal-body">
							<div className="fs-modal-panel active">
								{errorNotice}
								{prompt.prompt.map((text) => {
									const [before, after] = text.split('%s');
									return <p key={text}>{before}{undefined !== after && <><strong>{name}</strong>{after}</>}</p>;
								})}
							</div>
						</div>
						<div className="fs-modal-footer">
							<a className="fs-opt-out-button" href="#" onClick={(e) => { e.preventDefault(); if (!busyId) toggleGroup(prompt.id, false); }}>
								{getLinkLabel(prompt.id)}
							</a>{' '}
							<button type="button" className="button button-primary" disabled={!!busyId} onClick={() => setPromptId('')}>{prompt.cancelLabel}</button>
						</div>
					</div>
				) : (
					<div className="fs-opt-out-permissions">
						<div className="fs-modal-body">
							{errorNotice}
							<div className="fs-permissions fs-open">
								{groups.map((group, i) => (
									<div key={group.id}>
										{0 < i && <hr />}
										<div className="fs-permissions-section">
											<div>
												<div className="fs-permissions-section--header">
													<a className="fs-group-opt-out-button" href="#" onClick={(e) => clickGroup(e, group.id)}>{getLinkLabel(group.id)}</a>
													<span className="fs-permissions-section--header-title">{group.title}</span>
												</div>
												<p className="fs-permissions-section--desc"></p>
											</div>
											<ul>
												{group.permissions.map((permission) => <Permission key={permission.icon} {...permission} isDisabled={!enabled[group.id]} />)}
											</ul>
										</div>
									</div>
								))}
							</div>
						</div>
						<div className="fs-modal-footer">
							<button type="button" className="button button-primary button-close" onClick={() => setIsOpen(false)}>{__('Done', 'pev-fs-lite')}</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default OptOutDialog;
