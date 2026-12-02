import { useEffect, useState } from "react";
import Tile from "./Tile";

function App() {
    const numberOfFetchedPokemons = 1000;
    const maxScore = 9;
    const url = 'https://pokeapi.co/api/v2/pokemon/?offset=0&limit=' + numberOfFetchedPokemons;
    const options = { method: "GET" };
    const [pokemonList, setPokemonList] = useState([]);
    const [pokemon, setPokemon] = useState([]);
    const [tracking, setTracking] = useState([]);
    const [bestScore, setBestScore] = useState(0);
    const [currentScore, setCurrentScore] = useState(0);

    useEffect(() => {
        async function fetchPokemonList() {
            try {
                const response = await fetch(url, options);
                const data = await response.json();
                setPokemonList(getRandomPokemonList(data.results));
            } catch (error) {
                console.error(error);
            }
        }

        fetchPokemonList();
    }, []);

    useEffect(() => {
        if (pokemonList.length === 0) return;

        async function fetchPokemon() {
            try {
                const results = await Promise.all(
                    pokemonList.map(async (obj) => {
                        const response = await fetch(obj.url, options);
                        if (!response.ok) {
                            throw new Error(`HTTP error! status: ${response.status}`);
                        }
                        return response.json();
                    })
                );

                setPokemon(shuffleArray(results));

            } catch (error) {
                console.error(error);
            }
        }

        fetchPokemon();
    }, [pokemonList]);

    function handleGridClick(event) {
        const clickedTile = event.target.closest(".tile");
        if (!clickedTile) return;

        const pokemonId = clickedTile.dataset.id;
        setPokemon(shuffleArray(pokemon));

        if (tracking.includes(pokemonId)) {
            setBestScore((prev) => Math.max(prev, tracking.length));
            setTracking([]);
            setCurrentScore(0);
            return;
        }

        const nextTracking = [...tracking, pokemonId];
        const nextScore = nextTracking.length;

        if (nextScore === maxScore) {
            setBestScore((prev) => Math.max(prev, nextScore));
            setTracking([]);
            setCurrentScore(0);
            return;
        }

        setTracking(nextTracking);
        setCurrentScore(nextScore);
    }

    function shuffleArray(items) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function getRandomIntInclusive(min, max) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
    }

    function getRandomPokemonList(pokemonList) {
        const arr = [];
        while (arr.length < maxScore) {
            const tempPok = pokemonList[getRandomIntInclusive(1, numberOfFetchedPokemons)];
            if (arr.includes(tempPok)) {
                return;
            }
            arr.push(tempPok);

        }
        return arr;
    }

    return (
        <div className="main">
            <div className="score">
                <div className="current-score">Score: {currentScore}</div>
                <div className="best-score">Best score: {bestScore}</div>
            </div>
            <div className="tiles-grid" onClick={handleGridClick}>
                {pokemon.map((item) => (
                    <Tile key={item.id} pokemon={item} />
                ))}
            </div>
        </div>
    );
}

export default App;