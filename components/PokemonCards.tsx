import { View, Text, Image } from "react-native";

//este componente espera recibir estos datos
interface Props {
  name: string;
  url: string;
}

export default function PokemonCard({ name, url }: Props) {
  // /significa que corta la URL   filter(Boolean) elimina los elemntos vacíos  pop() agarra el ultimo elemento
  const id = url.split("/").filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <View>
      <Image source={{ uri: imageUrl }} style={{ width: 100, height: 100 }} />
      <Text>{name}</Text>
    </View>
  );
}