import profilePic from "../assets/lasya.jpg";

function ProfileImage() {
  return (
    <img
      src={profilePic}
      alt="Profile"
      className="profile-img"
    />
  );
}

export default ProfileImage;
