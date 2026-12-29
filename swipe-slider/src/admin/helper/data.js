import logoImg from '../../assets/logo.svg';

// Colors, texts and buttons of the dashboard pages
export const dashboard = {
	colors: {
		accent: '#ffa28f',
		dark: '#905a5e',
		light: '#ffbeb1',
		soft: '#fff2ef',
		background: '#fff6f4'
	},
	hero: {
		title: 'Create your first slider',
		description: 'Give each slide its own background and content, then add effects, autoplay, arrows and pagination.',
		search: 'Swipe Slider',
		buttons: [
			{ label: 'Create a page', href: 'post-new.php?post_type=page' },
			{ label: 'Open an existing page', href: 'edit.php?post_type=page' }
		]
	},
	guide: 'Go from an empty page to a published slider in four steps.',
	itemName: 'slider'
};

export const docsSteps = [
	{
		title: 'Add the block and slides',
		summary: 'Press + in the editor and search for “Swipe Slider”.',
		content: 'Open any post or page in the editor. Click the + button and search for “Swipe Slider” (in the Widgets category). Add the block, then add slides. Each slide can have its own background, colors and content.',
		figure: { type: 'inserter', label: 'Swipe Slider found in the block inserter', name: 'Swipe Slider' }
	},
	{
		title: 'Set how it moves',
		summary: 'Choose slides per view, the effect, autoplay and loop.',
		content: 'Set slides per view and spacing for mobile, tablet and desktop. Choose a transition effect, then turn on autoplay, loop, arrows, pagination, the scrollbar, or keyboard and mouse wheel control.',
		figure: {
			type: 'panel',
			label: 'Slider settings with effect, autoplay and loop, next to slides per view',
			panels: [
				{
					title: 'Slider',
					fields: [
						{ label: 'Effect', value: 'Fade' },
						{ type: 'toggle', label: 'Autoplay', isOn: true },
						{ type: 'toggle', label: 'Loop', isOn: true },
						{ type: 'toggle', label: 'Mouse wheel', isOn: false }
					]
				},
				{
					title: 'Slides per view',
					fields: [
						{ type: 'columns', label: 'Desktop', value: 3 },
						{ type: 'columns', label: 'Tablet', value: 2 },
						{ type: 'columns', label: 'Mobile', value: 1 }
					]
				}
			]
		}
	},
	{
		title: 'Style it or import a preset',
		summary: 'Change the arrows and dots, or start from a ready-made slider.',
		content: 'Set the width, height and alignment for each screen size, and style the arrows and pagination. To start from a ready-made slider, use <strong>Import Preset / Pattern / Demo</strong> in the block sidebar.',
		figure: {
			type: 'panel',
			label: 'Style settings for arrows and pagination',
			panels: [
				{
					title: 'Navigation',
					fields: [
						{ type: 'colors', label: 'Arrow color', colors: ['accent', 'dark', 'light'] },
						{ type: 'range', label: 'Arrow size', value: 40 },
						{ type: 'choice', label: 'Pagination', value: 'Bullets', options: ['Bullets', 'Fraction', 'Progress'] }
					]
				}
			]
		}
	},
	{
		title: 'Preview and publish',
		summary: 'Check desktop, tablet and mobile, then publish.',
		content: 'Switch between the desktop, tablet and mobile previews. Check that autoplay, arrows and effects work as you expect, then publish the page.',
		figure: { type: 'publish', label: 'Finished slider and the Publish button' }
	}
];

export const releaseTimeline = [
	{
		version: '0.25',
		date: '30th December 26',
		notes: [
			`<strong>Update:</strong> The default slide images are now included in the plugin instead of loading from another site. Sliders that still use the default slides will show the new images.`,
			`<strong>Security:</strong> Only administrators can connect or disconnect the Design Library, and the block output is escaped better.`,
			`<strong>Fix:</strong> Opting out now fully stops usage reports to Freemius.`,
			`<strong>Update:</strong> Imported designs are now added right after the current slider, instead of replacing it.`,
			`<strong>Fix:</strong> Imported designs now copy their images to your Media Library, and repeated clicks no longer import a design twice.`,
			`<strong>Fix:</strong> The Duplicate, Remove, and Add New Slide buttons work again.`,
			`<strong>Fix:</strong> Both arrows work again when the direction is Right to Left.`,
			`<strong>Improve:</strong> Redesigned dashboard with an illustrated start guide, an easier support page, and clearer pricing.`,
			`<strong>Update:</strong> Requires WordPress 6.6 or newer.`
		]
	},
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
	description: 'Swipe Slider is free to use. Pro adds more effects, patterns and controls. Pro Plus adds priority support.',
	features: [
		'Premium patterns and presets',
		'3-D effects: Cube, Flip, Coverflow and Cards',
		'Custom arrow, dot and scrollbar styles',
		'Mouse wheel and keyboard sensitivity',
		'Centered sliders'
	]
};

export const freemius = {
	id: '15953',
	plugin_id: '15953',
	public_key: 'pk_c06cb00eed004ae059030c3ad19d1',
	slug: 'swipe-slider',
	title: 'Swipe Slider',
	icon: logoImg,
	money_back_period: 14,
	money_back_period_monthly: 7,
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
					monthly: null,
					annual: 19.99,
					lifetime: 59.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '32654',
					licenses: 3,
					monthly: null,
					annual: 39.99,
					lifetime: 119.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '33060',
					licenses: 10,
					monthly: null,
					annual: 79.99,
					lifetime: 239.99,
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
					title: 'Unlock professionally crafted patterns for dynamic, high-impact sliders',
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
					monthly: null,
					annual: 24.99,
					lifetime: 74.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '32657',
					licenses: 3,
					monthly: null,
					annual: 49.99,
					lifetime: 149.99,
					is_hidden: false,
					currency: 'usd'
				},
				{
					id: '33061',
					licenses: 10,
					monthly: null,
					annual: 99.99,
					lifetime: 299.99,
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
					title: 'Unlock professionally crafted patterns for dynamic, high-impact sliders',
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
