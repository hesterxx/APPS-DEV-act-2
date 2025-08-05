import Button from "./Button";

function Profile() {
  const person = {
    name: "JuneMar Fajardo",
    role: "Basketball Player",
    avatar: "/junmar.png",
    description:
      "June Mar Fajardo is a Filipino professional basketball player known for his dominance in the Philippine Basketball Association (PBA)."
  };

  return (
    <div className="cmp-profile">
      <div className="cmp-profile_header">
        <img
          className="avatar"
          src={person.avatar}
          alt={person.name}
        />
        <h1>{person.name}</h1>
        <p>{person.role}</p>
      </div>
      <p className="cmp-profile_description">{person.description}</p>
      <Button />
    </div>
  );
}

export default Profile;
