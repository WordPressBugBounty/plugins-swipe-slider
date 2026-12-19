import { borderCSS } from '../../../../pev-tools/helper/toCSS';
import { mobBreakpoint, tabBreakpoint } from '../../../../pev-tools/helper/data';
import { prefix } from '../../helper/data';

const Style = ({ attributes, id }) => {
	const { slides, layout, options, design = {} } = attributes;
	const { width, height, align } = layout;
	const { timingFunction = 'cubic-bezier(0.25, 0.1, 0.25, 1.0)', navigation, direction, scrollbar } = options;
	const { slide = {}, content = {}, navigation: nav = {}, pagination = {}, scrollbar: scroll = {} } = design;
	const { iconSize: navIconSize, placement: navPlace, color: navIconColor } = nav;
	const { width: pageWidth = '8px', height: pageHeight = '8px', radius: pageRadius = '50%', gap: pageGap = '8px', color: pageColor = '#333', background: pageBG = '#fff' } = pagination;
	const { trackColor = '#0000001a', thumbColor = '#00000080' } = scroll;
	const { padding: slidePadding = '0px', border: slideBorder = [], radius: slideRadius = '0px' } = slide;
	const { maxWidth = '100%', textAlign = 'left', horizontalAlign = 'start', verticalAlign = 'start', padding: contentPadding = '15px' } = content;

	const mainSl = `#${id}`;
	const sliderSl = `${mainSl} .swiper`;
	const navSl = `${mainSl} .swiper-navigation`;
	const pageSl = `${mainSl} .swiper-pagination`;
	const pageBulletSl = `${pageSl} .swiper-pagination-bullet`;
	const horOutNavBG = `${sliderSl}.swiper-horizontal.hasNav.navOutside`;
	const verOutNavBG = `${sliderSl}.swiper-vertical.hasNav.navOutside`;
	const scrollbarSl = `${mainSl} .swiper-scrollbar`;
	const slideSl = `${sliderSl} .swiper-slide`;

	const paddingByNavPlace = navigation.enabled && 'outside' === navPlace ? `${navIconSize + 5}px` : '0';

	return <style dangerouslySetInnerHTML={{
		__html: `
		${mainSl} {
			${align.desktop && `justify-content: ${getFlexAlign(align.desktop)};`}
		}
		${mainSl} .${prefix} {
			${width.desktop && `width: ${width.desktop};`}
			${height.desktop && `height: ${height.desktop};`}
			padding: ${'vertical' === direction ? `${paddingByNavPlace} 0` : `0 ${paddingByNavPlace}`};
		}

		${sliderSl} .swiper-wrapper {
			-webkit-transition-timing-function: ${timingFunction};
			-o-transition-timing-function: ${timingFunction};
			transition-timing-function: ${timingFunction};
		}
		${horOutNavBG}::before, ${horOutNavBG}::after {
			width: ${paddingByNavPlace};
		}
		${verOutNavBG}::before, ${verOutNavBG}::after {
			height: ${paddingByNavPlace};
		}
		${navSl} {
			display: ${navigation.enabled ? 'block' : 'none'};
			width: ${navIconSize}px;
			height: ${navIconSize}px;
			color: ${navIconColor};
		}

		${pageSl} {
			gap: ${pageGap};
		}
		${pageSl}.swiper-pagination-fraction {
			color: ${pageColor};
		}
		${pageSl}.swiper-pagination-progressbar {
			background: ${pageBG};
		}
		${sliderSl}.page-top .swiper-pagination-progressbar, ${sliderSl}.page-bottom .swiper-pagination-progressbar {
			height: ${pageHeight};
		}
		${sliderSl}.page-left .swiper-pagination-progressbar, ${sliderSl}.page-right .swiper-pagination-progressbar {
			width: ${pageHeight};
		}
		${pageSl} .swiper-pagination-progressbar-fill {
			background: ${pageColor};
		}
		${pageSl}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet {
			margin: 0 calc( ${pageGap} / 2);
		}
		${pageBulletSl} {
			width: ${pageWidth};
			height: ${pageHeight};
			color: ${pageColor};
			background: ${pageBG};
			border-radius: ${pageRadius};
		}

		${scrollbarSl} {
			display: ${scrollbar.enabled ? 'block' : 'none'};
			background-color: ${trackColor};
		}
		${scrollbarSl} .swiper-scrollbar-drag {
			background-color: ${thumbColor};
		}

		${slideSl} {
			padding: ${slidePadding};
			${borderCSS(slideBorder)};
			border-radius: ${slideRadius};
		}
		${slideSl} .slideContent {
			text-align: ${textAlign} !important;
			align-items: ${horizontalAlign} !important;
			justify-content: ${verticalAlign} !important;
			padding: ${contentPadding};
		}
		${slideSl} .slideContent > *{
			max-width: ${maxWidth};
		}

		${tabBreakpoint} {
			${mainSl} {
				${align.tablet && `justify-content: ${getFlexAlign(align.tablet)};`}
			}
			${mainSl} .${prefix} {
				${width.tablet && `width: ${width.tablet};`}
				${height.tablet && `height: ${height.tablet};`}
			}
		}
		
		${mobBreakpoint} {
			${mainSl} {
				${align.mobile && `justify-content: ${getFlexAlign(align.mobile)};`}
			}
			${mainSl} .${prefix} {
				${width.mobile && `width: ${width.mobile};`}
				${height.mobile && `height: ${height.mobile};`}
			}
		}

		${slides.map((slide, index) => {
			const { background, contentStyle = {} } = slide;
			const { color = '', bg = 'background-color: #0000;' } = contentStyle;

			const slideSl = `${sliderSl} .slide${index + 1}`;
			const pageSl = `${pageBulletSl}.background.page${index + 1}`;

			return `
				${slideSl} {
					${background}
				}
				${pageSl} {
					${background}
				}
				${slideSl} .slideContent {
					${color ? `color: ${color};` : ''}
					${bg}
				}
			`;
		}).join('')}
	`}} />;
}
export default Style;

const getFlexAlign = (align = 'center') => 'left' === align ? 'flex-start' : ('right' === align ? 'flex-end' : align);