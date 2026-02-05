import "./Modal.css";
// Rafce -> React Arrow Functional Component Export

// Children prop: native react prop
// isOpen: a boolean value that determines
// whether the modal is open or not
const Modal = ({
  isOpen,
  onClose,
  modalModifier,
  closeButtonModifier,
  containerClass = "modal__content",
  children,
}) => {
  return (
    <div className={`modal ${isOpen && "modal_is-opened"} ${modalModifier}`}>
      <div className={containerClass}>
        <button
          aria-label="Close Modal"
          type="button"
          onClick={onClose}
          className={`modal__close ${closeButtonModifier}`}
        ></button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
