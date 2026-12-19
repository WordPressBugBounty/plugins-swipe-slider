import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl } from '@wordpress/components';

const Accessibility = ({ attributes, updateObject }) => {
	const { options } = attributes;
	const { accessibility } = options;
	const { enabled } = accessibility;

	return <PanelBody className='pevPanelBody' title={__('Accessibility', 'swipe-slider')} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'accessibility', 'enabled')} />
	</PanelBody>
}
export default Accessibility;