// Old front-end script. Pages cached before 0.26 still load it, so it can be removed after a couple of releases.
// New pages use frontend.js.
import { createRoot } from 'react-dom';

import 'swiper/css/bundle';
import './style.scss';
import Style from './Components/Common/Style';
import Slider from './Components/Common/Slider';
import { prefix } from './helper/data';

document.addEventListener('DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll('.wp-block-evb-slider');
	blockEls.forEach(blockEl => {
		const attributes = allAttributes(blockEl, JSON.parse(blockEl.dataset.attributes))

		createRoot(blockEl).render(<>
			<Style attributes={attributes} id={blockEl.id} />

			<div className={`${prefix} ${attributes.options.effect}Effect`}>
				<Slider attributes={attributes} Content={SlideContent} />
			</div>
		</>, blockEl);

		blockEl?.removeAttribute('data-attributes');
	});
});

const SlideContent = ({ content }) => {
	const mainContent = content.replace('<p></p>', '');

	return mainContent && <div className='slideContent' dangerouslySetInnerHTML={{ __html: content.replace('<p></p>', '') }} />
}

const allAttributes = (blockEl, attributes) => {
	const contentsEl = blockEl.querySelector(`#${blockEl.id}-contents`);

	if (contentsEl) {
		return {
			...attributes,
			slides: attributes?.slides?.map((s, i) => {
				const contentHTML = contentsEl.children?.[i]?.innerHTML;

				return contentHTML ? { ...s, content: contentHTML } : s;
			})
		}
	} else {
		return attributes;
	}
}