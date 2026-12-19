import { Outlet, Link, useLocation } from 'react-router-dom';

import { Header } from '@pev-tools/Admin';

const navigation = [
	{ name: 'Welcome', to: '/welcome' },
	{ name: 'Start Guide', to: '/start-guide' },
	{ name: 'Pricing', to: '/pricing' },
	{ name: 'Shortcode', to: '/shortcode' },
	{ name: 'Settings', to: '/settings' },
	{ name: 'Support', to: '/support' }
];

const Layout = (props) => {
	const { plan, isPro } = props;
	const planName = plan?.name || 'free';

	const location = useLocation();

	return <div className='pevDashboard'>
		<Header {...props}>
			<nav className='pevDashboardNav'>
				{navigation
					?.filter(({ to }) => {
						if (isPro && to === '/feature-compare') return false;
						if (planName === 'proplus' && to === '/pricing') return false;
						return true;
					})
					?.map(({ icon, name, to }) => <Link
						key={to}
						className={`navLink ${location.pathname === to ? 'active' : ''}`}
						to={to}
					>
						{icon} {name}
					</Link>)}
			</nav>
		</Header>

		<main className='pevDashboardMain'>
			<Outlet />
		</main>
	</div>
}
export default Layout;