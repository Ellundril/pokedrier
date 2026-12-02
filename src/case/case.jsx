import "./case.css";

export default function Case({ number, action }) {
  return (
    <button className="case" id={number} onClick={action}>
      {number}
    </button>
  );
}
