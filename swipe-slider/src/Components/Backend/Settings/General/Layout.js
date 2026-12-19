import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { Disabled, PanelBody, PanelRow, RangeControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';

import { ButtonGroup, DeviceControl, Label } from '../../../../../../pev-tools/Components';
import { emUnit, perUnit, pxUnit, vhUnit, aligns } from '../../../../../../pev-tools/helper/options';

import { shouldSingleSlide } from '../../../../helper/functions';

const Layout = (props) => {
	const { attributes, updateObject, device } = props;

	const { layout, options } = attributes;
	const { width, height, align } = layout;
	const { breakpoints, effect } = options;

	const breakOpt = 'desktop' === device ? '961' : ('tablet' === device ? '481' : '0');
	const isSingleSlide = shouldSingleSlide(effect);

	return <PanelBody className='pevPanelBody' title={__('Layout', 'swipe-slider')} initialOpen={false}>
		<UnitControl label={<>
			{__('Width', 'swipe-slider')}
			<DeviceControl className='ml5' />
		</>} labelPosition='left' value={width[device]} onChange={val => updateObject('layout', val, 'width', device)} units={[pxUnit(960), perUnit(100), emUnit(60)]} isResetValueOnUnitChange={true} />


		<UnitControl className='mt15' label={<>
			{__('Height', 'swipe-slider')}
			<DeviceControl className='ml5' />
		</>} labelPosition='left' value={height[device]} onChange={val => updateObject('layout', val, 'height', device)} units={[pxUnit(400), vhUnit(50), emUnit(25)]} isResetValueOnUnitChange={true} />


		<PanelRow className='mt15'>
			<Label className=''>
				{__('Align', 'swipe-slider')}
				<DeviceControl className='ml5' />
			</Label>

			<ButtonGroup value={align[device]} onChange={val => updateObject('layout', val, 'align', device)} options={aligns} isIcon={true} />
		</PanelRow>


		<Disabled className={isSingleSlide ? 'pevDisabled' : ''} isDisabled={isSingleSlide}>
			<RangeControl className='mt20' label={<>
				{__('Slides Per View', 'swipe-slider')}
				<DeviceControl className='ml5' />
			</>} value={breakpoints[breakOpt].slidesPerView} onChange={val => updateObject('options', { ...breakpoints[breakOpt], slidesPerView: val }, 'breakpoints', breakOpt)} min={1} max={10} />
		</Disabled>


		<Disabled className={isSingleSlide ? 'pevDisabled' : ''} isDisabled={isSingleSlide}>
			<RangeControl className='mt20' label={<>
				{__('Space Between Slides (px)', 'swipe-slider')}
				<DeviceControl className='ml5' />
			</>} value={breakpoints[breakOpt].spaceBetween} onChange={val => updateObject('options', { ...breakpoints[breakOpt], spaceBetween: val }, 'breakpoints', breakOpt)} min={0} max={100} />
		</Disabled>
	</PanelBody>
}
export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase()
	}
})(Layout);