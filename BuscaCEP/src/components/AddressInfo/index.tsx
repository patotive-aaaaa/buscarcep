import { View, Text } from "react-native";
import { ViaCEPResponse } from "../../types/cep";
import { styles } from "./styles";

interface Props {
  endereco: ViaCEPResponse;
}

export default function AddressInfo({ endereco }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Rua: {endereco.logradouro}</Text>
      <Text style={styles.text}>Bairro: {endereco.bairro}</Text>
      <Text style={styles.text}>Cidade: {endereco.localidade}</Text>
      <Text style={styles.text}>UF: {endereco.uf}</Text>
      <Text style={styles.text}>CEP: {endereco.cep}</Text>
    </View>
  );
}