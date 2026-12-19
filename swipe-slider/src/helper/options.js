import { __ } from '@wordpress/i18n';

import { GeneralTabIcon, OptionsTabIcon, StyleTabIcon } from '../../../pev-tools/Components/Utility';

import { navIcons } from './commonIcons';

export const tabs = [
	{ name: 'general', title: __('GENERAL', 'swipe-slider'), icon: <GeneralTabIcon /> },
	{ name: 'options', title: __('OPTIONS', 'swipe-slider'), icon: <OptionsTabIcon /> },
	{ name: 'style', title: __('STYLE', 'swipe-slider'), icon: <StyleTabIcon /> }
];
export const creativeEffectTabs = [
	{ name: 'prev', title: __('Previous Slide', 'swipe-slider') },
	{ name: 'next', title: __('Next Slide', 'swipe-slider') },
];

export const bgTypes = [
	{ label: __('Color', 'swipe-slider'), value: 'color' },
	{ label: __('Gradient', 'swipe-slider'), value: 'gradient' },
	{ label: __('Image', 'swipe-slider'), value: 'image' }
];

export const langs = [
	{ label: __('Left to Right', 'swipe-slider'), value: 'ltr' },
	{ label: __('Right to Left', 'swipe-slider'), value: 'rtl' }
];
export const slideDirections = [
	{ label: __('Horizontal', 'swipe-slider'), value: 'horizontal' },
	{ label: __('Vertical', 'swipe-slider'), value: 'vertical' }
];
export const loopModes = [
	{ label: __('Disabled', 'swipe-slider'), value: 'disabled' },
	{ label: __('Loop', 'swipe-slider'), value: 'loop' },
	{ label: __('Rewind', 'swipe-slider'), value: 'rewind' }
];
export const effects = [
	{ label: __('Slide', 'swipe-slider'), value: 'slide' },
	{ label: __('Fade', 'swipe-slider'), value: 'fade' },
	{ label: __('Cube', 'swipe-slider'), value: 'cube' },
	{ label: __('Flip', 'swipe-slider'), value: 'flip' },
	{ label: __('Coverflow', 'swipe-slider'), value: 'coverflow' },
	{ label: __('Cards', 'swipe-slider'), value: 'cards' },
	{ label: __('Creative', 'swipe-slider'), value: 'creative' },
];
export const presets = [
	{ label: __('Default', 'swipe-slider'), value: 'default' },
	{ label: __('Preset 1', 'swipe-slider'), value: 'preset1' },
	{ label: __('Preset 2', 'swipe-slider'), value: 'preset2' },
	{ label: __('Preset 3', 'swipe-slider'), value: 'preset3' },
	{ label: __('Preset 4', 'swipe-slider'), value: 'preset4' },
	{ label: __('Preset 5', 'swipe-slider'), value: 'preset5' },
	{ label: __('Preset 6', 'swipe-slider'), value: 'preset6' }
];
export const timingFunctions = [
	{ label: __('Ease', 'swipe-slider'), value: 'cubic-bezier(0.25, 0.1, 0.25, 1.0)' },
	{ label: __('Ease In', 'swipe-slider'), value: 'cubic-bezier(0.42, 0, 1.0, 1.0)' },
	{ label: __('Ease Out', 'swipe-slider'), value: 'cubic-bezier(0, 0, 0.58, 1.0)' },
	{ label: __('Ease In Out', 'swipe-slider'), value: 'cubic-bezier(0.42, 0, 0.58, 1.0)' },
	{ label: __('Linear', 'swipe-slider'), value: 'cubic-bezier(0.0, 0.0, 1.0, 1.0)' }
];

export const navIconsOptions = [
	{ label: __('chevron', 'swipe-slider'), value: 'chevron' },
	{ label: __('angle', 'swipe-slider'), value: 'angle' },
	{ label: __('angles', 'swipe-slider'), value: 'angles' },
	{ label: __('arrow', 'swipe-slider'), value: 'arrow' },
	{ label: __('arrowLong', 'swipe-slider'), value: 'arrowLong' },
	{ label: __('circleArrowFill', 'swipe-slider'), value: 'circleArrowFill' },
	{ label: __('circleFill', 'swipe-slider'), value: 'circleFill' },
	{ label: __('circle', 'swipe-slider'), value: 'circle' },
	{ label: __('long', 'swipe-slider'), value: 'long' },
	{ label: __('caret', 'swipe-slider'), value: 'caret' },
	{ label: __('squareCaret', 'swipe-slider'), value: 'squareCaret' },
	{ label: __('squareCaretFill', 'swipe-slider'), value: 'squareCaretFill' },
	{ label: __('circleChevron', 'swipe-slider'), value: 'circleChevron' },
	{ label: __('play', 'swipe-slider'), value: 'play' },
	{ label: __('forward', 'swipe-slider'), value: 'forward' },
].map(({ label, value }) => ({ label, value, icon: navIcons(value, 18) }));

export const placements = [
	{ label: __('Inside', 'swipe-slider'), value: 'inside' },
	{ label: __('Outside', 'swipe-slider'), value: 'outside' }
];

export const navPositions = [
	{ label: __('Start(Top/Left)', 'swipe-slider'), value: 'start' },
	{ label: __('Center', 'swipe-slider'), value: 'center' },
	{ label: __('End(Bottom/Right)', 'swipe-slider'), value: 'end' }
];

export const scrollPositions = [
	{ label: __('Start(Top/Left)', 'swipe-slider'), value: 'start' },
	{ label: __('End(Bottom/Right)', 'swipe-slider'), value: 'end' }
];

export const pageTypes = [
	{ label: __('Bullets', 'swipe-slider'), value: 'bullets' },
	{ label: __('Background', 'swipe-slider'), value: 'background' },
	{ label: __('Number', 'swipe-slider'), value: 'number' },
	{ label: __('Progressbar', 'swipe-slider'), value: 'progressbar' },
	{ label: __('Fraction', 'swipe-slider'), value: 'fraction' }
];
export const sides = [
	{ label: __('Top', 'swipe-slider'), value: 'top' },
	{ label: __('Right', 'swipe-slider'), value: 'right' },
	{ label: __('Bottom', 'swipe-slider'), value: 'bottom' },
	{ label: __('Left', 'swipe-slider'), value: 'left' }
];