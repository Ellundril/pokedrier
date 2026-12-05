import Pokemon from "./Pokemon.jsx";
export default function Collection({ listePokemon }) {
  return (
    <section className="collection">
      <div className="pokemon-ouverts">
        {listePokemon.map((pokemon) => (
          <Pokemon objet={pokemon} key={pokemon.id}></Pokemon>
        ))}
      </div>
    </section>
  );
}
