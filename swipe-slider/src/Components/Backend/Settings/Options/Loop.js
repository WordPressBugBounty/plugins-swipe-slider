import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl } from '@wordpress/components';

import { Notice } from '../../../../../../pev-tools/Components';

import { rotateIcon } from '../../../../helper/icons';
import { loopModes } from '../../../../helper/options';

const Loop = ({ attributes, updateObject }) => {
	const { options } = attributes;
	const { mode } = options.loop || {};

	return <PanelBody className='pevPanelBody' title={__('Loop', 'swipe-slider')} initialOpen={false} icon={rotateIcon()}>
		<SelectControl label={__('Mode', 'swipe-slider')} labelPosition='left' value={mode} onChange={val => updateObject('options', val, 'loop', 'mode')} options={loopModes} />

		<Notice className='mt10'>{__('Loops enables continuous loop mode.', 'swipe-slider')}</Notice>

		<Notice className='mt10'>{__('Rewind enable reverse slide navigation feature.', 'swipe-slider')}</Notice>


		{/* {mode === 'loop' && <>
			<ProControl className='mt20' label={__('Add Blank Slides', 'swipe-slider')} labelPosition='left' checked={addBlankSlides} onChange={val => updateObject('options', val, 'loop', 'addBlankSlides')} Component={ToggleControl} {...proProps} />


			<ProControl className='mt20' label={__('Additional Slides', 'swipe-slider')} value={additionalSlides} onChange={val => updateObject('options', val, 'loop', 'additionalSlides')} min={0} max={10} Component={RangeControl} {...proProps} />
		</>} */}
	</PanelBody>
}
export default Loop;