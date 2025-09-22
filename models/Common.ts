import type { Control, FieldValues } from 'react-hook-form';
export type ReactHookFormControl = Control<FieldValues, any>;

export type TSingleDataResponse<T> = {
  status: number;
  statusMessage: string;
  data: T;
};
export type TNoContentStatusResponse = {
  status: number;
};





