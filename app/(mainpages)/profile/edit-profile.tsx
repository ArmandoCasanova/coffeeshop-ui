import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  KeyboardAvoidingView, 
  Platform, 
  Alert,
  TouchableOpacity,
  StatusBar,
  Animated
} from 'react-native';
import { useRouter } from 'expo-router';
import Avatar from '../../../components/Avatar/Avatar';
import FormField from '../../../components/FormField/FormField';
import EditModal from '../../../components/Modal/EditModal';
import BackButton from '../../../components/BackButton/BackButton';
import SimpleInputField from '../../../components/SimpleInputField/SimpleInputField';

export default function EditProfile() {
  // const { width, height } = useWindowDimensions();
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateY]);
  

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
        <Animated.ScrollView
          className="flex-1 bg-cream-100 p-6"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 120 }}
          style={{ opacity: fadeAnim, transform: [{ translateY }] }}
        >
          <View className="flex-row mt-10 items-center justify-between">
            <BackButton onPress={() => router.replace('/home')} />
            <View className="flex-1 items-center">
              <Text className="font-poppinsBlack text-brown-800 text-2xl text-center">
                Editar perfil y contraseña
              </Text>
            </View>
            <View style={{ width: 57 }} />
          </View>

          <View className="items-center justify-center w-full mt-6">
            <Avatar 
              name={`${profileData.nombre} ${profileData.apellido}`} 
              size={70}
            />
          </View>

          <View className="mt-6">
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

            <FormField
              label="Contraseña"
              value="************"
              onPress={() => setPasswordModalVisible(true)}
              editable
              isPassword
            />

            <TouchableOpacity onPress={() => router.push('/(auth)/request-password-reset')}>
              <Text className="font-normal underline text-brown-600">
                Recuperar contraseña
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.ScrollView>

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