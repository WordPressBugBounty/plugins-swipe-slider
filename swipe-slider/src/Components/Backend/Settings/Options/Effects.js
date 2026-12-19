import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, SelectControl, TabPanel, ToggleControl, __experimentalAlignmentMatrixControl as AlignmentMatrixControl, PanelRow } from '@wordpress/components';

import { Label, Notice } from '../../../../../../pev-tools/Components';

import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

import { creativeEffectTabs, effects, timingFunctions } from '../../../../helper/options';

import { doubleArrow, effectIcon, rotateIcon, truckMoving } from '../../../../helper/icons';


const Effects = ({ attributes, setAttributes, updateObject, proProps, isFr }) => {
	const { options, design = {} } = attributes;
	const { effect, fadeEffect, cubeEffect, flipEffect, coverflowEffect, cardsEffect, creativeEffect, speed, timingFunction = 'cubic-bezier(0.25, 0.1, 0.25, 1.0)' } = options;
	const { crossFade } = fadeEffect;
	const { shadow, shadowOffset, shadowScale } = cubeEffect;
	const { limitRotation } = flipEffect;
	const { depth, rotate: coverflowRotate, scale, stretch, modifier } = coverflowEffect;
	const { rotate: cardsRotate, perSlideOffset, perSlideRotate } = cardsEffect;
	const { creative = {} } = design;
	const { preset = 'default' } = creative;


	return <>
		<PanelBody className='pevPanelBody' title={__('Effects', 'swipe-slider')} initialOpen={false} icon={effectIcon}>
			{}
			{isFr && <SelectControl className='mb0' label={__('Effect', 'swipe-slider')} labelPosition='left' value={effect} onChange={val => updateObject('options', val, 'effect')} options={effects.filter(({ value }) => !['cube', 'flip', 'coverflow', 'cards'].includes(value))} />}

			<Notice className='mt10'>{__(`Slides per view will 1 if the effect is 'fade, cube, flip, cards, or creative' effect.`, 'swipe-slider')}</Notice>



			{'fade' === effect && <ToggleControl className='mt20' label={__('Cross Fade', 'swipe-slider')} labelPosition='left' checked={crossFade} onChange={val => updateObject('options', val, 'fadeEffect', 'crossFade')} />}



			{}



			{}



			{}



			{}


			{'creative' === effect && <>
				{}


				<TabPanel className='pevTabPanel mt20' activeClass='activeTab' tabs={creativeEffectTabs}>{tab => <>
					{'prev' === tab.name && <CreativeEffectConfig creativeEffect={creativeEffect} type='prev' updateObject={updateObject} />}


					{'next' === tab.name && <CreativeEffectConfig creativeEffect={creativeEffect} type='next' updateObject={updateObject} />}
				</>}</TabPanel>
			</>}


			{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock Cube, Flip, Coverflow, and Cards effects, plus creative presets.', 'swipe-slider')}</ProAdsNotice>}
		</PanelBody>


		<PanelBody className='pevPanelBody' title={__('Slide Transition', 'swipe-slider')} initialOpen={false} icon={truckMoving}>
			<RangeControl label={__('Duration/Speed (ms)', 'swipe-slider')} value={speed} onChange={val => updateObject('options', val, 'speed')} min={0} max={10000} step={100} />

			{}
			{isFr && <SelectControl className='mt20' label={__('Timing Function', 'swipe-slider')} labelPosition='left' value={timingFunction} onChange={val => updateObject('options', val, 'timingFunction')} options={timingFunctions.filter(({ value }) => !['cubic-bezier(0.42, 0, 0.58, 1.0)', 'cubic-bezier(0.0, 0.0, 1.0, 1.0)'].includes(value))} />}


			{isFr && <ProAdsNotice className='mt20'>{__('Upgrade to Pro to unlock additional transition timing functions.', 'swipe-slider')}</ProAdsNotice>}
		</PanelBody>
	</>
}
export default Effects;


const SlideShadows = ({ effectOpt = {}, effectOptKey, updateObject }) => {
	return <ToggleControl className='mt20' label={__('Slide Shadows', 'swipe-slider')} labelPosition='left' checked={effectOpt['slideShadows']} onChange={val => updateObject('options', val, effectOptKey, 'slideShadows')} />
}


const CreativeEffectConfig = ({ creativeEffect, type, updateObject }) => {
	const config = creativeEffect[type];
	const { translate, rotate, opacity, scale, shadow, origin } = config || {};

	const updateConfig = (t, v) => {
		updateObject('options', {
			...creativeEffect[type],
			[t]: v
		}, 'creativeEffect', type)
	}

	return <>
		<RangeControl className='mt10' label={__('Translate X', 'swipe-slider')} value={translate[0]} onChange={val => {
			const newTr = [...translate];
			newTr[0] = val;
			updateConfig('translate', newTr);
		}} min={-200} max={200} beforeIcon={doubleArrow()} />


		<RangeControl className='mt10' label={__('Translate Y', 'swipe-slider')} value={translate[1]} onChange={val => {
			const newTr = [...translate];
			newTr[1] = val;
			updateConfig('translate', newTr);
		}} min={-200} max={200} beforeIcon={doubleArrow('90deg')} />


		<RangeControl className='mt10' label={__('Translate Z', 'swipe-slider')} value={translate[2]} onChange={val => {
			const newTr = [...translate];
			newTr[2] = val;
			updateConfig('translate', newTr);
		}} min={-1000} max={1000} beforeIcon={doubleArrow('45deg')} />



		<RangeControl className='mt20' label={__('Rotate X', 'swipe-slider')} value={rotate[0]} onChange={val => {
			const newRot = [...rotate];
			newRot[0] = val;
			updateConfig('rotate', newRot);
		}} min={-180} max={180} beforeIcon={rotateIcon('x')} />


		<RangeControl className='mt10' label={__('Rotate Y', 'swipe-slider')} value={rotate[1]} onChange={val => {
			const newRot = [...rotate];
			newRot[1] = val;
			updateConfig('rotate', newRot);
		}} min={-180} max={180} beforeIcon={rotateIcon('y')} />


		<RangeControl className='mt10' label={__('Rotate Z', 'swipe-slider')} value={rotate[2]} onChange={val => {
			const newRot = [...rotate];
			newRot[2] = val;
			updateConfig('rotate', newRot);
		}} min={-180} max={180} beforeIcon={rotateIcon()} />


		<RangeControl className='mt20' label={__('Opacity', 'swipe-slider')} value={opacity} onChange={val => updateConfig('opacity', val)} min={0} max={1} step={.05} />


		<RangeControl className='mt10' label={__('Scale', 'swipe-slider')} value={scale} onChange={val => updateConfig('scale', val)} min={0} max={2} step={.1} />


		<ToggleControl className='mt10' label={__('Shadow', 'swipe-slider')} labelPosition='left' checked={shadow} onChange={val => updateConfig('shadow', val)} />


		<PanelRow className='mt10'>
			<Label className=''>{__('Origin', 'swipe-slider')}</Label>
			<AlignmentMatrixControl value={origin} onChange={val => updateConfig('origin', val)} />
		</PanelRow>
	</>
}
