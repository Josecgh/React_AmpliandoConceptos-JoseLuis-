import './PokemonList.css'
import { useContext, useEffect, useMemo, useState } from "react";
import PokemonCard from "./PokemonCard"
import GetForm from './GetForm';
import { PokemonContext } from "../context/pokemon.context";

function PokemonList(props) {
  const { pokemons, setPokemons, fetchPokemon } = useContext(PokemonContext);

  useEffect(() => {
    getPokemons(1, 10)
  }, [])



  const getPokemons = async (from, to) => {
    const pkmnArray = [];

    for(let i = from; i <= to; i++){
      const pokemon = await fetchPokemon(i);
      pkmnArray.push(pokemon);
    }

    setPokemons(pkmnArray);
  }

  const pokemonCards = useMemo(() => pokemons.map((pokemon) => {
    return (
      <PokemonCard
        key={pokemon.id}
        pokemon={pokemon}
        selectPkmn={props.selectPkmn}
        selectPkmn2={props.selectPkmn2}
      ></PokemonCard>
    );
  }), [pokemons]);

  return (
    <div>
      <GetForm getPokemons={getPokemons}></GetForm>
      <ul className="pokemon-list">
        {pokemonCards}
      </ul>
    </div>
  )
}

export default PokemonList