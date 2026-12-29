import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';

import 'swiper/css/bundle';
import './style.scss';

// eslint-disable-next-line no-unused-vars
/* global __webpack_public_path__:writable */

// Parts that only some sliders need. Each one is downloaded when a slider on the page uses it.
const featureModules = {
	autoplay: () => import(/* webpackChunkName: "swiper/autoplay" */ './swiper/autoplay'),
	scrollbar: () => import(/* webpackChunkName: "swiper/scrollbar" */ './swiper/scrollbar'),
	freeMode: () => import(/* webpackChunkName: "swiper/free-mode" */ './swiper/free-mode'),
	keyboard: () => import(/* webpackChunkName: "swiper/keyboard" */ './swiper/keyboard'),
	mousewheel: () => import(/* webpackChunkName: "swiper/mousewheel" */ './swiper/mousewheel')
};

const effectModules = {
	fade: () => import(/* webpackChunkName: "swiper/effect-fade" */ './swiper/effect-fade'),
	creative: () => import(/* webpackChunkName: "swiper/effect-creative" */ './swiper/effect-creative')
};


const singleEffects = ['fade', 'cube', 'flip', 'cards', 'creative'];

// Returns nothing when the file cannot be downloaded, so the slider still starts without that part.
const load = async (importer) => {
	try {
		return (await importer()).default;
	} catch {
		return undefined;
	}
};

const paginationOptions = (pagination, el) => {
	const isStyledBullet = ['background', 'number'].includes(pagination.type);

	

	return { ...pagination, el, type: isStyledBullet ? 'bullets' : pagination.type };
};

const premiumOptions = (options) => {
	const premium = {};

	

	return Object.assign(premium, { slideToClickedSlide: options.slideToClickedSlide });
};

// render.php holds back the pictures of slides that are off screen until the block has this class.
const loadPictures = (blockEl) => {
	const show = () => blockEl.classList.add('evssLoaded');

	if ('complete' === document.readyState) {
		show();
	} else {
		window.addEventListener('load', show, { once: true });
		blockEl.addEventListener('pointerenter', show, { once: true });
		blockEl.addEventListener('focusin', show, { once: true });
	}

	return show;
};

const setupPauseButton = (button, swiper) => {
	const { autoplay } = swiper;
	const pauseLabel = button.getAttribute('aria-label');

	const update = () => {
		button.classList.toggle('isPaused', !autoplay.running);
		button.setAttribute('aria-label', autoplay.running ? pauseLabel : button.dataset.play);
	};

	button.addEventListener('click', () => {
		if (!autoplay.running) {
			autoplay.start();
			return;
		}

		autoplay.stop();

		// Without a delay the slides never rest, so stop them where they are.
		if (!swiper.params.autoplay.delay && swiper.animating) {
			swiper.setTransition(0);
			swiper.setTranslate(swiper.getTranslate());
			swiper.animating = false;
		}
	});

	swiper.on('autoplayStart autoplayStop', update);
	update();
	button.hidden = false;
};

const startSlider = async (blockEl) => {
	const swiperEl = blockEl.querySelector(':scope > .evssSlider > .swiper');

	if (!swiperEl || !blockEl.dataset.options || blockEl.dataset.started) {
		return;
	}
	blockEl.dataset.started = 'true';

	const showPictures = loadPictures(blockEl);
	const find = (name) => swiperEl.querySelector(`:scope > .${name}`);
	const options = JSON.parse(blockEl.dataset.options);
	const { direction, breakpoints, initialSlide, loop, fadeEffect, creativeEffect, speed, navigation, pagination, accessibility } = options;

	// Script combining plugins move this file, so the address of the other files comes from the page.
	__webpack_public_path__ = blockEl.dataset.assets;

	// Effects that this version does not have use the slide effect.
	const effect = effectModules[options.effect] ? options.effect : 'slide';
	const features = Object.keys(featureModules).filter(name => options[name]?.enabled);

	const [effectModule, ...loaded] = await Promise.all([
		effectModules[effect] && load(effectModules[effect]),
		...features.map(name => load(featureModules[name]))
	]);

	const featureOptions = {};
	features.forEach((name, index) => {
		if (loaded[index]) {
			featureOptions[name] = options[name];
		}
	});
	if (featureOptions.scrollbar) {
		featureOptions.scrollbar = { ...options.scrollbar, el: find('swiper-scrollbar') };
	}

	if (featureOptions.autoplay) {
		// Visitors who ask for less motion start the slides themselves.
		featureOptions.autoplay = { ...options.autoplay, enabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches };
	}

	const prevEl = find('prevNav');
	const nextEl = find('nextNav');

	const swiper = new Swiper(swiperEl, {
		modules: [Navigation, Pagination, A11y, effectModule, ...loaded].filter(Boolean),
		direction,
		...(singleEffects.includes(effect) ? { slidesPerView: 1, spaceBetween: 0 } : { breakpoints }),
		...premiumOptions(options),
		initialSlide,
		loop: 'loop' === loop.mode,
		rewind: 'rewind' === loop.mode,
		effect: effectModule ? effect : 'slide',
		fadeEffect,
		creativeEffect,
		speed,
		navigation: navigation.enabled && prevEl && nextEl ? { ...navigation, prevEl, nextEl } : false,
		pagination: pagination.enabled ? paginationOptions(pagination, find('swiper-pagination')) : false,
		a11y: {
			enabled: accessibility?.enabled ?? true,
			...(prevEl && nextEl && { prevSlideMessage: prevEl.getAttribute('aria-label'), nextSlideMessage: nextEl.getAttribute('aria-label') })
		},
		...featureOptions
	});

	swiper.on('sliderFirstMove slideChange', showPictures);

	const pauseButton = find('evssPause');
	if (featureOptions.autoplay && pauseButton) {
		setupPauseButton(pauseButton, swiper);
	}
};

const startAll = () => document.querySelectorAll('.wp-block-evb-slider').forEach(startSlider);

if ('loading' === document.readyState) {
	document.addEventListener('DOMContentLoaded', startAll);
} else {
	startAll();
}
