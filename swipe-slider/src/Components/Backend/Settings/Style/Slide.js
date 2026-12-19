import { __ } from '@wordpress/i18n';
import { PanelBody } from '@wordpress/components';

import { BoxControl, BorderControl } from '../../../../../../pev-tools/Components';

const Slide = ({ attributes, updateObject }) => {
	const { design = {} } = attributes;
	const { slide = {} } = design;
	const { padding = '', border = [], radius = '' } = slide;

	return <PanelBody className='pevPanelBody' title={__('Slide', 'swipe-slider')}>
		<BoxControl label={__('Padding', 'swipe-slider')} value={padding} onChange={val => updateObject('design', val, 'slide', 'padding')} units={['px', 'em', 'rem']} isLabels={true} />

		<BorderControl className='mt20' value={border} onChange={val => updateObject('design', val, 'slide', 'border')} />

		<BoxControl className='mt20' label={__('Border Radius', 'swipe-slider')} value={radius} onChange={val => updateObject('design', val, 'slide', 'radius')} units={['px', 'em', 'rem']} />
	</PanelBody>
}
export default Slide;