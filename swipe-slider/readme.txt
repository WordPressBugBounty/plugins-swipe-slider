=== Swipe Slider - Responsive Gutenberg Carousel and Content Slider ===
Contributors: pluginenvision, freemius
Donate link: https://www.buymeacoffee.com/pluginenvision
Tags: block, gutenberg slider, carousel block, responsive slider, content slider
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 0.24
Requires PHP: 7.4
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Create responsive image and content sliders in Gutenberg with per-slide backgrounds, multiple transition effects, autoplay, navigation, pagination, and touch controls.

== Description ==

**Swipe Slider** adds a customizable slider block to the WordPress editor. Build each slide with nested block content, choose a color, gradient, or image background, then set how the slider behaves and responds to visitors.

Set the number of visible slides and spacing for desktop, tablet, and mobile. Configure transitions, autoplay, navigation, pagination, scrollbars, keyboard controls, and mousewheel interaction from the block settings.

= Free features =

* Build slides with Gutenberg content, including text, headings, buttons, and other blocks.
* Solid-color, gradient, and image backgrounds for individual slides.
* Responsive slides-per-view and spacing controls.
* Horizontal or vertical direction and RTL/LTR language direction.
* Slide, Fade, and Creative transition effects.
* Looping, autoplay delay, reverse autoplay, and stop-at-last-slide options.
* Navigation arrows, pagination styles, and draggable scrollbar.
* Free mode with sticky and momentum options.
* Keyboard, mousewheel, and accessibility settings.
* Import available patterns and presets from the editor.

= Pro features =

* Cube, Flip, Coverflow, and Cards effects, plus additional creative presets.
* Centered slides and grab cursor.
* More transition timing options.
* Additional autoplay, navigation, pagination, scrollbar, free-mode, and mousewheel controls.
* Premium patterns and presets.

See [Swipe Slider demos and plans](https://pluginenvision.com/plugins/swipe-slider/).

== How to use ==

1. In the block editor, add **Swipe Slider** from the Widgets category.
2. Add, remove, or reorder slides and edit each slide's content.
3. Set slide backgrounds, responsive layout, effects, and controls in the block settings.

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/swipe-slider` directory, or install the ZIP from **Plugins > Add New > Upload Plugin**.
2. Activate the plugin through the **Plugins** menu.
3. Open a page or post in the block editor and add **Swipe Slider**.

== Frequently Asked Questions ==

= Can I put Gutenberg blocks inside a slide? =
Yes. Slide content supports nested blocks, so you can build each slide with text, buttons, and other editor blocks.

= Can the slider show more than one slide at a time? =
Yes. Set the slides-per-view value for desktop, tablet, and mobile.

= Does Swipe Slider support touch screens? =
Yes. The slider supports swipe interaction and responsive layouts.

= Are all effects and presets included in the free version? =
Some effects, advanced settings, and premium designs require a Pro license.

= Where can I get support? =
Visit the [Swipe Slider support forum](https://wordpress.org/support/plugin/swipe-slider/) or [Plugin Envision support](https://pluginenvision.com/support/).

== Screenshots ==

1. Slider
2. Settings


== Changelog ==

= 0.24 - 19th December 26 =
* **New:** Explicit connection consent for the Design Library and integrated Freemius pricing in the Admin Dashboard.
* **Update:** Swiper (v14.5.0), Freemius SDK (v2.13.5), minimum PHP 7.4 requirement, and WordPress 7.2 compatibility.
* **Improve:** Admin Dashboard speed with local assets, plugin action links, and editor style synchronization.
* **Fix:** AJAX capability checks, remote image import validation, and block rendering security.

= 0.23 - 10th April 26 =
* **New:** Admin Dashboard providing a centralized interface.
* **Fix:** Data sanitization and input validation to address security vulnerabilities.

= 0.22 - 6th August 25 =
* Fix Import Presets/Patterns layout issue.

= 0.21 - 25th June 25 =
* Fix issue.

= 0.20 - 17th May 25 =
* Redesign Patterns/Presets import system.
* Update SDK.

= 0.19 - 3rd March 25 =
* Improve visibility on search.

= 0.18 - 22th February 25 =
* Optimize the plugin.

= 0.17 - 27th January 25 =
* Update SDK.

= 0.16 - 10th January 25 =
* Fix slide content not showing.

= 0.15 - 3rd January 25 =
* Fix navigation CSS.

= 0.14 - 13th December 24 =
* Update SDK.

= 0.11 - 6th November 24 =
* Optimization.

= 0.10 - 25th Oct 24 =
* Update SDK.

= 0.09 - 18th Oct 24 =
* Transition timing function.

= 0.08 - 11th Oct 24 =
* Import Patterns/Presets.

= 0.07 - 27th Sep 24 =
* Border and radius of the slide.

= 0.06 - 13th Aug 24 =
* Fix align issues.

= 0.05 - 4th Aug 24 =
* Add Columns, Grid, Group in content.

= 0.04 - 4th Aug 24 =
* Slide and Content Style.

= 0.03 - 27th Jul 24 =
* Add Multiple Slider Options.

= 0.02 - 27th May 24 =
* Add Slides per view and Space between.

= 0.01 =
* Initial Release.


== Third-Party Libraries ==


= Swiper =
* **Source:** [https://swiperjs.com/](https://swiperjs.com/)
* **GitHub:** [https://github.com/nolimits4web/swiper](https://github.com/nolimits4web/swiper)
* **License:** MIT – [https://github.com/nolimits4web/swiper/blob/master/LICENSE](https://github.com/nolimits4web/swiper/blob/master/LICENSE)
* **Version:** 14.5.0.
* **Purpose:** Renders the responsive, touch-enabled slider on the frontend. Swiper and its CSS are bundled into the plugin's local build assets; the plugin does not load Swiper from a CDN.

= Immer =
* **Source:** [Immer](https://github.com/immerjs/immer)
* **License:** MIT – [License](https://github.com/immerjs/immer/blob/main/LICENSE)
* **Version:** 11.2.14.
* **Purpose:** Simplifies immutable updates to block editor state.

= React Router DOM =
* **Source:** [React Router](https://github.com/remix-run/react-router)
* **License:** MIT – [License](https://github.com/remix-run/react-router/blob/main/LICENSE.md)
* **Version:** 7.18.7.
* **Purpose:** Provides routing for the plugin dashboard interface.

= Plugin Envision Freemius Lite integration =
* **Included in:** Free version only (local compatibility layer version 1.1.0, maintained by Plugin Envision).
* **Purpose:** Provides the Free version's Freemius connection and opt-in flow, records the install/consent state, and reports activation status. It is separate from the official Freemius WordPress SDK bundled with the Pro version.

== External Services ==

= Design Library =
The first time an administrator opens **Import Preset/Pattern/Demo**, it asks permission to connect to `demo.pluginenvision.com`. After permission is saved, opening the library requests slider template categories and listings. Requests include the plugin identifier, category, page number, and search text. When a design is imported, its content is sent to this site's WordPress AJAX handler. If the imported content references remote images, the site's server may request those image URLs and save the images to the Media Library. The administrator can disconnect the library from its window.

* Service: [Plugin Envision Design Library](https://demo.pluginenvision.com/)

= WordPress.org Plugins API =
When an administrator opens the plugin dashboard Welcome page, the "Extend your Website" card sends a GET request to the WordPress.org Plugins API to list other plugins by Plugin Envision and loads their plugin icons from WordPress.org. No site content, license keys, or user account data are sent.

* Service: [WordPress.org Plugins API](https://api.wordpress.org/)
* Privacy: [WordPress.org Privacy Policy](https://wordpress.org/about/privacy/)

= Sample slider images =
The default slider content (`src/block.json`) and starter patterns (`src/patterns.json`) reference sample images hosted on `i.ibb.co`. A visitor's browser requests an image when a page displays a slide that uses it. Replacing those sample images removes the corresponding requests.

* Service: [ImgBB image hosting](https://i.ibb.co/)

= Freemius =

The Free version uses Plugin Envision's bundled Freemius Lite integration, not the official Freemius WordPress SDK. If an administrator selects **Allow & Continue** in its opt-in screen, it sends the plugin identifier, slug, version, and SDK version; site URL and title; WordPress and PHP versions; site language; a site identifier; and the administrator's name and email to Freemius. The connection also enables diagnostic install reporting. A separate control in the opt-in screen governs whether the installed plugins and themes list is shared. Administrators can dismiss the connection prompt or change tracking from the Plugins page.


* Service: [Freemius](https://freemius.com/)
* Terms: [Freemius Terms of Service](https://freemius.com/terms/)
* Privacy: [Freemius Privacy Policy](https://freemius.com/privacy/)
