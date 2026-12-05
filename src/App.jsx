import { useState, useEffect } from "react";
import Entete from "./entete/entete.jsx";
import Case from "./case/case.jsx";
import Pokemon from "./Pokemon.jsx";
import Collection from "./Collection.jsx";
import { formaterDonnee, setupCases } from "./utils.js";

const date = new Date();
const today = date.getDate();

function App() {
  // const [pokemonsOuverts, setPokemonOuverts] = useState([]);
  const [newPokemon, setNewPokemon] = useState(null);
  // const [numero, setNumero] = useState(0);
  const [cases, setCases] = useState([]);
  const [listePokemon, setListePokemon] = useState([]);

  const URL = `https://tyradex.app/api/v1/pokemon/`;

  function onOpen(numeroCase) {
    if (numeroCase > today) {
      return alert("Que d'impatience ... ");
      // cases[numeroCase].open = true;
    }
    console.log(numeroCase);
    getPokemon(numeroCase * 3);
  }

  function ajoutPokemon(pokemon) {
    setListePokemon((previous) => [...previous, pokemon]);
    console.log(listePokemon);
    return listePokemon;
  }
  async function getPokemon(numero) {
    try {
      const response = await fetch(URL + numero);
      console.log(URL + numero);
      if (!response.ok) {
        throw new Error(`Une erreur est survenue : ${response.status}`);
      }
      const result = await response.json();
      const pokemon = formaterDonnee(result);
      setNewPokemon(pokemon);
      setListePokemon((previous) => [...previous, pokemon]);
    } catch (erreur) {
      console.error(erreur.message);
    } finally {
      console.log("pokemon capturé");
    }
  }

  useEffect(() => {
    const createdCases = setupCases();
    setCases(createdCases);
  }, []);

  return (
    <>
      <Entete></Entete>
      <section className="calendrier">
        {cases.map((jour) => (
          <Case
            key={jour.id}
            number={jour.id}
            action={() => onOpen(jour.id)}
          ></Case>
        ))}
      </section>
      {newPokemon !== null ? <Pokemon objet={newPokemon}></Pokemon> : ""}
      {newPokemon !== null && (
        <Collection listePokemon={listePokemon}></Collection>
      )}
    </>
  );
}
export default App;
