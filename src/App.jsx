import { useState, useEffect } from "react";
import Entete from "./entete/entete.jsx";
import Case from "./case/case.jsx";
import Calendrier from "./calendrier.jsx";
import { formaterDonnee } from "./utils.js";

function App() {
  const { pokemonsOuverts, setPokemonOuverts } = useState([]);
  const { caseOpen, setCaseOpen } = useState(false);
  const URL = "https://tyradex.app/api/v1/pokemon/1";
  useEffect(() => {
    async function getPokemon() {
      try {
        const response = await fetch(URL);
        if (!response.ok) {
          throw new Error(`Une erreur est survenue : ${response.status}`);
        }
        const result = await response.json();
        const pokemon = formaterDonnee(result);
        return pokemon;
      } catch (erreur) {
        console.error(erreur.message);
      }
    }
  }, []);
  return (
    <>
      <Entete></Entete>
      <section className="calendrier">
        <Calendrier></Calendrier>
      </section>
    </>
  );
}
export default App;
