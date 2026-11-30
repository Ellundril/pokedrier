import { useState, useEffect } from "react";
import Entete from "./entete/entete.jsx";
import Case from "./case/case.jsx";
import Calendrier from "./calendrier.jsx";

function App() {
  const { pokemonsOuverts, setPokemonOuverts } = useState([]);
  const { caseOpen, setCaseOpen } = useState(false);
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
