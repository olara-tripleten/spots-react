import Modal from "../Modal/Modal";
// Generic Reusable component
const ModalWithForm = ({ isOpen, onClose, title, onSubmit, children }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h3 className="modal__title">{title}</h3>
      <form className="modal__form" onSubmit={onSubmit}>
        {children}
        {/* Labels which will go here */}
        <button type="submit" className="modal__button">
          Save
        </button>
      </form>
    </Modal>
  );
};

export default ModalWithForm;
