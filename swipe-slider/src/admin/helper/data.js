import logoImg from '../../assets/logo.svg';

export const docsSteps = [
	{
		icon: <svg key="plus" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>,
		title: 'Insert the Block & Add Slides',
		content: `
			Open any post or page editor. Click the + button and search for "Swipe Slider" (in the Widgets category). Add the block to your canvas, then add slides — each slide supports a custom background (image, color, gradient) and inner content with its own color and background.
		`
	},
	{
		icon: <svg key="settings" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
			<path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>,
		title: 'Configure Slider Options',
		content: `
			Set slides per view and spacing per breakpoint (mobile, tablet, desktop). Choose a transition effect — Slide, Fade, Cube, Flip, Coverflow, Cards, or Creative. Enable Autoplay with delay, Loop mode, Navigation arrows, Pagination (bullets, fraction, progressbar), Scrollbar, Keyboard, and Mousewheel controls.
		`
	},
	{
		icon: <svg key="template" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
			<path d="M3 9H21M9 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>,
		title: 'Style the Slider & Import Presets',
		content: `
			Set the slider Width and Height per breakpoint, and content alignment (horizontal, vertical, text). Style each slide with padding, border, and radius. Customize navigation arrows (icon, size, color, placement) and pagination (size, color, gap, radius). Use the built-in "Import Preset / Pattern / Demo" option in the block sidebar to instantly apply a ready-made slider design from the library.
		`
	},
	{
		icon: '',
		title: 'Preview & Publish',
		content: `
			Toggle between desktop, tablet, and mobile views to check the slider looks great at every size. Verify autoplay, navigation, and effects work as expected, then click Publish to go live.
		`
	},
];

export const releaseTimeline = [
	{
		version: '0.24',
		date: '19th December 26',
		notes: [
			`<strong>New:</strong> Explicit connection consent for the Design Library and integrated Freemius pricing in the Admin Dashboard.`,
			`<strong>Update:</strong> Swiper (v14.5.0), Freemius SDK (v2.13.5), minimum PHP 7.4 requirement, and WordPress 7.2 compatibility.`,
			`<strong>Improve:</strong> Admin Dashboard speed with local assets, plugin action links, and editor style synchronization.`,
			`<strong>Fix:</strong> AJAX capability checks, remote image import validation, and block rendering security.`
		]
	},
	{
		version: '0.23',
		date: '10th April 26',
		notes: [
			`<strong>New:</strong> Admin Dashboard providing a centralized interface.`,
			`<strong>Fix:</strong> Data sanitization and input validation to address security vulnerabilities.`
		]
	},
	{
		version: '0.22',
		date: '6th August 25',
		notes: [
			`<strong>Fix:</strong> Import Presets/Patterns layout issue.`
		]
	},
	{
		version: '0.21',
		date: '25th June 25',
		notes: [
			`<strong>Fix:</strong> issue.`
		]
	},
	{
		version: '0.20',
		date: '17th May 25',
		notes: [
			`<strong>Improve:</strong> Redesign Patterns/Presets import system.`,
			`<strong>Update:</strong> SDK.`
		]
	},
	{
		version: '0.19',
		date: '3rd March 25',
		notes: [
			`<strong>Improve:</strong> visibility on search.`
		]
	}
];

export const proAdvertise = {
	title: 'Unlock Pro Features',
	description: 'Upgrade to Pro to access advanced features and templates.',
	features: [
		`Premium Patterns & Professionally Crafted Presets`,
		`Advanced 3-D Effects: Cube, Flip, Coverflow & Cards`,
		`Interactive Autoplay & Creative Transition Controls`,
		`Custom Navigation, Pagination & Scrollbar Styling`,
		`Advanced Mousewheel, Keyboard & Sensitivity Options`,
		`Centered Sliders & Enhanced Mobile Touch Interactions`
	],
	button: {
		text: 'Upgrade to Pro',
		link: '#pricing'
	}
}

export const freemius = {
	id: '15953',
	plugin_id: '15953',
	public_key: 'pk_c06cb00eed004ae059030c3ad19d1',
	slug: 'swipe-slider',
	title: 'Swipe Slider',
	icon: logoImg,
	money_back_period: 14,
	plans: [
		{
			id: '26592',
			name: 'free',
			title: 'Free',
			description: null,
			is_hidden: false,
			is_featured: false,
			trial_period: null,
			pricing: [],
			features: [
				{
					id: '17566',
					title: 'Seamless experience on responsive devices',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17567',
					title: 'Choose solid color, gradient, or image background for each slide',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17568',
					title: 'Add versatile content to each slide',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17569',
					title: 'Horizontal / Vertical and language direction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17570',
					title: 'Set an initial slide for a custom starting point',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17571',
					title: 'Utilize Slide, Fade, or Creative Effects with customized options',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17572',
					title: 'Control Transition Speed during sliding',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17573',
					title: 'Enable loop or rewind for continuous sliding',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17574',
					title: 'Autoplay with adjustable delay and direction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17575',
					title: 'Customizable navigation buttons/icons',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17618',
					title: 'Bullets, Progressbar, or Fraction Pagination',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17577',
					title: 'Draggable scrollbar with snap-on release',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17578',
					title: 'Free Mode with Sticky and Momentum',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17579',
					title: 'Navigate using keyboard arrow keys',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17580',
					title: 'Control the slider with mousewheel',
					description: null,
					is_featured: true,
					value: ''
				}
			]
		},
		{
			id: '26593',
			name: 'pro',
			title: 'Pro',
			description: null,
			is_hidden: false,
			is_featured: true,
			trial_period: 7,
			pricing: [
				{
					id: '32653',
					licenses: 1,
					monthly: 2.99,
					annual: 14.99,
					lifetime: 39.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '32654',
					licenses: 3,
					monthly: 3.99,
					annual: 29.99,
					lifetime: 79.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '33060',
					licenses: 10,
					monthly: 5.99,
					annual: 59.99,
					lifetime: 179.99,
					is_hidden: false,
					currency: 'usd'
				}
			],
			features: [
				{
					id: '17566',
					title: 'Seamless experience on responsive devices',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17567',
					title: 'Choose solid color, gradient, or image background for each slide',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17568',
					title: 'Add versatile content to each slide',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17569',
					title: 'Horizontal / Vertical and language direction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17570',
					title: 'Set an initial slide for a custom starting point',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17571',
					title: 'Utilize Slide, Fade, or Creative Effects with customized options',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17572',
					title: 'Control Transition Speed during sliding',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17573',
					title: 'Enable loop or rewind for continuous sliding',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17574',
					title: 'Autoplay with adjustable delay and direction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17575',
					title: 'Customizable navigation buttons/icons',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17618',
					title: 'Bullets, Progressbar, or Fraction Pagination',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17577',
					title: 'Draggable scrollbar with snap-on release',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17578',
					title: 'Free Mode with Sticky and Momentum',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17579',
					title: 'Navigate using keyboard arrow keys',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17580',
					title: 'Control the slider with mousewheel',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '18387',
					title: 'Standard Support for 1 Year',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '18350',
					title: 'Unlock professionally crafted patterns for dynamic, high-impact ',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17600',
					title: 'Advanced Effects: Cube, Flip, Coverflow',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17599',
					title: 'More timing function for transition effect',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17601',
					title: 'Creative Presets for Unique Slide Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17602',
					title: 'Autoplay Pause on Mouse Enter and disable on Interaction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17603',
					title: 'Choose Navigation Icons and Set Positions',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17604',
					title: 'Pagination with Background or Number',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17605',
					title: 'Adjustable Scrollbar Position',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17606',
					title: 'More Options for Navigation, Pagination, Scrollbar',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17607',
					title: 'Customize Free Mode Momentum Ratio',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17608',
					title: 'Invert Scroll, Edge Release, Sensitivity for Mousewheel',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17609',
					title: 'Centered Sliders for Visual Focus',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17610',
					title: 'Grab Cursor for Better Interaction',
					description: null,
					is_featured: true,
					value: ''
				}
			]
		},
		{
			id: '26594',
			name: 'proplus',
			title: 'Pro Plus',
			description: null,
			is_hidden: false,
			is_featured: false,
			trial_period: 7,
			pricing: [
				{
					id: '32656',
					licenses: 1,
					monthly: 3.99,
					annual: 19.99,
					lifetime: 49.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '32657',
					licenses: 3,
					monthly: 4.99,
					annual: 39.99,
					lifetime: 99.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '33061',
					licenses: 10,
					monthly: 6.99,
					annual: 69.99,
					lifetime: 199.99,
					is_hidden: false,
					currency: 'usd'
				}
			],
			features: [
				{
					id: '17566',
					title: 'Seamless experience on responsive devices',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17567',
					title: 'Choose solid color, gradient, or image background for each slide',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17568',
					title: 'Add versatile content to each slide',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17569',
					title: 'Horizontal / Vertical and language direction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17570',
					title: 'Set an initial slide for a custom starting point',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17571',
					title: 'Utilize Slide, Fade, or Creative Effects with customized options',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17572',
					title: 'Control Transition Speed during sliding',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17573',
					title: 'Enable loop or rewind for continuous sliding',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17574',
					title: 'Autoplay with adjustable delay and direction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17575',
					title: 'Customizable navigation buttons/icons',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17618',
					title: 'Bullets, Progressbar, or Fraction Pagination',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17577',
					title: 'Draggable scrollbar with snap-on release',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17578',
					title: 'Free Mode with Sticky and Momentum',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17579',
					title: 'Navigate using keyboard arrow keys',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17580',
					title: 'Control the slider with mousewheel',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '18387',
					title: 'Standard Support for 1 Year',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '18350',
					title: 'Unlock professionally crafted patterns for dynamic, high-impact ',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17600',
					title: 'Advanced Effects: Cube, Flip, Coverflow',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17599',
					title: 'More timing function for transition effect',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17601',
					title: 'Creative Presets for Unique Slide Effects',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17602',
					title: 'Autoplay Pause on Mouse Enter and disable on Interaction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17603',
					title: 'Choose Navigation Icons and Set Positions',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17604',
					title: 'Pagination with Background or Number',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17605',
					title: 'Adjustable Scrollbar Position',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17606',
					title: 'More Options for Navigation, Pagination, Scrollbar',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17607',
					title: 'Customize Free Mode Momentum Ratio',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17608',
					title: 'Invert Scroll, Edge Release, Sensitivity for Mousewheel',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17609',
					title: 'Centered Sliders for Visual Focus',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17610',
					title: 'Grab Cursor for Better Interaction',
					description: null,
					is_featured: true,
					value: ''
				},
				{
					id: '17613',
					title: 'Priority Support for 1 Year',
					description: null,
					is_featured: true,
					value: ''
				}
			]
		}
	]
};
