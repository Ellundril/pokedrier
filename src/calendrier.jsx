import Case from "./case/case.jsx";
export default function Calendrier() {
  let cases = [];
  for (let i = 1; i < 25; i++) {
    cases.push(
      <Case number={i} action={() => console.log("Case " + i)}></Case>,
    );
  }
  return cases;
}
