import { createRoot } from 'react-dom';
import OptInForm from './Components/OptInForm';
import OptOutDialog from './Components/OptOutDialog';
import UninstallSurvey from './Components/UninstallSurvey';
import './style.scss';

const views = {
	'opt-in': OptInForm,
	'opt-out': OptOutDialog,
	survey: UninstallSurvey
};

document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.pev-fs-lite-root[data-view]').forEach((root) => {
		const View = views[root.dataset.view];

		if (View && !root.dataset.rendered) {
			root.dataset.rendered = '1';
			createRoot(root).render(<View data={JSON.parse(root.dataset.info)} />);
		}
	});
});
