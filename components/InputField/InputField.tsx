
import { ReactHookFormControl } from '@/models/Common';
import { useState } from 'react';
import { Controller, UseControllerReturn } from 'react-hook-form';
import { ImageSourcePropType, Pressable, View, Text, TextInput, TouchableOpacity, KeyboardTypeOptions } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';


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
}: TInputField) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Pressable>
            <View className="my-2 w-full">
                <Controller
                    control={control}
                    name={name}
                    render={({ field: { onChange: fieldOnChange, value: fieldValue, ref }, fieldState }: UseControllerReturn) => {
                        const errorExists = Boolean(fieldState.error?.message);
                        const errorMessage = fieldState.error?.message || "";

                        return (
                            <>
                                <View className={`-mt-2 flex flex-row justify-center items-center relative bg-white rounded-full border-4 border-transparent ${
                                    errorExists ? "border-[#fb190075]"
                                        : isFocused ? "border-[#E0E3CF]"
                                            : "border-none"
                                }`}>
                                    {/* iconSrc removed: not used, avoids JSX error */}
                                    <TextInput
                                        key={name}
                                        onChangeText={fieldOnChange}
                                        value={fieldValue}
                                        className="bg-white rounded-xl px-6 py-3 text-base text-black w-full font-poppinsRegular"
                                        placeholder={placeholder}
                                        placeholderTextColor={placeholderTextColor}
                                        secureTextEntry={isPassword && !showPassword}
                                        selectionColor="#9BB168"
                                        clearTextOnFocus={false}
                                        autoComplete='off'
                                        onFocus={() => setIsFocused(true)}
                                        onBlur={() => setIsFocused(false)}
                                        blurOnSubmit={false}
                                        keyboardType={keyboardType}
                                        maxLength={maxLength}
                                        style={inputStyle}
                                    />
                                                        {isPassword && (
                                                            <TouchableOpacity
                                                                style={{ position: 'absolute', right: 12, top: '50%', marginTop: -11, padding: 2, backgroundColor: 'transparent', zIndex: 2 }}
                                                                onPress={() => setShowPassword(!showPassword)}
                                                                accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                                            >
                                                                <Icon
                                                                    name={showPassword ? 'eye' : 'eye-off'}
                                                                    size={22}
                                                                    color="#9C6C44"
                                                                />
                                                            </TouchableOpacity>
                                                        )}
                                </View>
                                {errorExists && (
                                    <Text className="text-danger-500 text-xs mt-1 pl-1">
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