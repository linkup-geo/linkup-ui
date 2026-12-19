import toast from "react-hot-toast";

import theme from "@/theme";

import { extractApiErrorMessage } from "./extractErrorMessage";
import { getToastStyle } from "./toastTheme";

const style = getToastStyle(theme);

/** Asks a logged-out visitor to log in; repeated calls show one toast. */
export function showLoginRequired(message: string) {
  toast(message, { id: `login-required:${message}`, style });
}

export function showSuccess(message: string) {
  toast.success(message, { style });
}

export function showApiError(error: unknown, fallback: string) {
  toast.error(extractApiErrorMessage(error, fallback), { style });
}

export function showError(message: string) {
  toast.error(message, { style });
}
