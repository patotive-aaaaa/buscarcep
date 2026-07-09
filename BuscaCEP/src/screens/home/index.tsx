import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity} from "react-native";
import { api } from "../../services/api";

export default function Home() {
  const [cep, setCep] = useState("")
const [endereco, setEndereco] = useState<any>(null);

  function buscarCep() {
    console.log("O CEP digitado foi:", cep);
  }


  return (
<View>
<Text> Procure o CEP</Text>

   <TextInput
        placeholder="Digite o CEP"
        value={cep}
        onChangeText={setCep}
      />

   <TouchableOpacity onPress={buscarCep}>
        <Text>Buscar</Text>
      </TouchableOpacity>
</View>
  );
}
