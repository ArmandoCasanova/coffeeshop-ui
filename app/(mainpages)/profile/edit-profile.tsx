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
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { changePasswordSchema } from '@/schemas/authSchema';
import { TChangePasswordSchema } from '@/models/Auth';
import { debugAuthState } from '@/utils/authDebug';

export default function EditProfile() {
  // const { width, height } = useWindowDimensions();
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

  // Form para cambio de contraseña con validación Zod
  const { control: passwordControl, handleSubmit: handlePasswordSubmit, reset: resetPasswordForm, formState: { errors } } = useForm<TChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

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
    
    // Debug auth state cuando el componente se monta
    debugAuthState();
  }, [fadeAnim, translateY]);

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.replace('/(auth)/welcome');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (error) {
      console.error('Error loading profile:', error);
      console.log('User ID:', userId);
      console.log('Is Authenticated:', isAuthenticated);
      
      // Mostrar mensaje más específico según el tipo de error
      const errorMessage = error.message.includes('403') 
        ? 'Error de autorización. Inicia sesión nuevamente.' 
        : error.message.includes('404')
        ? 'Perfil no encontrado'
        : 'Error al cargar el perfil';
        
      showSnackbar({ message: errorMessage, type: 'error' });
      
      // Si es error 403, redirigir a login
      if (error.message.includes('403') || error.message.includes('401')) {
        setTimeout(() => {
          router.replace('/(auth)/welcome');
        }, 2000);
      }
    }
  }, [error, showSnackbar, userId, isAuthenticated, router]);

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

  const handleSavePassword = async (data: TChangePasswordSchema) => {
    if (!userId) {
      showSnackbar({ message: 'Usuario no autenticado', type: 'error' });
      return;
    }

    try {
      await changePasswordMutation.mutateAsync({
        userId,
        data: {
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        }
      });

      showSnackbar({ message: 'Contraseña cambiada correctamente', type: 'success' });
      setPasswordModalVisible(false);
      resetPasswordForm();
    } catch (error: any) {
      // Capturar mensaje específico del backend
      const errorMessage = error?.response?.data?.detail?.statusMessage 
        || error?.response?.data?.message 
        || 'Error al cambiar la contraseña';
      
      showSnackbar({ message: errorMessage, type: 'error' });
      console.error('Error changing password:', error);
    }
  };

  const handlePasswordValidationError = () => {
    showSnackbar({ 
      message: 'Por favor completa todos los campos correctamente', 
      type: 'warning' 
    });
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-cream-100 justify-center items-center">
        <ActivityIndicator size="large" color="#4A2511" />
        <Text className="mt-4 font-poppins text-brown-800">Cargando perfil...</Text>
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
              name={`${profileData.name} ${profileData.lastName}`} 
              size={70}
            />
          </View>

          <View className="mt-6">
            {/* Debug info - solo en desarrollo */}
            {__DEV__ && (
              <TouchableOpacity
                onPress={async () => {
                  await debugAuthState();
                  showSnackbar({ message: 'Check console for auth debug info', type: 'success' });
                }}
                className="mb-4 p-2 bg-gray-200 rounded"
              >
                <Text className="text-center font-poppins text-sm">Debug Auth State</Text>
              </TouchableOpacity>
            )}
            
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
          onClose={() => {
            setPasswordModalVisible(false);
            resetPasswordForm();
          }}
          title="Cambiar contraseña"
          onConfirm={handlePasswordSubmit(handleSavePassword, handlePasswordValidationError)}
          confirmText={changePasswordMutation.isPending ? "Cambiando..." : "Cambiar"}
        >
          <View>
            <Controller
              control={passwordControl}
              name="currentPassword"
              render={({ field: { value, onChange } }) => (
                <SimpleInputField
                  label="Contraseña actual"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Ingresa tu contraseña actual"
                  secureTextEntry
                />
              )}
            />
            {errors.currentPassword && (
              <Text className="text-red-500 text-sm mb-2">{errors.currentPassword.message}</Text>
            )}
            
            <Controller
              control={passwordControl}
              name="newPassword"
              render={({ field: { value, onChange } }) => (
                <SimpleInputField
                  label="Nueva contraseña"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Ingresa tu nueva contraseña"
                  secureTextEntry
                />
              )}
            />
            {errors.newPassword && (
              <Text className="text-red-500 text-sm mb-2">{errors.newPassword.message}</Text>
            )}
            
            <Controller
              control={passwordControl}
              name="confirmPassword"
              render={({ field: { value, onChange } }) => (
                <SimpleInputField
                  label="Confirmar nueva contraseña"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Confirma tu nueva contraseña"
                  secureTextEntry
                />
              )}
            />
            {errors.confirmPassword && (
              <Text className="text-red-500 text-sm mb-2">{errors.confirmPassword.message}</Text>
            )}
          </View>
        </EditModal>
      </KeyboardAvoidingView>
    </>
  );
}