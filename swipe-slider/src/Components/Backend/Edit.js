import { useState, useEffect } from 'react';
import { withSelect } from '@wordpress/data';
import { useBlockProps } from '@wordpress/block-editor';
import { produce } from 'immer';

import { BlocksEditor, FillPopup } from '../../../../pev-tools/Components';
import useBlockLibrarySync from '../../../../pev-tools/hooks/useBlockLibrarySync';

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import Slider from '../Common/Slider';
import BlocksPreview from './BlocksPreview';
import { prefix } from '../../helper/data';

const Edit = (props) => {
	const { attributes, setAttributes, clientId, isSelected, device } = props;
	const { slides, options } = attributes;

	useBlockLibrarySync(['evb-slider-editor-style-css', 'evb-slider-style-css']);

	const nonce = wpApiSettings ? wpApiSettings?.nonce : ''; // verify with 'wp_rest' and the script must have 'wp-api-request' script dependency

	const isPro = Boolean(evssWusul);
	const isFr = Boolean('undefined' === typeof evssIsFr ? true : evssIsFr);

	const [activeIndex, setActiveIndex] = useState(0);
	const [contentPopup, setContentPopup] = useState(false);
	const [rendered, setRendered] = useState(true);
	const breakOpt = 'desktop' === device ? '961' : ('tablet' === device ? '481' : '0');

	useEffect(() => {
		setRendered(!rendered);
	}, [slides, options]);

	const updateSlide = (index, property, val, childProperty = null) => {
		const newSlides = produce(slides, draft => {
			if (draft[index][property] === undefined) {
				draft[index][property] = {};
			}
			if (null !== childProperty) {
				draft[index][property][childProperty] = val;
			} else {
				draft[index][property] = val;
			}
		});
		setAttributes({ slides: newSlides });
	}

	const id = `${prefix}-${clientId}`;

	const SliderEl = () => <Slider attributes={attributes} Content={BlocksPreview} initSlide={activeIndex} isBackend={true} custom={{ breakOpt }} />

	return <>
		<Settings {...{ attributes, setAttributes, clientId, nonce, activeIndex, setActiveIndex, updateSlide, setContentPopup, isPro, isFr }} />

		<div {...useBlockProps()} id={id}>
			{!isSelected && <div className='notSelected'></div>}

			<Style attributes={attributes} id={id} />

			<FillPopup isOpen={contentPopup} onClose={() => setContentPopup(false)}>
				<BlocksEditor content={slides[activeIndex]?.content || ''} onChange={val => updateSlide(activeIndex, 'content', val)} allowedBlockTypes='*' />
			</FillPopup>

			<div className={`${prefix} ${options.effect}Effect`}>
				<SliderEl />
			</div>
		</div>
	</>
}
export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase()
	}
})(Edit);

// const SlideContent = ({ content }) => {
// 	const ref = useRef(null);

// 	const [width, setWidth] = useState(400);

// 	useEffect(() => {
// 		if (ref.current) {
// 			setWidth(ref.current.clientWidth);
// 		}
// 	}, [ref.current]);

// 	const mainContent = content.replace(`<!-- wp:paragraph -->
// <p></p>
// <!-- /wp:paragraph -->`, '');

// 	return mainContent && <div className='slideContent' ref={ref}>
// 		<BlockPreview blocks={parse(mainContent)} viewportWidth={width} additionalStyles={[
// 			{ css: 'body { background: transparent!important; text-align: left; padding: 0; }' },
// 		]} />
// 	</div>
// }
