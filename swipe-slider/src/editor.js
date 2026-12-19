import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { sliderIcon } from './helper/icons';

registerBlockType(metadata, {
	icon: sliderIcon,

	edit: Edit,

	save: () => null
});