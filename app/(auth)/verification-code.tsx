import { View } from "react-native";
import { useVerifyAccountCodeMutation } from "@/hooks/auth/useVerifyAccountMutation";
import { useRequestChangePasswordMutation } from "@/hooks/auth/useRequestChangePasswordMutation";
import { TVerificationCodeSchema } from "@/models/Auth";
import { verificationCodeSchema } from "@/schemas/authSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VerificationCode } from "@/components/VerificationCodePage";
import { useLocalSearchParams } from "expo-router";
import { useVerifyPasswordResetCode } from "@/hooks/auth/useVerifyPasswordResetCode";
import { router } from "expo-router";

const PasswordResetCode = () => {

  const params = useLocalSearchParams();
  const email = (params.email as string) || "";

  const formMethods = useForm<TVerificationCodeSchema>({
    resolver: zodResolver(verificationCodeSchema),
    mode: "onSubmit",
  });
  const { setError } = formMethods;
  const authVerifyPasswordResetCodeMutation = useVerifyPasswordResetCode(setError);
  const resendCodeMutation = useRequestChangePasswordMutation();

  const handleSubmit = (code: string, resetInputs: () => void) => {
    authVerifyPasswordResetCodeMutation.mutate(
      { code },
      {
        onSuccess: () => {
          resetInputs();
          router.replace({
            pathname: "/(auth)/change-password",
            params: { email },
          });
        }
      }
    );
  };

  const handleResend = () => {
    if (email) {
      resendCodeMutation.mutate({ email });
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#F4F5F0]">
      <VerificationCode
        title="Enviamos un código de restablecimiento a"
        email={email}
        onSubmit={handleSubmit}
        onResend={handleResend}
        isLoading={authVerifyPasswordResetCodeMutation.isPending}
        isResending={resendCodeMutation.isPending}
      />
    </View>
  );
};

export default PasswordResetCode;
