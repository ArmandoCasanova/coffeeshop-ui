import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import {
  TSignInSchema,
  TSignUp,
  TVerificationCodeSchema,
  TRequestPasswordResetSchema,
  TSignUpRequest,
} from "@/models/Auth";
import {
  TSingleDataResponse,
  TNoContentStatusResponse,
  TLoginTokens,
  TSignUpToken,
} from "@/models/Common";

export const AUTH_SERVICE = {
  async verifyAccountVerificationCode(
    requestData: TVerificationCodeSchema,
  ): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.post<TNoContentStatusResponse>(
      URL_PATHS.AUTH.VERIFY_CODE,
      requestData,
    );
    return data;
  },


  async login(requestData: TSignInSchema): Promise<TLoginTokens> {
    const payload = new URLSearchParams();
    payload.append("username", requestData.email);
    payload.append("password", requestData.password);

    const { data } = await HTTP.post<TLoginTokens>(
      URL_PATHS.AUTH.LOGIN,
      {
        email: requestData.email,
        password: requestData.password,
      },
      { headers: { "Content-Type": "application/json" } },
    );

    return data;
  },


  async verifyChangePasswordCode(
    requestData: TVerificationCodeSchema,
  ): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.post<TNoContentStatusResponse>(
      URL_PATHS.AUTH.VERIFY_CODE,
      requestData,
    );
    return data;
  },

  async signUp(
    patientData: TSignUpRequest,
  ): Promise<TSingleDataResponse<TSignUpToken>> {
    const { data } = await HTTP.post<TSingleDataResponse<TSignUpToken>>(
      URL_PATHS.AUTH.SIGN_UP,
      patientData,
    );
    return data;
  },

  async requesChangePassword(
    requestData: TRequestPasswordResetSchema,
  ): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.post<TNoContentStatusResponse>(
      URL_PATHS.AUTH.CHANGE_PASSWORD,
      requestData,
    );
    return data;
  },

  async resendVerificationCode(email: string): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.put<TNoContentStatusResponse>(
      URL_PATHS.AUTH.RESEND_VERIFICATION_CODE,
      { email }
    );
    return data;
  },

  async logout(): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.post<TNoContentStatusResponse>(
      URL_PATHS.AUTH.LOGOUT
    );
    return data;
  },

  async verifyPasswordResetCode(
    requestData: TVerificationCodeSchema,
  ): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.post<TNoContentStatusResponse>(
      URL_PATHS.AUTH.VERIFY_PASSWORD_RESET_CODE,
      requestData,
    );
    return data;
  },

  async resetPassword(
    requestData: { email: string; password: string },
  ): Promise<TNoContentStatusResponse> {
    const { data } = await HTTP.put<TNoContentStatusResponse>(
      URL_PATHS.AUTH.RESET_PASSWORD,
      requestData,
    );
    return data;
  },
};
