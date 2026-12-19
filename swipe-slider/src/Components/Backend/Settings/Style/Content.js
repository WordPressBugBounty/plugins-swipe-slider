import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalUnitControl as UnitControl } from '@wordpress/components';

import { BoxControl, ButtonGroup } from '../../../../../../pev-tools/Components';
import { emUnit, perUnit, pxUnit, remUnit, verticalAligns, horizontalAligns, textAligns } from '../../../../../../pev-tools/helper/options';

const Content = ({ attributes, updateObject }) => {
	const { design = {} } = attributes;
	const { content = {} } = design;
	const { maxWidth = '100%', textAlign = 'left', horizontalAlign = 'start', verticalAlign = 'start', padding = '15px 15px 15px 15px' } = content;

	return <PanelBody className='pevPanelBody' title={__('Content', 'swipe-slider')} initialOpen={false}>
		<UnitControl label={__('Max Width', 'swipe-slider')} labelPosition='left' value={maxWidth} onChange={val => updateObject('design', val, 'content', 'maxWidth')} units={[pxUnit(), perUnit(), emUnit(), remUnit()]} />


		<ButtonGroup className='mt15' label={__('Text Align', 'swipe-slider')} value={textAlign} onChange={val => updateObject('design', val, 'content', 'textAlign')} options={textAligns} isIcon={true} />


		<ButtonGroup className='mt10' label={__('Horizontal Align', 'swipe-slider')} value={horizontalAlign} onChange={val => updateObject('design', val, 'content', 'horizontalAlign')} options={horizontalAligns} isIcon={true} />


		<ButtonGroup className='mt10' label={__('Vertical Align', 'swipe-slider')} value={verticalAlign} onChange={val => updateObject('design', val, 'content', 'verticalAlign')} options={verticalAligns} isIcon={true} />


		<BoxControl className='mt15' label={__('Padding', 'swipe-slider')} value={padding} onChange={val => updateObject('design', val, 'content', 'padding')} units={['px', 'em', 'rem']} isLabels={true} />
	</PanelBody>
}
export default Content;