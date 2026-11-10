import { tokenCache } from "@clerk/expo/token-cache";

export { tokenCache };

export const CLERK_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

export function getClerkErrorMessage(err: unknown): string {
  if (!err) {
    return "An unknown error occurred.";
  }

  const maybeError = err as {
    errors?: { message?: string; longMessage?: string }[];
    message?: string;
  };

  if (Array.isArray(maybeError.errors) && maybeError.errors.length > 0) {
    const firstError = maybeError.errors[0];
    return (
      firstError.longMessage ||
      firstError.message ||
      "An unexpected error occurred."
    );
  }

  if (typeof maybeError.message === "string") {
    return maybeError.message;
  }

  return "An unexpected error occurred. Please try again.";
}
