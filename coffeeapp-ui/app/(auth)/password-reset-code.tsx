import { View } from "react-native";
import { useVerifyAccountCodeMutation } from "@/hooks/auth/useVerifyAccountMutation";
import { TVerificationCodeSchema } from "@/models/Auth";
import { verificationCodeSchema } from "@/schemas/authSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VerificationCode } from "@/components/VerificationCodePage";

const PasswordResetCode = () => {
  const formMethods = useForm<TVerificationCodeSchema>({
    resolver: zodResolver(verificationCodeSchema),
    mode: "onSubmit",
  });
  const { setError } = formMethods;
  const authVerifyCodeMutation = useVerifyAccountCodeMutation(setError);

  const handleSubmit = (code: string, resetInputs: () => void) => {
    authVerifyCodeMutation.mutate(
      { code },
      {
        onSuccess: () => resetInputs(),
      },
    );
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#F4F5F0]">
      <VerificationCode
        title="Enviamos un código de restablecimiento a"
        email="armando@example.com"
        onSubmit={handleSubmit}
        isLoading={authVerifyCodeMutation.isPending}
      />
    </View>
  );
};

export default PasswordResetCode;
