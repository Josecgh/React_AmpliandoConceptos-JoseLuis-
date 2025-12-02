import { useState } from "react";
import './GetForm.css';

function GetForm(props) {
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(10);

  const handleFromInput = (e) => {
    setFrom(e.target.value);
  }

  const handleToInput = (e) => {
    setTo(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    props.getPokemons(from, to);
  }

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <fieldset className="elementForm">
        <label htmlFor="to-pokemon">From: </label>
        <input
          type="number" 
          id="from-pokemon" 
          min={1} 
          onChange={handleFromInput} />
      </fieldset>
      <fieldset className="elementForm">
        <label htmlFor="to-pokemon">To: </label>
        <input
          type="number" 
          id="to-pokemon"
          onChange={handleToInput}
        />
      </fieldset>
      <button className="btn">Buscar pokemons</button>
    </form>
  )
}

export default GetForm