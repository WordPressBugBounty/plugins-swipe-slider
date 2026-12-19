import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Virtual, Keyboard, Mousewheel, Navigation, Pagination, Scrollbar, Parallax, FreeMode, Zoom, A11y, Autoplay, EffectFade, EffectCube, EffectFlip, EffectCoverflow, EffectCards, EffectCreative } from 'swiper/modules';

import { shouldSingleSlide } from '../../helper/functions';
import { navIcons } from '../../helper/commonIcons';

const Slider = ({ attributes, Content, initSlide = 0, isBackend = false, custom = {} }) => {
	const { slides, options, design = {} } = attributes;
	const { dir, direction, breakpoints, centeredSlides, initialSlide, grabCursor, slideToClickedSlide, loop, effect, fadeEffect, coverflowEffect, flipEffect, cubeEffect, cardsEffect, creativeEffect, speed, navigation, pagination, autoplay, scrollbar, freeMode, keyboard, mousewheel, accessibility } = options;
	const { type: pageType, dynamicBullets } = pagination;
	const { enabled: autoplayEnabled, ...autoplayOptions } = autoplay;
	const { mode, addBlankSlides, additionalSlides } = loop;
	const { navigation: nav = {}, pagination: page = {}, scrollbar: scroll = {} } = design;
	const { icon = 'chevron', iconSize = 44, placement = 'inside', position = 'center' } = nav;
	const { side = 'bottom' } = page;
	const { position: scrollPos = 'end' } = scroll;

	const navPrevRef = useRef(null);
	const navNextRef = useRef(null);

	// Breakpoint
	const responsiveProps = isBackend ? { slidesPerView: breakpoints[custom.breakOpt].slidesPerView, spaceBetween: breakpoints[custom.breakOpt].spaceBetween } : { breakpoints }

	const singleSlideResponsiveProps = shouldSingleSlide(effect) ? { slidesPerView: 1, spaceBetween: 0 } : responsiveProps;

	const dynamicSideFilter = ('bullets' === pageType && dynamicBullets) ? ('vertical' === direction ? (side.includes('top', 'left') ? 'left' : 'right') : (side.includes('top', 'left') ? 'top' : 'bottom')) : side;

	return <Swiper
		className={`swiper-${direction} ${navigation.enabled ? 'hasNav' : ''} ${'outside' === placement ? 'navOutside' : ''} page-${dynamicSideFilter} scrollbar-${scrollPos}`}
		dir={dir}
		direction={direction}
		{...singleSlideResponsiveProps}
		centeredSlides={centeredSlides}
		initialSlide={isBackend ? initSlide : initialSlide}
		grabCursor={grabCursor}
		slideToClickedSlide={slideToClickedSlide}
		loop={mode === 'loop'}
		rewind={mode === 'rewind'}
		loopAddBlankSlides={addBlankSlides}
		loopAdditionalSlides={additionalSlides}
		effect={effect}
		fadeEffect={fadeEffect}
		coverflowEffect={coverflowEffect}
		flipEffect={flipEffect}
		cubeEffect={cubeEffect}
		cardsEffect={cardsEffect}
		creativeEffect={creativeEffect}
		speed={speed}
		navigation={{
			...navigation,
			prevEl: navPrevRef.current,
			nextEl: navNextRef.current,
			hideOnClick: true
		}}
		pagination={['background', 'number'].includes(pageType) ? {
			...pagination,
			type: 'bullets',
			clickable: true,
			dynamicBullets: false,
			renderBullet: (index, className) => `<span class='${className} ${pageType} page${index + 1}'>${'number' === pageType ? index + 1 : ''}</span>`
		} : pagination}
		scrollbar={scrollbar}
		freeMode={freeMode}
		keyboard={keyboard}
		mousewheel={mousewheel}
		accessibility={accessibility}
		autoplay={autoplayEnabled && !isBackend ? autoplayOptions : false}
		modules={[EffectFade, EffectCube, EffectCoverflow, EffectFlip, EffectCards, EffectCreative, Navigation, Pagination, Autoplay, Scrollbar, FreeMode, Keyboard, Mousewheel, Parallax, A11y, Zoom, Virtual]}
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