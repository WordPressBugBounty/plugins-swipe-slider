import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Virtual, Keyboard, Mousewheel, Navigation, Pagination, Scrollbar, Parallax, FreeMode, Zoom, A11y, Autoplay, EffectFade, EffectCreative } from 'swiper/modules';


import { shouldSingleSlide } from '../../helper/functions';
import { navIcons } from '../../helper/commonIcons';

const Slider = ({ attributes, Content, initSlide = 0, isBackend = false, custom = {} }) => {
	const { slides, options, design = {} } = attributes;
	const { dir, direction, breakpoints, initialSlide, slideToClickedSlide, loop, effect, fadeEffect, creativeEffect, speed, navigation, pagination, autoplay, scrollbar, freeMode, keyboard, mousewheel, accessibility } = options;
	
	const { type: pageType, dynamicBullets } = pagination;
	const { enabled: autoplayEnabled, ...autoplayOptions } = autoplay;
	const { mode } = loop;
	
	const { navigation: nav = {}, pagination: page = {}, scrollbar: scroll = {} } = design;
	const { icon = 'chevron', iconSize = 44, placement = 'inside', position = 'center' } = nav;
	const { side = 'bottom' } = page;
	const { position: scrollPos = 'end' } = scroll;

	// The free version has no Pro effects or pagination types, so designs that use them fall back to the free ones.
	let activeEffect = ['cube', 'flip', 'coverflow', 'cards'].includes(effect) ? 'slide' : effect;
	let paginationProps = ['background', 'number'].includes(pageType) ? { ...pagination, type: 'bullets' } : pagination;
	

	const premiumProps = {};
	

	const navPrevRef = useRef(null);
	const navNextRef = useRef(null);

	// Breakpoint
	const responsiveProps = isBackend ? { slidesPerView: breakpoints[custom.breakOpt].slidesPerView, spaceBetween: breakpoints[custom.breakOpt].spaceBetween } : { breakpoints }

	const singleSlideResponsiveProps = shouldSingleSlide(activeEffect) ? { slidesPerView: 1, spaceBetween: 0 } : responsiveProps;

	const isFirstSide = ['top', 'left'].includes(side);
	const dynamicSideFilter = ('bullets' === pageType && dynamicBullets) ? ('vertical' === direction ? (isFirstSide ? 'left' : 'right') : (isFirstSide ? 'top' : 'bottom')) : side;

	return <Swiper
		className={`swiper-${direction} ${navigation.enabled ? 'hasNav' : ''} ${'outside' === placement ? 'navOutside' : ''} page-${dynamicSideFilter} scrollbar-${scrollPos}`}
		dir={dir}
		direction={direction}
		{...singleSlideResponsiveProps}
		{...premiumProps}
		initialSlide={isBackend ? initSlide : initialSlide}
		slideToClickedSlide={slideToClickedSlide}
		loop={mode === 'loop'}
		rewind={mode === 'rewind'}
		effect={activeEffect}
		fadeEffect={fadeEffect}
		creativeEffect={creativeEffect}
		speed={speed}
		navigation={{
			...navigation,
			prevEl: navPrevRef.current,
			nextEl: navNextRef.current
		}}
		pagination={paginationProps}
		scrollbar={scrollbar}
		freeMode={freeMode}
		keyboard={keyboard}
		mousewheel={mousewheel}
		a11y={{ enabled: accessibility?.enabled ?? true }}
		autoplay={autoplayEnabled && !isBackend ? autoplayOptions : false}
		modules={[EffectFade,  EffectCreative, Navigation, Pagination, Autoplay, Scrollbar, FreeMode, Keyboard, Mousewheel, Parallax, A11y, Zoom, Virtual]}
		onInit={(swiper) => {
			swiper.params.navigation.prevEl = navPrevRef.current;
			swiper.params.navigation.nextEl = navNextRef.current;
			swiper.navigation.init();
			swiper.navigation.update();
		}}
	>
		{slides.map((slide, index) => {
			const { content } = slide;

			return <SwiperSlide key={index} className={`slide${index + 1}`}>
				<Content content={content} />
			</SwiperSlide>
		})}

		<button className={`swiper-navigation swiper-button-prev nav-${placement} navOn-${position} prevNav`} aria-label='Previous Slide' ref={navPrevRef}>{navIcons(icon, iconSize)}</button>

		<button className={`swiper-navigation swiper-button-next nav-${placement} navOn-${position} nextNav`} aria-label='Next Slide' ref={navNextRef}>{navIcons(icon, iconSize)}</button>
	</Swiper>
}
export default Slider;
