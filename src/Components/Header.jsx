import { useState } from "react";
import "./Header.css";

function Header(props) {
  const [show, setShow] = useState(true);
  return (
    <div className="container">
      <h1 className="Header"> {props.title} </h1>
      <button onClick={() => setShow(!show)}> Light/Dark </button>
    </div>
  );
}
export default Header;
