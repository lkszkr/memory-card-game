function Tile({ pokemon }) {
    return (
        <div className="tile" data-id={pokemon.id}>
            <h2>{pokemon.name}</h2>
            <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
            />
        </div>
    );
}

export default Tile;