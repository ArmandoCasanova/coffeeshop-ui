import { View } from "react-native";
import { useVerifyAccountCodeMutation } from "@/hooks/auth/useVerifyAccountMutation";
import { useResendVerificationCodeMutation } from "@/hooks/auth/useResendVerificationCodeMutation";
import { TVerificationCodeSchema } from "@/models/Auth";
import { verificationCodeSchema } from "@/schemas/authSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VerificationCode } from "@/components/VerificationCodePage";
import { useLocalSearchParams } from "expo-router";

const PasswordResetCode = () => {
  const params = useLocalSearchParams();
  const email = params.email as string || "";

  const formMethods = useForm<TVerificationCodeSchema>({
    resolver: zodResolver(verificationCodeSchema),
    mode: "onSubmit",
  });
  const { setError } = formMethods;
  const authVerifyCodeMutation = useVerifyAccountCodeMutation(setError);
  const resendCodeMutation = useResendVerificationCodeMutation();

  const handleSubmit = (code: string, resetInputs: () => void) => {
    authVerifyCodeMutation.mutate(
      { code },
      {
        onSuccess: () => resetInputs(),
      },
    );
  };

  const handleResend = () => {
    if (email) {
      resendCodeMutation.mutate(email);
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#F4F5F0]">
      <VerificationCode
        title="Enviamos un código de verificación a"
        email={email}
        onSubmit={handleSubmit}
        onResend={handleResend}
        isLoading={authVerifyCodeMutation.isPending}
        isResending={resendCodeMutation.isPending}
      />
    </View>
  );
};

export default PasswordResetCode;
