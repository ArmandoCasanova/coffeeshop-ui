import { TSignUpSchema, TSignInSchema, TRequestPasswordResetSchema } from "@/models/Auth"

export const signUpDefaultValues: TSignUpSchema = {
    name: "",
    last_name: "",
    birth_date: "",
    email: "",
    password: "",
    confirmPassword: "",
}
export const signInDefaultValues: TSignInSchema = {
  email: "",
  password: "",
};

export const requestPasswordResetDefaultValues: TRequestPasswordResetSchema = {
  email: "",
};