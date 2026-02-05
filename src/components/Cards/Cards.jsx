import "./Cards.css";
import Card from "../Card/Card";

function Cards({ openPreviewModal, cards, handleCardLike }) {
  return (
    <section className="cards page__section">
      <ul className="cards__list">
        {cards.map((card) => {
          return (
            <Card
              handleCardLike={handleCardLike}
              key={card._id}
              id={card._id}
              isLiked={card.isLiked}
              openPreviewModal={openPreviewModal}
              title={card.name}
              link={card.link}
            />
          );
        })}
      </ul>
    </section>
  );
}

export default Cards;
