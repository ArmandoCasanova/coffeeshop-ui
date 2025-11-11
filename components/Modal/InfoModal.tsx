import React, { useState } from 'react';
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput,
  ScrollView,
  useWindowDimensions,
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Icon } from '@/constants/images';
import { ModalConfig } from '@/constants/appInfo';

type InfoModalProps = {
  visible: boolean;
  onClose: () => void;
  config: ModalConfig;
  onSubmit?: (message: string) => void;
};

const InfoModal = ({ visible, onClose, config, onSubmit }: InfoModalProps) => {
  const { width, height } = useWindowDimensions();
  const [formValue, setFormValue] = useState('');

  const isSmallScreen = width < 375;
  const modalWidth = isSmallScreen ? width * 0.92 : width * 0.87;
  const iconSize = isSmallScreen ? 40 : 50;
  const titleSize = isSmallScreen ? 18 : 20;

  const renderIcon = () => {
    const iconProps = { width: iconSize, height: iconSize };
    switch (config.iconType) {
      case 'help':
        return <Icon.Help {...iconProps} />;
      case 'info':
        return <Icon.Info {...iconProps} />;
      case 'report':
        return <Icon.Report {...iconProps} />;
      default:
        return null;
    }
  };

  const handleSubmit = () => {
    if (formValue.trim() && onSubmit) {
      onSubmit(formValue);
      setFormValue('');
      onClose();
    }
  };

  const handleClose = () => {
    setFormValue('');
    onClose();
  };

  const renderTextWithBold = (text: string) => {
    const parts = text.split('**');
    return (
      <Text 
        className="text-brown-700 text-center mb-4"
        style={{ fontSize: isSmallScreen ? 13 : 14 }}
      >
        {parts.map((part, index) => 
          index % 2 === 1 ? (
            <Text key={index} className="font-poppinsSemiBold">{part}</Text>
          ) : (
            part
          )
        )}
      </Text>
    );
  };

  const renderContent = () => {
    if (config.type === 'form') {
      return (
        <View>
          <Text 
            className="text-brown-700 text-center mb-4"
            style={{ fontSize: isSmallScreen ? 13 : 14 }}
          >
            {config.content?.text}
          </Text>
          
          <TextInput
            value={formValue}
            onChangeText={setFormValue}
            placeholder={config.form?.placeholder}
            placeholderTextColor="#A1887F"
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-brown-700 mb-4"
            style={{ 
              fontFamily: 'Poppins',
              fontSize: isSmallScreen ? 13 : 14,
              minHeight: isSmallScreen ? 100 : 120
            }}
          />
          
          <TouchableOpacity
            onPress={handleSubmit}
            className="w-full bg-brown-600 rounded-xl shadow-lg active:opacity-80 mb-2"
            disabled={!formValue.trim()}
            style={{ 
              opacity: formValue.trim() ? 1 : 0.5,
              paddingVertical: isSmallScreen ? 10 : 12
            }}
          >
            <Text 
              className="text-white font-poppinsBold text-center"
              style={{ fontSize: isSmallScreen ? 16 : 18 }}
            >
              {config.form?.submitText}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={handleClose}
            className="w-full py-2"
          >
            <Text 
              className="text-brown-400 font-poppinsSemiBold text-center"
              style={{ fontSize: isSmallScreen ? 14 : 15 }}
            >
              {config.form?.cancelText}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (config.content?.sections) {
      return (
        <View>
          <ScrollView 
            className="pr-2 mb-6"
            style={{ maxHeight: height * 0.5 }}
            showsVerticalScrollIndicator={true}
          >
            <View className="space-y-3">
              {config.content.sections.map((section, index) => (
                <View key={index}>
                  <Text 
                    className="font-poppinsSemiBold text-brown-800 mb-1"
                    style={{ fontSize: isSmallScreen ? 13 : 14 }}
                  >
                    {section.title}
                  </Text>
                  <Text 
                    className="text-brown-700"
                    style={{ fontSize: isSmallScreen ? 11 : 12 }}
                  >
                    {section.content}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
          
          <TouchableOpacity
            onPress={handleClose}
            className="w-full bg-brown-600 rounded-xl shadow-lg active:opacity-80"
            style={{ paddingVertical: isSmallScreen ? 10 : 12 }}
          >
            <Text 
              className="text-white font-poppinsBold text-center"
              style={{ fontSize: isSmallScreen ? 16 : 18 }}
            >
              {config.buttonText}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View>
        {config.content?.text && renderTextWithBold(config.content.text)}
        {config.content?.email && (
          <Text 
            className="text-brown-800 font-poppinsSemiBold text-center mb-6"
            style={{ fontSize: isSmallScreen ? 14 : 15 }}
          >
            {config.content.email}
          </Text>
        )}
        
        <TouchableOpacity
          onPress={handleClose}
          className="w-full bg-brown-600 rounded-xl shadow-lg active:opacity-80"
          style={{ paddingVertical: isSmallScreen ? 10 : 12 }}
        >
          <Text 
            className="text-white font-poppinsBold text-center"
            style={{ fontSize: isSmallScreen ? 16 : 18 }}
          >
            {config.buttonText}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <StatusBar backgroundColor="rgba(0,0,0,0.5)" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 justify-center items-center bg-black/50 p-4">
          <View 
            className="bg-white rounded-2xl relative"
            style={{ 
              width: modalWidth,
              maxHeight: height * 0.85,
              padding: isSmallScreen ? 20 : 24
            }}
          >
            <TouchableOpacity
              onPress={handleClose}
              className="absolute z-10"
              style={{ 
                top: isSmallScreen ? 8 : 12, 
                right: isSmallScreen ? 8 : 12 
              }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Icon.Cancel width={isSmallScreen ? 20 : 24} height={isSmallScreen ? 20 : 24} />
            </TouchableOpacity>
            
            <View className="items-center">
              <View className="mb-3">
                {renderIcon()}
              </View>
              
              <Text 
                className="font-poppinsBold text-brown-800 mb-4 text-center"
                style={{ fontSize: titleSize }}
              >
                {config.title}
              </Text>
              
              <View className="w-full">
                {renderContent()}
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default InfoModal;
