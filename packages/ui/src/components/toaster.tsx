"use client";
import { Toaster as SonnerToaster } from "sonner";

/** Mount once in the root layout. Toasts float bottom-center like the admin's save confirmations. */
export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast: "!rounded-md !bg-surface-inverse !px-3.5 !py-2.5 !text-body-md !text-content-inverse !shadow-toast",
          description: "!text-content-inverse-secondary",
          actionButton: "!h-7 !rounded-pill !bg-surface-card !px-3 !text-button-sm !text-content-primary",
        },
      }}
    />
  );
}
