import ProfileCard from "../components/ProfileCard";
import "./profilePage.css";

export default function ProfilePage() {
  const profiles = [
    { name: "Beatriz", age: 22, isStudent: true },
    { name: "Lucas", age: 25, isStudent: false },
    { name: "Mariana", age: 20, isStudent: true },
  ];

  return (
    <div className="page-container">
      <div className="main-card">
        <h1>Lista de Perfis</h1>
        <div className="cards-container">
          {profiles.map((profile, index) => (
            <ProfileCard key={index} {...profile} />
          ))}
        </div>
      </div>
    </div>
  );
}
