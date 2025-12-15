
import { apiPicadelly } from "../../api";
import type { RegisterRQ, User } from "../../interfaces";
import type { ApiResponse } from "../../shared/interfaces/interfaceServices";


export const listUsers = async () => {
  try {
    const response = await apiPicadelly.get<ApiResponse<User[]>>("/users");
    return response.data;
  } catch (error: any) {
    console.error("Error fetching users:", error.response || error);
    throw error;
  }
};

export const getUserById = async (id: string) => {
  try {
    const response = await apiPicadelly.get<ApiResponse<User>>(`/users/${id}`);
    return response.data;
  } catch (error: any) {
    console.error("Error fetching user:", error.response || error);
    throw error;
  }
};

export const registerUser = async (body: RegisterRQ) => {
  try {
    const response = await apiPicadelly.post<ApiResponse<void>>(
      "/auth/register",
      body
    );
    return response.data;
  } catch (error: any) {
    console.error("Error registrando usuario:", error.response || error);
    throw error;
  }
};


export const updateUser = async (id: string, body: any) => {
  try {
    const response = await apiPicadelly.put<ApiResponse<User>>(
      `/users/${id}`,
      body
    );
    return response.data;
  } catch (error: any) {
    console.error("Error updating user:", error.response || error);
    throw error;
  }
};
