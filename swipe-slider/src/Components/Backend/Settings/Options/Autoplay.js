import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl } from '@wordpress/components';

import { Notice } from '../../../../../../pev-tools/Components';

import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

import { meterIcon } from '../../../../helper/icons';
import { RangeControl } from '@wordpress/components';

const Autoplay = ({ attributes, updateObject, proProps, isFr }) => {
	const { options } = attributes;
	const { autoplay } = options;
	const { enabled, delay, pauseOnMouseEnter, disableOnInteraction, reverseDirection, stopOnLastSlide, pauseButton = false } = autoplay;

	return <PanelBody className='pevPanelBody' title={__('Autoplay', 'swipe-slider')} icon={meterIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'autoplay', 'enabled')} />

		<Notice className='mt10'>{__('Autoplay will not work in backend/editor.', 'swipe-slider')}</Notice>


		{enabled && <>
			<RangeControl className='mt20' label={__('Delay (ms)', 'swipe-slider')} value={delay} onChange={val => updateObject('options', val, 'autoplay', 'delay')} min={0} max={10000} step={100} />


			{}


			{}


			<ToggleControl className='mt15' label={__('Reverse Direction', 'swipe-slider')} labelPosition='left' checked={reverseDirection} onChange={val => updateObject('options', val, 'autoplay', 'reverseDirection')} />


			<ToggleControl className='mt10' label={__('Stop on Last Slide', 'swipe-slider')} labelPosition='left' checked={stopOnLastSlide} onChange={val => updateObject('options', val, 'autoplay', 'stopOnLastSlide')} />

			<Notice className='mt10'>{__('Autoplay will be stopped when it reaches last slide (has no effect in loop mode)', 'swipe-slider')}</Notice>


			<ToggleControl className='mt15' label={__('Show Pause Button', 'swipe-slider')} labelPosition='left' checked={pauseButton} onChange={val => updateObject('options', val, 'autoplay', 'pauseButton')} />

			<Notice className='mt10'>{__('Lets visitors pause and play the slides. Will not show in backend/editor.', 'swipe-slider')}</Notice>
		</>}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock pause on mouse enter and disable on interaction options.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default Autoplay;
