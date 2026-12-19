import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl } from '@wordpress/components';


import { Notice } from '../../../../../../pev-tools/Components';

import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

import { mouseIcon } from '../../../../helper/icons';

const MousewheelControl = ({ attributes, updateObject, proProps, isFr }) => {
	const { options } = attributes;
	const { mousewheel } = options;
	const { enabled, forceToAxis, invert, releaseOnEdges, sensitivity } = mousewheel;

	return <PanelBody className='pevPanelBody' title={__('Mousewheel Control', 'swipe-slider')} icon={mouseIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'mousewheel', 'enabled')} />


		{enabled && <>
			<ToggleControl className='mt15' label={__('Force to Axis', 'swipe-slider')} labelPosition='left' checked={forceToAxis} onChange={val => updateObject('options', val, 'mousewheel', 'forceToAxis')} />

			<Notice className='mt10'>{__('Enable to force mousewheel swipes to axis. So in horizontal mode mousewheel will work only with horizontal mousewheel scrolling, and only with vertical scrolling in vertical mode.', 'swipe-slider')}</Notice>


			{}


			{}
		</>}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock invert scrolling, release on edges, and mousewheel sensitivity.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default MousewheelControl;
