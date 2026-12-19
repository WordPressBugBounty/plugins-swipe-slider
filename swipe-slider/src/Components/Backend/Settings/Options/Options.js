import { __ } from '@wordpress/i18n';

import Common from './Common';
import Effects from './Effects';
import Loop from './Loop';
import Autoplay from './Autoplay';
import Navigation from './Navigation';
import Pagination from './Pagination';
import Scrollbar from './Scrollbar';
import FreeMode from './FreeMode';
import KeyboardControl from './KeyboardControl';
import MousewheelControl from './MousewheelControl';
import ProAdsNotice from '../../../../../../pev-tools/ProControls/Advertise/Notice';

const Options = (props) => <>
	<Common {...props} />
	<Effects {...props} />
	<Loop {...props} />
	<Autoplay {...props} />
	<Navigation {...props} />
	<Pagination {...props} />
	<Scrollbar {...props} />
	<FreeMode {...props} />
	<KeyboardControl {...props} />
	<MousewheelControl {...props} />
</>
export default Options;
