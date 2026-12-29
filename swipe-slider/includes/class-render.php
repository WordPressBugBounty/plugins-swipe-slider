<?php
namespace EVSS;

if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Prints the slider on the front end, so slides are visible before any JavaScript runs.
 * The editor preview uses src/Components/Common/Slider.js and Style.js. Keep both in step.
 */
class Render {
	const PRO_EFFECTS    = [ 'cube', 'flip', 'coverflow', 'cards' ];
	const SINGLE_EFFECTS = [ 'fade', 'cube', 'flip', 'cards', 'creative' ];

	public static function slider( $attributes ) {
		$slides  = array_values( array_filter( (array) ( $attributes['slides'] ?? [] ), 'is_array' ) );
		$options = self::options( $attributes['options'] ?? [] );
		$design  = (array) ( $attributes['design'] ?? [] );
		$layout  = (array) ( $attributes['layout'] ?? [] );
		$id      = wp_unique_id( 'evssSlider-' );
		$align   = self::text( $attributes['align'] ?? '' );
		$effect  = self::effect( $options );
		$nav     = self::group( $design, 'navigation', [ 'icon' => 'chevron', 'iconSize' => 44, 'placement' => 'inside', 'position' => 'center' ] );
		$views   = self::views( $options, $effect, count( $slides ) );
		$vertical = 'vertical' === $options['direction'];
		$start   = min( max( 0, (int) $options['initialSlide'] ), max( 0, count( $slides ) - 1 ) );

		// Sliders saved before the pause button existed do not have this key, so they keep their look.
		$has_pause = ! empty( $options['autoplay']['enabled'] ) && ! empty( $attributes['options']['autoplay']['pauseButton'] );

		$classes = [
			'swiper',
			$vertical ? 'swiper-vertical' : 'swiper-horizontal',
			'rtl' === $options['dir'] ? 'swiper-rtl' : '',
			empty( $options['navigation']['enabled'] ) ? '' : 'hasNav',
			'outside' === $nav['placement'] ? 'navOutside' : '',
			'page-' . self::pagination_side( $options, $design ),
			'scrollbar-' . self::text( $design['scrollbar']['position'] ?? 'end' ),
		];

		$script_options = $options;
		unset( $script_options['timingFunction'] );
		// Keep the widths as keys, also when there is only one breakpoint.
		$script_options['breakpoints'] = (object) $options['breakpoints'];

		ob_start();
		?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes( [ 'class' => "align$align" ] ) ); ?>
	id='<?php echo esc_attr( $id ); ?>'
	data-options='<?php echo esc_attr( wp_json_encode( $script_options, JSON_PARTIAL_OUTPUT_ON_ERROR ) ); ?>'
	data-assets='<?php echo esc_url( EVSS_DIR_URL . 'build/' ); ?>'
>
	<?php echo self::preload( $slides[ $start ]['background'] ?? '' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	<style><?php echo self::css( $id, $slides, $layout, $options, $design, $views, $effect, $start ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></style>
	<div class='evssSlider <?php echo esc_attr( $options['effect'] ); ?>Effect'>
		<div class='<?php echo esc_attr( implode( ' ', array_filter( $classes ) ) ); ?>' dir='<?php echo esc_attr( $options['dir'] ); ?>'>
			<div class='swiper-wrapper'>
				<?php foreach ( $slides as $index => $slide ) { ?>
					<div class='swiper-slide slide<?php echo esc_attr( $index + 1 ); ?>'><?php echo self::content( $slide['content'] ?? '' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
				<?php } ?>
			</div>
			<?php if ( ! empty( $options['scrollbar']['enabled'] ) ) { ?>
				<div class='swiper-scrollbar'></div>
			<?php }
			if ( ! empty( $options['pagination']['enabled'] ) ) { ?>
				<div class='swiper-pagination'></div>
			<?php }
			if ( ! empty( $options['navigation']['enabled'] ) ) {
				self::arrow( 'prev', __( 'Previous Slide', 'swipe-slider' ), $nav );
				self::arrow( 'next', __( 'Next Slide', 'swipe-slider' ), $nav );
			}
			if ( $has_pause ) { ?>
				<button type='button' class='evssPause' aria-label='<?php esc_attr_e( 'Pause slides', 'swipe-slider' ); ?>' data-play='<?php esc_attr_e( 'Play slides', 'swipe-slider' ); ?>' hidden>
					<svg class='pauseIcon' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M7 5h4v14H7zM13 5h4v14h-4z' /></svg>
					<svg class='playIcon' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M8 5v14l11-7z' /></svg>
				</button>
			<?php } ?>
		</div>
	</div>
</div>
		<?php
		return ob_get_clean();
	}

	private static function arrow( $side, $label, $nav ) {
		static $icons = null;
		if ( null === $icons ) {
			$icons = (array) wp_json_file_decode( EVSS_DIR_PATH . 'src/helper/navIcons.json', [ 'associative' => true ] );
		}

		$icon  = $icons[ self::text( $nav['icon'] ) ] ?? null;
		$class = "swiper-navigation swiper-button-$side nav-{$nav['placement']} navOn-{$nav['position']} {$side}Nav";
		?>
			<button type='button' class='<?php echo esc_attr( $class ); ?>' aria-label='<?php echo esc_attr( $label ); ?>'><?php if ( $icon ) { ?><svg xmlns='http://www.w3.org/2000/svg' width='<?php echo esc_attr( self::number( $nav['iconSize'] ) ); ?>' height='<?php echo esc_attr( self::number( $nav['iconSize'] ) ); ?>' viewBox='<?php echo esc_attr( $icon['viewBox'] ); ?>' fill='currentColor'><path d='<?php echo esc_attr( $icon['path'] ); ?>' /></svg><?php } ?></button>
		<?php
	}

	private static function content( $content ) {
		$html = '';
		foreach ( parse_blocks( self::text( $content ) ) as $block ) {
			$html .= render_block( $block );
		}
		$html = trim( str_replace( '<p></p>', '', wp_kses( $html, self::allowed_html() ) ) );

		return '' === $html ? '' : "<div class='slideContent'>$html</div>";
	}

	/** Saved options, with the block.json defaults for anything an older version did not save. */
	private static function options( $options ) {
		$options  = (array) $options;
		$type     = \WP_Block_Type_Registry::get_instance()->get_registered( 'evb/slider' );
		$defaults = $type->attributes['options']['default'] ?? [];

		foreach ( $defaults as $key => $default ) {
			if ( ! isset( $options[ $key ] ) ) {
				$options[ $key ] = $default;
			} elseif ( is_array( $default ) && 'breakpoints' !== $key ) {
				$options[ $key ] = (array) $options[ $key ] + $default;
			}
		}

		$options['breakpoints'] = (array) $options['breakpoints'];
		$options['effect']      = self::text( $options['effect'] );
		$options['dir']         = 'rtl' === $options['dir'] ? 'rtl' : 'ltr';

		return $options;
	}

	/** Saved design values for the given keys. Wrong types fall back to the default. */
	private static function group( $design, $key, $defaults ) {
		$saved = (array) ( $design[ $key ] ?? [] );
		foreach ( $defaults as $name => $default ) {
			if ( isset( $saved[ $name ] ) && ( is_array( $default ) || is_scalar( $saved[ $name ] ) ) ) {
				$defaults[ $name ] = $saved[ $name ];
			}
		}

		return $defaults;
	}

	/** The free version has no Pro effects, so designs that use them show the slide effect. */
	private static function effect( $options ) {
		return EVSS_IS_FR && in_array( $options['effect'], self::PRO_EFFECTS, true ) ? 'slide' : $options['effect'];
	}

	private static function pagination_side( $options, $design ) {
		$side = self::text( $design['pagination']['side'] ?? 'bottom' );

		if ( 'bullets' === $options['pagination']['type'] && ! empty( $options['pagination']['dynamicBullets'] ) ) {
			$first = in_array( $side, [ 'top', 'left' ], true );

			return 'vertical' === $options['direction'] ? ( $first ? 'left' : 'right' ) : ( $first ? 'top' : 'bottom' );
		}

		return $side;
	}

	/**
	 * What is on screen at each breakpoint before the script runs:
	 * slides per view, the gap, how many slides the row is moved by, and which slides are visible.
	 */
	private static function views( $options, $effect, $count ) {
		$single   = in_array( $effect, self::SINGLE_EFFECTS, true );
		$loop     = 'loop' === $options['loop']['mode'];
		$centered = ! EVSS_IS_FR && ! $single && ! empty( $options['centeredSlides'] );
		$start    = min( max( 0, (int) $options['initialSlide'] ), max( 0, $count - 1 ) );

		$points = [];
		foreach ( $single ? [] : $options['breakpoints'] as $width => $point ) {
			if ( is_numeric( $width ) && $width >= 0 && $width < 100000 ) {
				$points[ (int) $width ] = (array) $point;
			}
		}
		ksort( $points, SORT_NUMERIC );
		if ( ! isset( $points[0] ) ) {
			$points = [ 0 => [] ] + $points;
		}

		$views = [];
		foreach ( $points as $width => $point ) {
			$per   = self::limit( $point['slidesPerView'] ?? 1, 1, 100 );
			$shift = $loop || $centered ? $start : min( $start, max( 0, $count - $per ) );
			$first = $centered ? $start - (int) ceil( ( $per - 1 ) / 2 ) : (int) floor( $shift );
			$last  = $centered ? $start + (int) ceil( ( $per - 1 ) / 2 ) : (int) ceil( $shift + $per ) - 1;

			// These effects also show a part of the slides next to the active one.
			if ( 'cards' === $effect || 'creative' === $effect ) {
				$first -= 1;
				$last  += 'cards' === $effect ? 3 : 1;
			}

			// A loop shows the last slides before the first one, and the first slides after the last one.
			$lead = $loop && ! $single ? max( 0, -$first ) : 0;
			$tail = $loop && ! $single ? max( 0, $last + 1 - $count ) : 0;
			if ( $lead + $tail >= $count ) {
				$lead = 0;
				$tail = 0;
			}

			$visible = [];
			for ( $i = $first; $i <= $last; $i++ ) {
				$slide = $loop && $count ? ( ( $i % $count ) + $count ) % $count : $i;
				if ( $slide >= 0 && $slide < $count ) {
					$visible[ $slide ] = true;
				}
			}

			$views[ $width ] = [
				'per'     => $per,
				'gap'     => $single ? 0 : self::limit( $point['spaceBetween'] ?? 0, -9999, 9999 ),
				'shift'   => $shift + $lead - $tail,
				'lead'    => $lead,
				'tail'    => $tail,
				'offset'  => $centered ? ( $per - 1 ) / 2 : 0,
				'visible' => $visible,
			];
		}

		return $views;
	}

	private static function css( $id, $slides, $layout, $options, $design, $views, $effect, $start ) {
		$width      = (array) ( $layout['width'] ?? [] );
		$height     = (array) ( $layout['height'] ?? [] );
		$align      = (array) ( $layout['align'] ?? [] );
		$nav        = self::group( $design, 'navigation', [ 'iconSize' => 44, 'placement' => 'inside', 'color' => '' ] );
		$page       = self::group( $design, 'pagination', [ 'width' => '8px', 'height' => '8px', 'radius' => '50%', 'gap' => '8px', 'color' => '#333', 'background' => '#fff' ] );
		$scroll     = self::group( $design, 'scrollbar', [ 'trackColor' => '#0000001a', 'thumbColor' => '#00000080' ] );
		$slide      = self::group( $design, 'slide', [ 'padding' => '0px', 'border' => [], 'radius' => '0px' ] );
		$content    = self::group( $design, 'content', [ 'maxWidth' => '100%', 'textAlign' => 'left', 'horizontalAlign' => 'start', 'verticalAlign' => 'start', 'padding' => '15px' ] );
		$vertical   = 'vertical' === $options['direction'];
		$icon_size  = self::limit( $nav['iconSize'], 0, 9999 );
		$nav_space  = ! empty( $options['navigation']['enabled'] ) && 'outside' === $nav['placement'] ? self::number( $icon_size + 5 ) . 'px' : '0';
		$timing     = $options['timingFunction'];

		$main   = "#$id";
		$box    = "$main .evssSlider";
		$swiper = "$main .swiper";
		$bars   = "$swiper.swiper-" . ( $vertical ? 'vertical' : 'horizontal' ) . '.hasNav.navOutside';
		$paging = "$main .swiper-pagination";
		$bullet = "$paging .swiper-pagination-bullet";
		$item   = "$swiper .swiper-slide";

		$css  = self::rule( $main, [ 'justify-content' => self::flex_align( $align['desktop'] ?? '' ) ] );
		$css .= self::rule( $box, [
			'width'   => $width['desktop'] ?? '',
			'height'  => $height['desktop'] ?? '',
			'padding' => $vertical ? "$nav_space 0" : "0 $nav_space",
		] );
		$css .= self::rule( "$swiper .swiper-wrapper", [ '-webkit-transition-timing-function' => $timing, 'transition-timing-function' => $timing ] );
		$css .= self::rule( "$bars::before,$bars::after", [ $vertical ? 'height' : 'width' => $nav_space ] );
		$css .= self::rule( "$main .swiper-navigation", [ 'width' => self::number( $icon_size ) . 'px', 'height' => self::number( $icon_size ) . 'px', 'color' => $nav['color'] ] );

		$css .= self::rule( $paging, [ 'gap' => $page['gap'] ] );
		$css .= self::rule( "$paging.swiper-pagination-fraction", [ 'color' => $page['color'] ] );
		$css .= self::rule( "$paging.swiper-pagination-progressbar", [ 'background' => $page['background'] ] );
		$css .= self::rule( "$swiper.page-top .swiper-pagination-progressbar,$swiper.page-bottom .swiper-pagination-progressbar", [ 'height' => $page['height'] ] );
		$css .= self::rule( "$swiper.page-left .swiper-pagination-progressbar,$swiper.page-right .swiper-pagination-progressbar", [ 'width' => $page['height'] ] );
		$css .= self::rule( "$paging .swiper-pagination-progressbar-fill", [ 'background' => $page['color'] ] );
		$css .= self::rule( "$paging.swiper-pagination-bullets-dynamic .swiper-pagination-bullet", [ 'margin' => "0 calc( {$page['gap']} / 2)" ] );
		$css .= self::rule( $bullet, [
			'width'         => $page['width'],
			'height'        => $page['height'],
			'color'         => $page['color'],
			'background'    => $page['background'],
			'border-radius' => $page['radius'],
		] );

		$css .= self::rule( "$main .swiper-scrollbar", [ 'background-color' => $scroll['trackColor'] ] );
		$css .= self::rule( "$main .swiper-scrollbar .swiper-scrollbar-drag", [ 'background-color' => $scroll['thumbColor'] ] );

		$css .= self::rule( $item, [ 'padding' => $slide['padding'] ] + self::border( $slide['border'] ) + [ 'border-radius' => $slide['radius'] ] );
		$css .= self::rule( "$item .slideContent", [
			'text-align'      => self::important( $content['textAlign'] ),
			'align-items'     => self::important( $content['horizontalAlign'] ),
			'justify-content' => self::important( $content['verticalAlign'] ),
			'padding'         => $content['padding'],
		] );
		$css .= self::rule( "$item .slideContent > *", [ 'max-width' => $content['maxWidth'] ] );

		foreach ( [ 'tablet' => 1023, 'mobile' => 767 ] as $device => $max ) {
			$rules  = self::rule( $main, [ 'justify-content' => self::flex_align( $align[ $device ] ?? '' ) ] );
			$rules .= self::rule( $box, [ 'width' => $width[ $device ] ?? '', 'height' => $height[ $device ] ?? '' ] );
			$css   .= $rules ? "@media (max-width:{$max}px){{$rules}}" : '';
		}

		foreach ( $slides as $index => $data ) {
			$number     = $index + 1;
			$style      = (array) ( $data['contentStyle'] ?? [] );
			$background = self::backgrounds( $data['background'] ?? '' );
			$css       .= $background ? "$swiper .slide$number,$bullet.background.page$number{{$background}}" : '';
			$css       .= self::rule( "$swiper .slide$number .slideContent", [ 'color' => $style['color'] ?? '' ], self::backgrounds( $style['bg'] ?? 'background-color: #0000;' ) );
		}

		return $css . self::first_paint_css( $id, $slides, $views, $vertical, $effect, $options['dir'], $start );
	}

	/**
	 * Places the slides where Swiper will put them, so nothing moves when the script starts.
	 * Also holds back the pictures of slides that are off screen, until the page has loaded.
	 */
	private static function first_paint_css( $id, $slides, $views, $vertical, $effect, $dir, $start ) {
		$waiting = "#$id .evssSlider > .swiper:not(.swiper-initialized)";
		$size    = $vertical ? 'height' : 'width';
		$margin  = $vertical ? 'margin-bottom' : 'margin-inline-end';
		$sign    = ! $vertical && 'rtl' === $dir ? 1 : -1;
		$move    = "calc((var(--evss-shift) - var(--evss-offset)) * $sign * (100% + var(--evss-gap)) / var(--evss-per))";
		$css     = "$waiting > .swiper-wrapper{transform:translate3d(" . ( $vertical ? "0,$move,0" : "$move,0,0" ) . ')}';
		$css    .= "$waiting > .swiper-wrapper > .swiper-slide{{$size}:calc((100% - (var(--evss-per) - 1) * var(--evss-gap)) / var(--evss-per));$margin:var(--evss-gap)}";

		if ( in_array( $effect, self::SINGLE_EFFECTS, true ) ) {
			$css .= "$waiting > .swiper-wrapper > .swiper-slide:not(.slide" . ( $start + 1 ) . '){visibility:hidden}';
		}

		$widths = array_keys( $views );
		foreach ( $widths as $position => $width ) {
			$view = $views[ $width ];
			$rule = $waiting . '{--evss-per:' . self::number( $view['per'] ) . ';--evss-gap:' . self::number( $view['gap'] ) . 'px;--evss-shift:' . self::number( $view['shift'] ) . ';--evss-offset:' . self::number( $view['offset'] ) . '}';
			$hold = [];
			foreach ( $slides as $index => $slide ) {
				if ( $index < $view['tail'] || $index >= count( $slides ) - $view['lead'] ) {
					$rule .= "$waiting .slide" . ( $index + 1 ) . '{order:' . ( $index < $view['tail'] ? 1 : -1 ) . '}';
				}
				if ( empty( $view['visible'][ $index ] ) && false !== stripos( self::text( $slide['background'] ?? '' ), 'url(' ) ) {
					$hold[] = "#$id:not(.evssLoaded) .slide" . ( $index + 1 );
				}
			}
			$rule .= $hold ? implode( ',', $hold ) . '{background-image:none}' : '';

			$query = [];
			if ( $width > 0 ) {
				$query[] = "(min-width:{$width}px)";
			}
			if ( isset( $widths[ $position + 1 ] ) ) {
				$query[] = '(max-width:' . self::number( $widths[ $position + 1 ] - 0.02 ) . 'px)';
			}
			$css .= $query ? '@media ' . implode( ' and ', $query ) . "{{$rule}}" : $rule;
		}

		return $css;
	}

	/** Asks the browser to fetch the first picture early, only when the slider is near the top of the page. */
	private static function preload( $background ) {
		static $is_first = true;
		if ( ! $is_first || ! is_singular() || ! in_the_loop() || get_the_ID() !== get_queried_object_id() ) {
			return '';
		}
		$is_first = false;

		$content = (string) get_post()->post_content;
		$offset  = strpos( $content, '<!-- wp:evb/slider' );
		if ( false === $offset ) {
			return '';
		}
		$before = substr( $content, 0, $offset );
		if ( false !== strpos( $before, '<img' ) || strlen( wp_strip_all_tags( $before ) ) > 500 ) {
			return '';
		}

		if ( ! preg_match( '/url\(\s*(["\']?)(.+?)\1\s*\)/i', self::backgrounds( $background ), $match ) || 0 === stripos( $match[2], 'data:' ) ) {
			return '';
		}

		return "<link rel='preload' as='image' fetchpriority='high' href='" . esc_url( $match[2] ) . "' />";
	}

	private static function rule( $selector, $declarations, $extra = '' ) {
		$body = '';
		foreach ( $declarations as $property => $value ) {
			$value = self::value( $value );
			$body .= '' === $value ? '' : "$property:$value;";
		}
		$body .= $extra;

		return '' === $body ? '' : "$selector{{$body}}";
	}

	private static function text( $value ) {
		return is_scalar( $value ) && ! is_bool( $value ) ? (string) $value : '';
	}

	/** Saved number, kept inside a safe range. */
	private static function limit( $value, $min, $max ) {
		return (float) min( $max, max( $min, (float) self::text( $value ) ) );
	}

	/** Prints a number for CSS. PHP 7 would use a comma in some languages. */
	private static function number( $value ) {
		return rtrim( rtrim( number_format( self::limit( $value, -99999, 99999 ), 4, '.', '' ), '0' ), '.' );
	}

	/** One CSS value. Anything that could end the declaration, the rule or the style tag is dropped. */
	private static function value( $value ) {
		$value = trim( self::text( $value ) );

		if ( preg_match( '~[{}<>;:"\'\\\\@\x00-\x1f]|/\*|\*/|url\s*\(~i', $value ) ) {
			return '';
		}

		// The brackets must be balanced: an open one would swallow the rules after it.
		return preg_match( '~^([^()]|\((?1)*+\))*+$~', $value ) ? $value : '';
	}

	/** Slide backgrounds are saved as whole CSS declarations. Keeps only background properties. */
	private static function backgrounds( $css ) {
		$quoted = '"[^"]*"|\'[^\']*\'';
		$parens = "(?<parens>\\((?:[^()\"']++|$quoted|(?&parens))*+\\))";
		$css    = is_string( $css ) ? str_replace( '\\', '', preg_replace( '/[\x00-\x1f]/', ' ', $css ) ) : '';
		$result = '';

		if ( preg_match_all( "~(?:[^;\"'()]++|$quoted|$parens)++~", $css, $matches ) ) {
			foreach ( $matches[0] as $declaration ) {
				// Browsers read a malformed url() differently from the pattern above, so leave those out.
				$is_bad_url = preg_match( '/url\s*\(/i', preg_replace( "~url\\(\\s*(?:$quoted|[^\\s\"'()]*)\\s*\\)~i", '', $declaration ) );

				if ( ! $is_bad_url && preg_match( '/^\s*(background(?:-[a-z]+)*)\s*:\s*(\S.*)$/i', $declaration, $match ) ) {
					$result .= strtolower( $match[1] ) . ':' . str_replace( [ '<', '>', '{', '}', '/*' ], [ '%3C', '%3E', '%7B', '%7D', '/%2A' ], rtrim( $match[2] ) ) . ';';
				}
			}
		}

		return $result;
	}

	private static function border( $border ) {
		$border = array_values( (array) $border );
		if ( count( $border ) >= 4 ) {
			return [ 'border-top' => $border[0], 'border-right' => $border[1], 'border-bottom' => $border[2], 'border-left' => $border[3] ];
		}

		return $border ? [ 'border' => $border[0] ] : [];
	}

	private static function important( $value ) {
		$value = self::value( $value );

		return '' === $value ? '' : "$value !important";
	}

	private static function flex_align( $align ) {
		$align = self::text( $align );

		return [ 'left' => 'flex-start', 'right' => 'flex-end' ][ $align ] ?? $align;
	}

	private static function allowed_html() {
		global $allowedposttags;

		return wp_parse_args( [
			'style' => [],
			'svg' => [
				'xmlns' => [],
				'viewbox' => [],
				'width' => [],
				'height' => [],
				'fill' => [],
				'class' => []
			],
			'path' => [
				'd' => [],
				'fill' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'rect' => [
				'x' => [],
				'y' => [],
				'width' => [],
				'height' => [],
				'fill' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'circle' => [
				'cx' => [],
				'cy' => [],
				'r' => [],
				'fill' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'ellipse' => [
				'cx' => [],
				'cy' => [],
				'rx' => [],
				'ry' => [],
				'fill' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'line' => [
				'x1' => [],
				'y1' => [],
				'x2' => [],
				'y2' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'polyline' => [
				'points' => [],
				'fill' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'polygon' => [
				'points' => [],
				'fill' => [],
				'stroke' => [],
				'stroke-width' => [],
				'class' => []
			],
			'g' => [
				'fill' => [],
				'transform' => [],
				'class' => []
			],
			'title' => [],
			'desc' => [],
			'iframe' => [
				'src' => [],
				'width' => [],
				'height' => [],
				'frameborder' => [],
				'allowfullscreen' => [],
				'class' => []
			],
		], $allowedposttags );
	}
}
