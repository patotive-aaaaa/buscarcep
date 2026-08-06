/*import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity} from "react-native";
import { api } from "../../services/api";

export default function Home() {
  const [cep, setCep] = useState("")
const [endereco, setEndereco] = useState<ViaCEPResponse | null>(null);


  async function buscarCep() {
    
    if (cep.length !== 8) {
    console.log("Digite um CEP válido.");
    return;
}
    console.log("O CEP digitado foi:", cep);

  } 

  return (
<View>
<Text> Procure o CEP</Text>

   <TextInput
        placeholder="Digite o CEP"
        keyboardType="numeric"
        maxLength={8}
        value={cep}
        onChangeText={setCep}
      />

   <TouchableOpacity onPress={buscarCep}>
        <Text>Buscar</Text>
      </TouchableOpacity>
</View>
  );
}
*/
import { useState } from "react";
import {View, Text, TextInput, TouchableOpacity, ActivityIndicator} from "react-native";
import { api } from "../../services/api";
import { ViaCEPResponse } from "../../types/cep";
import AddressInfo from "../../components/AddressInfo";
import { styles } from "./styles";

export default function Home() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState<ViaCEPResponse | null>(null);
  const [carregar, setCarregar] = useState(false);
  const [mensagem, setMensagem] = useState("");
  

  async function buscarCep() {

    if (cep.length !== 8) {
      setMensagem("Erro! Digite um CEP com 8 números.");
      return;
    }

    try {
      setCarregar(true);
      const resposta = await api.get<ViaCEPResponse>(`${cep}/json/`);

      if (resposta.data.erro) {
        setMensagem("Erro! CEP não encontrado.");
        setEndereco(null);
      } else {
        setEndereco(resposta.data);
        setMensagem("");
      }

    } catch {
      setMensagem("Erro! Não foi possível buscar o CEP.");

    } finally {
      setCarregar(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
      <Text style={styles.titulo}> Buscar CEP
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        keyboardType="number"
        maxLength={8}
        value={cep}
        onChangeText={(texto) =>
          setCep(texto.replace(/\D/g, ""))
        }
      />
      
      <TouchableOpacity
        style={[styles.botao, carregar && {opacity: 0.5}
        ]}
        onPress={buscarCep}
        disabled={carregar}
      >
        <Text style={styles.textoBotao}> Buscar
        </Text>
      </TouchableOpacity>
      
      {mensagem !== "" && (
  <Text style={styles.message}>
    {mensagem}
  </Text>
      )}

      {carregar && (
        <ActivityIndicator
          size="large"
          style={{ marginTop: 20 }}
        />
      )}

      {endereco && (
        <AddressInfo endereco={endereco} />
      )}
</View>
    </View>
  );
}