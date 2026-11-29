import { useState } from "react";
import Entete from "./entete/entete.jsx";
import Case from "./case/case.jsx";

function App() {
  return (
    <>
      <Entete></Entete>
      <Case
        number="1"
        action={() => {
          console.log("case 1");
        }}
      ></Case>
    </>
  );
}
export default App;
