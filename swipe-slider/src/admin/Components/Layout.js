import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

import { Header } from '@pev-tools/Admin';
import { getColorVars } from '@pev-tools/Admin/helper/functions';

const navigation = [
	{ name: 'Welcome', to: '/welcome' },
	{ name: 'Start Guide', to: '/start-guide' },
	{ name: 'Shortcode', to: '/shortcode' },
	{ name: 'Settings', to: '/settings' },
	{ name: 'Support', to: '/support' },
	{ name: 'Pricing', to: '/pricing' }
];

const Layout = (props) => {
	const { display_name, colors, plan } = props;
	const { pathname } = useLocation();
	const currentPath = '/' === pathname ? '/welcome' : pathname;

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return <div className='pevDashboard' style={getColorVars(colors)}>
		<Header {...props}>
			<nav className='pevDashboardNav' aria-label={display_name}>
				{navigation.filter(({ to }) => !('proplus' === plan?.name && '/pricing' === to)).map(({ name, to }) => <Link
					key={to}
					className={currentPath === to ? 'active' : ''}
					aria-current={currentPath === to ? 'page' : undefined}
					to={to}
				>
					{name}
				</Link>)}
			</nav>
		</Header>

		<main className='pevDashboardContainer pevDashboardMain'>
			<Outlet />
		</main>
	</div>;
};
export default Layout;
