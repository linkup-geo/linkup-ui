import { extractApiErrorMessage } from "@/utils/extractErrorMessage";
import { apiClient } from "./clients";

const REFRESH_RETRY_DELAY_MS = 300;

let refreshing: Promise<ApiResponse<string>> | null = null;

const requestAccessToken = async (): Promise<ApiResponse<string>> => {
  const request = () => apiClient.post("/auth/refresh-token");
  try {
    const response = await request().catch(async (error) => {
      if (error?.response?.status !== 401) throw error;
      // Another tab may have just rotated the refresh cookie, so try once more with the new one.
      await new Promise((resolve) => setTimeout(resolve, REFRESH_RETRY_DELAY_MS));
      return request();
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: extractApiErrorMessage(error),
    };
  }
};

// The refresh token rotates on every use, so all callers share one request.
export const refreshToken = (): Promise<ApiResponse<string>> => {
  refreshing ??= requestAccessToken().finally(() => {
    refreshing = null;
  });
  return refreshing;
};

export const resendVerification = async (): Promise<void> => {
  return await apiClient.post("/auth/resend-verification");
};

export const confirmEmail = async (verificationToken: string): Promise<void> => {
  return await apiClient.post("/auth/confirm-email", { verificationToken });
};

export const resetPassword = async ({
  verificationToken,
  newPassword,
}: {
  verificationToken: string;
  newPassword: string;
}): Promise<void> => {
  return await apiClient.post("/auth/reset-password", { verificationToken, newPassword });
};

export const verificationCooldown = async (): Promise<ApiResponse<number>> => {
  try {
    const response = await apiClient.get("/auth/verification-cooldown");
    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: extractApiErrorMessage(error),
    };
  }
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await apiClient.get("/auth/me");
  return response.data;
};

export async function register(data: RegisterPayload): Promise<string> {
  const response = await apiClient.post("/auth/register", data);
  return response.data;
}

export async function login(data: LoginPayload): Promise<string> {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
}

export async function logout(): Promise<void> {
  const response = await apiClient.post("/auth/logout");
  return response.data;
}

export async function forgotPassword(email: string): Promise<void> {
  const response = await apiClient.post("/auth/forgot-password", { email });
  return response.data;
}
