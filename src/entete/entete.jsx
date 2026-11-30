import "./entete.css";
export default function Entete() {
  return (
    <header className="entete">
      <span className="pokeball">
        <img src="./src/assets/img/pokeball.png" alt="pokeball" width="50" />
      </span>
      <h1 className="titre">Pokédrier de l'avent</h1>
      <span className="pokeball">
        <img src="./src/assets/img/pokeball.png" alt="pokeball" width="50" />
      </span>
    </header>
  );
}
