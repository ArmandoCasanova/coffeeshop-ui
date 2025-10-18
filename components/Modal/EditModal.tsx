import React from 'react';
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  useWindowDimensions,
  StatusBar 
} from 'react-native';

type EditModalProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onConfirm?: () => void;
  confirmText?: string;
};

const EditModal = ({ 
  visible, 
  onClose, 
  title, 
  children, 
  onConfirm,
  confirmText = "Guardar"
}: EditModalProps) => {
  const { width, height } = useWindowDimensions();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <StatusBar backgroundColor="rgba(0,0,0,0.5)" />
      <View className="flex-1 justify-center items-center bg-black/50">
        <View 
          className="bg-white rounded-xl p-6 mx-4"
          style={{ 
            width: width * 0.87,
            maxHeight: height * 0.8 
          }}
        >
          <Text 
            className="font-bold text-brown-800 text-center mb-6"
            style={{ 
              fontSize: width * 0.054,
              lineHeight: width * 0.054 * 1.2,
              fontFamily: 'Inter'
            }}
          >
            {title}
          </Text>
          
          <View className="mb-6">
            {children}
          </View>
          
          <View 
            style={{ 
              flexDirection: 'row', 
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              paddingTop: 10
            }}
          >
            <TouchableOpacity
              onPress={onClose}
              style={{
                paddingHorizontal: 24,
                paddingVertical: 12,
                borderRadius: 12,
                backgroundColor: '#E5E7EB',
                minWidth: 100,
                alignItems: 'center'
              }}
            >
              <Text 
                style={{ 
                  fontSize: 16,
                  fontFamily: 'Inter',
                  fontWeight: '600',
                  color: '#374151'
                }}
              >
                Cancelar
              </Text>
            </TouchableOpacity>
            
            {onConfirm && (
              <TouchableOpacity
                onPress={onConfirm}
                style={{
                  paddingHorizontal: 24,
                  paddingVertical: 12,
                  borderRadius: 12,
                  backgroundColor: '#9C6C44',
                  minWidth: 100,
                  alignItems: 'center'
                }}
              >
                <Text 
                  style={{ 
                    fontSize: 16,
                    fontFamily: 'Inter',
                    fontWeight: '600',
                    color: '#FFFFFF'
                  }}
                >
                  {confirmText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EditModal;