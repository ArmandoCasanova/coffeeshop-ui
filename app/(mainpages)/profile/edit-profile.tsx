import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform, 
  useWindowDimensions,
  Alert,
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';
import Avatar from '../../../components/Avatar/Avatar';
import FormField from '../../../components/FormField/FormField';
import EditModal from '../../../components/Modal/EditModal';
import BackButton from '../../../components/BackButton/BackButton';
import SimpleInputField from '../../../components/SimpleInputField/SimpleInputField';

export default function EditProfile() {
  const { width, height } = useWindowDimensions();
  const router = useRouter();
  

// PRUEBA
  const [profileData, setProfileData] = useState({
    nombre: "Daniel",
    apellido: "Roque",
    correo: "droque.cts@gmail.com",
    fechaNacimiento: "02/05/2004"
  });

  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);

  const [editName, setEditName] = useState(profileData.nombre);
  const [editLastname, setEditLastname] = useState(profileData.apellido);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSaveName = () => {
    if (editName.trim() && editLastname.trim()) {
      setProfileData(prev => ({
        ...prev,
        nombre: editName.trim(),
        apellido: editLastname.trim()
      }));
      setNameModalVisible(false);
    } else {
      Alert.alert('Error', 'Por favor completa todos los campos');
    }
  };

  const handleSavePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert('Error', 'La contraseña debe tener al menos 8 caracteres');
      return;
    }

    Alert.alert('Éxito', 'Contraseña cambiada correctamente');
    setPasswordModalVisible(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F2E7" />
      <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      className="bg-cream-100"
    >
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ 
          flexGrow: 1,
          paddingBottom: Math.max(40, height * 0.05),
          minHeight: height * 0.9
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header with responsive layout */}
        <View 
          className="flex-row items-center px-4"
          style={{ 
            paddingTop: height * 0.067, // Responsive top padding
            marginBottom: height * 0.022
          }}
        >
          <BackButton onPress={() => router.back()} />
          <View className="flex-1 items-center">
            <Text 
              className="font-poppinsBlack text-brown-800"
              numberOfLines={2}
              adjustsFontSizeToFit={true}
              minimumFontScale={0.8}
              style={{ 
                fontSize: width < 350 ? width * 0.07 : width * 0.085,
                lineHeight: width < 350 ? width * 0.09 : width * 0.11,
                fontFamily: 'Poppins',
                fontWeight: '900',
                color: '#4A2505',
                textAlign: 'center'
              }}
            >
              Editar perfil y contraseña
            </Text>
          </View>
          <View style={{ width: 57 }} />
        </View>

        {/* Avatar - Centered and responsive */}
        <View 
          className="items-center"
          style={{ 
            marginBottom: height * 0.033
          }}
        >
          <Avatar 
            name={`${profileData.nombre} ${profileData.apellido}`} 
            size={Math.min(70, width * 0.18)}
          />
        </View>

        {/* Form Content */}
        <View 
          style={{ 
            paddingHorizontal: Math.max(16, width * 0.08),
            flex: 1
          }}
        >
          <FormField
            label="Nombre"
            value={`${profileData.nombre} ${profileData.apellido}`}
            onPress={() => {
              setEditName(profileData.nombre);
              setEditLastname(profileData.apellido);
              setNameModalVisible(true);
            }}
            editable
          />

          <FormField
            label="Email"
            value={profileData.correo}
          />

          <FormField
            label="Cumpleaños"
            value={profileData.fechaNacimiento}
          />

          <View className="mb-4">
            <Text 
              className="font-bold text-brown-800 mb-2"
              numberOfLines={1}
              adjustsFontSizeToFit={true}
              minimumFontScale={0.9}
              style={{ 
                fontSize: width * 0.053,
                lineHeight: width * 0.053,
                fontFamily: 'Inter',
                fontWeight: '700',
                color: '#4A2505'
              }}
            >
              Contraseña
            </Text>
            <TouchableOpacity
              onPress={() => setPasswordModalVisible(true)}
              className="px-4 py-3 rounded-xl bg-white mb-2"
              style={{ 
                height: Math.max(48, height * 0.057),
                justifyContent: 'center'
              }}
            >
              <Text 
                className="font-medium"
                style={{ 
                  fontSize: width * 0.037,
                  color: '#4A2505',
                  fontFamily: 'Inter'
                }}
              >
                ************
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/(auth)/request-password-reset')}>
              <Text 
                className="font-normal underline"
                numberOfLines={1}
                adjustsFontSizeToFit={true}
                minimumFontScale={0.8}
                style={{ 
                  fontSize: width * 0.04,
                  lineHeight: width * 0.058,
                  color: '#9C6C44',
                  fontFamily: 'Poppins',
                  textDecorationLine: 'underline'
                }}
              >
                Recuperar contraseña
              </Text>
            </TouchableOpacity>
          </View>
        </View>


      </ScrollView>

      <EditModal
        visible={nameModalVisible}
        onClose={() => setNameModalVisible(false)}
        title="Editar nombre"
        onConfirm={handleSaveName}
        confirmText="Guardar"
      >
        <View>
          <SimpleInputField
            label="Nombre"
            value={editName}
            onChangeText={setEditName}
            placeholder="Ingresa tu nombre"
          />
          <SimpleInputField
            label="Apellido"
            value={editLastname}
            onChangeText={setEditLastname}
            placeholder="Ingresa tu apellido"
          />
        </View>
      </EditModal>

      <EditModal
        visible={passwordModalVisible}
        onClose={() => setPasswordModalVisible(false)}
        title="Cambiar contraseña"
        onConfirm={handleSavePassword}
        confirmText="Cambiar"
      >
        <View>
          <SimpleInputField
            label="Contraseña actual"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Ingresa tu contraseña actual"
            secureTextEntry
          />
          <SimpleInputField
            label="Nueva contraseña"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Ingresa tu nueva contraseña"
            secureTextEntry
          />
          <SimpleInputField
            label="Confirmar nueva contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirma tu nueva contraseña"
            secureTextEntry
          />
        </View>
      </EditModal>
    </KeyboardAvoidingView>
    </>
  );
}