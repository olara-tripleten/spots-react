import ModalWithForm from "../ModalWithForm/ModalWithForm";
import useForm from "../../hooks/useForm";
const NewPostModal = ({ activeModal, closeModal, handlePostCard }) => {
  const { inputValues, handleChange, inputErrors } = useForm({
    link: "",
    name: "",
  });

  function handleSubmit(event) {
    event.preventDefault();
    handlePostCard(inputValues);
  }
  return (
    <ModalWithForm
      title="New Post"
      onClose={closeModal}
      isOpen={activeModal === "new-post"}
      onSubmit={handleSubmit}
    >
      <label className="modal__label" htmlFor="card-link-input">
        Image link
        <input
          id="card-link-input"
          className="modal__input"
          name="link"
          value={inputValues.link}
          onChange={handleChange}
          placeholder="Paste a link to the picture"
          required
          type="url"
        />
        <span className="modal__error" id="card-link-input-error">
          {inputErrors.link}
        </span>
      </label>
      <label className="modal__label" htmlFor="card-caption-input">
        Caption
        <input
          id="card-caption-input"
          className="modal__input"
          name="name"
          placeholder="Type your caption"
          type="text"
          onChange={handleChange}
          value={inputValues.name}
          minLength="2"
          maxLength="200"
          required
        />
        <span className="modal__error" id="card-caption-input-error">
          {inputErrors.name}
        </span>
      </label>
    </ModalWithForm>
  );
};

export default NewPostModal;
