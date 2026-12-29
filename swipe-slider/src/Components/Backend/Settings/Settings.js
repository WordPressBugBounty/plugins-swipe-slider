import { useState } from 'react';
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';

import { ImportBlockPreset } from '../../../../../pev-tools/Components';
import '../../../../../pev-tools/Components/style.scss';
import { ProModal } from '../../../../../pev-tools/ProControls';
import { updatedProperty } from '../../../../../pev-tools/helper/functions';
import { tabs } from '../../../helper/options';

import Slides from './General/Slides';
import Layout from './General/Layout';
import Options from './Options/Options';
import Style from './Style/Style';
import { ajaxHandles, planLink } from '../../../helper/data';

/* global evssLibraryConnected, evssCanConnectLibrary */

const Settings = (props) => {
	const { attributes, setAttributes, clientId, nonce, activeIndex, setActiveIndex, updateSlide, setContentPopup, isPro, isFr } = props;

	const [proModal, setProModal] = useState(false);

	const updateObject = (obj, val, ...props) => {
		setAttributes({ [obj]: updatedProperty(attributes[obj], val, ...props) });
	}

	const proProps = { isPro, setProModal }

	// const updateAllItem = (type, val, otherType = false) => {
	// 	const newSlides = [...slides];

	// 	newSlides.map((__, index) => {
	// 		if (otherType) {
	// 			newSlides[index][type][otherType] = val;
	// 		} else {
	// 			newSlides[index][type] = val;
	// 		}
	// 	});
	// 	setAttributes({ slides: newSlides });
	// }

	const attrProps = { attributes, setAttributes, proProps, isFr }

	return <>
		<InspectorControls className='pevBlockSidebar'>
			{/* <div className='pevInspectorInfo'></div> */}

			<ImportBlockPreset {...{ plugin: 'swipe-slider', block: 'swipe-slider', ajaxHandles, clientId, nonce, importType: 'after', isPro, planLink: evssPricingUrl || planLink, initialConnected: Boolean(evssLibraryConnected), canConnect: Boolean(evssCanConnectLibrary), showDisconnect: true }} />

			<TabPanel className='pevTabPanel' activeClass='activeTab' tabs={tabs}>{tab => <>
				{'general' === tab.name && <>
					<Slides {...attrProps} {...{ activeIndex, setActiveIndex, updateSlide, setContentPopup }} />


					<Layout {...attrProps} {...{ updateObject }} />
				</>}


				{'options' === tab.name && <Options {...attrProps} {...{ updateObject }} />}


				{'style' === tab.name && <Style {...attrProps} {...{ updateObject }} />}
			</>}</TabPanel>
		</InspectorControls>


		<ProModal proModal={proModal} setProModal={setProModal} link={evssPricingUrl || planLink}>
			<ul className='proFeatures'>
				<li>👉 <strong>Premium Patterns/Presets: </strong> Unlock professionally crafted patterns designed for dynamic, high-impact presentations.</li>

				<li>👉 <strong>Advanced Slider Effects: </strong> Cube, Flip, Coverflow, and Cards for dynamic presentations.</li>

				<li>👉 <strong>Creative Effect Presets: </strong> Unique slider effects to captivate users.</li>

				<li>👉 <strong>Transition: </strong> More timing function for transition effect.</li>

				<li>👉 <strong>Autoplay: </strong> Pause on mouse enter and disable on interaction options.</li>

				<li>👉 <strong>Navigation Customization: </strong> Hide on click, arrow icons, placement, and position.</li>

				<li>👉 <strong>Pagination Options: </strong> Background or number type, hide on click, side options.</li>

				<li>👉 <strong>Scrollbar Settings: </strong> Hide after interaction, and adjustable position.</li>

				<li>👉 <strong>Free Mode Control: </strong> Customize momentum ratio for the Free Mode.</li>

				<li>👉 <strong>Mousewheel Options: </strong> Invert scrolling, Release on Edges, Sensitivity options.</li>

				<li>👉 <strong>Centered Sliders: </strong> Enhanced visual focus for active slide.</li>

				<li>👉 <strong>Grab Cursor: </strong> Improved user interaction to slide.</li>
			</ul>
		</ProModal>
	</>
}
export default Settings;
