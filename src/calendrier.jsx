import Case from "./case/case.jsx";

export default function Calendrier({ etatCases }) {
  let cases = [];
  for (let i = 1; i < 25; i++) {
    cases.push(<Case key={i} number={i}></Case>);
  }
  return cases;
}
