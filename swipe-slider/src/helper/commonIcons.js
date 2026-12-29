import icons from './navIcons.json';

// render.php prints the same icons from navIcons.json.
export const navIcons = (type, size = 24) => icons[type] && <svg xmlns='http://www.w3.org/2000/svg' width={size} height={size} viewBox={icons[type].viewBox} fill='currentColor'>
	<path d={icons[type].path} />
</svg>;
