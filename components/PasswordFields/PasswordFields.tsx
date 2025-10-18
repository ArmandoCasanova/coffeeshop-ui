import React, { useEffect, useState } from "react";
import { InputField } from "../InputField";
import { Text, View } from "react-native";
import { useFormContext } from "react-hook-form";
import { TSignUpSchema } from "@/models/Auth";
import { REGEX_PATTERNS } from "@/utils/regexPatterns";

type ValidationOptions = {
  length: boolean;
  specialChar: boolean;
  upperAndLower: boolean;
  number: boolean;
};

type ValidOptionsState = {
  password: ValidationOptions;
};

const PasswordFields = () => {
  const {
    control,
    watch,
    formState: { dirtyFields },
  } = useFormContext<TSignUpSchema>();

  const passwordWatcher = watch("password") || "";
  const confirmPasswordWatcher = watch("confirmPassword") || "";

  const [validOptions, setValidOptions] = useState<ValidOptionsState>({
    password: {
      length: false,
      specialChar: false,
      upperAndLower: false,
      number: false,
    },
  });

  const validatePassword = (password: string): ValidationOptions => ({
    length: password.length >= 8 && password.length <= 20,
    specialChar: REGEX_PATTERNS.HAS_SPECIAL_CHAR.test(password),
    upperAndLower: REGEX_PATTERNS.HAS_UPPERCASE_AND_LOWERCASE.test(password),
    number: REGEX_PATTERNS.HAS_NUMBER.test(password),
  });

  useEffect(() => {
    setValidOptions((prevOptions) => ({
      ...prevOptions,
      password: validatePassword(passwordWatcher),
    }));
  }, [passwordWatcher]);

  const getValidationTextColor = (
    option: keyof ValidationOptions,
  ): string =>
    !dirtyFields.password
      ? "text-black-40"
      : validOptions.password[option]
        ? "text-brown-400"
        : "text-red-500";

  const getConfirmPasswordValidationColor = (): string => {
    if (!dirtyFields.confirmPassword) {
      return "text-black-40";
    }
    return passwordWatcher === confirmPasswordWatcher && confirmPasswordWatcher.length > 0
      ? "text-brown-400"
      : "text-red-500";
  };

  return (
    <>
      <View className="mb-2">
        <InputField
          label=""
          name="password"
          placeholder="Contraseña"
          control={control}
          required={true}
          isPassword={true}
        />
      </View>
      
      <View className="mb-4 px-2">
        <Text
          className={`font-poppinsRegular text-xs mb-1 ${getValidationTextColor("length")}`}
        >
          • 8 a 20 caracteres
        </Text>
        <Text
          className={`font-poppinsRegular text-xs mb-1 ${getValidationTextColor("specialChar")}`}
        >
          • Un carácter especial (@$!%*?&)
        </Text>
        <Text
          className={`font-poppinsRegular text-xs mb-1 ${getValidationTextColor("upperAndLower")}`}
        >
          • Una mayúscula y una minúscula
        </Text>
        <Text
          className={`font-poppinsRegular text-xs mb-1 ${getValidationTextColor("number")}`}
        >
          • Un número
        </Text>
      </View>

      <View className="mb-2">
        <InputField
          label=""
          name="confirmPassword"
          placeholder="Confirmar contraseña"
          control={control}
          required={true}
          isPassword={true}
        />
      </View>
      
      <View className="mb-4 px-2">
        <Text
          className={`font-poppinsRegular text-xs mb-1 ${getConfirmPasswordValidationColor()}`}
        >
          • Las contraseñas deben coincidir
        </Text>
      </View>
    </>
  );
};

export default PasswordFields;