import { useEffect } from 'react';

/**
 * Lock the page behind an open modal, as the Freemius SDK does.
 *
 * @param {boolean} isOpen - Whether the modal is open.
 */
const useModal = (isOpen) => {
	useEffect(() => {
		if (!isOpen) return;

		document.body.classList.add('has-fs-modal');
		return () => document.body.classList.remove('has-fs-modal');
	}, [isOpen]);
};

export default useModal;
