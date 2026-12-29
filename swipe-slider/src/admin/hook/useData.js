import { pluginSlug } from '../../helper/data';
import { dashboard, docsSteps, freemius, proAdvertise, releaseTimeline } from '../helper/data';
import featureImg from '../../assets/feature.svg';
import iconImg from '../../assets/icon.svg';

const useGetInfo = ({ version, isFr, plan = {}, miftah, wpVersion, phpVersion }) => {
	const isPro = 'free' !== plan?.name;
	const proSuffix = plan?.title ? ` ${plan?.title}` : '';

	return {
		slug: pluginSlug,
		name: `Swipe Slider${proSuffix} - Create responsive Gutenberg carousels and content sliders.`,
		display_name: `Swipe Slider${proSuffix}`,
		description: {
			excerpt: 'Create responsive image and content sliders with per-slide backgrounds, transition effects, autoplay, navigation, and pagination.',
		},
		assets: {
			icon: iconImg,
			feature: featureImg,
		},
		version,
		isFr,
		isPro,
		plan,
		license_key: miftah || '',
		freemius,
		proAdvertise,
		...dashboard,
		docsSteps,
		releaseTimeline,
		wpVersion,
		phpVersion,
		links: {
			org: `https://wordpress.org/plugins/${pluginSlug}/`,
			landing: `https://pluginenvision.com/plugins/${pluginSlug}/`,
			docs: '',
			pricing: '',
		},
		loading: false,
	};
};
export default useGetInfo;
