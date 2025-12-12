import { HTTP } from "@/config/axios";
import { URL_PATHS } from "@/constants/urlPaths";
import { logAuth } from "@/utils/logger";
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
    try {
      const { data } = await HTTP.post<TNoContentStatusResponse>(
        URL_PATHS.AUTH.VERIFY_CODE,
        requestData,
      );
      logAuth.info("Account verification code verified successfully");
      return data;
    } catch (error) {
      logAuth.error("Failed to verify account verification code", error as Error, {
        email: requestData.email,
      });
      throw error;
    }
  },

  async login(requestData: TSignInSchema): Promise<TLoginTokens> {
    try {
      const { data } = await HTTP.post<TLoginTokens>(
        URL_PATHS.AUTH.LOGIN,
        {
          email: requestData.email,
          password: requestData.password,
        },
        { headers: { "Content-Type": "application/json" } },
      );
      logAuth.info("User login successful", { 
        email: requestData.email,
        hasAccessToken: !!data.accessToken 
      });
      return data;
    } catch (error) {
      logAuth.error("Login failed", error as Error, {
        email: requestData.email,
      });
      throw error;
    }
  },

  async verifyChangePasswordCode(
    requestData: TVerificationCodeSchema,
  ): Promise<TNoContentStatusResponse> {
    try {
      const { data } = await HTTP.post<TNoContentStatusResponse>(
        URL_PATHS.AUTH.VERIFY_CODE,
        requestData,
      );
      logAuth.info("Change password code verified successfully");
      return data;
    } catch (error) {
      logAuth.error("Failed to verify change password code", error as Error);
      throw error;
    }
  },

  async signUp(
    patientData: TSignUpRequest,
  ): Promise<TSingleDataResponse<TSignUpToken>> {
    try {
      const { data } = await HTTP.post<TSingleDataResponse<TSignUpToken>>(
        URL_PATHS.AUTH.SIGN_UP,
        patientData,
      );
      logAuth.info("User registration successful", { 
        email: patientData.email,
        name: patientData.name,
      });
      return data;
    } catch (error) {
      logAuth.error("User registration failed", error as Error, {
        email: patientData.email,
      });
      throw error;
    }
  },

  async requesChangePassword(
    requestData: TRequestPasswordResetSchema,
  ): Promise<TNoContentStatusResponse> {
    try {
      const { data } = await HTTP.post<TNoContentStatusResponse>(
        URL_PATHS.AUTH.CHANGE_PASSWORD,
        requestData,
      );
      logAuth.info("Password change requested", { email: requestData.email });
      return data;
    } catch (error) {
      logAuth.error("Password change request failed", error as Error, {
        email: requestData.email,
      });
      throw error;
    }
  },

  async resendVerificationCode(email: string): Promise<TNoContentStatusResponse> {
    try {
      const { data } = await HTTP.put<TNoContentStatusResponse>(
        URL_PATHS.AUTH.RESEND_VERIFICATION_CODE,
        { email }
      );
      logAuth.info("Verification code resent", { email });
      return data;
    } catch (error) {
      logAuth.error("Failed to resend verification code", error as Error, { email });
      throw error;
    }
  },

  async logout(): Promise<TNoContentStatusResponse> {
    try {
      const { data } = await HTTP.post<TNoContentStatusResponse>(
        URL_PATHS.AUTH.LOGOUT
      );
      logAuth.info("User logout successful");
      return data;
    } catch (error) {
      logAuth.error("Logout failed", error as Error);
      throw error;
    }
  },

  async verifyPasswordResetCode(
    requestData: TVerificationCodeSchema,
  ): Promise<TNoContentStatusResponse> {
    try {
      const { data } = await HTTP.post<TNoContentStatusResponse>(
        URL_PATHS.AUTH.VERIFY_PASSWORD_RESET_CODE,
        requestData,
      );
      logAuth.info("Password reset code verified successfully");
      return data;
    } catch (error) {
      logAuth.error("Failed to verify password reset code", error as Error);
      throw error;
    }
  },

  async resetPassword(
    requestData: { email: string; password: string },
  ): Promise<TNoContentStatusResponse> {
    try {
      const { data } = await HTTP.put<TNoContentStatusResponse>(
        URL_PATHS.AUTH.RESET_PASSWORD,
        requestData,
      );
      logAuth.info("Password reset successful", { email: requestData.email });
      return data;
    } catch (error) {
      logAuth.error("Password reset failed", error as Error, {
        email: requestData.email,
      });
      throw error;
    }
  },
};

