import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, ToggleControl } from '@wordpress/components';


import { ColorControl } from '../../../../../../pev-tools/Components';


import { navigationIcon } from '../../../../helper/icons';


import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';
import { primaryColor } from '../../../../../../pev-tools/helper/data';

const Navigation = ({ attributes, updateObject, proProps, isFr }) => {
	const { options, design = {} } = attributes;
	const { navigation } = options;
	const { navigation: nav = {} } = design;
	const { enabled, hideOnClick } = navigation;
	const { icon, iconSize, placement, position, color } = nav;

	return <PanelBody className='pevPanelBody' title={__('Navigation', 'swipe-slider')} icon={navigationIcon} initialOpen={false}>
		<ToggleControl label={__('Enable', 'swipe-slider')} labelPosition='left' checked={enabled} onChange={val => updateObject('options', val, 'navigation', 'enabled')} />


		{enabled && <>
			{}


			<RangeControl className='mt20' label={__('Icon Size', 'swipe-slider')} value={iconSize} onChange={val => updateObject('design', val, 'navigation', 'iconSize')} min={10} max={100} />


			{}


			{}


			<ColorControl className='mt15' label={__('Color', 'swipe-slider')} value={color} onChange={val => updateObject('design', val, 'navigation', 'color')} defaults={primaryColor} />
		</>}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock hide on click, custom arrow icons, placement, and position options.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default Navigation;
