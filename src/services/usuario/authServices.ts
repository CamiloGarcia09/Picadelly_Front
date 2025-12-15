import { apiPicadelly } from "../../api";
import type { LoginRQ, LoginRS, User } from "../../interfaces";
import type { ApiResponse } from "../../shared/interfaces/interfaceServices";

export const loginUser = async (body: LoginRQ) => {
  try {
    const response = await apiPicadelly.post<ApiResponse<LoginRS>>('/auth/login', body);
    return response.data;
  } catch (error: any) {
    console.error('Error during login:', error.response || error);
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await apiPicadelly.get<ApiResponse<User>>('/auth/me');
    return response.data;
  } catch (error: any) {
    console.error('Error during me:', error.response || error);
    throw error;
  }
};