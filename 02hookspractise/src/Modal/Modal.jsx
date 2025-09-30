import ReactDom from 'react-dom';

function Modal ({isOpen, children}) {
    if(!isOpen) return null;
    return ReactDom.createPortal(
        <div style={{position: 'fixed', top: '200px', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', backgroundColor: 'purple', padding: '20px'}}>{children}</div>,
        document.body
    )
}
export default Modal