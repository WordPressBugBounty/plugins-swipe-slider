import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl, ToggleControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';


import { ColorControl } from '../../../../../../pev-tools/Components';

import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';
import { perUnit, pxUnit } from '../../../../../../pev-tools/helper/options';

import { ellipsisIcon } from '../../../../helper/icons';
import { pageTypes, sides } from '../../../../helper/options';

const Pagination = ({ attributes, setAttributes, updateObject, proProps, isFr }) => {
	const { options, design = {} } = attributes;
	const { direction, pagination } = options;
	const { pagination: page = {} } = design;
	const { enabled, hideOnClick, type, clickable, dynamicBullets, dynamicMainBullets } = pagination;
	const { side, width, height, radius, gap, color, background } = page;

	const dynamicSidesFilter = ('bullets' === type && dynamicBullets) ? sides.filter(s => ('horizontal' === direction ? ['top', 'bottom'] : ['right', 'left']).includes(s.value)) : sides;

	return <PanelBody className='pevPanelBody' title={__('Pagination', 'swipe-slider')} icon={ellipsisIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'pagination', 'enabled')} />


		{enabled && <>
			{}


			{}
			{isFr && <SelectControl className='mt20' label={__('Type', 'swipe-slider')} labelPosition='left' value={type} onChange={val => updateObject('options', val, 'pagination', 'type')} options={pageTypes.filter(({ value }) => !['background', 'number'].includes(value))} />}


			{'bullets' === type && <>
				<ToggleControl className='mt10' label={__('Clickable', 'swipe-slider')} labelPosition='left' checked={clickable} onChange={val => updateObject('options', val, 'pagination', 'clickable')} />


				<ToggleControl className='mt10' label={__('Dynamic Bullets', 'swipe-slider')} labelPosition='left' checked={dynamicBullets} onChange={val => updateObject('options', val, 'pagination', 'dynamicBullets')} />


				{}
			</>}


			{}


			{'fraction' !== type && <>
				{'progressbar' !== type && <UnitControl className='mt30' label={__('Width', 'swipe-slider')} labelPosition='left' value={width} onChange={val => updateObject('design', val, 'pagination', 'width')} units={[pxUnit(8)]} />}


				<UnitControl className='mt10' label={__('progressbar' !== type ? 'Height' : 'Size', 'swipe-slider')} labelPosition='left' value={height} onChange={val => updateObject('design', val, 'pagination', 'height')} units={[pxUnit(8)]} />


				{'progressbar' !== type && <>
					<UnitControl className='mt10' label={__('Radius', 'swipe-slider')} labelPosition='left' value={radius} onChange={val => updateObject('design', val, 'pagination', 'radius')} units={[pxUnit(20), perUnit(50)]} />


					<UnitControl className='mt10' label={__('Gap', 'swipe-slider')} labelPosition='left' value={gap} onChange={val => updateObject('design', val, 'pagination', 'gap')} units={[pxUnit(8)]} />
				</>}
			</>}


			{['number', 'progressbar', 'fraction'].includes(type) && <ColorControl className='mt15' label={__('Color', 'swipe-slider')} value={color} onChange={val => updateObject('design', val, 'pagination', 'color')} defaults='#333' />}


			{!['background', 'fraction'].includes(type) && <ColorControl className='mt15' label={__('Background Color', 'swipe-slider')} value={background} onChange={val => updateObject('design', val, 'pagination', 'background')} defaults='#fff' />}
		</>}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock hide on click, background and number pagination types, dynamic main bullets, and side placement.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default Pagination;
