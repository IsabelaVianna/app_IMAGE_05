import React from 'react';
import { Image, Text, View } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#FFF0F5' }}>

      <View style={{
        backgroundColor: '#F4A7C3',paddingTop: 55,paddingBottom: 15,alignItems: 'center',}}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#7D3C5E' }}>
          Café dos Gatinhos
        </Text>
        <Text style={{ fontSize: 11, color: '#7D3C5E', letterSpacing: 2, marginTop: 3 }}>
          PARA AMANTES DE GATOS
        </Text>
      </View>

      <View style={{ height: 8, backgroundColor: '#F9C6D8' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

        <Image
          source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Kittyply_edit1.jpg/1200px-Kittyply_edit1.jpg' }}
          style={{width: 180,height: 180,borderRadius: 90,borderWidth: 4, borderColor: '#F4A7C3',}}
        />

        <Text style={{ marginTop: 30, fontSize: 17, color: '#7D3C5E', textAlign: 'center', lineHeight: 27, fontWeight: '500',}}>
          Venha tomar um café quentinho{'\n'}
          com nossos gatinhos fofos.{'\n'}
          Aqui o stress não existe!
        </Text>

      </View>

      <View style={{ height: 55, backgroundColor: '#F4A7C3' }} />

    </View>
  );
}

export default App;