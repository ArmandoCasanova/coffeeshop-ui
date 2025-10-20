import { TSignInSchema, TRequestPasswordResetSchema } from "@/models/Auth"

export const signUpDefaultValues = {
    name: "",
    last_name: "",
    dd: "",
    mm: "",
    yy: "",
    email: "",
    password: "",
    confirmPassword: ""
}

export const signInDefaultValues: TSignInSchema = {
  email: "",
  password: "",
};

export const requestPasswordResetDefaultValues: TRequestPasswordResetSchema = {
  email: "",
};