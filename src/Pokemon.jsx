export default function Pokemon({ objet }) {
  return (
    <div className="pokemon">
      <h2 className="nom">{objet.nom}</h2>
      <img src={objet.image} alt={objet.nom} height="75" width="75" />
      <p className="types">{objet.types[0].name}</p>
    </div>
  );
}
