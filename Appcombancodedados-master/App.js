import Estilos from './styles/Estilos.js';
import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert } from 'react-native';
import { initDB, adicionarTarefa, listarTarefas, deletarTarefa } from './database';
import TarefaItem from './components/TarefaItem';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [conteudo, setConteudo] = useState('');
  const [materia, setMateria] = useState('');
  const [professor, setProfessor] = useState('');
  const [dataEntrega, setDataEntrega] = useState('');
  const [tarefas, setTarefas] = useState([]);

  async function carregarTarefas() {
    const lista = await listarTarefas();
    setTarefas(lista);
  }

  const prepararApp = async () => {
    await initDB();
    await carregarTarefas();
  };

  async function handleAdicionar() {
    if (!conteudo.trim() || !materia.trim() || !professor.trim() || !dataEntrega.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    await adicionarTarefa(conteudo, materia, professor, dataEntrega);

    setConteudo('');
    setMateria('');
    setProfessor('');
    setDataEntrega('');

    await carregarTarefas();
  }

  async function handleDeletar(id) {
    await deletarTarefa(id);
    await carregarTarefas();
  }

  useEffect(() => {
    prepararApp();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={Estilos.safeAreaViewContainer}>
        <Text style={Estilos.textoTitulo}> Meu Banco de Tarefas ETEC (com SQLite)</Text>

        
        <View style={Estilos.camposCadastroContainer}>

          <TextInput
            placeholder="Conteúdo da tarefa"
            value={conteudo}
            onChangeText={setConteudo}
            keyboardType='conteudo'
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="Matéria"
            value={materia}
            onChangeText={setMateria}
            keyboardType='materia'
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="Professor"
            value={professor}
            onChangeText={setProfessor}
            keyboardType='professor'
            style={Estilos.campoTexto}
          />
          <TextInput 
            placeholder="Data de entrega "
            value={dataEntrega}
            onChangeText={setDataEntrega}
            keyboardType='data-entrega'
            style={Estilos.campoTexto}
          />

          <TouchableOpacity 
                style={Estilos.botaoAdicionar} 
                onPress={handleAdicionar}>
             <Text style={Estilos.botaoTexto}>Adicionar Tarefa</Text>
           </TouchableOpacity>

        </View>








      
        <FlatList
          data={tarefas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TarefaItem
              id={item.id}
              conteudo={item.conteudo}
              materia={item.materia}
              professor={item.professor}
              dataEntrega={item.dataEntrega}
              onDelete={handleDeletar}
            />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
