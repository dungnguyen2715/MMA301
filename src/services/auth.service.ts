import { api } from "./api";
import { LoginBody, LoginResponse } from "../types/auth";

export const loginApi = async (
  body: LoginBody,
): Promise<LoginResponse> => {
  const response = await api.post(
    "/auth/login",
    body,
  );

  return response.data;
};