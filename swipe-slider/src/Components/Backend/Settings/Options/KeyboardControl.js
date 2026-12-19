import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl } from '@wordpress/components';

import { Notice } from '../../../../../../pev-tools/Components';

import { keyboardIcon } from '../../../../helper/icons';

const KeyboardControl = ({ attributes, updateObject }) => {
	const { options } = attributes;
	const { keyboard } = options;
	const { enabled, onlyInViewport } = keyboard;

	return <PanelBody className='pevPanelBody' title={__('Keyboard Control', 'swipe-slider')} icon={keyboardIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'keyboard', 'enabled')} />


		{enabled && <>
			<ToggleControl className='mt15' label={__('Only in Viewport', 'swipe-slider')} labelPosition='left' checked={onlyInViewport} onChange={val => updateObject('options', val, 'keyboard', 'onlyInViewport')} />

			<Notice className='mt10'>{__('Control when currently in viewport.', 'swipe-slider')}</Notice>


			{/* <ToggleControl className='mt10' label={__('Page Up/Down keys', 'swipe-slider')} labelPosition='left' checked={pageUpDown} onChange={val => updateObject('options', val, 'keyboard', 'pageUpDown')} /> */}
		</>}
	</PanelBody>
}
export default KeyboardControl;