import { View } from "react-native";
import { useVerifyAccountCodeMutation } from "@/hooks/auth/useVerifyAccountMutation";
import { TVerificationCodeSchema } from "@/models/Auth";
import { verificationCodeSchema } from "@/schemas/authSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VerificationCode } from "@/components/VerificationCodePage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const VerificationCodePage = () => {
  const [email, setEmail] = useState<string | null>(null);

  const formMethods = useForm<TVerificationCodeSchema>({
    resolver: zodResolver(verificationCodeSchema),
    mode: "onSubmit",
  });

  const { setError } = formMethods;
  const authVerifyCodeMutation = useVerifyAccountCodeMutation(setError);

  const getTempEmail = async () => {
    try {
      const json = await AsyncStorage.getItem("tempCredentials");
      if (!json) return null;
      const creds = JSON.parse(json);
      return creds.email ?? null;
    } catch (err) {
      console.error("Error leyendo tempCredentials:", err);
      return null;
    }
  };

  // Cargar el email al montar el componente
  useEffect(() => {
    (async () => {
      const savedEmail = await getTempEmail();
      setEmail(savedEmail);
    })();
  }, []);

  const handleSubmit = (code: string, resetInputs: () => void) => {
    authVerifyCodeMutation.mutate(
      { code },
      {
        onSuccess: () => resetInputs(),
      }
    );
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#F4F5F0]">
      <VerificationCode
        title="Enviamos un código de verificación a"
        email={email ?? "Cargando..."}
        onSubmit={handleSubmit}
        isLoading={authVerifyCodeMutation.isPending}
      />
    </View>
  );
};

export default VerificationCodePage;
