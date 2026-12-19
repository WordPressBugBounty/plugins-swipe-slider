const Modal = ({ isOpen, setIsOpen, children }) => {
	return isOpen && <div className='backendContentModal'>
		<div className='modalOverlay' onClick={() => setIsOpen(false)} />
		<div className='modalContent'>
			{children}
		</div>
	</div>
};
export default Modal;