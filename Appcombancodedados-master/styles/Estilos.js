import { StyleSheet } from 'react-native';

export default StyleSheet.create({

    safeAreaViewContainer: { flex: 1, backgroundColor: '#4e1b2cff', padding: 30 },
 
    textoTitulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color:'white', textAlign:'center', marginTop:'15'},


    camposCadastroContainer: { marginBottom: 30, marginTop: 30 },

    campoTexto: {
        color: '#4e1b2cff',
        fontWeight:'700',
        borderWidth: 2,
        borderColor: '#000000ff',
        borderRadius: 8,
        padding: 20,
        marginBottom: 12,
        backgroundColor:'pink',
        borderColor:'black'
    },

    botaoAdicionar: {
    backgroundColor: '#f7ebf0ff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
   },

    botaoTexto: {
      color: '#000000ff',
      fontWeight: 'bold',
       fontSize: 16
   },



    tarefaItemContainer: {
      backgroundColor: '#b6788bff',
      padding: 15,
      borderRadius: 8,
      marginVertical: 6,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    tarefaItemNome: { fontSize: 16, fontWeight: 'bold', color:'black' },
    tarefaItem: { color: '#ffffffff', fontWeight:'700'},
    tarefaItemBtnExcluirText: { color: 'black', fontWeight: 'bold' },

});