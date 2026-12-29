import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl } from '@wordpress/components';


import { ColorControl, Notice } from '../../../../../../pev-tools/Components';

import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

import { scrollbarIcon } from '../../../../helper/icons';


const Scrollbar = ({ attributes, updateObject, proProps, isFr }) => {
	const { options, design = {} } = attributes;
	const { scrollbar } = options;
	const { enabled, draggable, hide, snapOnRelease } = scrollbar;
	const { scrollbar: scroll = {} } = design;
	const { position = 'end', trackColor = '#0000001a', thumbColor = '#00000080' } = scroll;

	return <PanelBody className='pevPanelBody' title={__('Scrollbar', 'swipe-slider')} icon={scrollbarIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'scrollbar', 'enabled')} />


		{enabled && <>
			<ToggleControl className='mt15' label={__('Draggable', 'swipe-slider')} labelPosition='left' checked={draggable} onChange={val => updateObject('options', val, 'scrollbar', 'draggable')} />


			{draggable && <>
				<ToggleControl className='mt10' label={__('Snap on Release', 'swipe-slider')} labelPosition='left' checked={snapOnRelease} onChange={val => updateObject('options', val, 'scrollbar', 'snapOnRelease')} />

				<Notice className='mt10'>{__('Snap slider position to slides when you release scrollbar', 'swipe-slider')}</Notice>
			</>}


			{}


			{}


			<ColorControl className='mt15' label={__('Track Color', 'swipe-slider')} value={trackColor} onChange={val => updateObject('design', val, 'scrollbar', 'trackColor')} defaults='#0000001a' />


			<ColorControl className='mt15' label={__('Thumb Color', 'swipe-slider')} value={thumbColor} onChange={val => updateObject('design', val, 'scrollbar', 'thumbColor')} defaults='#00000080' />
		</>}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock hide after interaction and scrollbar position options.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default Scrollbar;
