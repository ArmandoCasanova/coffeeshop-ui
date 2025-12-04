import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableOpacity,
  StatusBar,
  Animated,
  ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';
import Avatar from '../../../components/Avatar/Avatar';
import FormField from '../../../components/FormField/FormField';
import EditModal from '../../../components/Modal/EditModal';
import BackButton from '../../../components/BackButton/BackButton';
import SimpleInputField from '../../../components/SimpleInputField/SimpleInputField';
import { useSnackbar } from '@/hooks/useSnackbar';
import { useAuth } from '@/context';
import { useGetUserProfile } from '@/hooks/users/useGetUserProfile';
import { useUpdateUserProfile } from '@/hooks/users/useUpdateUserProfile';
import { useChangePassword } from '@/hooks/users/useChangePassword';

function EditProfileContent() {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const { user, isAuthenticated, updateUser } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  const userId = user?.userId;
  const { data: profileData, isLoading, error } = useGetUserProfile(userId || '');
  const updateProfileMutation = useUpdateUserProfile();
  const changePasswordMutation = useChangePassword();

  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);

  const [editName, setEditName] = useState('');
  const [editLastname, setEditLastname] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.replace('/(auth)/welcome');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (error) {
      showSnackbar({ message: 'Error al cargar el perfil', type: 'error' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  const handleSaveName = async () => {
    if (!editName.trim() || !editLastname.trim()) {
      showSnackbar({ message: 'Por favor completa todos los campos', type: 'error' });
      return;
    }

    if (!userId) {
      showSnackbar({ message: 'Usuario no autenticado', type: 'error' });
      return;
    }

    try {
      await updateProfileMutation.mutateAsync({
        userId,
        data: {
          name: editName.trim(),
          lastName: editLastname.trim(),
        }
      });
      
      await updateUser({
        name: editName.trim(),
        lastName: editLastname.trim(),
      });
      
      setNameModalVisible(false);
      showSnackbar({ message: 'Nombre actualizado correctamente', type: 'success' });
    } catch {
      showSnackbar({ message: 'Error al actualizar el nombre', type: 'error' });
    }
  };

  const handleSavePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      showSnackbar({ message: 'Por favor completa todos los campos', type: 'error' });
      return;
    }
    
    if (newPassword !== confirmPassword) {
      showSnackbar({ message: 'Las contraseñas no coinciden', type: 'error' });
      return;
    }

    // Validación completa del patrón de contraseña
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/;
    if (!passwordRegex.test(newPassword)) {
      showSnackbar({ 
        message: 'La contraseña debe tener entre 8-20 caracteres, incluir al menos una mayúscula, una minúscula, un número y un carácter especial (@$!%*?&)', 
        type: 'error' 
      });
      return;
    }

    if (!userId) {
      showSnackbar({ message: 'Usuario no autenticado', type: 'error' });
      return;
    }

    try {
      await changePasswordMutation.mutateAsync({
        userId,
        data: {
          currentPassword: currentPassword,
          newPassword: newPassword,
        }
      });

      showSnackbar({ message: 'Contraseña cambiada correctamente', type: 'success' });
      setPasswordModalVisible(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      // Capturar mensaje específico del backend
      const errorMessage = error?.response?.data?.detail?.statusMessage 
        || error?.response?.data?.message 
        || 'La contraseña actual es incorrecta';
      
      showSnackbar({ message: errorMessage, type: 'error' });
    }
  };

  if (!isAuthenticated || !userId) {
    if (!isLoading) {
      router.replace('/(auth)/welcome');
    }
    return null;
  }

  if (isLoading) {
    return (
      <View className="flex-1 bg-cream-100 justify-center items-center px-6">
        <ActivityIndicator size="large" color="#4A2511" />
        <Text className="mt-4 font-poppinsMedium text-brown-800 text-center">Cargando perfil...</Text>
      </View>
    );
  }

  if (!profileData) {
    return (
      <View className="flex-1 bg-cream-100 justify-center items-center">
        <Text className="font-poppins text-brown-800">No se pudo cargar el perfil</Text>
      </View>
    );
  }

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
            <BackButton onPress={() => router.replace('/(mainpages)/settings')} />
            <View className="flex-1 items-center">
              <Text className="font-poppinsBlack text-brown-800 text-2xl text-center">
                Editar perfil y contraseña
              </Text>
            </View>
            <View style={{ width: 57 }} />
          </View>

          <View className="items-center justify-center w-full mt-6">
            <Avatar 
              name={`${profileData.name} ${profileData.lastName}`} 
              size={70}
            />
          </View>

          <View className="mt-6">
            <FormField
              label="Nombre"
              value={`${profileData.name} ${profileData.lastName}`}
              onPress={() => {
                setEditName(profileData.name);
                setEditLastname(profileData.lastName);
                setNameModalVisible(true);
              }}
              editable
            />

            <FormField
              label="Email"
              value={profileData.email}
            />

            <FormField
              label="Cumpleaños"
              value={profileData.birthDate ? new Date(profileData.birthDate).toLocaleDateString('es-ES') : 'No especificado'}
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
          confirmText={updateProfileMutation.isPending ? "Guardando..." : "Guardar"}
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
          confirmText={changePasswordMutation.isPending ? "Cambiando..." : "Cambiar"}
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

export default function EditProfile() {
  const { user } = useAuth();
  return <EditProfileContent key={user?.userId || 'no-user'} />;
}