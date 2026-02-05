import "./Card.css";

function Card({ title, link, id, isLiked, openPreviewModal, handleCardLike }) {
  function handlePreviewOpen() {
    openPreviewModal({ title, link });
  }

  return (
    <li className="card">
      <button
        aria-label="Delete card"
        className="card__delete-button"
        type="button"
      ></button>
      <img
        onClick={handlePreviewOpen}
        className="card__image"
        src={link}
        alt={title}
      />
      <div className="card__footer">
        <h2 className="card__title">{title}</h2>
        <button
          aria-label="Like card"
          className={`card__like-button ${isLiked && "card__like-button_active"}`}
          type="button"
          onClick={() => handleCardLike(id, isLiked)}
        ></button>
      </div>
    </li>
  );
}

export default Card;
