import {  View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { SafeAreaView } from 'react-native-safe-area-context';

function QRCodeComponent() {
  const qrValue = 'https://mi-cafeteria.com/usuario/12345';
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Escanea para pagar</Text>
      <QRCode
        value={qrValue} 
        size={250} 
        color="black"
        backgroundColor="white"
      />
    </SafeAreaView>
  )
}

export default QRCodeComponent