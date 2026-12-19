import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import { StartGuide, Pricing, Shortcode, Support } from '@pev-tools/Admin';

import Layout from './Layout';
import Home from './Home';
import Settings from './Settings';
import useGetInfo from '../hook/useData';
import { docsSteps } from '../helper/data';

const App = (props) => {
	const info = useGetInfo(props);
	const { plan } = info;
	const planName = plan?.name || 'free';

	return <HashRouter>
		<Routes>
			<Route path='/' element={<Layout {...info} />}>
				<Route index element={<Home {...info} />} />

				<Route path='welcome' element={<Home {...info} />} />

				<Route path='start-guide' element={<StartGuide {...info} docsSteps={docsSteps} />} />

				{'proplus' !== planName && <Route path='pricing' element={<Pricing {...info} />} />}

				<Route path='shortcode' element={<Shortcode {...info} />} />

				<Route path='settings' element={<Settings {...info} />} />

				<Route path='support' element={<Support {...info} />} />

				<Route path='*' element={<Navigate to='/' replace />} />
			</Route>
		</Routes>
	</HashRouter>
}
export default App;