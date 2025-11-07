import { useMutation } from "@tanstack/react-query";
import { USERS_SERVICE } from "@/services/users";
import { TChangePassword } from "@/models/User";

export const useChangePassword = () => {
  return useMutation<{ message: string }, Error, { userId: string; data: TChangePassword }>({
    mutationFn: ({ userId, data }) => USERS_SERVICE.changeUserPassword(userId, data),
  });
};