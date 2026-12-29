import { useEffect, useState } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';
import useFetch from '../../Hooks/useFetch';
import useModal from '../../Hooks/useModal';

const REASON_OTHER = '7';
const REASON_TEMPORARY = '15';
const HOUR = 3600;
const DAY = 24 * HOUR;

/**
 * The "Quick Feedback" survey, shown when the user deactivates the plugin.
 *
 * @param {Object} props
 * @param {Object} props.data - Data from Uninstall::render_deactivation_survey().
 */
const UninstallSurvey = ({ data }) => {
	const { id, reasons, contact_url, nonces, ajax_url } = data;
	const [deactivateUrl, setDeactivateUrl] = useState('');
	const [reasonId, setReasonId] = useState('');
	const [details, setDetails] = useState('');
	const [isMissingDetails, setIsMissingDetails] = useState(false);
	const [isSnoozed, setIsSnoozed] = useState(false);
	const [snoozePeriod, setSnoozePeriod] = useState(HOUR);
	const [isProcessing, setIsProcessing] = useState(false);
	const { request } = useFetch(ajax_url);
	const isOpen = !!deactivateUrl;

	useModal(isOpen);

	useEffect(() => {
		const link = document.querySelector(`.fs-module-id[data-module-id="${id}"]`)?.parentElement.querySelector('a');
		const open = (e) => {
			e.preventDefault();
			setReasonId('');
			setDetails('');
			setIsSnoozed(false);
			setDeactivateUrl(link.href);
		};

		link?.addEventListener('click', open);
		return () => link?.removeEventListener('click', open);
	}, [id]);

	const reason = reasons.find((item) => item.id === reasonId);
	const isTemporary = REASON_TEMPORARY === reasonId;
	const hasDetails = !!details.trim();
	const isAnswered = !!reason && !(REASON_OTHER === reasonId && !hasDetails);
	const isPrimary = !!reason && (!reason.input_type || hasDetails);

	const getButtonLabel = () => {
		const deactivate = __('Deactivate', 'pev-fs-lite');

		if (isProcessing) return __('Processing', 'pev-fs-lite') + '...';
		/* translators: %s: "Deactivate". */
		if (!reason) return sprintf(__('Skip & %s', 'pev-fs-lite'), deactivate);
		/* translators: %s: "Deactivate". */
		if (isTemporary) return isSnoozed ? sprintf(__('Snooze & %s', 'pev-fs-lite'), deactivate) : deactivate;
		/* translators: %s: "Deactivate". */
		return isAnswered ? sprintf(__('Submit & %s', 'pev-fs-lite'), deactivate) : deactivate;
	};

	const close = () => {
		if (!isProcessing) setDeactivateUrl('');
	};

	const deactivate = async () => {
		setIsProcessing(true);
		if (isAnswered) {
			await request(`fs_uninstall_reason_${id}`, nonces.uninstall, {
				reason_id: reasonId,
				reason_info: details.trim(),
				snooze_period: isTemporary && isSnoozed ? snoozePeriod : 0
			});
		}
		// Deactivate even if the answer could not be saved.
		window.location.href = deactivateUrl;
	};

	const useAnonymously = async (e) => {
		e.preventDefault();
		const result = await request(`fs_dismiss_${id}`, nonces.dismiss);
		if (result.success) window.location.href = result.data.redirect;
	};

	const messages = {
		support: () => (
			<>
				{__('Sorry for the inconvenience and we are here to help if you give us a chance.', 'pev-fs-lite')}{' '}
				<a href={contact_url} target="_blank" rel="noopener noreferrer" className="button button-small button-primary">{__('Contact Support', 'pev-fs-lite')}</a>
			</>
		),
		skip: () => {
			const [before, after] = __("You might have missed it, but you don't have to share any data and can just %s the opt-in.", 'pev-fs-lite').split('%s');
			return (
				<>
					{before}<a href="#" onClick={useAnonymously}>{__('skip', 'pev-fs-lite')}</a>{after}{' '}
					<a href="#" onClick={useAnonymously} className="button button-small button-secondary">{__('Click here to use the plugin anonymously', 'pev-fs-lite')}</a>
				</>
			);
		}
	};

	const inputProps = {
		maxLength: 128,
		placeholder: reason?.placeholder,
		value: details,
		autoFocus: true,
		onChange: (e) => { setDetails(e.target.value); setIsMissingDetails(false); }
	};

	return (
		<div
			className={`fs-modal fs-modal-deactivation-feedback ${isOpen ? 'active' : ''}`}
			role="dialog"
			aria-modal="true"
			aria-label={__('Quick Feedback', 'pev-fs-lite')}
			onClick={(e) => { if (e.target === e.currentTarget) close(); }}
		>
			{isOpen && (
				<div className="fs-modal-dialog">
					<div className="fs-modal-header"><h4>{__('Quick Feedback', 'pev-fs-lite')}</h4></div>
					<div className="fs-modal-body">
						<div className="fs-modal-panel active">
							<h3><strong>{__('If you have a moment, please let us know why you are deactivating', 'pev-fs-lite')}:</strong></h3>
							<ul className="reasons-list">
								{reasons.map((item) => (
									<li key={item.id} className="reason">
										<label>
											<span>
												<input
													type="radio"
													name={`selected-reason-${id}`}
													value={item.id}
													checked={reasonId === item.id}
													onChange={() => { setReasonId(item.id); setDetails(''); setIsMissingDetails(false); }}
												/>
											</span>{' '}
											<span>{item.label}</span>
										</label>
										{reasonId === item.id && item.message && <div className="internal-message">{messages[item.message]()}</div>}
										{reasonId === item.id && item.input_type && (
											<div className="reason-input">
												{REASON_OTHER === item.id && (
													<span className={`message ${isMissingDetails ? 'error-message' : ''}`}>{__('Kindly tell us the reason so we can improve.', 'pev-fs-lite')}</span>
												)}
												{'textfield' === item.input_type
													? <input type="text" {...inputProps} onBlur={() => setIsMissingDetails(!hasDetails)} />
													: <textarea rows="5" {...inputProps} />}
											</div>
										)}
									</li>
								))}
							</ul>
						</div>
					</div>
					<div className="fs-modal-footer">
						{isTemporary && (
							<label className="feedback-from-snooze-label">
								<input type="checkbox" checked={isSnoozed} onChange={(e) => setIsSnoozed(e.target.checked)} />{' '}
								{isSnoozed ? (
									<span>
										{__('Snooze this panel for', 'pev-fs-lite')}{' '}
										<select value={snoozePeriod} onChange={(e) => setSnoozePeriod(Number(e.target.value))}>
											{/* translators: %d: number of hours. */}
											{[1, 24].map((n) => <option key={n} value={n * HOUR}>{sprintf(_n('%d hour', '%d hours', n, 'pev-fs-lite'), n)}</option>)}
											{/* translators: %d: number of days. */}
											{[7, 30].map((n) => <option key={n} value={n * DAY}>{sprintf(_n('%d day', '%d days', n, 'pev-fs-lite'), n)}</option>)}
										</select>
									</span>
								) : <span>{__('Snooze this panel during troubleshooting', 'pev-fs-lite')}</span>}
							</label>
						)}
						<button type="button" className={`button button-deactivate ${isPrimary ? 'button-primary' : 'button-secondary'} ${isProcessing ? 'disabled' : ''}`} disabled={isProcessing} onClick={deactivate}>
							{getButtonLabel()}
						</button>{' '}
						<button type="button" className="button button-secondary button-close" disabled={isProcessing} onClick={close}>{__('Cancel', 'pev-fs-lite')}</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default UninstallSurvey;
