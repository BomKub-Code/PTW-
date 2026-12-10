"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";

type AuthMode = "login" | "register";

type LoginModalContextValue = {
  open: () => void;
};

const LoginModalContext = createContext<LoginModalContextValue | null>(null);

export function useLoginModal() {
  const context = useContext(LoginModalContext);
  if (!context) {
    throw new Error("useLoginModal must be used inside LoginModalProvider");
  }
  return context;
}

export function LoginModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<AuthMode>("login");

  // Always start on the login form when the modal opens.
  const open = useCallback(() => {
    setMode("login");
    dialogRef.current?.showModal();
  }, []);

  const close = () => {
    dialogRef.current?.close();
  };

  const isLogin = mode === "login";

  return (
    <LoginModalContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="auth-modal-title"
        // Clicking the backdrop hits the <dialog> itself, not its inner content.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm transition-[opacity,transform] duration-200 opacity-0 scale-95 open:opacity-100 open:scale-100 starting:open:opacity-0 starting:open:scale-95"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-accent">Permit to Work</p>
              <h2
                id="auth-modal-title"
                className="mt-1 text-2xl font-semibold tracking-tight"
              >
                {isLogin ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="ปิด"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-background hover:text-foreground"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-4"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-6">
            {/* key resets form state when switching modes */}
            {isLogin ? <LoginForm key="login" /> : <RegisterForm key="register" />}
          </div>

          <p className="mt-6 text-center text-sm text-muted">
            {isLogin ? "ยังไม่มีบัญชี?" : "มีบัญชีอยู่แล้ว?"}{" "}
            <button
              type="button"
              onClick={() => setMode(isLogin ? "register" : "login")}
              className="font-medium text-accent transition-opacity duration-200 hover:underline"
            >
              {isLogin ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
            </button>
          </p>
        </div>
      </dialog>
    </LoginModalContext.Provider>
  );
}
