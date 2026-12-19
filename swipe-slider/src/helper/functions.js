export const shouldSingleSlide = (effect) => ['fade', 'cube', 'flip', 'cards', 'creative'].includes(effect);

export const creativeConfigByPreset = (preset) => {
	const baseConfig = {
		prev: {
			translate: [0, 0, 0],
			rotate: [0, 0, 0],
			opacity: 1,
			scale: 1,
			shadow: true,
			origin: "left bottom"
		},
		next: {
			translate: [0, 0, 0],
			rotate: [0, 0, 0],
			opacity: 1,
			scale: 1,
			shadow: true,
			origin: "left bottom"
		},
		limitProgress: 1,
		perspective: true,
		progressMultiplier: 1,
		shadowPerProgress: false
	};

	switch (preset) {
		case 'preset1':
			return {
				...baseConfig,
				prev: { ...baseConfig.prev, translate: [0, 0, -400] },
				next: { ...baseConfig.next, translate: [100, 0, 0] }
			};
		case 'preset2':
			return {
				...baseConfig,
				prev: { ...baseConfig.prev, translate: [-120, 0, -500] },
				next: { ...baseConfig.next, translate: [120, 0, -500] }
			};
		case 'preset3':
			return {
				...baseConfig,
				prev: { ...baseConfig.prev, translate: [-20, 0, -1] },
				next: { ...baseConfig.next, translate: [100, 0, 0] }
			};
		case 'preset4':
			return {
				...baseConfig,
				prev: { ...baseConfig.prev, translate: [0, 0, -800], rotate: [180, 0, 0] },
				next: { ...baseConfig.next, translate: [0, 0, -800], rotate: [-180, 0, 0] }
			};
		case 'preset5':
			return {
				...baseConfig,
				prev: { ...baseConfig.prev, translate: [-120, 0, -800], rotate: [0, 0, -90] },
				next: { ...baseConfig.next, translate: [120, 0, -800], rotate: [0, 0, 90] }
			};
		case 'preset6':
			return {
				...baseConfig,
				prev: { ...baseConfig.prev, translate: [-70, 0, -400], rotate: [0, -100, 0] },
				next: { ...baseConfig.next, translate: [70, 0, -400], rotate: [0, 100, 0] }
			};
		default:
			return baseConfig;
	}
};