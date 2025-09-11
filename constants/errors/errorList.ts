import { ERROR_TEXTS } from "./errorTexts";

type TError = {
  [x: string]: {
    code: string;
    name: string;
    message: ERROR_TEXTS;
  };
};

export const ERRORS: TError = {
  GENERIC_ERROR: {
    code: "E000",
    name: "GENERIC_ERROR",
    message: ERROR_TEXTS.GENERIC_ERROR,
  },
};
