
import './PokemonCard.css';
import React from 'react';

function PokemonCard(props) {
  
  const { pokemon, selectPkmn, selectPkmn2 } = props;

  console.log("Pokemon Card rendered");
  
  return pokemon.id ? (
    <li className="pokemon-card"
      onClick={() => selectPkmn(pokemon)}
      onAuxClick={() => selectPkmn2(pokemon)}
    >
      <h2 className="pokemon-name">{pokemon.name}</h2>
      <img
        src={pokemon.sprites.front_default}
        alt="pokemon img"
        className="pokemon-img" 
      />
      <h3 className="text">HP: {pokemon.stats[0].base_stat}</h3>
    </li>
  ) : (
    <p>Loading ...</p>
  )
}

export default React.memo(PokemonCard);
