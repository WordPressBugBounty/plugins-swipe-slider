import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl } from '@wordpress/components';



import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

import { gearIcon } from '../../../../helper/icons';
import { langs, slideDirections } from '../../../../helper/options';


const Common = ({ attributes, updateObject, proProps, isFr }) => {
	const { slides, options } = attributes;
	const { dir, direction, centeredSlides, initialSlide, grabCursor, effect } = options;
	

	return <PanelBody className='pevPanelBody' title={__('Common', 'swipe-slider')} icon={gearIcon}>
		<SelectControl label={__('Language Direction', 'swipe-slider')} labelPosition='left' value={dir} onChange={val => updateObject('options', val, 'dir')} options={langs} />


		<SelectControl className='mt20' label={__('Slide Direction', 'swipe-slider')} labelPosition='left' value={direction} onChange={val => updateObject('options', val, 'direction')} options={slideDirections} />


		{}


		<SelectControl className='mt20' label={__('Initial Slide', 'swipe-slider')} labelPosition='left' value={initialSlide} onChange={val => updateObject('options', val, 'initialSlide')} options={slides.map((__, index) => ({ label: index + 1, value: index }))} />


		{}


		{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock centered slides and grab cursor.', 'swipe-slider')}</ProAdsNotice>}
	</PanelBody>
}
export default Common;
