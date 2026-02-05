import ModalWithForm from "../ModalWithForm/ModalWithForm";
const EditProfileModal = ({ activeModal, closeModal }) => {
  return (
    <ModalWithForm
      title="Edit Profile"
      onClose={closeModal}
      isOpen={activeModal === "edit-profile"}
    >
      <label className="modal__label" htmlFor="profile-name-input">
        Name
        <input
          id="profile-name-input"
          className="modal__input"
          name="name"
          placeholder="Type your name"
          type="text"
          minLength="2"
          maxLength="40"
          required
        />
        <span className="modal__error" id="profile-name-input-error"></span>
      </label>
      <label className="modal__label" htmlFor="profile-description-input">
        Description
        <input
          id="profile-description-input"
          className="modal__input"
          name="about"
          placeholder="Describe yourself"
          type="text"
          minLength="2"
          maxLength="200"
          required
        />
        <span
          className="modal__error"
          id="profile-description-input-error"
        ></span>
      </label>
    </ModalWithForm>
  );
};

export default EditProfileModal;
