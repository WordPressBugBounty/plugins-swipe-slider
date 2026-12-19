import { createRoot } from 'react-dom/client';

import '@pev-tools/Admin/style.scss';
import './dashboard.scss';
import App from './Components/App';

document.addEventListener('DOMContentLoaded', () => {
	const dashboardEl = document.getElementById('evssDashboard');

	if (dashboardEl) {
		const info = JSON.parse(dashboardEl.dataset.info);

		createRoot(dashboardEl).render(<App {...info} />);

		dashboardEl.removeAttribute('data-info');
	}
});