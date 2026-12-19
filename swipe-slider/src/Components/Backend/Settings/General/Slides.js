import { __ } from '@wordpress/i18n';
import { PanelBody, Button, Flex } from '@wordpress/components';

import { Background, ItemAction, AddItem, ColorControl, Notice } from '../../../../../../pev-tools/Components';

const Slides = (props) => {
	const { attributes, setAttributes, setActiveIndex, updateSlide, setContentPopup } = props;
	const { slides } = attributes;

	return <PanelBody className='pevPanelBody' title={__('Manage Slides', 'swipe-slider')}>
		{slides.map((slide, index) => {
			const { background, content, contentStyle = {} } = slide;
			const { color = '', bg = 'background-color: #0000;' } = contentStyle;


			const isEmptyContent = content === `<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->`;


			return <PanelBody className='pevPanelBody' key={index} title={__(`Slide ${index + 1}`, 'swipe-slider')} initialOpen={index === 0}>
				<Background label={__('Background:', 'swipe-slider')} value={background} onChange={val => {
					updateSlide(index, 'background', val)
					setActiveIndex(index);
				}} />

				<hr />

				<Flex justify='center'>
					<Button variant='primary' onClick={() => {
						setContentPopup(true);
						setActiveIndex(index);
					}}>{!content || isEmptyContent ? __('Add Content', 'swipe-slider') : __('Update Content', 'swipe-slider')}</Button>
				</Flex>


				{(content && !isEmptyContent) && <>
					<Notice className='mt20'>{__('Content may not be styled properly in editor. Please visit the front view.', 'swipe-slider')}</Notice>


					<ColorControl className='mt20' label={__('Content Color', 'swipe-slider')} value={color} onChange={val => {
						updateSlide(index, 'contentStyle', val, 'color');
						setActiveIndex(index);
					}} defaults='' />


					<Background className='mt20' label={__('Content Background:', 'swipe-slider')} value={bg} onChange={val => {
						updateSlide(index, 'contentStyle', val, 'bg');
						setActiveIndex(index);
					}} enabled={['color', 'gradient']} />
				</>}


				<ItemAction attributes={attributes} setAttributes={setAttributes} property='slides' index={index} setActiveIndex={setActiveIndex} />
			</PanelBody>
		})}


		<AddItem attributes={attributes} setAttributes={setAttributes} property='slides' newItem={{
			'background': 'background-color: #495057;',
			'content': ''
		}} itemName='Slide' setActiveIndex={setActiveIndex} />
	</PanelBody>
}
export default Slides;