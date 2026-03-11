import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, ScrollView, View } from "react-native";
import PokemonCard from "../components/PokemonCards";

export default function Index() {

  const [pokemons, setPokemons] = useState<any[]>([]);

  useEffect(() => {
    console.log("Entre en pantalla")
    getPokemons();
  },[]); 

  const getPokemons = async () => {
    const URL = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0"

    const response = await fetch(URL,{method: "GET",});
    console.log(response);

    const data = await response.json();
    console.log(data);

    setPokemons(data.results);
  };

  return (
    <ScrollView>
      <Button title="new Screen" onPress={() => router.push("/new-screen")} />
      <Button title="pokemon" onPress={() => router.push("/pokemon")} />
      <Button title="dynamic route" onPress={() => router.push("/pokemon/[name]")} />
      <View>
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} />
        ))}
      </View>
    </ScrollView>
  );
}

