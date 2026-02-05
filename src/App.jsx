import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import Profile from "./components/Profile/Profile";
import Cards from "./components/Cards/Cards";
import Footer from "./components/Footer/Footer";
import NewPostModal from "./components/NewPostModal/NewPostModal";
import EditProfileModal from "./components/EditProfileModal/EditProfileModal";
import PreviewModal from "./components/PreviewModal/PreviewModal";
import api from "./utils/Api";

// To store any mutable data we need to use a state
function App() {
  // Data States:
  const [cards, setCards] = useState([]);
  const [user, setUser] = useState();

  // Modal States:
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);

  // Modal functions
  function openEditProfileModal() {
    setActiveModal("edit-profile");
  }

  function openNewPostModal() {
    setActiveModal("new-post");
  }

  function openPreviewModal(card) {
    setActiveModal("preview");
    setSelectedCard(card);
  }

  function closeModal() {
    setActiveModal(""); // Which means no modal will be rendered
  }

  // API Functions Handling
  function handlePostCard(cardData) {
    return api.createCard(cardData).then((newCard) => {
      setCards([newCard, ...cards]);
      closeModal();
    });
  }

  function handleCardLike(id, isLiked) {
    return api.likeCard(id, isLiked).then((updatedCard) => {
      // Updating a array element on a state in react
      const updatedCards = cards.map((card) =>
        card._id === id ? updatedCard : card,
      );
      setCards(updatedCards);
    });
  }
  useEffect(() => {
    // Async functions to update states
    api.getAppData().then(([cardsRes, userRes]) => {
      setUser(userRes);
      setCards(cardsRes);
    });
  }, []);

  return (
    <div className="page">
      <div className="page__content">
        <Header />
        <main className="content">
          <Profile
            userData={user}
            openNewPostModal={openNewPostModal}
            openEditProfileModal={openEditProfileModal}
          />
          <Cards
            handleCardLike={handleCardLike}
            cards={cards}
            openPreviewModal={openPreviewModal}
          />
        </main>
        <Footer />
      </div>
      {/* Edit Profile Modal */}
      <EditProfileModal activeModal={activeModal} closeModal={closeModal} />
      <NewPostModal
        handlePostCard={handlePostCard}
        activeModal={activeModal}
        closeModal={closeModal}
      />
      <PreviewModal
        activeModal={activeModal}
        closeModal={closeModal}
        card={selectedCard}
      />
    </div>
  );
}

export default App;
