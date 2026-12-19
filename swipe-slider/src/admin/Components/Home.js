import AdminHome from '@pev-tools/Admin/Home';
import Features from '@pev-tools/Admin/Home/Features';
import ReleaseTimeline from '@pev-tools/Admin/ReleaseTimeline';
import ProAds from '@pev-tools/Admin/ProAds';
import { releaseTimeline, proAdvertise } from '../helper/data';

const Home = (props) => {
	const { features, isPro } = props;

	return <AdminHome {...props}>
		<Features {...{ features }} />

		<div style={{
			display: 'grid',
			gridTemplateColumns: isPro ? '1fr' : 'repeat(auto-fit, minmax(400px, 1fr))',
			gap: '28px'
		}}>
			<ReleaseTimeline {...props} releaseTimeline={releaseTimeline} />

			{!isPro && <ProAds {...props} proAdvertise={proAdvertise} />}
		</div>
	</AdminHome>
}
export default Home;