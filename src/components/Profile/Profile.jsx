import "./Profile.css";
import PencilLight from "../../assets/images/pencil-light.svg";
import Pencil from "../../assets/images/pencil.svg";
import Plus from "../../assets/images/plus.svg";

function Profile({ openEditProfileModal, openNewPostModal, userData }) {
  return (
    <section className="profile page__section">
      <div className="profile__avatar-container">
        <img
          src={userData?.avatar}
          alt="The current user's avatar."
          className="profile__avatar"
        />
        <button type="button" className="profile__avatar-btn">
          <img src={PencilLight} alt="Pencil icon" />
        </button>
      </div>
      <div className="profile__column">
        <h1 className="profile__name">{userData?.name}</h1>
        <p className="profile__description">{userData?.about}</p>
        <button
          className="profile__edit-btn"
          type="button"
          onClick={openEditProfileModal}
        >
          <img src={Pencil} alt="Pencil icon" />
          Edit Profile
        </button>
      </div>
      <button
        className="profile__new-post-btn"
        type="button"
        onClick={openNewPostModal}
      >
        <img src={Plus} alt="Plus icon" /> New Post
      </button>
    </section>
  );
}

export default Profile;
