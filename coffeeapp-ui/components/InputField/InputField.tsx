

import { useState } from 'react';
import { Controller, UseControllerReturn } from 'react-hook-form';
import { ImageSourcePropType, Pressable, View, Text, TextInput, TouchableOpacity, KeyboardTypeOptions } from 'react-native';
import { Feather } from '@expo/vector-icons';


type TInputField = {
    name: string;
    label: string;
    placeholder: string;
    control: any;
    required: boolean;
    isPassword?: boolean;
    iconSrc?: ImageSourcePropType;
    keyboardType?: KeyboardTypeOptions;
    maxLength?: number;
    placeholderTextColor?: string;
    inputStyle?: any;
    onFocus?: () => void;
    onBlur?: () => void;
};


const InputField = ({
    name,
    label,
    placeholder,
    control,
    iconSrc,
    required,
    isPassword = false,
    keyboardType,
    maxLength,
    placeholderTextColor = "#A8A8A8",
    inputStyle,
    onFocus,
    onBlur,
}: TInputField) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Pressable>
            <View style={{ width: '100%', marginBottom: 16 }}>
                <Controller
                    control={control}
                    name={name}
                    render={({ field: { onChange: fieldOnChange, value: fieldValue, ref }, fieldState }: UseControllerReturn) => {
                        const errorExists = Boolean(fieldState.error?.message);
                        const errorMessage = fieldState.error?.message || "";
                        return (
                            <>
                                {/* Label arriba del input */}
                                {label ? (
                                    <Text style={{ marginLeft: 28, marginBottom: 4, fontSize: 12, fontFamily: 'Poppins-Regular', color: 'rgba(0,0,0,0.65)' }}>{label}</Text>
                                ) : null}
                                <View style={{ position: 'relative' }}>
                                    <TextInput
                                        key={name}
                                        onChangeText={fieldOnChange}
                                        value={fieldValue}
                                        style={[
                                            {
                                                backgroundColor: '#fff',
                                                borderRadius: 16,
                                                paddingHorizontal: 12,
                                                paddingVertical: 14,
                                                fontSize: 16,
                                                color: '#000',
                                                width: '100%',
                                                fontFamily: 'Poppins-Regular',
                                                borderWidth: 0,
                                                minHeight: 48,
                                                textAlignVertical: 'center',
                                                lineHeight: 20,
                                            },
                                            errorExists ? { borderColor: '#fb190075', borderWidth: 1.5 } : {},
                                            isFocused ? { borderColor: '#E0E3CF', borderWidth: 1.5 } : {},
                                            inputStyle,
                                        ]}
                                        placeholder={placeholder}
                                        placeholderTextColor={placeholderTextColor}
                                        secureTextEntry={isPassword && !showPassword}
                                        selectionColor="#9BB168"
                                        clearTextOnFocus={false}
                                        autoComplete='off'
                                        onFocus={() => {
                                            setIsFocused(true);
                                            onFocus?.();
                                        }}
                                        onBlur={() => {
                                            setIsFocused(false);
                                            onBlur?.();
                                        }}
                                        blurOnSubmit={false}
                                        keyboardType={keyboardType}
                                        maxLength={maxLength}
                                    />
                                    {isPassword && (
                                        <TouchableOpacity
                                            style={{ position: 'absolute', right: 12, top: '50%', marginTop: -11, padding: 2, backgroundColor: 'transparent', zIndex: 2 }}
                                            onPress={() => setShowPassword(!showPassword)}
                                            accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                        >
                                            <Feather
                                                name={showPassword ? 'eye' : 'eye-off'}
                                                size={20}
                                                color="#9C6C44"
                                            />
                                        </TouchableOpacity>
                                    )}
                                </View>
                                {errorExists && (
                                    <Text style={{ color: '#fb1900', fontSize: 12, marginTop: 4, paddingLeft: 28 }}>
                                        {errorMessage}
                                    </Text>
                                )}
                            </>
                        );
                    }}
                />
            </View>
        </Pressable>
    );
};

export default InputField