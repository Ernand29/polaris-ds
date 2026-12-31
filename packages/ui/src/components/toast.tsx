"use client";
import { toast as sonnerToast } from "sonner";

export type ToastOptions = { description?: string; action?: { label: string; onClick: () => void } };

/** Imperative toast API: saved, published, deleted. Renders through <Toaster />. */
export function toast(message: string, options?: ToastOptions) {
  return sonnerToast(message, options);
}
toast.success = (message: string, options?: ToastOptions) => sonnerToast.success(message, options);
toast.error = (message: string, options?: ToastOptions) => sonnerToast.error(message, options);
toast.dismiss = (id?: string | number) => sonnerToast.dismiss(id);
