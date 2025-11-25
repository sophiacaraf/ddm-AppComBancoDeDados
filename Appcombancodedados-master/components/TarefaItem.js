import Estilos from '../styles/Estilos.js';
import { View, Text, TouchableOpacity } from 'react-native';

export default function TarefaItem({ id, conteudo, materia, professor, dataEntrega, onDelete }) {
  return (
    <View style={Estilos.tarefaItemContainer}>

      <View>
        <Text style={Estilos.tarefaItemNome}>{conteudo}</Text>
        <Text style={Estilos.tarefaItem}>Matéria: {materia}</Text>
        <Text style={Estilos.tarefaItem}>Professor: {professor}</Text>
        <Text style={Estilos.tarefaItem}>Prazo Final: {dataEntrega}</Text>
      </View>
      
      <TouchableOpacity onPress={() => onDelete(id)}>
        <Text style={Estilos.tarefaItemBtnExcluirText}>Excluir</Text>
      </TouchableOpacity>

    </View>
  );
}
