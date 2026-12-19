import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl, RangeControl } from '@wordpress/components';

import { Notice } from '../../../../../../pev-tools/Components';

import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

import { waterIcon } from '../../../../helper/icons';

const FreeMode = ({ attributes, updateObject, proProps, isFr }) => {
	const { options } = attributes;
	const { freeMode } = options;
	const { enabled, sticky, momentum, momentumRatio } = freeMode;

	return <PanelBody className='pevPanelBody' title={__('Free Mode', 'swipe-slider')} icon={waterIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'freeMode', 'enabled')} />

		<Notice className='mt10'>{__('Free Mode allows the slider to move freely without snapping to slides.', 'swipe-slider')}</Notice>

		<Notice className='mt10'>{__('Free Mode will not work in backend/editor.', 'swipe-slider')}</Notice>


		{enabled && <>
			<ToggleControl className='mt15' label={__('Sticky', 'swipe-slider')} labelPosition='left' checked={sticky} onChange={val => updateObject('options', val, 'freeMode', 'sticky')} />

			<Notice className='mt10'>{__('Sticky enable snap to slides positions.', 'swipe-slider')}</Notice>


			<ToggleControl className='mt15' label={__('Momentum', 'swipe-slider')} labelPosition='left' checked={momentum} onChange={val => updateObject('options', val, 'freeMode', 'momentum')} />

			<Notice className='mt10'>{__('Enable to keep moving the slide for a while after you release it.', 'swipe-slider')}</Notice>


			{}


			{/* <ToggleControl className='mt20' label={__('Momentum Bounce', 'swipe-slider')} labelPosition='left' checked={momentumBounce} onChange={val => updateObject('options', val, 'freeMode', 'momentumBounce')} />


			<RangeControl className='mt20' label={__('Momentum Bounce Ratio', 'swipe-slider')} value={momentumBounceRatio} onChange={val => updateObject('options', val, 'freeMode', 'momentumBounceRatio')} min={0.1} max={3} step={0.1} />


			<RangeControl className='mt20' label={__('Momentum Velocity Ratio', 'swipe-slider')} value={momentumVelocityRatio} onChange={val => updateObject('options', val, 'freeMode', 'momentumVelocityRatio')} min={0.1} max={3} step={0.1} /> */}
		</>}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to customize the free mode momentum ratio.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default FreeMode;
