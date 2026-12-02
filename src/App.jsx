import { useState, useEffect } from "react";
import Entete from "./entete/entete.jsx";
import Case from "./case/case.jsx";
import Calendrier from "./calendrier.jsx";
import Pokemon from "./Pokemon.jsx";
import Card from "./Card.jsx";
import { formaterDonnee } from "./utils.js";

const date = new Date();
const today = date.getDate();
console.log(today);

function App() {
  // const [pokemonsOuverts, setPokemonOuverts] = useState([]);
  const [pokemon, setPokemon] = useState({});
  const [pokemonId, setPokemonId] = useState(0);
  const [numero, setNumero] = useState(0);
  const cases = [
    { id: 1, open: false },
    { id: 2, open: false },
    { id: 3, open: false },
    { id: 4, open: false },
    { id: 5, open: false },
    { id: 6, open: false },
    { id: 7, open: false },
    { id: 8, open: false },
    { id: 9, open: false },
    { id: 10, open: false },
    { id: 11, open: false },
    { id: 12, open: false },
    { id: 13, open: false },
    { id: 14, open: false },
    { id: 15, open: false },
    { id: 16, open: false },
    { id: 17, open: false },
    { id: 18, open: false },
    { id: 19, open: false },
    { id: 20, open: false },
    { id: 21, open: false },
    { id: 22, open: false },
    { id: 23, open: false },
    { id: 24, open: false },
  ];
  const URL = `https://tyradex.app/api/v1/pokemon/${pokemonId}`;

  function canOpen(numeroCase) {
    if (numeroCase <= today) {
      setPokemonId(numeroCase * 2);
      cases[numeroCase].open = true;
    } else {
      alert("Que d'impatience ... ");
    }
  }

  useEffect(() => {
    async function getPokemon() {
      try {
        const response = await fetch(URL);
        console.log(URL);
        if (!response.ok) {
          throw new Error(`Une erreur est survenue : ${response.status}`);
        }
        const result = await response.json();
        const pokemon = formaterDonnee(result);
        setPokemon(pokemon);
        console.log(pokemon);
      } catch (erreur) {
        console.error(erreur.message);
      } finally {
        console.log("pokemon capturé");
      }
    }
    getPokemon();
  }, [pokemonId]);

  return (
    <>
      <Entete></Entete>
      <section className="calendrier">
        {cases.map((jour) => (
          <Case
            key={jour.id}
            number={jour.id}
            action={() => {
              return canOpen(jour.id);
            }}
          ></Case>
        ))}
      </section>

      {pokemonId !== 0 ? (
        <div className="pokemon">
          <h2 className="nom">{pokemon.nom}</h2>
          <img src={pokemon.image} alt={pokemon.nom} height="75" width="75" />
          <p className="types">{pokemon.types[0].name}</p>
        </div>
      ) : (
        "problème"
      )}
    </>
  );
}
export default App;
