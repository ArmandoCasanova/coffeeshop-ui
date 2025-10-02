import * as z from "zod";
import {
  MAX_LENGTH_MESSAGE,
  MIN_LENGTH_MESSAGE,
  REQUIRED_FIELD,
} from "./common";
import { REGEX_PATTERNS } from "@/utils/regexPatterns";
import { ERROR_TEXTS } from "@/constants/errors/errorTexts";

export const signUpSchema = z.object({
  name: REQUIRED_FIELD.min(2, MIN_LENGTH_MESSAGE(2))
    .max(30, MAX_LENGTH_MESSAGE(30))
    .regex(REGEX_PATTERNS.LETTERS, ERROR_TEXTS.INVALID_LETTERS_FIELD),
  last_name: REQUIRED_FIELD.min(2, MIN_LENGTH_MESSAGE(2))
    .max(30, MAX_LENGTH_MESSAGE(30))
    .regex(REGEX_PATTERNS.LETTERS, ERROR_TEXTS.INVALID_LETTERS_FIELD),
  birth_date: REQUIRED_FIELD.regex(
    /^\d{4}-\d{2}-\d{2}$/,
    ERROR_TEXTS.GENERIC_INVALID_FIELD
  ),
  email: REQUIRED_FIELD.regex(
    REGEX_PATTERNS.EMAIL,
    ERROR_TEXTS.INVALID_EMAIL_FIELD,
  ).max(40, MAX_LENGTH_MESSAGE(40)),
  password: REQUIRED_FIELD.regex(
    REGEX_PATTERNS.PASSWORD,
    ERROR_TEXTS.INVALID_PASSWORD_FIELD,
  ),
  confirmPassword: REQUIRED_FIELD.regex(
    REGEX_PATTERNS.PASSWORD,
    ERROR_TEXTS.INVALID_PASSWORD_FIELD,
  ),
});
export const signInSchema = z.object({
  email: REQUIRED_FIELD.regex(
    REGEX_PATTERNS.EMAIL,
    ERROR_TEXTS.INVALID_EMAIL_FIELD,
  ).max(40, MAX_LENGTH_MESSAGE(40)),
  password: REQUIRED_FIELD.regex(
    REGEX_PATTERNS.PASSWORD,
    ERROR_TEXTS.INVALID_PASSWORD_FIELD,
  ),
});

export const verificationCodeSchema = z.object({
  code: z
    .string()
    .length(4, ERROR_TEXTS.GENERIC_INVALID_FIELD)
    .regex(/^\d{4}$/, ERROR_TEXTS.GENERIC_INVALID_FIELD),
});

export const requestPasswordResetSchema = z.object({
  email: REQUIRED_FIELD.regex(
    REGEX_PATTERNS.EMAIL,
    ERROR_TEXTS.INVALID_EMAIL_FIELD,
  ).max(40, MAX_LENGTH_MESSAGE(40)),
});

export const connectionCodeSchema = z.object({
  token: z.string(),
  code: z
    .string()
    .length(4, ERROR_TEXTS.GENERIC_INVALID_FIELD)
    .regex(/^\d{4}$/, ERROR_TEXTS.GENERIC_INVALID_FIELD),
});
