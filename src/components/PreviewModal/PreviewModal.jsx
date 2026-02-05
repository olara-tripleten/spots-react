import React from "react";
import Modal from "../Modal/Modal";
const PreviewModal = ({ activeModal, closeModal, card }) => {
  return (
    <Modal
      containerClass="modal__image-container"
      modalModifier="modal_type_image-preview"
      closeButtonModifier="modal__close_theme_light"
      onClose={closeModal}
      isOpen={activeModal === "preview"}
    >
      <img
        alt={card?.title}
        class="modal__image"
        src={card?.link}
        aria-label="Open picture modal"
      />
      <p class="modal__caption">{card?.title}</p>
    </Modal>
  );
};

export default PreviewModal;
